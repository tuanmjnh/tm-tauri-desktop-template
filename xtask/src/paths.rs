use std::path::PathBuf;

/// Project root is the parent of the `xtask` crate, independent of the terminal cwd.
pub fn project_root() -> PathBuf {
    let manifest = PathBuf::from(env!("CARGO_MANIFEST_DIR"));
    manifest
        .parent()
        .expect("xtask crate must live inside the project root")
        .to_path_buf()
}

pub fn target_dir() -> PathBuf {
    project_root().join("target")
}

pub fn dist_dir() -> PathBuf {
    project_root().join("dist")
}

pub fn frontend_dist_dir() -> PathBuf {
    dist_dir().join("frontend")
}

pub fn package_dir(version: &str, target: &str) -> PathBuf {
    dist_dir().join(version).join(target)
}
