let calculateButton = document.getElementById("calculateButton");
let errorMessage = document.getElementById("errorMessage");

let billAmount = document.getElementById("billAmount");
let percentageTip = document.getElementById("percentageTip");
let tipAmount = document.getElementById("tipAmount");
let totalAmount = document.getElementById("totalAmount");

calculateButton.addEventListener("click", function() {
    let billValue = billAmount.value.trim();
    let tipValue = percentageTip.value.trim();

    // validation checks
    if (billValue === "" && tipValue === "") {
        errorMessage.textContent = "Please enter bill amount and tip percentage.";
        tipAmount.value = "";
        totalAmount.value = "";
        return;
    }

    if (billValue === "") {
        errorMessage.textContent = "Please enter the bill amount.";
        tipAmount.value = "";
        totalAmount.value = "";
        return;
    }

    if (tipValue === "") {
        errorMessage.textContent = "Please enter the tip percentage.";
        tipAmount.value = "";
        totalAmount.value = "";
        return;
    }

    // if valid
    let bill = parseFloat(billValue);
    let tipPercent = parseFloat(tipValue);

    if (isNaN(bill) || isNaN(tipPercent)) {
        errorMessage.textContent = "Please enter valid numbers.";
        return;
    }

    let tip = (bill * tipPercent) / 100;
    let total = bill + tip;

    tipAmount.value = tip.toFixed(2);
    totalAmount.value = total.toFixed(2);
    errorMessage.textContent = "";
});