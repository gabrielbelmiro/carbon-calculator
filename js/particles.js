const canvas = document.getElementById("eco-particles");
const ctx = canvas.getContext("2d");

let leaves = [];
const numberOfLeaves = 45;

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

/* 🍃 Classe Leaf */
class Leaf {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * -canvas.height;
        this.size = Math.random() * 18 + 12;
        this.speedY = Math.random() * 1.2 + 0.6;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 2 - 1;
        this.opacity = Math.random() * 0.4 + 0.6;
        this.windOffset = Math.random() * 100;
        this.color = this.getRandomGreen();
    }

    getRandomGreen() {
        const greens = [
            "#16a34a",
            "#22c55e",
            "#15803d",
            "#4ade80",
            "#65a30d"
        ];
        return greens[Math.floor(Math.random() * greens.length)];
    }

    update(time) {
        // Movimento vertical
        this.y += this.speedY;

        // Movimento lateral com efeito vento suave
        this.x += Math.sin(time * 0.001 + this.windOffset) * 0.8 + this.speedX;

        // Rotação
        this.rotation += this.rotationSpeed;

        // Reset quando sair da tela
        if (this.y > canvas.height + 20) {
            this.reset();
            this.y = -20;
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.globalAlpha = this.opacity;

        ctx.fillStyle = this.color;

        ctx.beginPath();

        // 🍃 Formato orgânico assimétrico
        ctx.moveTo(0, -this.size / 2);
        ctx.quadraticCurveTo(
            this.size / 2,
            -this.size / 4,
            this.size / 3,
            this.size / 2
        );
        ctx.quadraticCurveTo(
            0,
            this.size,
            -this.size / 3,
            this.size / 2
        );
        ctx.quadraticCurveTo(
            -this.size / 2,
            -this.size / 4,
            0,
            -this.size / 2
        );

        ctx.fill();

        // Nervura central
        ctx.strokeStyle = "rgba(255,255,255,0.35)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -this.size / 2);
        ctx.lineTo(0, this.size);
        ctx.stroke();

        ctx.restore();
    }
}

/* Inicializa folhas */
function init() {
    leaves = [];
    for (let i = 0; i < numberOfLeaves; i++) {
        leaves.push(new Leaf());
    }
}

/* Loop de animação */
function animate(time = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    leaves.forEach(leaf => {
        leaf.update(time);
        leaf.draw();
    });

    requestAnimationFrame(animate);
}

init();
animate();
