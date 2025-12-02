PlatformIO firmware for Glass Wiper (ESP32)
=========================================

This folder contains a PlatformIO project to build and upload the ESP32 firmware used by the React control panel.

Files
- `platformio.ini` — PlatformIO configuration (board: `esp32dev`).
- `include/config.h` — Edit this file to set your `WIFI_SSID` and `WIFI_PASS` and motor pins.
- `src/main.cpp` — Firmware that serves a tiny web UI and provides HTTP endpoints `/speed`, `/on`, `/off`.

Quick start (VS Code + PlatformIO extension)
1. Install Visual Studio Code.
2. Install the PlatformIO extension from the Extensions view.
3. Open this workspace in VS Code and select the `firmware` folder as the PlatformIO project.
4. Edit `include/config.h` and set your Wi‑Fi SSID and password.
5. Connect your ESP32 via USB.
6. Build and upload from the PlatformIO status bar or run (in terminal):

```powershell
# build
platformio run

# upload (auto-detect port)
platformio run -t upload

# open serial monitor
platformio device monitor
```

If upload fails, set the `upload_port` in `platformio.ini` to your COM port (Windows) or device path.

OTA (Over-the-Air) uploads
1. First upload the firmware once via USB (PlatformIO upload or Arduino CLI).
2. After the firmware with ArduinoOTA is running, the device will announce itself on the network.
3. You can upload over-the-air using PlatformIO by uncommenting and setting `upload_port` to the device IP in `platformio.ini` and adding `upload_protocol = espota`.

Example (PowerShell):
```powershell
# after initial USB upload and device is on Wi-Fi (IP from Serial Monitor)
cd "path\to\firmware"
# upload using PlatformIO's espota support (replace with actual IP)
platformio run -t upload --upload-port 192.168.x.y
```

Notes:
- The first upload must be done over USB to install OTA support. After that you may upload via the network.
- Keep the Serial Monitor open to see OTA progress messages and the device IP.

Using Arduino CLI (alternative)
1. Install `arduino-cli` and the `esp32` core.
2. Put the `firmware` folder path to the `arduino-cli compile` command and `arduino-cli upload` to upload.

React integration notes
- After you flash the ESP, open the Serial Monitor (115200) and note the IP printed (e.g., `192.168.1.42`).
- Copy `.env.example` to `.env` in the React project root and set `REACT_APP_ESP_IP` to the ESP IP.
- Restart the React dev server (`npm start`).

Security note
- The server responds with `Access-Control-Allow-Origin: *` for development convenience. Do not expose this device to the public internet without adding authentication and secure transport.
