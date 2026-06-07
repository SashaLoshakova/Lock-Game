let currentScreen = 'door';
let enteredCode = '';
const correctCode = '6107';

const doorScreen = document.getElementById('door-screen');
const lockScreen = document.getElementById('lock-screen');
const finalScreen = document.getElementById('final-screen');
const lockZone = document.getElementById('lock-zone');
const display = document.getElementById('display');
const digitButtons = document.querySelectorAll('.digit-button');
const decorButtons = document.querySelectorAll('.decor-button');
const backBtn = document.getElementById('back-btn');

function switchScreen(screenName) {
    doorScreen.classList.remove('active');
    doorScreen.classList.remove('blurred');
    lockScreen.classList.remove('active');
    finalScreen.classList.remove('active');
    
    if (screenName === 'door') {
        doorScreen.classList.add('active');
    } else if (screenName === 'lock') {
        doorScreen.classList.add('active');
        doorScreen.classList.add('blurred');
        lockScreen.classList.add('active');
        enteredCode = '';
        updateDisplay();
    } else if (screenName === 'final') {
        doorScreen.classList.add('active');
        doorScreen.classList.add('blurred');
        finalScreen.classList.add('active');
    }
    
    currentScreen = screenName;
}

lockZone.addEventListener('click', (e) => {
    e.stopPropagation();
    switchScreen('lock');
});

backBtn.addEventListener('click', () => {
    switchScreen('door');
});

digitButtons.forEach(button => {
    button.addEventListener('click', () => {
        const digit = button.getAttribute('data-digit');
        
        if (enteredCode.length < 4) {
            enteredCode += digit;
            updateDisplay();
        }
        
        if (enteredCode.length === 4) {
            setTimeout(checkCode, 200);
        }
    });
});

decorButtons.forEach(button => {
    button.addEventListener('click', () => {
        button.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
        setTimeout(() => {
            button.style.backgroundColor = 'transparent';
        }, 120);
    });
});

function updateDisplay() {
    let slots = [];
    for (let i = 0; i < 4; i++) {
        if (i < enteredCode.length) {
            slots.push(enteredCode[i]);
        } else {
            slots.push('\u00A0'); 
        }
    }
    display.textContent = slots.join('');
}

function checkCode() {
    if (enteredCode === correctCode) {
        display.style.color = '#00ff00';
        display.style.textShadow = '0 0 10px rgba(0, 255, 0, 0.8)';
        setTimeout(() => {
            switchScreen('final');
        }, 300);
    } else {
        const lockWrapper = document.querySelector('.lock-wrapper');
        lockWrapper.classList.add('shake');
        
        display.style.color = '#ff3333';
        display.style.textShadow = '0 0 10px rgba(255, 51, 51, 0.8)';
        
        setTimeout(() => {
            enteredCode = '';
            updateDisplay();
            display.style.color = '#ffffff';
            display.style.textShadow = 'none';
            lockWrapper.classList.remove('shake');
        }, 1000);
    }
}

lockScreen.addEventListener('click', (e) => {
    if (e.target === lockScreen) {
        switchScreen('door');
    }
});

document.addEventListener('DOMContentLoaded', () => {
    switchScreen('door');
});
