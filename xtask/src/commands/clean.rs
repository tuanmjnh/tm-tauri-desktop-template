use std::path::{Path, PathBuf};

use crate::errors::{err, Result};
use crate::paths;

fn allowed(path: &Path) -> bool {
    let root = paths::project_root();
    let allowed_root = root.join("target");
    let dist = paths::dist_dir();
    let frontend = paths::frontend_dist_dir();
    path == allowed_root || path == frontend || path == dist
}

fn remove(path: &Path, dry_run: bool) -> Result<()> {
    if !allowed(path) {
        return err(format!(
            "refusing to clean path outside allowlist: {}",
            path.display()
        ));
    }
    // Never follow symlinks / junctions.
    if let Ok(meta) = std::fs::symlink_metadata(path) {
        if meta.file_type().is_symlink() {
            return err(format!("refusing to clean symlink: {}", path.display()));
        }
        if dry_run {
            println!("[dry-run] would remove {}", path.display());
            return Ok(());
        }
        if meta.is_dir() {
            std::fs::remove_dir_all(path)?;
        } else {
            std::fs::remove_file(path)?;
        }
        println!("removed {}", path.display());
    } else if dry_run {
        println!("[dry-run] not found: {}", path.display());
    }
    Ok(())
}

pub fn run(all: bool, dry_run: bool) -> Result<u8> {
    let mut targets: Vec<PathBuf> = vec![paths::target_dir(), paths::frontend_dist_dir()];
    if all {
        targets.push(paths::dist_dir());
    }
    for target in targets {
        remove(&target, dry_run)?;
    }
    if all {
        println!("Cleaned target/ and dist/. node_modules and lockfiles are preserved.");
    } else {
        println!("Cleaned target/ and dist/frontend. Use --all to remove packaged dist/ too.");
    }
    Ok(0)
}
