use crate::models::AppSettings;
use std::fs;
use std::path::{Path, PathBuf};

pub fn default_settings_path() -> PathBuf {
    let base = dirs::config_dir()
        .or_else(dirs::home_dir)
        .unwrap_or_else(|| PathBuf::from("."));
    base.join("HintergrundMaker").join("settings.json")
}

pub fn load_settings(path: &Path) -> AppSettings {
    let Ok(text) = fs::read_to_string(path) else {
        return AppSettings::default();
    };
    serde_json::from_str::<AppSettings>(&text)
        .map(|s| s.sanitized())
        .unwrap_or_default()
}

pub fn save_settings(path: &Path, settings: &AppSettings) -> Result<AppSettings, String> {
    let clean = settings.sanitized();
    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent).map_err(|e| format!("Ordnerfehler: {e}"))?;
    }
    let json = serde_json::to_string_pretty(&clean).map_err(|e| format!("JSON-Fehler: {e}"))?;
    fs::write(path, json).map_err(|e| format!("Speicherfehler: {e}"))?;
    Ok(clean)
}
