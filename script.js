// The binary code is hidden here: 0100101101101111011101010111010001100001001000000101001101001001010011010010000001101001011101000111010100100000011001000110000101110010011010010010000001011010011101010111001001100001

const modal = document.getElementById('imageModal');
const submitButton = document.getElementById('submitButton');
const closeButton = document.getElementsByClassName('close-button')[0];
let pressTimer;

submitButton.addEventListener('click', checkCode);
submitButton.addEventListener('mousedown', () => {
    pressTimer = window.setTimeout(() => {
        modal.style.display = "block";
    }, 1000);
});
submitButton.addEventListener('mouseup', () => {
    clearTimeout(pressTimer);
});

closeButton.onclick = function() {
    modal.style.display = "none";
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

function checkCode() {
    const correctBinaryCode = "0100101101101111011101010111010001100001001000000101001101001001010011010010000001101001011101000111010100100000011001000110000101110010011010010010000001011010011101010111001001100001";
    const userInput = document.getElementById('binaryInput').value;
    const messageElement = document.getElementById('message');

    if (userInput === correctBinaryCode) {
        messageElement.textContent = "Kouta SIM itu dari Zura";
        messageElement.style.color = "#00ff00";
    } else {
        messageElement.textContent = "Incorrect code. Try again.";
        messageElement.style.color = "red";
    }
}
