#pragma once

#include <ReactCommon/TurboModule.h>

namespace facebook {
namespace react {

class RocketyScannerModule : public TurboModule {
public:
  RocketyScannerModule(std::shared_ptr<CallInvoker> jsInvoker);

  jsi::Value processCameraFrame(jsi::Runtime &rt, const jsi::Value *args, size_t count);
};

} // namespace react
} // namespace facebook
