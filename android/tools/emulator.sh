#!/bin/bash
# Installs the debug APK in an emulator without internet, plays it through tools/play.mjs and keeps screenshots and logs.
set -euo pipefail
apk=$1 out=$2
mkdir -p "$out"
export PATH="$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"
echo 'KERNEL=="kvm", GROUP="kvm", MODE="0666", OPTIONS+="static_node=kvm"' | sudo tee /etc/udev/rules.d/99-kvm.rules
sudo udevadm control --reload-rules && sudo udevadm trigger --name-match=kvm
img="system-images;android-36;google_apis;x86_64"
yes | sdkmanager --licenses >/dev/null || true
sdkmanager --install emulator platform-tools "$img" >/dev/null
echo no | avdmanager create avd -n t -k "$img" -d pixel_6 --force
emulator -avd t -no-window -no-audio -no-boot-anim -no-snapshot -gpu swiftshader_indirect -memory 6144 -cores 4 >"$out/emulator.log" 2>&1 &
adb wait-for-device
for i in $(seq 150); do [ "$(adb shell getprop sys.boot_completed | tr -d '\r')" = 1 ] && break; sleep 2; done
adb shell settings put global window_animation_scale 0
adb shell cmd connectivity airplane-mode enable
adb shell dumpsys webviewupdate | grep -i current | tee "$out/webview.txt" || true
adb install "$apk"
adb logcat -c
status=0
timeout 1200 node "$(dirname "$0")/play.mjs" "$out" || status=$?
adb logcat -d >"$out/logcat.txt" || true
adb emu kill || true
exit $status
