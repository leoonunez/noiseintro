let nPosX, nPosY, nSpeed, d;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

  background(220);
  nPosX = 500;
  nPosY = 5000;

  nSpeed = 0.002;
}

function draw() {

  d = random(3,25);
  let xNoise = noise(nPosX += nSpeed);
  let yNoise = noise(nPosY += nSpeed);

  let xMove = map(xNoise,0,1,0,width);
  let yMove = map(yNoise,0,1,0,height);

  strokeWeight(0.6);
  stroke(random(0,180), random(10,125), random(10,200));
  noFill();
  circle(xMove, yMove,d);
}
