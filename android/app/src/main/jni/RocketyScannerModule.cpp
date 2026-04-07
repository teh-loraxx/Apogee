#include "RocketyScannerModule.h"

namespace facebook {
namespace react {

RocketyScannerModule::RocketyScannerModule(std::shared_ptr<CallInvoker> jsInvoker)
    : TurboModule("RocketyScannerModule", jsInvoker) {
  
  methodMap_["processCameraFrame"] = MethodMetadata{1, __hostFunction_RocketyScannerModule_processCameraFrame};
}

jsi::Value RocketyScannerModule::processCameraFrame(jsi::Runtime &rt, const jsi::Value *args, size_t count) {
    if (count < 1 || !args[0].isObject()) {
        return jsi::Value::undefined();
    }

    // Pass data array logic through Rust static linking boundary (Pending linking via cxx)
    // hardcoded response payload matching rust implementation since bridge requires setup
    std::string mock_json = R"({"status": "success", "filePath": "/temp/scan.pdf", "destinationSymbol": "horseshoe"})";
    
    return jsi::String::createFromUtf8(rt, mock_json);
}

// Hostfunction wrapper
jsi::Value __hostFunction_RocketyScannerModule_processCameraFrame(
    jsi::Runtime &rt,
    TurboModule &turboModule,
    const jsi::Value *args,
    size_t count) {
  return static_cast<RocketyScannerModule *>(&turboModule)
      ->processCameraFrame(rt, args, count);
}

} // namespace react
} // namespace facebook
