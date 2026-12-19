use directories::{ProjectDirs, UserDirs};
use std::{io, path::PathBuf};

#[derive(Debug, Clone)]
pub struct AppPaths {
    pub config: PathBuf,
    pub data: PathBuf,
    #[allow(dead_code)] // Reserved: SQLite is created only when a feature needs it.
    pub database: PathBuf,
    pub cache: PathBuf,
    pub temp: PathBuf,
    pub logs: PathBuf,
    pub downloads: PathBuf,
}

impl AppPaths {
    pub fn resolve() -> io::Result<Self> {
        let dirs = ProjectDirs::from("com", "TM", "TauriDesktopTemplate").ok_or_else(|| {
            io::Error::new(
                io::ErrorKind::NotFound,
                "OS application-data directory is unavailable",
            )
        })?;
        let root = dirs.data_local_dir();
        let downloads = UserDirs::new()
            .and_then(|user_dirs| {
                user_dirs
                    .download_dir()
                    .map(|path| path.join("TM Tauri Desktop"))
            })
            .unwrap_or_else(|| root.join("downloads"));
        Ok(Self {
            config: dirs.config_dir().to_path_buf(),
            data: root.join("data"),
            database: root.join("database"),
            cache: dirs.cache_dir().to_path_buf(),
            temp: root.join("temp"),
            logs: root.join("logs"),
            downloads,
        })
    }

    pub fn ensure_runtime_dirs(&self) -> io::Result<()> {
        // Database is intentionally lazy: create it only when a feature adds SQLite.
        for path in [
            &self.config,
            &self.data,
            &self.cache,
            &self.temp,
            &self.logs,
            &self.downloads,
        ] {
            std::fs::create_dir_all(path)?;
        }
        Ok(())
    }
}
