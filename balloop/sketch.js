// Project Title
// Your Name
// Date
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

class Ball {
  constructor(x,y){
    this.x = x;
    this.y = y;
    this.dx = random(-5,5);
    this.dy = random(-5,5);
    this.radius = random (15,40);
    this.r = random(255);
    this.g = random(255);
    this.b = random(255);

  }

  display(){
    noStroke();
    fill(this.r,this.g,this.b);
    circle(this.x,this.y,this.radius*2);
  }
  move () {
    this.x += this.dx;
    this.y += this.dy;

    if(this.x > width + this.radius){
      this.x = -this.radius; 
    }

    if(this.x < - this.radius){
      this.x = this.width + this.radius; 
    }
    if(this.y > height + this.radius){
      this.y = -this.radius; 
    }
    if(this.x <- this.radius){
      this.y = this.height + this.radius; 
    }
  }

  bounceOff(otherBall) {
    let radiisum = this.radius + otherBall.radius;
    let distansceApart = dist(this.x, this.y, otherBall.x, otherBall.y);
    if(radiisum >= distansceApart) {
    
      otherBall.dx = this.dx; 
      otherBall.y = this.dy;
    }

  }

}

let ballArray = [];

async function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(220);
  for (let theBall of ballArray) {
    theBall.move();
    for (let otherBall of ballArray ) {
      if ( theBall !== otherBall) {
        theBall.bounceOff(otherBall);
      }
    
    }
    theBall.display();
  }
}

function mousePressed(){
  let someBall = new Ball (mouseX,mouseY);
  ballArray.push(someBall);
}