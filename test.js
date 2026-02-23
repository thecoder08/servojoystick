const fs = require('fs');
const port = fs.openSync('/dev/ttyACM0', 'r+');
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
let circleX = 100;
let circleY = 100;
function draw() {
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, 200, 200);
    ctx.fillStyle = 'green';
    ctx.beginPath();
    ctx.arc(100, 100, 50, 0, 2*Math.PI);
    ctx.fill();
    ctx.fillStyle = 'lime';
    ctx.beginPath();
    ctx.arc(circleX, circleY, 25, 0, 2*Math.PI);
    ctx.fill();
}

requestAnimationFrame(draw);

let mousedown = false;

canvas.onmousedown = function(event) {
    mousedown = true;
    circleX = event.offsetX;
    circleY = event.offsetY;
    sendPosition();
    requestAnimationFrame(draw);
}

document.onmouseup = function(event) {
    mousedown = false;
    circleX = 100;
    circleY = 100;
    sendPosition();
    requestAnimationFrame(draw);
}

canvas.onmousemove = function(event) {
    if (mousedown) {
        circleX = event.offsetX;
        circleY = event.offsetY;
        sendPosition();
        requestAnimationFrame(draw);
    }
}

function sendPosition() {
    let positionX = circleX-10;
    let positionY = circleY-10;
    if (positionX > 180) {
        positionX = 180;
    }
    if (positionY > 180) {
        positionY = 180;
    }
    if (positionX < 0) {
        positionX = 0;
    }
    if (positionY < 0) {
        positionY = 0;
    }
    fs.writeSync(port, new Uint8Array([255, positionX, positionY])); // we use the 255 byte to keep the X and Y in sync in case a byte is dropped.
}