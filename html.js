function setup() {
  createCanvas(400, 400); // Crea un lienzo de 400x400 píxeles
}

function draw() {
  background(220); // Borra el lienzo con un color gris claro en cada frame
  ellipse(mouseX, mouseY, 50, 50); // Dibuja un círculo en la posición del mouse
}