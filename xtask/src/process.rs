use std::path::PathBuf;
use std::process::{Command, ExitStatus};

use crate::errors::{err, Result};
use crate::paths;

/// Find a program on PATH. On Windows, checks PATHEXT extensions too.
pub fn find_program(program: &str) -> Option<PathBuf> {
    if let Ok(path) = std::env::var("PATH") {
        for dir in std::env::split_paths(&path) {
            let candidate = dir.join(program);
            if candidate.is_file() {
                return Some(candidate);
            }
            #[cfg(windows)]
            {
                let exts =
                    std::env::var("PATHEXT").unwrap_or_else(|_| ".COM;.EXE;.BAT;.CMD".into());
                for ext in exts.split(';') {
                    let ext = ext.trim().trim_start_matches('.');
                    if ext.is_empty() {
                        continue;
                    }
                    let with_ext = dir.join(format!("{program}.{ext}"));
                    if with_ext.is_file() {
                        return Some(with_ext);
                    }
                }
            }
        }
    }
    None
}

pub fn require_program(program: &str, install_hint: &str) -> Result<PathBuf> {
    find_program(program).ok_or_else(|| {
        crate::errors::XtaskError(format!(
            "required tool '{program}' was not found on PATH. {install_hint}"
        ))
    })
}

/// Build a Command for an executable. `npm`/`npx` are `.cmd` shims on Windows,
/// so they are launched through cmd.exe with a single command line.
pub fn command(program: &str, args: &[String]) -> Command {
    #[cfg(windows)]
    if program == "npm" || program == "npx" {
        let line = std::iter::once(program.to_string())
            .chain(args.iter().cloned())
            .map(|a| quote_windows_arg(&a))
            .collect::<Vec<_>>()
            .join(" ");
        let mut cmd = Command::new("cmd.exe");
        cmd.arg("/C").arg(line);
        return cmd;
    }
    let mut cmd = Command::new(program);
    cmd.args(args);
    cmd
}

#[cfg(windows)]
fn quote_windows_arg(arg: &str) -> String {
    if arg.is_empty() || arg.contains([' ', '\t', '"']) {
        format!("\"{}\"", arg.replace('"', "\\\""))
    } else {
        arg.to_string()
    }
}

/// Run a command from the project root with CARGO_TARGET_DIR pinned to project target/.
pub fn run(program: &str, args: &[String], target: &str) -> Result<()> {
    let root = paths::project_root();
    let mut cmd = command(program, args);
    cmd.current_dir(&root);
    cmd.env("CARGO_TARGET_DIR", paths::target_dir());
    cmd.env("TM_TAURI_PROFILE", target);
    #[cfg(windows)]
    {
        // Keep temp files and Tauri bundler tools (WiX/NSIS) inside the project.
        let tmp = paths::target_dir().join("tmp");
        let _ = std::fs::create_dir_all(&tmp);
        cmd.env("TEMP", &tmp);
        cmd.env("TMP", &tmp);
    }
    println!("> {program} {}", args.join(" "));
    let status = cmd
        .status()
        .map_err(|e| crate::errors::XtaskError(format!("failed to start '{program}': {e}")))?;
    if !status.success() {
        return Err(code_error(status));
    }
    Ok(())
}

pub fn run_capture(program: &str, args: &[String]) -> Result<String> {
    let root = paths::project_root();
    let output = command(program, args)
        .current_dir(&root)
        .output()
        .map_err(|e| crate::errors::XtaskError(format!("failed to start '{program}': {e}")))?;
    if !output.status.success() {
        return err(format!(
            "'{program} {}' failed: {}",
            args.join(" "),
            String::from_utf8_lossy(&output.stderr).trim()
        ));
    }
    Ok(String::from_utf8_lossy(&output.stdout).trim().to_string())
}

pub fn code_error(status: ExitStatus) -> crate::errors::XtaskError {
    crate::errors::XtaskError(format!(
        "command failed with exit code {}",
        status.code().unwrap_or(1)
    ))
}
