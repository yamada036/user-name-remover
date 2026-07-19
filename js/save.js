const saveButton = document.getElementById("saveButton");

saveButton.addEventListener("click", () => {

    if (!currentImage) return;

    const link = document.createElement("a");

    link.download = "user-mask.png";

    link.href = canvas.toDataURL("image/png");

    link.click();

});