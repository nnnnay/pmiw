class Enemigo {
  constructor(x, y, tamano, velocidad, imagenRecibida) {
    this.xInicial = x;
    this.x = x;
    this.y = y;
    this.tamano = tamano;
    this.velocidad = velocidad;
    this.imagen = imagenRecibida;

    if (velocidad < 0) {
      this.velocidadOriginal = velocidad * -1;
    } else {
      this.velocidadOriginal = velocidad;
    }

    this.estaDetenido = false;
  }

  buscarIndiceBotellaCercana(arregloBotellas) {
    for (let i = 0; i < arregloBotellas.length; i++) {
      let botellaActual = arregloBotellas[i];
      let distanciaX = 0;

      if (botellaActual.x > this.xInicial) {
        distanciaX = botellaActual.x - this.xInicial;
      } else {
        distanciaX = this.xInicial - botellaActual.x;
      }

      if (
        botellaActual.estado === "CAIDA" ||
        botellaActual.estado === "ROTA" ||
        botellaActual.estado === "ESPERANDO"
      ) {
        if (distanciaX < 60) {
          return i;
        }
      }
    }

    return -1;
  }

  actualizar(arregloBotellas) {
    if (this.estaDetenido === true) {
      return;
    }

    let indiceObjetivo = this.buscarIndiceBotellaCercana(arregloBotellas);

    if (indiceObjetivo >= 0) {
      let botellaObjetivo = arregloBotellas[indiceObjetivo];
      botellaObjetivo.estado = "ESPERANDO";
      this.x = this.xInicial;

      if (this.y < botellaObjetivo.y) {
        this.y = this.y + this.velocidadOriginal;
      } else if (this.y > botellaObjetivo.y) {
        this.y = this.y - this.velocidadOriginal;
      }

      let distanciaY = 0;
      if (this.y > botellaObjetivo.y) {
        distanciaY = this.y - botellaObjetivo.y;
      } else {
        distanciaY = botellaObjetivo.y - this.y;
      }

      if (distanciaY <= this.velocidadOriginal) {
        this.y = botellaObjetivo.y;
        this.estaDetenido = true;
        botellaObjetivo.estado = "ESPERANDO";
      }
    } else {
      this.patrullarVerticalmente();
    }

    if (this.y <= 46) {
      this.y = 46;
      this.velocidad = this.velocidadOriginal;
    }

    if (this.y >= 320) {
      this.y = 320;
      this.velocidad = this.velocidadOriginal * -1;
    }
  }

  patrullarVerticalmente() {
    this.x = this.xInicial;
    this.y = this.y + this.velocidad;

    if (this.y <= 46) {
      this.y = 46;
      this.velocidad = this.velocidadOriginal;
    } else if (this.y >= 320) {
      this.y = 320;
      this.velocidad = this.velocidadOriginal * -1;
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
