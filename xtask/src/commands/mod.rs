pub mod build;
pub mod ci;
pub mod clean;
pub mod dev;
pub mod doctor;
pub mod icons;
pub mod package;
pub mod tailwind;
pub mod update_tool;

use crate::cli::{self, Command};
use crate::errors::Result;

pub fn dispatch(command: Command) -> Result<u8> {
    match command {
        Command::Help(topic) => {
            println!("{}", cli::help_text(topic.as_deref())?);
            Ok(0)
        }
        Command::Doctor { json } => doctor::run(json),
        Command::Dev {
            release,
            features,
            app_args,
        } => dev::run(release, features, app_args),
        Command::Build {
            debug,
            target,
            features,
        } => build::run(debug, target, features),
        Command::Clean { all, dry_run } => clean::run(all, dry_run),
        Command::Tailwind { watch } => tailwind::run(watch),
        Command::Icons { check } => icons::run(check),
        Command::Package { format, target } => package::run(&format, target),
        Command::UpdateTool { check_only } => update_tool::run(check_only),
        Command::Ci { release } => ci::run(release),
    }
}
