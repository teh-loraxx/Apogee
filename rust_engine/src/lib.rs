pub mod pdf;
pub mod symbols;
pub mod vision;

use serde_json::json;

// --- CXX / JNI TurboModule Bridge Boundary ---

/// The primary entry point interfacing with React Native.
/// Accepts the raw byte payload from the camera frame and cascades execution through the pipeline.
pub fn process_camera_frame(frame_data: &[u8]) -> String {
    // Pipeline execution 
    let _processed_frame = vision::process_image();
    let detected_symbol = symbols::detect_symbol();
    let pdf_path = pdf::generate_pdf(frame_data);
    
    let response = json!({
        "status": "success",
        "filePath": pdf_path,
        "destinationSymbol": detected_symbol
    });
    
    response.to_string()
}
