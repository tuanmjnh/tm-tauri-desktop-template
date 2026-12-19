use crate::errors::Result;

pub fn run(_watch: bool) -> Result<u8> {
    println!("[SKIP] Tailwind is not configured for this project (plain CSS in src/styles.css).");
    Ok(0)
}
