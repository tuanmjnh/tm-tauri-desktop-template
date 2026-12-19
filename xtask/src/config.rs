use std::path::Path;

use crate::errors::{err, Result};
use crate::paths;

pub const BINARY_NAME: &str = "tm-tauri-desktop-template";
pub const TAURI_CONF: &str = "src-tauri/tauri.conf.json";

fn read_file(path: &Path) -> Result<String> {
    std::fs::read_to_string(path)
        .map_err(|e| crate::errors::XtaskError(format!("cannot read {}: {e}", path.display())))
}

/// Read a top-level string field from tauri.conf.json without extra dependencies.
fn conf_field(content: &str, key: &str) -> Option<String> {
    let needle = format!("\"{key}\"");
    let start = content.find(&needle)?;
    let rest = &content[start + needle.len()..];
    let colon = rest.find(':')?;
    let rest = rest[colon + 1..].trim_start();
    let mut chars = rest.chars();
    if chars.next()? != '"' {
        return None;
    }
    let value: String = chars.take_while(|c| *c != '"').collect();
    Some(value)
}

pub fn app_version() -> Result<String> {
    let conf = read_file(&paths::project_root().join(TAURI_CONF))?;
    conf_field(&conf, "version")
        .ok_or_else(|| crate::errors::XtaskError(format!("version not found in {TAURI_CONF}")))
}

pub fn ensure_project() -> Result<()> {
    let root = paths::project_root();
    if !root.join("Cargo.toml").is_file() || !root.join(TAURI_CONF).is_file() {
        return err(format!(
            "{} does not look like the project root",
            root.display()
        ));
    }
    Ok(())
}
