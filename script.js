const input = document.getElementById('text-input');
const button = document.getElementById('generate-btn');
const qrImage = document.getElementById('qr-image');

button.addEventListener('click', () => {
    const text = input.value.trim();
    if(text === "") {
        alert("Please enter some text or URL!");
        return;
    }

    // Using free API to generate QR code
    const apiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(text)}`;
    qrImage.src = apiUrl;
});
