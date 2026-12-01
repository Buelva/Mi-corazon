
/* CONFIGURACIÓN */

let currentChapter = 1;

const totalChapters = 8;

const chapterNames = [
    "Una pequeña sorpresa",
    "Gracias por tanto",
    "Lo que has cambiado en mí",
    "También quiero pedirte perdón",
    "Mi promesa para ti",
    "Nuestra vida juntos",
    "Lo que nunca debes olvidar",
    "Solamente para ti"
];

/* NAVEGACIÓN */

function showChapter(number) {

    document.querySelectorAll(".chapter").forEach(chapter => {
        chapter.classList.remove("active");
    });

    const selected = document.getElementById("chapter" + number);

    if (!selected) return;

    selected.classList.add("active");

    currentChapter = number;

    document.getElementById("chapterName").textContent =
        chapterNames[number - 1];

    document.getElementById("chapterNumber").textContent =
        String(number).padStart(2, "0") +
        " / " +
        String(totalChapters).padStart(2, "0");

    document.getElementById("progress").style.width =
        (number / totalChapters * 100) + "%";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    createHearts(5);
}

/* SIGUIENTE */

function nextChapter() {

    if (currentChapter < totalChapters) {
        showChapter(currentChapter + 1);
    }
}

/* ANTERIOR */

function prevChapter() {

    if (currentChapter > 1) {
        showChapter(currentChapter - 1);
    }
}

/* REINICIAR */

function restart() {

    document.getElementById("finalMessage")
        .classList.remove("show");

    showChapter(1);
}

/* SORPRESA FINAL */

function openSurprise() {

    const message = document.getElementById("finalMessage");

    if (message.classList.contains("show")) {
        return;
    }

    message.classList.add("show");

    createHearts(45);

    setTimeout(() => {

        message.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 250);
}

/* CORAZONES DEL FONDO */

const heartContainer = document.getElementById("hearts");

function createBackgroundHearts() {

    for (let i = 0; i < 22; i++) {

        const heart = document.createElement("span");

        heart.className = "floating-heart";

        heart.textContent = [
            "♡", "♥", "💕", "✧"
        ][Math.floor(Math.random() * 4)];

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            (12 + Math.random() * 20) + "px";

        heart.style.animationDuration =
            (9 + Math.random() * 12) + "s";

        heart.style.animationDelay =
            (Math.random() * 15) + "s";

        heartContainer.appendChild(heart);
    }
}

createBackgroundHearts();

/* EXPLOSIÓN DE CORAZONES */

function createHearts(amount) {

    for (let i = 0; i < amount; i++) {

        const heart = document.createElement("span");

        heart.className = "click-heart";

        heart.textContent = [
            "💗", "💕", "💖", "♡"
        ][Math.floor(Math.random() * 4)];

        heart.style.left =
            (10 + Math.random() * 80) + "vw";

        heart.style.top =
            (30 + Math.random() * 60) + "vh";

        heart.style.fontSize =
            (15 + Math.random() * 20) + "px";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 1400);
    }
}

/* INTERACCIÓN */

document.addEventListener("click", function(event) {

    if (event.target.closest("button")) {
        createHearts(3);
    }

});

/* INICIO */

showChapter(1);
