const blackRects = [
    {
        x: 50,
        y: 50,
        width: 200,
        height: 40
    }
];

function drawCanvas() {

    if (!currentImage) return;

    canvas.width = currentImage.width;
    canvas.height = currentImage.height;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.drawImage(currentImage, 0, 0);

    ctx.fillStyle = "black";

    for (const rect of blackRects) {

        ctx.fillRect(
            rect.x,
            rect.y,
            rect.width,
            rect.height
        );

    }

    canvas.style.display = "block";

}