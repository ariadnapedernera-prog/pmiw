class Amante {
  constructor() {
//Posición, velocidad y vidas iniciales
    this.posX = 150;
    this.posY = 280;
    this.vel = 4;
    this.vida = 5;
  }

//Dibujamos al amante
  dibujarAmante() {
    imageMode(CENTER);
    image(imagenAmante, this.posX, this.posY, 125, 205);
    imageMode(CORNER);
  }

//Movemos al amante con las flechas del teclado
  moverAmante() {
    if (keyIsDown(LEFT_ARROW)) {
      this.posX -= this.vel;
    }

    if (keyIsDown(RIGHT_ARROW)) {
      this.posX += this.vel;
    }

    if (keyIsDown(UP_ARROW)) {
      this.posY -= this.vel;
    }

    if (keyIsDown(DOWN_ARROW)) {
      this.posY += this.vel;
    }

//Aplicamos los límites de movimiento
    this.limitarPosicion();
  }

//Controlamos que no se salga de la pantalla
  limitarPosicion() {
    if (this.posX < 65) {
      this.posX = 65;
    }

    if (this.posX > 735) {
      this.posX = 735;
    }

    if (this.posY < 110) {
      this.posY = 110;
    }

    if (this.posY > 295) {
      this.posY = 295;
    }
  }
}
