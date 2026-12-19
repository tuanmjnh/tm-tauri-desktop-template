use crate::config;
use crate::errors::{err, Result};
use crate::paths;
use crate::process;

pub fn run(debug: bool, target: Option<String>, features: Option<String>) -> Result<u8> {
    config::ensure_project()?;
    process::require_program("npm", "Install Node.js 20+.")?;
    if !paths::project_root().join("node_modules").is_dir() {
        return err("node_modules not found. Run `npm install` in the project root first.");
    }
    let mut args = vec![
        "run".to_string(),
        "tauri".to_string(),
        "--".to_string(),
        "build".to_string(),
    ];
    if debug {
        args.push("--debug".into());
    }
    if let Some(target) = &target {
        args.push("--target".into());
        args.push(target.clone());
    }
    if let Some(features) = features {
        args.push("--features".into());
        args.push(features);
    }
    let profile = if debug { "debug" } else { "release" };
    println!("Rust build cache: {}", paths::target_dir().display());
    println!("Frontend output: {}", paths::frontend_dist_dir().display());
    process::run("npm", &args, profile)?;

    let bin_dir = match &target {
        Some(t) => paths::target_dir().join(t).join(profile),
        None => paths::target_dir().join(profile),
    };
    let exe = bin_dir.join(format!(
        "{}{}",
        config::BINARY_NAME,
        std::env::consts::EXE_SUFFIX
    ));
    println!("Binary: {}", exe.display());
    Ok(0)
}
