use crate::errors::Result;

pub fn run(_check_only: bool) -> Result<u8> {
    println!("[SKIP] No developer-tool updater script exists in this project. Use `npm install` / `rustup update` manually.");
    Ok(0)
}
