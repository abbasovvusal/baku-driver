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
# avdmanager and the emulator look for devices in different folders on GitHub's machines unless told where
export ANDROID_AVD_HOME="$HOME/.android/avd"
mkdir -p "$ANDROID_AVD_HOME"
sudo apt-get update -qq && sudo apt-get install -y -qq libpulse0 >/dev/null
echo no | avdmanager create avd -n t -k "$img" -d pixel_6 --force
emulator -avd t -no-window -no-audio -no-boot-anim -no-snapshot -gpu swiftshader_indirect -memory 6144 -cores 4 >"$out/emulator.log" 2>&1 &
emu=$!
for i in $(seq 150); do
  kill -0 $emu 2>/dev/null || { echo "The emulator stopped:"; cat "$out/emulator.log"; exit 1; }
  [ "$(timeout 5 adb shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = 1 ] && break
  [ "$i" = 150 ] && { echo "The emulator did not start:"; tail -50 "$out/emulator.log"; exit 1; }
  sleep 2
done
echo "booted after $SECONDS s"
adb shell settings put global window_animation_scale 0
# Android's one-time "Viewing full screen" notice covers the app and takes the first back presses
adb shell settings put secure immersive_mode_confirmations confirmed
# no graphics card on GitHub's machines: a smaller screen keeps the game fast enough to test
adb shell wm size 720x1600
adb shell wm density 320
adb shell cmd connectivity airplane-mode enable
adb shell dumpsys webviewupdate | grep -i current | tee "$out/webview.txt" || true
adb install "$apk"
adb logcat -c
# logcat and the machine's memory are written as they come: after a crash of the emulator nothing can be asked from it
adb logcat >"$out/logcat.txt" 2>/dev/null &
(while kill -0 $emu 2>/dev/null; do echo "$SECONDS s, emulator $(ps -o rss= -p $emu | awk '{print int($1/1024)}') MB, free $(free -m | awk '/Mem:/{print $7}') MB"; sleep 5; done) >"$out/memory.txt" &
status=0
timeout 1200 node "$(dirname "$0")/play.mjs" "$out" || status=$?
tail -3 "$out/memory.txt"
if ! kill -0 $emu 2>/dev/null; then
  echo "The emulator itself stopped during the test:"
  tail -20 "$out/emulator.log"
  sudo dmesg | grep -iE 'segfault|out of memory|killed process' | tail -5 || true
  exit 1
fi
timeout 20 adb emu kill || true
exit $status
