let display = document.getElementById("display");

function press(val) {
    if (display.innerText === "0") {
        display.innerText = val;
    } else {
        display.innerText += val;
    }
}

function clearAll() {
    display.innerText = "0";
}

function deleteLast() {
    display.innerText = display.innerText.slice(0, -1);
    if (display.innerText === "") display.innerText = "0";
}

function calculate() {
    try {
        let result = eval(display.innerText);
        display.innerText = result;
    } catch {
        display.innerText = "Error";
    }
}