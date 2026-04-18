let display = document.getElementById('display');
let currentInput = '';

function pressBtn(value) {

    if (value === 'AC') {
        currentInput = '';
        display.innerText = '0';
    }
    else if (value === '=') {
        try {
            currentInput = String(eval(currentInput));
            display.innerText = currentInput;
        } catch {
            display.innerText = 'Error';
            currentInput = '';
        }
    }
    else if (value === '%') {
        try {
            currentInput = String(eval(currentInput) / 100);
            display.innerText = currentInput;
        } catch {
            display.innerText = 'Error';
            currentInput = '';
        }
    }
    else {
        // Agar pehle se 0 ho to replace karo
        if (currentInput === '0' && value !== '.') {
            currentInput = value;
        } else {
            currentInput += value;
        }
        display.innerText = currentInput;
    }
}


document.addEventListener('keydown', function(e) {
    const allowed = ['0','1','2','3','4','5','6','7','8','9','+','-','*','/','.',];

    if (allowed.includes(e.key)) {
        pressBtn(e.key);
    }
    else if (e.key === 'Enter') {
        pressBtn('=');
    }
    else if (e.key === 'Backspace') {
        currentInput = currentInput.slice(0, -1);
        display.innerText = currentInput || '0';
    }
    else if (e.key === 'Escape') {
        pressBtn('AC');
    }
});