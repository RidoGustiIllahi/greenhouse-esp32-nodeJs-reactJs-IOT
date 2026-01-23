#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>
#include <ESP32Servo.h>
#include "DHT.h"

// ================= KONFIGURASI WIFI & API =================
const char* ssid     = "Galaxy A16 5G 8096";
const char* password = "09876543";

// Base Server URL
String serverBase = "http://10.110.88.58:3001";

// API Endpoints
String urlServo  = "http://10.110.88.58:3001/state-servo/latest";
String urlLed    = "http://10.110.88.58:3001/state-led/latest";
String urlPompa  = "http://10.110.88.58:3001/state-pompa/latest";

// ================= PIN DEFINITION ==================
const int SERVO_PIN = 32;
const int LED_PINS[] = {23, 22, 21, 19}; // Array 4 Pin LED
const int RELAY_PIN = 18;
#define DHTPIN 16
#define DHTTYPE DHT22
const int LDR_PIN = 35;
const int SOIL_PIN = 34;

// ================= SENSOR & ACTUATOR OBJECTS =================
DHT dht(DHTPIN, DHTTYPE);
Servo myservo;

// ================= STATE & TIMER =================
String lastServoState = "";
String lastLedState   = "";
String lastPompaState = "";

unsigned long lastStateCheck = 0;
unsigned long lastSensorRead = 0;
const unsigned long INTERVAL_STATE = 500;  // Cek API setiap 0.5 detik
const unsigned long INTERVAL_SENSOR = 6000; // Kirim sensor setiap 6 detik

const float KERING_MAX = 4095.0; 
const float BASAH_MIN = 2500.0;

// ================= WIFI CONNECT =================
void connectWiFi() {

              
               
  if (WiFi.status() == WL_CONNECTED) return;
  Serial.print("Connecting WiFi");
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    Serial.print(".");
    delay(500);
  }
  Serial.println("\nWiFi Connected");
}

// ================= FUNGSI POST DATA SENSOR =================
void kirimData(String endpoint, String jsonPayload) {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(serverBase + endpoint);
    http.addHeader("Content-Type", "application/json");
    int httpResponseCode = http.POST(jsonPayload);
    Serial.print(" | " + endpoint + " Resp: " + String(httpResponseCode));
    http.end();
  }
}

// ================= FUNGSI GET DATA API =================
String getLatestState(String url) {
  if (WiFi.status() != WL_CONNECTED) return "error";
  HTTPClient http;
  http.begin(url);
  http.setTimeout(1000);
  int code = http.GET();
  String result = "error";
  if (code == 200) {
    String payload = http.getString();
    StaticJsonDocument<512> doc;
    DeserializationError error = deserializeJson(doc, payload);
    if (!error) result = doc[0]["state"].as<String>();
  }
  http.end();
  return result;
}

// ================= SETUP =================
void setup() {
  Serial.begin(115200);

  // Konfigurasi Pin LED (Semua LED dalam Array)
  for (int i = 0; i < 4; i++) {
    pinMode(LED_PINS[i], OUTPUT);
    digitalWrite(LED_PINS[i], LOW);
  }
  
  digitalWrite(RELAY_PIN, HIGH); // Off default (Active Low)
  pinMode(RELAY_PIN, OUTPUT);

  connectWiFi();

  // Konfigurasi Servo
  ESP32PWM::allocateTimer(0);
  myservo.setPeriodHertz(50);
  myservo.attach(SERVO_PIN, 500, 2400);
  myservo.write(90); // Default posisi awal

  // Konfigurasi Sensor
  dht.begin();

  Serial.println("=== SISTEM TERINTEGRASI: SERVO, 4 LED, POMPA & SENSOR AKTIF ===");
}

// ================= LOOP =================
void loop() {
  connectWiFi();
  unsigned long now = millis();

  // --- 1. SINKRONISASI STATE DARI API (Realtime) ---
  if (now - lastStateCheck >= INTERVAL_STATE) {
    lastStateCheck = now;

    // A. Sync Servo
    String sState = getLatestState(urlServo);
    if (sState != "error" && sState != lastServoState) {
      lastServoState = sState;
      if (sState == "on") myservo.write(0); 
      else myservo.write(90);
      Serial.print("\n>>> SERVO: " + sState);
    }

    // B. Sync LED (Semua LED Menyala/Mati Bersamaan)
    String lState = getLatestState(urlLed);
    if (lState != "error" && lState != lastLedState) {
      lastLedState = lState;
      for (int i = 0; i < 4; i++) {
        digitalWrite(LED_PINS[i], (lState == "on") ? HIGH : LOW);
      }
      Serial.print("\n>>> SEMUA LED: " + lState);
    }

    // C. Sync Pompa (Relay)
    String pState = getLatestState(urlPompa);
    if (pState != "error" && pState != lastPompaState) {
      lastPompaState = pState;
      digitalWrite(RELAY_PIN, (pState == "on") ? LOW : HIGH);
      Serial.print("\n>>> POMPA: " + pState);
    }
  }

  // --- 2. PEMBACAAN SENSOR & PENGIRIMAN DATA (Setiap 6 Detik) ---
  if (now - lastSensorRead >= INTERVAL_SENSOR) {
    lastSensorRead = now;

    float h = dht.readHumidity();
    float t = dht.readTemperature();
    int luxValue = analogRead(LDR_PIN);
    int rawSoil = analogRead(SOIL_PIN);

    float moisture = (float)(rawSoil - KERING_MAX) * (100.0 - 0.0) / (BASAH_MIN - KERING_MAX) + 0.0;
    moisture = constrain(moisture, 0.0, 100.0);

    Serial.print("\n[");
    Serial.print(moisture, 2);    Serial.print(",");
    Serial.print(h, 2);           Serial.print(",");
    Serial.print(t, 2);           Serial.print(",");
    Serial.print(luxValue);       Serial.print(",");
    Serial.print(lastLedState);   Serial.print(",");
    Serial.print(lastServoState); Serial.print(",");
    Serial.print(lastPompaState); Serial.print(",");
    Serial.print(rawSoil);
    Serial.print("]");

    DynamicJsonDocument doc(256);
    String out;

    doc["temperature"] = isnan(t) ? 0 : t;
    doc["humidity"] = isnan(h) ? 0 : h;
    serializeJson(doc, out);
    kirimData("/sensor-dht", out);

    doc.clear(); out = "";
    doc["lux"] = luxValue;
    serializeJson(doc, out);
    kirimData("/sensor-ldr", out);

    doc.clear(); out = "";
    doc["moisture"] = moisture;
    serializeJson(doc, out);
    kirimData("/sensor-soil", out);
    
    Serial.println();
  }
}