#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

// REPLACE with your Synology NAS IP and API Port
const char* serverUrl = "http://192.168.1.100:3000/api/weather";

void setup() {
  Serial.begin(115200);

  WiFi.begin(ssid, password);
  Serial.println("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("");
  Serial.print("Connected to WiFi network with IP Address: ");
  Serial.println(WiFi.localIP());
}

void loop() {
  // Check WiFi connection status
  if(WiFi.status() == WL_CONNECTED){
    HTTPClient http;

    http.begin(serverUrl);
    http.addHeader("Content-Type", "application/json");

    // Simulate sensor readings
    // In a real scenario, you would read from sensors like DHT22, BME280, etc.
    float temperature = random(1500, 3000) / 100.0; // 15.00 - 30.00
    float humidity = random(4000, 8000) / 100.0;    // 40.00 - 80.00
    float rain = random(0, 100) / 100.0;            // 0 - 1.00
    float wind_speed = random(0, 2000) / 100.0;     // 0 - 20.00
    int cloud_cover = random(0, 100);
    float uv_index = random(0, 1100) / 100.0;
    float pressure = random(98000, 102000) / 100.0;
    float snow = 0.0;

    // Create JSON object
    StaticJsonDocument<256> doc;
    doc["temperature"] = temperature;
    doc["humidity"] = humidity;
    doc["rain"] = rain;
    doc["wind_speed"] = wind_speed;
    doc["cloud_cover"] = cloud_cover;
    doc["uv_index"] = uv_index;
    doc["pressure"] = pressure;
    doc["snow"] = snow;

    String requestBody;
    serializeJson(doc, requestBody);

    // Send HTTP POST request
    int httpResponseCode = http.POST(requestBody);

    if (httpResponseCode > 0) {
      String response = http.getString();
      Serial.println(httpResponseCode);
      Serial.println(response);
    } else {
      Serial.print("Error on sending POST: ");
      Serial.println(httpResponseCode);
    }

    http.end();
  } else {
    Serial.println("WiFi Disconnected");
  }

  // Send data every 10 seconds
  delay(10000);
}
