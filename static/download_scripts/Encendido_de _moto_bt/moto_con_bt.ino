//This example code is in the Public Domain (or CC0 licensed, at your option.)
//By Evandro Copercini - 2018
//
//This example creates a bridge between Serial and Classical Bluetooth (SPP)
//and also demonstrate that SerialBT have the same functionalities of a normal Serial

#include "BluetoothSerial.h"

#if !defined(CONFIG_BT_ENABLED) || !defined(CONFIG_BLUEDROID_ENABLED)
#error Bluetooth is not enabled! Please run `make menuconfig` to and enable it
#endif

BluetoothSerial SerialBT;
int recibido;
int cual = 0;
const char Reley26 = '1';
const char Reley27 = '2';
char charRecibido;

const char apagar26='a';
const char apagar27='b';
const int RELEY_26pin = 26;
const int RELEY_27pin = 27;

void setup() {
  Serial.begin(115200);
  SerialBT.begin("ESP32TGP"); //Bluetooth device name
  Serial.println("conected!");
  SerialBT.println("bienvenido: comencemos");
  pinMode(RELEY_26pin,OUTPUT);
  pinMode(RELEY_27pin,OUTPUT);
  
}

void loop() {
  charRecibido = (char)SerialBT.read();

  
  if (Serial.available()) {
    SerialBT.write(Serial.read());
  }
  
  if (SerialBT.available()) {
    
     if ( charRecibido == Reley26){
      SerialBT.println("encencido 26:");
      Serial.println("encencido:");
      digitalWrite(RELEY_26pin,HIGH);
      }
      if (charRecibido == Reley27){
        SerialBT.println("encencido 27:");
      Serial.println("encencido:");
      digitalWrite(RELEY_27pin,HIGH);
        }
      
      if (charRecibido == apagar26){
      SerialBT.println("apagado 26:");
      Serial.println("apagado:");
      digitalWrite(RELEY_26pin,LOW);
      }if (charRecibido == apagar27){
        SerialBT.println("apagado 27:");
      Serial.println("apagado:");
      digitalWrite(RELEY_27pin,LOW);
        }
     
  }
  
  delay(20);
}
