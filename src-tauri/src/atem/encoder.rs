use crate::imaging;
use image::{DynamicImage, RgbaImage};
use md5::{Digest, Md5};

pub const RLE_MARKER: u64 = 0xFEFE_FEFE_FEFE_FEFE;

pub struct EncodedAtemStill {
    pub rle_payload: Vec<u8>,
    pub uncompressed_byte_len: usize,
    pub uncompressed_md5: [u8; 16],
    #[allow(dead_code)]
    pub width: u32,
    #[allow(dead_code)]
    pub height: u32,
}

/// Konvertiert ein Bild in die ATEM-Zielauflösung, Rec.709 10-bit YCbCr 4:2:2 + 12-bit Alpha,
/// berechnet den MD5-Hash über den unkomprimierten Stream und komprimiert mit ATEM 64-bit RLE.
pub fn encode_still(source: &DynamicImage, target_w: u32, target_h: u32) -> Result<EncodedAtemStill, String> {
    if target_w == 0 || target_h == 0 || (target_w & 1) != 0 {
        return Err("Ungültige ATEM Zielauflösung.".to_string());
    }
    let fitted = imaging::fit_to_resolution(source, target_w, target_h);
    let raw_yuv = rgba_to_atem_yuv422a(&fitted);

    let mut hasher = Md5::new();
    hasher.update(&raw_yuv);
    let md5_bytes: [u8; 16] = hasher.finalize().into();

    let rle = encode_rle(&raw_yuv);

    Ok(EncodedAtemStill {
        rle_payload: rle,
        uncompressed_byte_len: raw_yuv.len(),
        uncompressed_md5: md5_bytes,
        width: target_w,
        height: target_h,
    })
}

/// Packt 2 benachbarte RGBA-Pixel in 8 Bytes (Big-Endian):
/// A1(12) | Cb(10) | Y1(10) | A2(12) | Cr(10) | Y2(10)
pub fn rgba_to_atem_yuv422a(rgba: &RgbaImage) -> Vec<u8> {
    let raw = rgba.as_raw();
    let pixel_count = (rgba.width() as usize) * (rgba.height() as usize);
    let mut out = vec![0u8; pixel_count * 4];

    const Y_SCALE: f64 = 876.0 / 255.0;
    const C_SCALE: f64 = 896.0 / 255.0;
    const A_SCALE: f64 = 4095.0 / 255.0;

    let mut out_pos = 0usize;
    let mut i = 0usize;
    while i + 7 < raw.len() {
        let r1 = raw[i] as f64;
        let g1 = raw[i + 1] as f64;
        let b1 = raw[i + 2] as f64;
        let alpha1 = raw[i + 3] as f64;

        let r2 = raw[i + 4] as f64;
        let g2 = raw[i + 5] as f64;
        let b2 = raw[i + 6] as f64;
        let alpha2 = raw[i + 7] as f64;

        let y1 = (64.0 + Y_SCALE * (0.2126 * r1 + 0.7152 * g1 + 0.0722 * b1))
            .round()
            .clamp(64.0, 940.0) as u32;
        let y2 = (64.0 + Y_SCALE * (0.2126 * r2 + 0.7152 * g2 + 0.0722 * b2))
            .round()
            .clamp(64.0, 940.0) as u32;

        let r_avg = (r1 + r2) * 0.5;
        let g_avg = (g1 + g2) * 0.5;
        let b_avg = (b1 + b2) * 0.5;

        let cb = (512.0 + C_SCALE * (-0.114572 * r_avg - 0.385428 * g_avg + 0.5 * b_avg))
            .round()
            .clamp(64.0, 960.0) as u32;
        let cr = (512.0 + C_SCALE * (0.5 * r_avg - 0.454153 * g_avg - 0.045847 * b_avg))
            .round()
            .clamp(64.0, 960.0) as u32;

        let a1 = (alpha1 * A_SCALE).round().clamp(0.0, 4095.0) as u32;
        let a2 = (alpha2 * A_SCALE).round().clamp(0.0, 4095.0) as u32;

        out[out_pos] = (a1 >> 4) as u8;
        out[out_pos + 1] = (((a1 & 0x0F) << 4) | ((cb >> 6) & 0x0F)) as u8;
        out[out_pos + 2] = (((cb & 0x3F) << 2) | ((y1 >> 8) & 0x03)) as u8;
        out[out_pos + 3] = (y1 & 0xFF) as u8;

        out[out_pos + 4] = (a2 >> 4) as u8;
        out[out_pos + 5] = (((a2 & 0x0F) << 4) | ((cr >> 6) & 0x0F)) as u8;
        out[out_pos + 6] = (((cr & 0x3F) << 2) | ((y2 >> 8) & 0x03)) as u8;
        out[out_pos + 7] = (y2 & 0xFF) as u8;

        out_pos += 8;
        i += 8;
    }

    out
}

