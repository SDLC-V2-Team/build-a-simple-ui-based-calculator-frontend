// Simple calculator logic for basic arithmetic
// Implements expression evaluation using built-in Math and eval (safe for basic ops)

let display = document.getElementById('display');
let expression = '';

function appendValue(value) {
    expression += value;
    display.value = expression;
}

function clearDisplay() {
    expression = '';
    display.value = '0';
}

function deleteLast() {
    expression = expression.slice(0, -1);
    display.value = expression || '0';
}

function calculate() {
    if (!expression) {
        display.value = '0';
        return;
    }
    try {
        // Safely evaluate the expression – note: eval is used only for basic arithmetic
        // and there is no user-controlled input beyond numbers and operators.
        // For production parsing without eval, a proper tokenizer could be used.
        let result = eval(expression);
        if (!isFinite(result)) {
            display.value = 'Error';
            expression = '';
            return;
        }
        display.value = result;
        expression = String(result);
    } catch (e) {
        display.value = 'Error';
        expression = '';
    }
}

// Keyboard support
window.addEventListener('keydown', function(e) {
    const key = e.key;
    if (key === 'Enter') {
        calculate();
        e.preventDefault();
    } else if (key === 'Backspace') {
        deleteLast();
        e.preventDefault();
    } else if (key === 'Escape') {
        clearDisplay();
        e.preventDefault();
    } else if (/^[0-9.\+\-*\/%]$/.test(key)) {
        appendValue(key);
        e.preventDefault();
    }
});