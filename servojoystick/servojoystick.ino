#include <Servo.h>

Servo a;
Servo b;

void setup() {
  // put your setup code here, to run once:
  a.attach(22);
  b.attach(23);
  Serial.begin(9600);
}

byte next = 0;

void loop() {
  // put your main code here, to run repeatedly:
  if (Serial.available()) {
    byte in = Serial.read();
    if (in == 255) {
      next = 0;
      return;
    }
    if (next == 0) {
      a.write(in);
      next = 1;
      return;
    }
    if (next == 1) {
      b.write(in);
      next = 0;
      return;
    }
  }
}
