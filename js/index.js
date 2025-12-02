"use strict"

const qrdownload = document.getElementById("download");
const qrdbtn = document.getElementById("button-generate");
const qrdtext = document.getElementById("text-input");
const imageqr = document.getElementById("qr");
const link = document.createElement("a");

qrdbtn.addEventListener("click", initQRCode);

function lerinput(){
    return qrdtext.value; 
}

function initQRCode(){
    try {
        const text = lerinput();

        if (!text.trim()) {
            throw new Error("Digite algum texto para gerar o QR Code.");
        }

        const qr = new QRious({
            element: imageqr,
            value: text,
            size: 200
        });
    
    } catch (error) {
        alert(error.message);
    }
}

qrdownload.addEventListener("click", downloadimage);

function downloadimage() {
    link.href = imageqr.toDataURL("image/png");
    link.download = "qrcode.png";  
    link.click();
}