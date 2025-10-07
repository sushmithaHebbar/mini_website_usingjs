// Store references
let backgroundColor = document.getElementById("colorPickerContainer");
let changeHexcode = document.getElementById("selectedColorHexCode");

function OnButton1() {
    backgroundColor.style.backgroundColor = "#e0e0e0";
    changeHexcode.textContent = "#e0e0e0";
}

function OnButton2() {
    backgroundColor.style.backgroundColor = "#6fcf97";
    changeHexcode.textContent = "#6fcf97";
}

function OnButton3() {
    backgroundColor.style.backgroundColor = "#56ccf2";
    changeHexcode.textContent = "#56ccf2";
}

function OnButton4() {
    backgroundColor.style.backgroundColor = "#bb6bd9";
    changeHexcode.textContent = "#bb6bd9";
}