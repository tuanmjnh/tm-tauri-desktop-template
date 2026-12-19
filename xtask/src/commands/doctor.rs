use crate::config;
use crate::errors::Result;
use crate::paths;
use crate::process;

struct Check {
    status: &'static str,
    name: &'static str,
    detail: String,
}

fn check_program(
    checks: &mut Vec<Check>,
    name: &'static str,
    program: &str,
    args: &[&str],
    hint: &str,
) {
    if process::find_program(program).is_none() {
        checks.push(Check {
            status: "FAIL",
            name,
            detail: format!("not found on PATH. {hint}"),
        });
        return;
    }
    let owned: Vec<String> = args.iter().map(|s| s.to_string()).collect();
    match process::run_capture(program, &owned) {
        Ok(out) => {
            let first = out.lines().next().unwrap_or_default().to_string();
            checks.push(Check {
                status: "OK",
                name,
                detail: first,
            });
        }
        Err(e) => checks.push(Check {
            status: "FAIL",
            name,
            detail: e.to_string(),
        }),
    }
}

pub fn run(json: bool) -> Result<u8> {
    let mut checks = Vec::new();
    check_program(
        &mut checks,
        "Rust toolchain",
        "rustc",
        &["--version"],
        "Install Rust stable from rustup.rs.",
    );
    check_program(
        &mut checks,
        "Cargo",
        "cargo",
        &["--version"],
        "Install Rust stable from rustup.rs.",
    );
    check_program(
        &mut checks,
        "Node.js",
        "node",
        &["--version"],
        "Install Node.js 20+.",
    );
    check_program(
        &mut checks,
        "npm",
        "npm",
        &["--version"],
        "Install Node.js 20+.",
    );

    let root = paths::project_root();
    checks.push(
        if root.join("Cargo.toml").is_file() && root.join(config::TAURI_CONF).is_file() {
            Check {
                status: "OK",
                name: "Workspace and Tauri config",
                detail: root.display().to_string(),
            }
        } else {
            Check {
                status: "FAIL",
                name: "Workspace and Tauri config",
                detail: "Cargo.toml or src-tauri/tauri.conf.json missing".into(),
            }
        },
    );

    checks.push(if root.join("node_modules").is_dir() {
        Check {
            status: "OK",
            name: "Frontend dependencies",
            detail: "node_modules present".into(),
        }
    } else {
        Check {
            status: "WARN",
            name: "Frontend dependencies",
            detail: "node_modules missing; run `npm install`".into(),
        }
    });

    checks.push(if root.join("Cargo.lock").is_file() {
        Check {
            status: "OK",
            name: "Cargo.lock",
            detail: "present".into(),
        }
    } else {
        Check {
            status: "WARN",
            name: "Cargo.lock",
            detail: "missing; run `cargo generate-lockfile`".into(),
        }
    });

    let target = paths::target_dir();
    checks.push(match std::fs::create_dir_all(&target) {
        Ok(()) => Check {
            status: "OK",
            name: "Build directory",
            detail: target.display().to_string(),
        },
        Err(e) => Check {
            status: "FAIL",
            name: "Build directory",
            detail: format!("{}: {e}", target.display()),
        },
    });

    checks.push(Check {
        status: "SKIP",
        name: "Tailwind",
        detail: "not configured".into(),
    });
    checks.push(Check {
        status: "SKIP",
        name: "Icon pipeline",
        detail: "not configured".into(),
    });
    checks.push(Check {
        status: "WARN",
        name: "Code signing",
        detail: "not configured; release artifacts will be unsigned".into(),
    });

    if json {
        let items: Vec<String> = checks
            .iter()
            .map(|c| {
                format!(
                    "{{\"status\":\"{}\",\"name\":\"{}\",\"detail\":\"{}\"}}",
                    c.status,
                    c.name,
                    c.detail.replace('"', "\\\"")
                )
            })
            .collect();
        println!("[{}]", items.join(","));
    } else {
        for check in &checks {
            println!("[{}] {}: {}", check.status, check.name, check.detail);
        }
    }
    Ok(if checks.iter().any(|c| c.status == "FAIL") {
        1
    } else {
        0
    })
}
