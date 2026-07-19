const imageInput = document.getElementById("imageInput");

let currentImage = null;

imageInput.addEventListener("change", () => {

    const file = imageInput.files[0];

    if (!file) return;

    const img = new Image();

    img.onload = () => {

        currentImage = img;

        drawCanvas();

    };

    img.src = URL.createObjectURL(file);

});