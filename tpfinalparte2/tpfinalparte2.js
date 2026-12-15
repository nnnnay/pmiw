let miJuego;

function preload() {
  let fondoCargado = loadImage("data/fondo.png");
  let pantalla1Cargada = loadImage("data/pantalla1.png");
  let pjCargado = loadImage("data/pj.png");
  let enemigo1Cargado = loadImage("data/enemigo.png");
  let enemigo2Cargado = loadImage("data/enemigo2.png");
  let botella1Cargada = loadImage("data/botella1.png");
  let botella2Cargada = loadImage("data/botella2.png");
  let botella3Cargada = loadImage("data/botella3.png");
  soundFormats("mp3", "wav");
  let sonidoCargado = loadSound("sonido/botellarrota.mp3");
  miJuego = new Juego(
    fondoCargado,
    sonidoCargado,
    pjCargado,
    enemigo1Cargado,
    enemigo2Cargado,
    botella1Cargada,
    botella2Cargada,
    botella3Cargada,
    pantalla1Cargada
  );
}

function setup() {
  createCanvas(800, 400);
}

function draw() {
  miJuego.actualizar();
  miJuego.dibujar();
}

function keyPressed() {
  miJuego.alPresionarTecla(key, keyCode);
}

function keyReleased() {
  miJuego.alSoltarTecla(key);
}

function mousePressed() {
  miJuego.alHacerClic(mouseX, mouseY);
}