pub fn encode_rle(uncompressed: &[u8]) -> Vec<u8> {
    assert_eq!(uncompressed.len() % 8, 0, "ATEM-Frame muss Vielfaches von 8 Bytes sein");
    let total_blocks = uncompressed.len() / 8;
    let mut out = Vec::with_capacity(uncompressed.len() / 2);

    let mut i = 0usize;
    while i < total_blocks {
        let block = u64::from_be_bytes(uncompressed[i * 8..i * 8 + 8].try_into().unwrap());
        let mut run = 1usize;
        while i + run < total_blocks {
            let next = u64::from_be_bytes(uncompressed[(i + run) * 8..(i + run) * 8 + 8].try_into().unwrap());
            if next != block {
                break;
            }
            run += 1;
        }

        if run >= 4 || block == RLE_MARKER {
            out.extend_from_slice(&RLE_MARKER.to_be_bytes());
            out.extend_from_slice(&(run as u64).to_be_bytes());
            out.extend_from_slice(&block.to_be_bytes());
        } else {
            let bytes = block.to_be_bytes();
            for _ in 0..run {
                out.extend_from_slice(&bytes);
            }
        }

        i += run;
    }

    out
}

pub fn decode_rle(compressed: &[u8]) -> Result<Vec<u8>, String> {
    if compressed.len() % 8 != 0 {
        return Err("Komprimierter Stream ist kein Vielfaches von 8 Bytes.".to_string());
    }
    let mut out = Vec::new();
    let mut pos = 0usize;
    while pos < compressed.len() {
        let val = u64::from_be_bytes(compressed[pos..pos + 8].try_into().unwrap());
        pos += 8;
        if val == RLE_MARKER {
            if pos + 16 > compressed.len() {
                return Err("Unvollständiger RLE-Token.".to_string());
            }
            let count = u64::from_be_bytes(compressed[pos..pos + 8].try_into().unwrap());
            let block = &compressed[pos + 8..pos + 16];
            pos += 16;
            for _ in 0..count {
                out.extend_from_slice(block);
            }
        } else {
            out.extend_from_slice(&val.to_be_bytes());
        }
    }
    Ok(out)
}

/// Zerlegt RLE-Daten sicher in FTDa-Chunks, ohne je einen 24-Byte-RLE-Token zu zerschneiden.
pub fn split_rle_into_safe_chunks(rle_data: &[u8], max_chunk_size: usize) -> Vec<Vec<u8>> {
    let safe_max = ((max_chunk_size / 8) * 8).max(24);
    let mut chunks = Vec::new();
    let mut pos = 0usize;
    let mut chunk_start = 0usize;

    while pos + 8 <= rle_data.len() {
        let word = u64::from_be_bytes(rle_data[pos..pos + 8].try_into().unwrap());
        let token_len = if word == RLE_MARKER && pos + 24 <= rle_data.len() {
            24
        } else {
            8
        };

        if (pos - chunk_start) + token_len > safe_max && pos > chunk_start {
            chunks.push(rle_data[chunk_start..pos].to_vec());
            chunk_start = pos;
        }
        pos += token_len;
    }

    if pos > chunk_start {
        chunks.push(rle_data[chunk_start..pos].to_vec());
    }

    chunks
}
