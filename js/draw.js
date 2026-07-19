function drawCanvas() {

    if (!currentImage) return;

    canvas.width = currentImage.width;
    canvas.height = currentImage.height;

    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.drawImage(currentImage,0,0);

    // 黒い四角
    ctx.fillStyle = "black";

    ctx.fillRect(
        50,
        50,
        200,
        40
    );

    canvas.style.display="block";

}