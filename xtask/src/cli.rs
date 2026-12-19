use crate::errors::{err, Result};

#[derive(Debug, Clone)]
pub enum Command {
    Help(Option<String>),
    Doctor {
        json: bool,
    },
    Dev {
        release: bool,
        features: Option<String>,
        app_args: Vec<String>,
    },
    Build {
        debug: bool,
        target: Option<String>,
        features: Option<String>,
    },
    Clean {
        all: bool,
        dry_run: bool,
    },
    Tailwind {
        watch: bool,
    },
    Icons {
        check: bool,
    },
    Package {
        format: String,
        target: Option<String>,
    },
    UpdateTool {
        check_only: bool,
    },
    Ci {
        release: bool,
    },
}

pub const MAIN_HELP: &str = "\
TM Rust Native Build System

Usage: cargo xtask <command> [options]

Commands:
  doctor      [--json]                 Check toolchain and prerequisites
  dev         [--release] [--features <f>] [-- <app-args...>]
                                      Run the app in development mode
  build       [--release|--debug] [--target <triple>] [--features <f>]
                                      Build the desktop app with Tauri
  clean       [--all] [--dry-run]     Remove target/ and dist/frontend (--all: whole dist/)
  tailwind    [--watch]               Tailwind (not configured in this project)
  icons       [--check]               Icon pipeline (not configured in this project)
  package     [--format portable|installer] [--target <triple>]
                                      Build release and assemble dist/<version>/<target>/
  update-tool [--check-only]          Tool updater (not configured in this project)
  ci          [--release]             Run fmt, check, clippy, test (and release build)
  help [command]                      Show help

Run from the project root. Wrappers in scripts\\*.cmd forward to these commands.
";

fn help_for(command: &str) -> Option<&'static str> {
    Some(match command {
        "doctor" => "cargo xtask doctor [--json]\nCheck Rust, Node, npm dependencies, config and output directories.",
        "dev" => "cargo xtask dev [--release] [--features <f>] [-- <app-args...>]\nRun `tauri dev` with build output in project target/.",
        "build" => "cargo xtask build [--release|--debug] [--target <triple>] [--features <f>]\nRun `tauri build` (release by default).",
        "clean" => "cargo xtask clean [--all] [--dry-run]\nRemove project target/ and dist/frontend. --all also removes packaged dist/.",
        "tailwind" => "cargo xtask tailwind [--watch]\nNot configured: this project uses plain CSS, not Tailwind.",
        "icons" => "cargo xtask icons [--check]\nNot configured: this project has no icon generation pipeline.",
        "package" => "cargo xtask package [--format portable|installer] [--target <triple>]\nAssemble artifacts in dist/<version>/<target>/portable|installer with checksums.txt.",
        "update-tool" => "cargo xtask update-tool [--check-only]\nNot configured: this project has no developer-tool updater script.",
        "ci" => "cargo xtask ci [--release]\nRun fmt check, cargo check, clippy, tests, and optional workspace release build.",
        "help" => MAIN_HELP,
        _ => return None,
    })
}

