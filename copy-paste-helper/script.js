const copyButton = document.getElementById('copyBtn');
const pasteButton = document.getElementById('pasteBtn');
const clearButton = document.getElementById('clearBtn');
const textBox = document.getElementById('inputText');
const message = document.getElementById('statusMessage');

if (localStorage.getItem('savedText')) {
    textBox.value = localStorage.getItem('savedText');
}

copyButton.addEventListener('click', function () {
    const textToCopy = textBox.value;
    if (textToCopy === '') {
        message.innerText = 'Nothing to copy!';
        return;
    }
    navigator.clipboard.writeText(textToCopy);
    message.innerText = 'Text copied!';
    setTimeout(function () {
        message.innerText = '';
    }, 2000);
});

pasteButton.addEventListener('click', function () {
    navigator.clipboard.readText().then(function (text) {
        textBox.value = text;
        localStorage.setItem('savedText', textBox.value);
        message.innerText = 'Text pasted!';
        setTimeout(function () {
            message.innerText = '';
        }, 2000);
    });
});

clearButton.addEventListener('click', function () {
    textBox.value = '';
    localStorage.removeItem('savedText');
    message.innerText = 'Cleared!';
    setTimeout(function () {
        message.innerText = '';
    }, 2000);
});

textBox.addEventListener('input', function () {
    localStorage.setItem('savedText', textBox.value);
});
