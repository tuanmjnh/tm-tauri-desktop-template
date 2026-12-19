use crate::errors::Result;

pub fn run(_check: bool) -> Result<u8> {
    println!(
        "[SKIP] Icon pipeline is not configured for this project (no icons source directory)."
    );
    Ok(0)
}
