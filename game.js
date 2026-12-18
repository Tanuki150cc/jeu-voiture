const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score-val");
const restartBtn = document.getElementById("restartBtn");

let score = 0;
let gameOver = false;
let gameSpeed = 4.5;
let roadOffset = 0; // Pour animer le défilement de la piste

let player = {
    x: 180,
    y: 500,
    width: 40,
    height: 70,
    color: "#ff1801",
    speed: 6
};

let obstacles = [];
let keys = {};

// Écouteurs de clavier
window.addEventListener("keydown", (e) => keys[e.key] = true);
window.addEventListener("keyup", (e) => keys[e.key] = false);

function spawnObstacle() {
    // Plus le score augmente, plus on fait apparaitre d'obstacles fréquemment
    let spawnRate = 0.02 + (score / 2000); 
    if (Math.random() < Math.min(spawnRate, 0.06)) {
        let obsX = Math.random() * (canvas.width - 40);
        obstacles.push({ 
            x: obsX, 
            y: -70, 
            width: 40, 
            height: 70, 
            color: "#0055ff" 
        });
    }
}

function update() {
    if (gameOver) return;

    // Déplacements du joueur
    if (keys["ArrowLeft"] && player.x > 0) {
        player.x -= player.speed;
    }
    if (keys["ArrowRight"] && player.x < canvas.width - player.width) {
        player.x += player.speed;
    }

    // Animation de la route (défilement basé sur la vitesse)
    roadOffset = (roadOffset + gameSpeed) % 40;

    spawnObstacle();

    // Mise à jour des obstacles
    for (let i = obstacles.length - 1; i >= 0; i--) {
        obstacles[i].y += gameSpeed;

        // Détection des collisions (AABB)
        if (
            player.x < obstacles[i].x + obstacles[i].width &&
            player.x + player.width > obstacles[i].x &&
            player.y < obstacles[i].y + obstacles[i].height &&
            player.y + player.height > obstacles[i].y
        ) {
            gameOver = true;
            restartBtn.style.display = "inline-block";
        }

        // Suppression des obstacles hors écran et ajout de score
        if (obstacles[i].y > canvas.height) {
            obstacles.splice(i, 1);
            score += 10;
            scoreEl.textContent = score;

            // Augmente progressivement la vitesse du jeu tous les 100 points
            if (score % 100 === 0) {
                gameSpeed += 0.5;
            }
        }
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dessin de la piste (lignes centrales animées)
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.setLineDash([20, 20]);
    ctx.lineDashOffset = -roadOffset; // Fait défiler les tirets vers le bas
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();
    ctx.setLineDash([]); // Reset line dash

    // Dessin de la F1 du joueur
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
    // Aileron avant
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(player.x + 5, player.y, player.width - 10, 6);
    // Cockpit
    ctx.fillStyle = "#111111";
    ctx.fillRect(player.x + 12, player.y + 25, 16, 20);

    // Dessin des voitures adverses
    for (let obs of obstacles) {
        ctx.fillStyle = obs.color;
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
        // Aileron adverse
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(obs.x + 5, obs.y + obs.height - 6, obs.width - 10, 6);
    }

    // Écran de Game Over
    if (gameOver) {
        ctx.fillStyle = "rgba(0, 0, 0, 0.8)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 28px Arial";
        ctx.textAlign = "center";
        ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2 - 15);
        ctx.font = "14px Arial";
        ctx.fillStyle = "#aaaaaa";
        ctx.fillText("Score final : " + score, canvas.width / 2, canvas.height / 2 + 15);
    }
}

function loop() {
    update();
    draw();
    if (!gameOver) {
        requestAnimationFrame(loop);
    }
}

function restartGame() {
    score = 0;
    scoreEl.textContent = score;
    gameOver = false;
    gameSpeed = 4.5;
    obstacles = [];
    player.x = 180;
    restartBtn.style.display = "none";
    loop();
}

loop();