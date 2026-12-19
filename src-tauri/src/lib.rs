mod platform;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let builder = tauri::Builder::default().setup(|_app| {
        let paths = platform::paths::AppPaths::resolve()?;
        paths.ensure_runtime_dirs()?;
        Ok(())
    });

    #[cfg(feature = "updater")]
    let builder = builder.plugin(tauri_plugin_updater::Builder::new().build());

    builder
        .run(tauri::generate_context!())
        .expect("error while running TM Tauri Desktop");
}
