let display = document.getElementById('display');
let historyList = document.getElementById('history-list');
let history = [];

function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function calculate() {
    try {
        let expression = display.value;
        let result = eval(expression);
        display.value = result;
        addToHistory(expression + ' = ' + result);
    } catch (error) {
        display.value = 'Error';
    }
}

function addToHistory(entry) {
    history.unshift(entry);
    if (history.length > 10) {
        history.pop();
    }
    updateHistoryDisplay();
}

function updateHistoryDisplay() {
    historyList.innerHTML = '';
    history.forEach(item => {
        let li = document.createElement('li');
        li.textContent = item;
        historyList.appendChild(li);
    });
}
