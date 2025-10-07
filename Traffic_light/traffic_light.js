const stopLight = document.getElementById("stopLight");
const readyLight = document.getElementById("readyLight");
const goLight = document.getElementById("goLight");

const Stop = document.getElementById("stopButton");
const Ready = document.getElementById("readyButton");
const Go = document.getElementById("goButton");

function deactivateAll() {
    stopLight.style.backgroundColor = "#4b5069";
    readyLight.style.backgroundColor = "#4b5069";
    goLight.style.backgroundColor = "#4b5069";

    Stop.style.backgroundColor = "#1f1d41";
    Ready.style.backgroundColor = "#1f1d41";
    Go.style.backgroundColor = "#1f1d41";
}

function activateStop() {
    deactivateAll();
    stopLight.style.backgroundColor = "#cf1124";
    Stop.style.backgroundColor = "#cf1124";

}

function activateReady() {
    deactivateAll();
    readyLight.style.backgroundColor = "#f7c948";
    Ready.style.backgroundColor = "#f7c948";
}

function activateGo() {
    deactivateAll();
    goLight.style.backgroundColor = "#199473";
    Go.style.backgroundColor = "#199473";
}