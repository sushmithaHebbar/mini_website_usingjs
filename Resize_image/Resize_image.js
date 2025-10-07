let imageElement = document.getElementById("image");
let warningMessage = document.getElementById("warningMessage");
let imageWidthElement = document.getElementById("imageWidth");
let defaultImageWidth = 200;
imageElement.style.width = defaultImageWidth;
let step = 5;
let minWidth = 100;
let maxWidth = 300;

imageElement.style.width = defaultImageWidth + "px";
imageWidthElement.textContent = defaultImageWidth + "px";

function increment() {
    if (defaultImageWidth >= maxWidth) {
        warningMessage.textContent = "Cannot increase more!";
    } else {
        defaultImageWidth += step;
        imageElement.style.width = defaultImageWidth + "px";
        imageWidthElement.textContent = defaultImageWidth + "px";
        warningMessage.textContent = "";
    }
}

function decrement() {
    if (defaultImageWidth <= minWidth) {
        warningMessage.textContent = "Cannot decrease more!";
    } else {
        defaultImageWidth -= step;
        imageElement.style.width = defaultImageWidth + "px";
        imageWidthElement.textContent = defaultImageWidth + "px";
        warningMessage.textContent = "";
    }
}