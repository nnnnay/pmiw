class Botella {
  constructor(x, y, tamano, sonidoRotura, sprite1, sprite2, sprite3) {
    this.x = x;
    this.y = y;
    this.tamano = tamano;
    this.estado = "SUELO";
    this.xDestino = x;
    this.sonidoRotura = sonidoRotura;
    this.sonidoReproducido = false;

    this.sprites = [sprite1, sprite2, sprite3];
    this.indiceSprite = 0;
    this.cuadrosRotura = 0;
  }

  lanzar(xObjetivo) {
    this.estado = "AIRE";
    this.xDestino = xObjetivo;
    this.sonidoReproducido = false;
    this.indiceSprite = 0;
    this.cuadrosRotura = 0;
  }

  actualizar() {
    if (this.estado === "AIRE") {
      if (this.x < this.xDestino) {
        this.x = this.x + 10;
        if (this.x >= this.xDestino) {
          this.x = this.xDestino;
          this.estado = "CAIDA";
          this.indiceSprite = 1;
          this.cuadrosRotura = 0;
        }
      }

      if (this.estado === "CAIDA" && this.sonidoReproducido === false) {
        if (this.sonidoRotura) {
          this.sonidoRotura.play();
        }
        this.sonidoReproducido = true;
      }
    }

    if (this.estado === "CAIDA") {
      this.cuadrosRotura = this.cuadrosRotura + 1;
      if (this.cuadrosRotura > 30) {
        this.estado = "ROTA";
        this.indiceSprite = 2;
      }
    }
  }

  dibujar() {
    if (this.estado === "INACTIVA") {
      return;
    }

    let anchoSprite = 110;
    let altoSprite = 110;
    let xSprite = this.x - (anchoSprite - this.tamano) / 2;
    let ySprite = this.y - (altoSprite - this.tamano) / 2;

    let spriteActual = this.sprites[this.indiceSprite];
    image(spriteActual, xSprite, ySprite, anchoSprite, altoSprite);
  }
}
