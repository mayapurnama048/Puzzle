// The binary code is hidden here: 0100101101101111011101010111010001100001001000000101001101001001010011010010000001101001011101000111010100100000011001000110000101110010011010010010000001011010011101010111001001100001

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
