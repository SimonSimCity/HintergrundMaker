pub mod client;
pub mod discovery;
pub mod encoder;

use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AtemVideoModeInfo {
    pub mode_id: u8,
    pub name: String,
    pub width: u32,
    pub height: u32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AtemStillSlotInfo {
    pub index: u16,
    pub is_used: bool,
    pub file_name: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AtemConnectionSummary {
    pub product_name: String,
    pub video_mode: AtemVideoModeInfo,
    pub total_still_slots: usize,
    pub free_still_slots: usize,
    pub slots: Vec<AtemStillSlotInfo>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct DiscoveredAtemDevice {
    pub name: String,
    pub ip_address: String,
    pub release_version: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AtemUploadResult {
    pub success: bool,
    pub main_slot_index: i32,
    pub key_slot_index: i32,
    pub applied_to_media_players: bool,
    pub switcher_name: String,
    pub error_message: Option<String>,
}

pub fn resolve_video_mode(mode_id: u8) -> AtemVideoModeInfo {
    let (name, w, h) = match mode_id {
        0 => ("525i59.94 NTSC", 720, 486),
        1 => ("625i50 PAL", 720, 576),
        2 => ("525i59.94 16:9", 720, 486),
        3 => ("625i50 16:9", 720, 576),
        4 => ("720p50", 1280, 720),
        5 => ("720p59.94", 1280, 720),
        6 => ("1080i50", 1920, 1080),
        7 => ("1080i59.94", 1920, 1080),
        8 => ("1080p23.98", 1920, 1080),
        9 => ("1080p24", 1920, 1080),
        10 => ("1080p25", 1920, 1080),
        11 => ("1080p29.97", 1920, 1080),
        12 => ("1080p50", 1920, 1080),
        13 => ("1080p59.94", 1920, 1080),
        14 => ("2160p23.98", 3840, 2160),
        15 => ("2160p24", 3840, 2160),
        16 => ("2160p25", 3840, 2160),
        17 => ("2160p29.97", 3840, 2160),
        18 => ("2160p50", 3840, 2160),
        19 => ("2160p59.94", 3840, 2160),
        20 => ("2160p30", 3840, 2160),
        21 => ("720p60", 1280, 720),
        22 => ("2160p60", 3840, 2160),
        23 => ("4320p23.98", 7680, 4320),
        24 => ("4320p24", 7680, 4320),
        25 => ("4320p25", 7680, 4320),
        26 => ("1080p30", 1920, 1080),
        27 => ("1080p60", 1920, 1080),
        28 => ("2160p30", 3840, 2160),
        29 => ("2160p60", 3840, 2160),
        30 => ("1080i60", 1920, 1080),
        31 => ("4320p29.97", 7680, 4320),
        32 => ("4320p30", 7680, 4320),
        33 => ("4320p50", 7680, 4320),
        34 => ("4320p59.94", 7680, 4320),
        35 => ("4320p60", 7680, 4320),
        _ => return AtemVideoModeInfo {
            mode_id,
            name: format!("1080p (Mode {mode_id})"),
            width: 1920,
            height: 1080,
        },
    };
    AtemVideoModeInfo {
        mode_id,
        name: name.to_string(),
        width: w,
        height: h,
    }
}
