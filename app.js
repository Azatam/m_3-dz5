const container = document.getElementById("otpContainer");

function getRandomDigit() {
    return Math.floor(Math.random() * 10);
}

for (let i = 0; i < 4; i++) {
    const div = document.createElement("div");
    div.classList.add("code-box");
    div.innerText = "0"; 
    container.appendChild(div);
}
function generateCode() {

    const boxes = document.querySelectorAll(".code-box");

    boxes.forEach(box => {
        box.innerText = getRandomDigit();
    });

}