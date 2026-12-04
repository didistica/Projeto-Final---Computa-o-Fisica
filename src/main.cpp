#include <Arduino.h>

const int sensorPin = 10;

void setup() {
  Serial.begin(115200);
}

void loop() {
  pinMode(sensorPin, OUTPUT);
  digitalWrite(sensorPin, LOW);
  delayMicroseconds(2);
  digitalWrite(sensorPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(sensorPin, LOW);

  pinMode(sensorPin, INPUT);

  unsigned long duracao = pulseIn(sensorPin, HIGH, 30000);

  Serial.print("Duracao: ");
  Serial.println(duracao);

  if (duracao > 0) {
    float distancia = duracao * 0.0343 / 2.0;
    Serial.print("Distancia: ");
    Serial.print(distancia);
    Serial.println(" cm");
  }

  delay(200);
}