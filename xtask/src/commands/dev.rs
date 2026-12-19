use crate::config;
use crate::errors::{err, Result};
use crate::paths;
use crate::process;

pub fn run(release: bool, features: Option<String>, app_args: Vec<String>) -> Result<u8> {
    config::ensure_project()?;
    process::require_program("npm", "Install Node.js 20+.")?;
    if !paths::project_root().join("node_modules").is_dir() {
        return err("node_modules not found. Run `npm install` in the project root first.");
    }
    let mut args = vec![
        "run".to_string(),
        "tauri".to_string(),
        "--".to_string(),
        "dev".to_string(),
    ];
    if release {
        args.push("--release".into());
    }
    if let Some(features) = features {
        args.push("--features".into());
        args.push(features);
    }
    if !app_args.is_empty() {
        args.push("--".into());
        args.extend(app_args);
    }
    println!("Tauri build cache: {}", paths::target_dir().display());
    process::run("npm", &args, "dev")?;
    Ok(0)
}
