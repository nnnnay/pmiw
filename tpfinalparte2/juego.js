class Juego {
  constructor(
    fondoRecibido,
    sonidoRecibido,
    pjRecibido,
    enemigo1Recibido,
    enemigo2Recibido,
    botella1Recibida,
    botella2Recibida,
    botella3Recibida,
    pantalla1Recibida
  ) {
    this.fondo = fondoRecibido;
    this.sonidoRotura = sonidoRecibido;
    this.pjImagen = pjRecibido;
    this.enemigo1Imagen = enemigo1Recibido;
    this.enemigo2Imagen = enemigo2Recibido;
    this.botella1Imagen = botella1Recibida;
    this.botella2Imagen = botella2Recibida;
    this.botella3Imagen = botella3Recibida;
    this.pantalla1Imagen = pantalla1Recibida;

    this.enPantallaInicio = true;
    this.tiempoPantallaInicio = 0;
    this.configurarEstadoInicial();
  }

  configurarEstadoInicial() {
    this.jugador = new Jugador(30, height / 2, 40, 5, this.pjImagen);

    this.enemigos = [
      new Enemigo(300, 50, 35, 29, this.enemigo1Imagen),
      new Enemigo(550, 50, 35, 29, this.enemigo2Imagen)
    ];

    this.botellas = [
      new Botella(120, 150, 25, this.sonidoRotura, this.botella1Imagen, this.botella2Imagen, this.botella3Imagen),
      new Botella(425, 200, 25, this.sonidoRotura, this.botella1Imagen, this.botella2Imagen, this.botella3Imagen)
    ];

    this.perdio = false;
    this.gano = false;
  }

  reiniciar() {
    this.enPantallaInicio = false;
    this.tiempoPantallaInicio = 0;
    this.configurarEstadoInicial();
  }

  empezarJuego() {
    this.enPantallaInicio = false;
    this.tiempoPantallaInicio = 0;
  }

  alPresionarTecla(tecla, codigoTecla) {
    if (this.enPantallaInicio === true) {
      if (codigoTecla === ENTER || tecla === " ") {
        this.empezarJuego();
      }
      return;
    }

    if (this.perdio === false && this.gano === false && tecla === " ") {
      this.intentarLanzarBotella();
    }

    if (tecla === "a" || tecla === "A") {
      this.jugador.moviendoIzquierda = true;
    }

    if (tecla === "d" || tecla === "D") {
      this.jugador.moviendoDerecha = true;
    }

    if (tecla === "w" || tecla === "W") {
      this.jugador.moviendoArriba = true;
    }

    if (tecla === "s" || tecla === "S") {
      this.jugador.moviendoAbajo = true;
    }
  }

  alSoltarTecla(tecla) {
    if (tecla === "a" || tecla === "A") {
      this.jugador.moviendoIzquierda = false;
    }

    if (tecla === "d" || tecla === "D") {
      this.jugador.moviendoDerecha = false;
    }

    if (tecla === "w" || tecla === "W") {
      this.jugador.moviendoArriba = false;
    }

    if (tecla === "s" || tecla === "S") {
      this.jugador.moviendoAbajo = false;
    }
  }

  alHacerClic(xMouse, yMouse) {
    if (this.enPantallaInicio === true) {
      this.empezarJuego();
      return;
    }

    this.verificarClicReiniciar(xMouse, yMouse);
  }

  verificarClicReiniciar(xMouse, yMouse) {
    if (this.perdio === false && this.gano === false) {
      return;
    }

    let bx = width / 2 - 75;
    let by = height / 2 + 10;
    let bw = 150;
    let bh = 40;

    if (xMouse >= bx && xMouse <= bx + bw && yMouse >= by && yMouse <= by + bh) {
      this.reiniciar();
    }
  }

  actualizar() {
    if (this.enPantallaInicio === true) {
      this.tiempoPantallaInicio = this.tiempoPantallaInicio + 1;
      if (this.tiempoPantallaInicio >= 420) {
        this.empezarJuego();
      }
      return;
    }

    if (this.perdio === true || this.gano === true) {
      return;
    }

    this.jugador.actualizar();

    for (let i = 0; i < this.enemigos.length; i++) {
      this.enemigos[i].actualizar(this.botellas);
    }

    this.gestionarInteraccionBotellas();
    this.verificarCondicionesDeFinDeJuego();
  }

  hayAlgunaBotellaEnManos() {
    for (let i = 0; i < this.botellas.length; i++) {
      if (this.botellas[i].estado === "MANOS") {
        return true;
      }
    }
    return false;
  }

  gestionarInteraccionBotellas() {
    let tieneBotellaEnManos = this.hayAlgunaBotellaEnManos();

    for (let i = 0; i < this.botellas.length; i++) {
      let botellaActual = this.botellas[i];

      if (botellaActual.estado === "SUELO" && tieneBotellaEnManos === false) {
        if (this.verificarColision(this.jugador, botellaActual) === true) {
          botellaActual.estado = "MANOS";
          tieneBotellaEnManos = true;
        }
      }

      if (botellaActual.estado === "MANOS") {
        botellaActual.x = this.jugador.x + this.jugador.tamano + 5;
        botellaActual.y = this.jugador.y + (this.jugador.tamano / 2) - (botellaActual.tamano / 2);
      }

      if (botellaActual.estado === "AIRE" || botellaActual.estado === "CAIDA") {
        botellaActual.actualizar();
      }
    }
  }

  hayAlgunEnemigoDetenido() {
    for (let i = 0; i < this.enemigos.length; i++) {
      if (this.enemigos[i].estaDetenido === true) {
        return true;
      }
    }
    return false;
  }

  verificarCondicionesDeFinDeJuego() {
    let algunEnemigoDetenido = this.hayAlgunEnemigoDetenido();

    if (algunEnemigoDetenido === true && this.jugador.x >= width - this.jugador.tamano) {
      if (this.jugador.y >= 151 && this.jugador.y <= 225) {
        this.gano = true;
      }
    }

    for (let i = 0; i < this.enemigos.length; i++) {
      let enemigoActual = this.enemigos[i];
      if (this.verificarColision(this.jugador, enemigoActual) === true) {
        this.perdio = true;
      }
    }
  }

  intentarLanzarBotella() {
    if (this.botellas[0].estado === "MANOS") {
      this.botellas[0].lanzar(this.enemigos[0].xInicial);
    } else if (this.botellas[1].estado === "MANOS") {
      this.botellas[1].lanzar(this.enemigos[1].xInicial);
    }
  }

  dibujar() {
    if (this.enPantallaInicio === true) {
      this.dibujarPantallaInicio();
      return;
    }

    image(this.fondo, 0, 0, width, height);

    this.dibujarPuerta();
    this.jugador.dibujar();

    for (let i = 0; i < this.enemigos.length; i++) {
      this.enemigos[i].dibujar();
    }

    for (let i = 0; i < this.botellas.length; i++) {
      this.botellas[i].dibujar();
    }

    this.dibujarLineaDeTrayectoria();
    this.dibujarMensajesFinDeJuego();
  }

  dibujarPantallaInicio() {
    image(this.pantalla1Imagen, 0, 0, width, height);

    push();
    noStroke();
    fill(0);
    textAlign(CENTER, CENTER);

    textSize(30);
    text("objetivo", width / 2, 58);

    textSize(20);
    text(
      "pasar al otro lado del pasillo esquivando a los enemigos,",
      width / 2,
      92
    );
    text(
      "tenés que acercarte a las botellas para lanzarlas y esquivarlos.",
      width / 2,
      118
    );
    text(
      "si tocás a los enemigos, perdés.",
      width / 2,
      144
    );

    textSize(30);
    text("instrucciones", width / 2, 184);

    textSize(20);
    text("awsd para moverte.", width / 2, 218);
    text("espacio para lanzar la botella.", width / 2, 244);
    text("click o espacio para empezar", width / 2, 270);

    textSize(15);
    text("créditos: nahiara melgar", width / 2, height - 20);
    pop();
  }

  dibujarPuerta() {
    push();
    noStroke();
    fill(85, 45, 12);
    rect(width - 8, 151, 8, 225 - 151);
    pop();
  }

  dibujarLineaDeTrayectoria() {
    let tieneEnManos = this.hayAlgunaBotellaEnManos();

    if (tieneEnManos === true) {
      stroke(241, 196, 15, 180);
      strokeWeight(3);
      let xInicio = this.jugador.x + this.jugador.tamano + 5;
      let yInicio = this.jugador.y + this.jugador.tamano / 2;
      let xFin = xInicio + 200;

      if (xFin > width) {
        xFin = width;
      }

      line(xInicio, yInicio, xFin, yInicio);
      noStroke();
    }
  }

  dibujarBotonReiniciar() {
    let bx = width / 2 - 75;
    let by = height / 2 + 10;
    let bw = 150;
    let bh = 40;

    push();
    fill(30, 30, 30);
    stroke(255);
    strokeWeight(2);
    rect(bx, by, bw, bh, 6);

    noStroke();
    fill(255);
    textSize(16);
    textAlign(CENTER, CENTER);
    text("Reiniciar", bx + bw / 2, by + bh / 2);
    pop();
  }

  dibujarMensajesFinDeJuego() {
    if (this.perdio === true) {
      push();
      fill(255);
      textSize(32);
      textAlign(CENTER, CENTER);
      text("¡PERDISTE!", width / 2, height / 2 - 30);
      pop();
      this.dibujarBotonReiniciar();
    }

    if (this.gano === true) {
      push();
      fill(255);
      textSize(32);
      textAlign(CENTER, CENTER);
      text("¡GANASTE!", width / 2, height / 2 - 30);
      pop();
      this.dibujarBotonReiniciar();
    }
  }

  verificarColision(a, b) {
    let derechaDeA = a.x + a.tamano;
    let izquierdaDeB = b.x;
    let izquierdaDeA = a.x;
    let derechaDeB = b.x + b.tamano;

    let abajoDeA = a.y + a.tamano;
    let arribaDeB = b.y;
    let arribaDeA = a.y;
    let abajoDeB = b.y + b.tamano;

    let colisionX = derechaDeA > izquierdaDeB && izquierdaDeA < derechaDeB;
    let colisionY = abajoDeA > arribaDeB && arribaDeA < abajoDeB;

    return colisionX && colisionY;
  }
}
