
@external(javascript, "./library_store_ffi.mjs", "loadLibrary")
pub fn load() -> List(#(String, String))

@external(javascript, "./library_store_ffi.mjs", "saveLibrary")
pub fn save(drawings: List(#(String, String))) -> Nil

@external(javascript, "./library_store_ffi.mjs", "loadSelected")
pub fn load_selected() -> String

@external(javascript, "./library_store_ffi.mjs", "saveSelected")
pub fn save_selected(name: String) -> Nil
