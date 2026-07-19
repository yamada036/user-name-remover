const imageInput = document.getElementById("imageInput");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

imageInput.addEventListener("change", function () {

    const file = imageInput.files[0];

    if (!file) return;

    const img = new Image();

    img.onload = function () {

        canvas.width = img.width;
        canvas.height = img.height;

        ctx.drawImage(img, 0, 0);

        canvas.style.display = "block";

    };

    img.src = URL.createObjectURL(file);

});