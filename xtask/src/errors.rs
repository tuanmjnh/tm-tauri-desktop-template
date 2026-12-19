use std::fmt;

#[derive(Debug)]
pub struct XtaskError(pub String);

impl fmt::Display for XtaskError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.write_str(&self.0)
    }
}

impl std::error::Error for XtaskError {}

impl From<std::io::Error> for XtaskError {
    fn from(value: std::io::Error) -> Self {
        Self(value.to_string())
    }
}

pub type Result<T> = std::result::Result<T, XtaskError>;

pub fn err<T>(message: impl Into<String>) -> Result<T> {
    Err(XtaskError(message.into()))
}
