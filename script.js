function openSurprise() {

    const welcome = document.getElementById("welcome");
    const mainContent = document.getElementById("mainContent");

    welcome.style.transition = "opacity 0.8s ease";
    welcome.style.opacity = "0";

    setTimeout(() => {

        welcome.style.display = "none";

        mainContent.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        createHearts();

    }, 800);
}


function createHearts() {

    const decorations = [
        "💜",
        "💜",
        "✨",
        "🌸",
        "🐘"
    ];

    for (let i = 0; i < 30; i++) {

        const item = document.createElement("div");

        item.classList.add("floating-heart");

        item.innerHTML =
            decorations[
                Math.floor(Math.random() * decorations.length)
            ];

        item.style.left =
            Math.random() * 100 + "vw";

        item.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        item.style.fontSize =
            (16 + Math.random() * 22) + "px";

        document.body.appendChild(item);

        setTimeout(() => {

            item.remove();

        }, 7000);
    }
}