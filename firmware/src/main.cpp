#include <Arduino.h>
#include <WiFi.h>
#include <WebSocketsServer.h>
#include <ArduinoOTA.h>
#include "config.h"

// -------- Motor PWM settings --------
#define PWM_CH 0
#define PWM_FREQ 20000
#define PWM_RES 8

int pwmValue = 0;
bool motorOn = false;  // ON/OFF state

// -------- WebSocket Server --------
WebSocketsServer webSocket = WebSocketsServer(81);

// Helper to send state back to clients
void sendState(uint8_t client) {
  String state = String("state:") + (motorOn ? "on" : "off") + ",speed:" + String(map(pwmValue, 0, 255, 0, 100));
  webSocket.sendTXT(client, state);
}

// WebSocket event handler
void onWebSocketEvent(uint8_t num, WStype_t type, uint8_t * payload, size_t length) {
  if (type == WStype_TEXT) {
    String msg = String((char*)payload);
    Serial.printf("WS msg from %u: %s\n", num, msg.c_str());
    if (msg == "on") {
      motorOn = true;
      ledcWrite(PWM_CH, pwmValue);
      sendState(num);
    } else if (msg == "off") {
      motorOn = false;
      ledcWrite(PWM_CH, 0);
      sendState(num);
    } else if (msg.startsWith("speed:")) {
      int percent = msg.substring(6).toInt();
      if (percent < 0) percent = 0;
      if (percent > 100) percent = 100;
      pwmValue = map(percent, 0, 100, 0, 255);
      if (motorOn) ledcWrite(PWM_CH, pwmValue);
      sendState(num);
    } else if (msg == "get_state") {
      sendState(num);
    }
  }
}

// -------- Setup --------
void setup() {
  Serial.begin(115200);

  pinMode(IN1_PIN, OUTPUT);
  pinMode(IN2_PIN, OUTPUT);
  digitalWrite(IN1_PIN, HIGH);
  digitalWrite(IN2_PIN, LOW);

  ledcSetup(PWM_CH, PWM_FREQ, PWM_RES);
  ledcAttachPin(ENA_PIN, PWM_CH);

  // Connect WiFi
  WiFi.begin(WIFI_SSID, WIFI_PASS);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println();
  Serial.println("Connected! IP: " + WiFi.localIP().toString());

  // ---------- ArduinoOTA (enable over-the-air updates) ----------
  ArduinoOTA.setHostname("glass-wiper");
  ArduinoOTA.onStart([]() {
    Serial.println("OTA Start");
  });
  ArduinoOTA.onEnd([]() {
    Serial.println("OTA End");
  });
  ArduinoOTA.onProgress([](unsigned int progress, unsigned int total) {
    Serial.printf("OTA Progress: %u%%\r", (progress / (total / 100)));
  });
  ArduinoOTA.onError([](ota_error_t error) {
    Serial.printf("OTA Error[%u]: ", error);
    if (error == OTA_AUTH_ERROR) Serial.println("Auth Failed");
    else if (error == OTA_BEGIN_ERROR) Serial.println("Begin Failed");
    else if (error == OTA_CONNECT_ERROR) Serial.println("Connect Failed");
    else if (error == OTA_RECEIVE_ERROR) Serial.println("Receive Failed");
    else if (error == OTA_END_ERROR) Serial.println("End Failed");
  });
  ArduinoOTA.begin();
  Serial.println("ArduinoOTA ready. Hostname: glass-wiper");

  // Start WebSocket server
  webSocket.begin();
  webSocket.onEvent(onWebSocketEvent);
  Serial.println("WebSocket Server started on port 81");
}

// -------- Loop --------
void loop() {
  // Handle OTA updates
  ArduinoOTA.handle();

  // Handle WebSocket
  webSocket.loop();
}
