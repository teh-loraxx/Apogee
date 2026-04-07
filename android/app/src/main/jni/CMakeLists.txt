cmake_minimum_required(VERSION 3.18.1)

project(rockety_scanner)

set(CMAKE_CXX_STANDARD 20)

find_package(ReactAndroid REQUIRED)

add_library(
    rockety_scanner
    SHARED
    RocketyScannerModule.cpp
)

target_link_libraries(
    rockety_scanner
    ReactAndroid::turbomodulejsijni
    ReactAndroid::react_nativemodule_core
)
