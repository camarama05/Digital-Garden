const modeBtn = document.querySelector('#modeBtn');

let Dark=false;

modeBtn.addEventListener('click', () => {
    Dark = !Dark;

    if(Dark){
        document.body.style.background = "#111";
        modeBtn.textContent = "Light mode";
    } else {
        document.body.style.background = "#FFFFFF";
        modeBtn.textContent = "Dark mode";
    }
});

// ================Feb 25th================= (command + /)

// document.querySelectorAll(".panel").forEach((img) => {
//     img.onclick = () => window.open(img.dataset.link, "_blank");
// }); This was from our previous Z-space web activity. To create onClick new window tab pop-up. We are reusing this code at the bottom for message pop-up.

const world = document.getElementById("world");

let dragging = false;
let lastX = 0, lastY = 0;
let rx = -10, ry = 20;

world.style.setProperty("--rx", rx + "deg");
world.style.setProperty("--ry", ry + "deg");

window.onmousedown = (e) => {dragging = true; lastX = e.clientX; lastY = e.clientY; };
window.onmouseup = () => {dragging = false; };

window.onmousemove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;

    ry += dx * 0.3;
    rx -= dy * 0.3;

    world.style.setProperty("--rx", rx + "deg");
    world.style.setProperty("--ry", ry + "deg");
};

//pop up
// card.addEventListener("click", function(){
//     popupTitle.textContent = post.title;
//     popupBody.textContent = post.body;
//     popup.classList.remove("hidden");
// });
// }

// closePopup.addEventListener("click", function(){
//     popup.classList.add("hidden");
// }); This is our Grid card view pop-up code! We will mix this to img pop-up

document.querySelectorAll(".panel").forEach((img, index) => {
    img.addEventListener("click", () => {
        const post = posts[index];

        popupTitle.textContent = post.title;
        popupBody.textContent = post.body;
        popup.classList.remove("hidden");
    });
});

closePopup.addEventListener("click", function(){
    popup.classList.add("hidden");
});