
//control del motor paaso a paso paraa  DRV8825

//deteccion de los pines a usar

const int stepPin = 5;
const int dirPin =  4;
const int bt1= 13;

void setup() {
  //establecemos pines como entradas y salidaas
  pinMode(stepPin,OUTPUT);
  pinMode(dirPin,OUTPUT);  

  
}

void loop (){
  
  digitalWrite(dirPin,HIGH);
  for (int x =0; x<50000;x++){
    digitalWrite(stepPin,HIGH);
    delayMicroseconds(800);
    digitalWrite(stepPin,LOW);
    delayMicroseconds(800);
  }
  
  delay(1000);//demora por un segundo
 
    digitalWrite(dirPin,LOW);
  for (int x =0; x<50000
  bbff ;x++){
    digitalWrite(stepPin,HIGH);
    delayMicroseconds(800);
    digitalWrite(stepPin,LOW);
    delayMicroseconds(800);
  }
  
  
 
  delay(1000);//demora por un segundo
}
