const starsContainer = document.getElementById("stars");

for (let i = 0; i < 65; i++){
    const star = document.createElement("span");

    star.className = "star";
    star.textContent = Math.random() > 0.5 ? "✦" : "·";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.fontSize = (Math.random() * 12 + 5) + "px";
    star.style.animationDelay = Math.random() * 4 + "s";
    star.style.animationDuration = (Math.random() * 3 + 2) + "s";

    starsContainer?.appendChild(star);
}
function showGift() {
    const gift = document.getElementById("gift");
    gift.style.display = "block";

    gift?.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
    
}
let opened = false;

function openLetter() {
    if (opened) return;

    opened = true;

    const envelope = document.getElementById("envelope");
    const message = document.getElementById("message");

    envelope.classList.add("open");

    setTimeout(() => {
        message.style.display = "block";

        message.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }, 1200);
}