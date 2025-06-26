const canvas = document.getElementById('drawing-board');
const toolbar = document.getElementById('toolbar');
const ctx = canvas.getContext('2d');

const canvasOffsetX = canvas.offsetLeft;
const canvasOffsetY = canvas.offsetTop;

canvas.width = window.innerWidth - canvasOffsetX;
canvas.height = window.innerHeight - canvasOffsetY;

// function drawCenterCircle() {
//     const centerX = canvas.width / 2;
//     const centerY = canvas.height / 2;
//     const radius = Math.min(canvas.width, canvas.height) / 6; // adjust as needed

//     ctx.save();
//     ctx.beginPath();
//     ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
//     ctx.strokeStyle = '#000'; // or any color you want
//     ctx.lineWidth = 4;        // or any width you want
//     ctx.stroke();
//     ctx.restore();
// }

// Fill canvas with white background and draw the circle
function fillAndDraw() {
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // drawCenterCircle();
}

fillAndDraw();

let isPainting = false;
let lineWidth = 5;
let startX;
let startY;
let drawMode = 'draw'; // 'draw' or 'circle'
let history = [];

// Save the current canvas state
function saveState() {
    history.push(canvas.toDataURL());
    // Limit history size if needed
    if (history.length > 20) history.shift();
}

// Restore the last canvas state
function undo() {
    if (history.length === 0) return;
    const img = new window.Image();
    img.src = history.pop();
    img.onload = function () {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
    };
}

toolbar.addEventListener('click', e => {
    if (e.target.id === 'clear') {
        fillAndDraw();
    }
    if (e.target.id === 'export') {
        const link = document.createElement('a');
        link.download = 'drawing.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    }
    if (e.target.id === 'circle') {
        drawMode = 'circle';
    }
    if (e.target.id === 'undo') {
        undo();
    }
});

toolbar.addEventListener('change', e => {
    if (e.target.id === 'stroke') {
        ctx.strokeStyle = e.target.value;
    }

    if (e.target.id === 'lineWidth') {
        lineWidth = e.target.value;
    }

});

const draw = (e) => {
    if (!isPainting) {
        return;
    }

    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';

    ctx.lineTo(e.clientX - canvasOffsetX, e.clientY);
    ctx.stroke();
}

// Save state before drawing or placing a circle
canvas.addEventListener('mousedown', (e) => {
    if (drawMode === 'circle' || drawMode === 'draw') {
        saveState();
    }
    if (drawMode === 'circle') {
        const x = e.clientX - canvasOffsetX;
        const y = e.clientY;
        const radius = 40; // You can make this configurable
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, 2 * Math.PI);
        ctx.stroke();
        drawMode = 'draw'; // Reset to normal drawing after one circle
        return;
    }
    isPainting = true;
    startX = e.clientX;
    startY = e.clientY;
    ctx.beginPath(); // Start a new path
    ctx.moveTo(e.clientX - canvasOffsetX, e.clientY); // Move to the mouse position
});

canvas.addEventListener('mouseup', e => {
    isPainting = false;
    ctx.stroke();
    ctx.beginPath();
});

canvas.addEventListener('mousemove', draw);


