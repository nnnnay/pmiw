class Jugador {
  constructor(x, y, tamano, velocidad, imagenRecibida) {
    this.x = x;
    this.y = y;
    this.tamano = tamano;
    this.velocidad = velocidad;
    this.imagen = imagenRecibida;

    this.moviendoIzquierda = false;
    this.moviendoDerecha = false;
    this.moviendoArriba = false;
    this.moviendoAbajo = false;
  }

  actualizar() {
    if (this.moviendoIzquierda === true) {
      this.x = this.x - this.velocidad;
    }

    if (this.moviendoDerecha === true) {
      this.x = this.x + this.velocidad;
    }

    if (this.moviendoArriba === true) {
      this.y = this.y - this.velocidad;
    }

    if (this.moviendoAbajo === true) {
      this.y = this.y + this.velocidad;
    }

    this.restringirLimitesDePantalla();
  }

  restringirLimitesDePantalla() {
    if (this.x < 0) {
      this.x = 0;
    }

    if (this.x > width - this.tamano) {
      this.x = width - this.tamano;
    }

    if (this.y < 46) {
      this.y = 46;
    }

    if (this.y > 320) {
      this.y = 320;
    }
  }

  dibujar() {
    let anchoImagen = 120;
    let altoImagen = 120;
    let xImagen = this.x - (anchoImagen - this.tamano) / 2;
    let yImagen = this.y - (altoImagen - this.tamano) / 2;

    image(this.imagen, xImagen, yImagen, anchoImagen, altoImagen);
  }
}
