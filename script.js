
const screens = document.querySelectorAll(".screen");

function showScreen(screenId) {

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    const nextScreen = document.getElementById(screenId);

    if (nextScreen) {
        nextScreen.classList.add("active");
        nextScreen.scrollTop = 0;
    }

}



// =====================================
// BACKGROUND MUSIC
// =====================================

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

let musicPlaying = false;

async function startMusic() {
    if (musicPlaying) return;

    try {
        await music.play();
        musicPlaying = true;
        musicButton.textContent = "♫ Music On";
    } catch (error) {
        console.log("Waiting for visitor interaction to start music.");
    }
}

// Try playing immediately when the website opens
window.addEventListener("load", startMusic);

// If the browser blocks autoplay, start on the first interaction
document.addEventListener("click", startMusic, { once: true });

// Music button controls
musicButton.addEventListener("click", async (event) => {
    event.stopPropagation();

    if (musicPlaying) {
        music.pause();
        musicPlaying = false;
        musicButton.textContent = "♫ Music Off";
    } else {
        await startMusic();
    }
});

// =====================================
// GOLDEN NEW YEAR FIREWORKS
// =====================================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];
let fireworks = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

class Firework {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;

        this.targetY = Math.random() * canvas.height * 0.5 + 60;

        this.speed = 4 + Math.random() * 3;
        this.exploded = false;

        this.hue = 38 + Math.random() * 15;
    }

    update() {
        this.y -= this.speed;

        if (this.y <= this.targetY) {
            this.exploded = true;
            this.explode();
        }
    }

    explode() {
        const particleCount = 75;

        for (let i = 0; i < particleCount; i++) {
            const angle = (Math.PI * 2 * i) / particleCount;
            const velocity = Math.random() * 4 + 1;

            particles.push(
                new Particle(
                    this.x,
                    this.y,
                    Math.cos(angle) * velocity,
                    Math.sin(angle) * velocity,
                    this.hue
                )
            );
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#f4d58d";
        ctx.fill();
    }
}

class Particle {
    constructor(x, y, vx, vy, hue) {
        this.x = x;
        this.y = y;

        this.vx = vx;
        this.vy = vy;

        this.alpha = 1;
        this.friction = 0.98;
        this.gravity = 0.035;

        this.hue = hue;
        this.size = Math.random() * 2.5 + 1;
    }

    update() {
        this.vx *= this.friction;
        this.vy *= this.friction;

        this.vy += this.gravity;

        this.x += this.vx;
        this.y += this.vy;

        this.alpha -= 0.009;
    }

    draw() {
        ctx.save();

        ctx.globalAlpha = Math.max(0, this.alpha);

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `hsl(${this.hue}, 90%, 65%)`;

        ctx.shadowBlur = 12;
        ctx.shadowColor = "#e9bd68";

        ctx.fill();

        ctx.restore();
    }
}

function animateFireworks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (Math.random() < 0.045) {
        fireworks.push(new Firework());
    }

    fireworks.forEach((firework, index) => {
        firework.update();
        firework.draw();

        if (firework.exploded) {
            fireworks.splice(index, 1);
        }
    });

    particles.forEach((particle, index) => {
        particle.update();
        particle.draw();

        if (particle.alpha <= 0) {
            particles.splice(index, 1);
        }
    });

    requestAnimationFrame(animateFireworks);
}

animateFireworks();


// =====================================
// GOLDEN SPARK PARTICLES
// =====================================

const sparkCanvas = document.getElementById("sparks");
const sparkCtx = sparkCanvas.getContext("2d");

let sparks = [];

function resizeSparks() {
    sparkCanvas.width = window.innerWidth;
    sparkCanvas.height = window.innerHeight;
}

resizeSparks();

window.addEventListener("resize", resizeSparks);

class Spark {
    constructor() {
        this.x = Math.random() * sparkCanvas.width;
        this.y = sparkCanvas.height * 0.35 +
            Math.random() * sparkCanvas.height * 0.4;

        this.vx = (Math.random() - 0.5) * 4;
        this.vy = (Math.random() - 0.5) * 4;

        this.life = 1;
        this.size = Math.random() * 2.5 + 1;

        this.color = Math.random() > 0.5
            ? "#ffe8a3"
            : "#d6ad60";
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        this.vy += 0.015;
        this.life -= 0.015;
    }

    draw() {
        sparkCtx.save();

        sparkCtx.globalAlpha = Math.max(0, this.life);

        sparkCtx.shadowBlur = 15;
        sparkCtx.shadowColor = this.color;

        sparkCtx.fillStyle = this.color;

        sparkCtx.beginPath();

        sparkCtx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        sparkCtx.fill();

        sparkCtx.restore();
    }
}

function animateSparks() {
    sparkCtx.clearRect(
        0,
        0,
        sparkCanvas.width,
        sparkCanvas.height
    );

    if (Math.random() < 0.45) {
        sparks.push(new Spark());
    }

    sparks.forEach((spark, index) => {
        spark.update();
        spark.draw();

        if (spark.life <= 0) {
            sparks.splice(index, 1);
        }
    });

    requestAnimationFrame(animateSparks);
}

animateSparks();