pub fn parse(args: &[String]) -> Result<Command> {
    let Some(first) = args.first() else {
        return Ok(Command::Help(None));
    };
    let rest = &args[1..];
    if rest.iter().any(|a| a == "--help" || a == "-h") {
        return Ok(Command::Help(Some(first.clone())));
    }
    match first.as_str() {
        "help" | "--help" | "-h" => Ok(Command::Help(rest.first().cloned())),
        "doctor" => {
            let json = parse_flags(rest, &["--json"])?.json;
            Ok(Command::Doctor { json })
        }
        "dev" => {
            let mut release = false;
            let mut features = None;
            let mut app_args = Vec::new();
            let mut i = 0;
            while i < rest.len() {
                match rest[i].as_str() {
                    "--release" => release = true,
                    "--features" => {
                        i += 1;
                        features = Some(
                            rest.get(i)
                                .ok_or_else(|| {
                                    crate::errors::XtaskError("--features needs a value".into())
                                })?
                                .clone(),
                        );
                    }
                    "--" => {
                        app_args.extend_from_slice(&rest[i + 1..]);
                        break;
                    }
                    other => return err(format!("unknown option for dev: {other}")),
                }
                i += 1;
            }
            Ok(Command::Dev {
                release,
                features,
                app_args,
            })
        }
        "build" => {
            reject_unknown(rest, &["--release", "--debug", "--target", "--features"])?;
            let debug = rest.iter().any(|a| a == "--debug");
            if debug && rest.iter().any(|a| a == "--release") {
                return err("--debug and --release cannot be used together");
            }
            let target = take_value(rest, "--target")?;
            let features = take_value(rest, "--features")?;
            Ok(Command::Build {
                debug,
                target,
                features,
            })
        }
        "clean" => {
            // --all: whole dist/ as well; --dry-run: list only
            let dry_run = rest.iter().any(|a| a == "--dry-run");
            let all = rest.iter().any(|a| a == "--all");
            reject_unknown(rest, &["--all", "--dry-run"])?;
            Ok(Command::Clean { all, dry_run })
        }
        "tailwind" => {
            reject_unknown(rest, &["--watch"])?;
            Ok(Command::Tailwind {
                watch: rest.iter().any(|a| a == "--watch"),
            })
        }
        "icons" => {
            reject_unknown(rest, &["--check"])?;
            Ok(Command::Icons {
                check: rest.iter().any(|a| a == "--check"),
            })
        }
        "package" => {
            let format = take_value(rest, "--format")?.unwrap_or_else(|| "portable".into());
            if format != "portable" && format != "installer" {
                return err("--format must be 'portable' or 'installer'");
            }
            reject_unknown(rest, &["--format", "--target"])?;
            Ok(Command::Package {
                format,
                target: take_value(rest, "--target")?,
            })
        }
        "update-tool" => {
            reject_unknown(rest, &["--check-only"])?;
            Ok(Command::UpdateTool {
                check_only: rest.iter().any(|a| a == "--check-only"),
            })
        }
        "ci" => {
            reject_unknown(rest, &["--release"])?;
            Ok(Command::Ci {
                release: rest.iter().any(|a| a == "--release"),
            })
        }
        other => err(format!(
            "unknown command '{other}'. Run `cargo xtask help`."
        )),
    }
}

struct Flags {
    #[allow(dead_code)]
    json: bool,
}

fn parse_flags(args: &[String], allowed: &[&str]) -> Result<Flags> {
    reject_unknown(args, allowed)?;
    Ok(Flags {
        json: args.iter().any(|a| a == "--json"),
    })
}

fn reject_unknown(args: &[String], allowed: &[&str]) -> Result<()> {
    let mut skip_next = false;
    for arg in args {
        if skip_next {
            skip_next = false;
            continue;
        }
        if !arg.starts_with('-') {
            continue;
        }
        if !allowed.contains(&arg.as_str()) {
            return err(format!("unknown option: {arg}"));
        }
        if matches!(arg.as_str(), "--target" | "--features" | "--format") {
            skip_next = true;
        }
    }
    Ok(())
}

fn take_value(args: &[String], name: &str) -> Result<Option<String>> {
    let Some(pos) = args.iter().position(|a| a == name) else {
        return Ok(None);
    };
    let value = args
        .get(pos + 1)
        .ok_or_else(|| crate::errors::XtaskError(format!("{name} needs a value")))?;
    if value.starts_with('-') {
        return err(format!("{name} needs a value"));
    }
    Ok(Some(value.clone()))
}

pub fn help_text(topic: Option<&str>) -> Result<String> {
    match topic {
        None => Ok(MAIN_HELP.to_string()),
        Some(name) => match help_for(name) {
            Some(text) => Ok(text.to_string()),
            None => err(format!("unknown command '{name}'")),
        },
    }
}
