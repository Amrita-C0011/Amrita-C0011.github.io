// conncted nodes oop demo 
// Your Name
// Date
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

let nodes = [];

async function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(220);
  for(let node of nodes) {
    node.update();
    node.connect (nodes);
    node.display();
  }
}
function mousePressed () {
  let somePOint = new MovingPoint (mouseX,mouseY);
  nodes.push(somePOint);
}

class MovingPoint {
  constructor (x,y) {
    this.x = x;
    this.y = y ;
    this.radius = 15;
    this.xTime = random (0,1000);
    this.yTime = random (0.1000);
    this.deltaTime = 0.05;
    this.speed = 5;
    this.color = color(random(255),random(255),random(255));
    this.reach = 150;
  }
  display () {
    noStroke();
    fill(this.color);
    circle(this.x,this.y,this.radius*2);
  } 
  update() {
    this.move();
    this.wrap();
  }
  move() {
    let dx = noise(this.xTime);
    let dy = noise(this.yTime);

    //scale from 0 to 1 to movement speed 
    dx = map(dx,0,1 , -this.speed, this.speed);
    dy = map (dy, 0,1, -this.speed, this.speed);

    //move point

    this.x+= dx;
    this.y += dy;

    //t moveo nth ime axis 
    this.xTime += this.deltaTime;
    this.yTime += this.deltaTime;

  }
  wrap() {
    if (this.x < 0) {
      this.x += width;
    }
    if(this.x > width) {
      this.x -= width ;
    }
    if(this.y < 0) {
      this.y += height ;
    }
    if(this.y > height) {
      this.y -= height ;
    }
  }

  connect(nodesArray) {
    for(let otherNode of nodesArray) {
      if (this !== otherNode) {
        let distance = dist(this.x,this.y,otherNode.x,otherNode.y);
        if (distance < this.reach) {
          stroke(this.color);
          line(this.x,this.y,otherNode.x,otherNode.y);
        }
      }
    }
  }

}