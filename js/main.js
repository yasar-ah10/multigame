// DOM Elements
const navbar = document.getElementById('navbar');
const paymentModal = document.getElementById('payment-modal');
const checkoutBtn = document.getElementById('checkout-btn');
const gameRunnerModal = document.getElementById('game-runner-modal');
const gameRunnerContainer = document.getElementById('game-runner-container');

// --- Convex Setup (Template) ---
const convex = new ConvexClient('https://exciting-turtle-275.convex.cloud'); // Check your dashboard for correct URL

// Mock Game Data
const games = [
    { id: 'subway-run', title: 'Subway Run', genre: 'Action', rating: 4.8, plays: '2.5M', isPremium: false, image: 'linear-gradient(45deg, #FF416C, #FF4B2B)' },
    { id: 'market-boss', title: 'Market Boss', genre: 'Simulation', rating: 4.6, plays: '800K', isPremium: false, image: 'linear-gradient(45deg, #F37335, #FDC830)' },
    { id: 'stick-fighter', title: 'Stick Fighter', genre: 'Fighting', rating: 4.5, plays: '1.2M', isPremium: false, image: 'linear-gradient(45deg, #8E2DE2, #4A00E0)' },
    { id: 'retro-bowl-pro', title: 'Retro Bowl Pro', genre: 'Sports', rating: 4.9, plays: '3M', isPremium: true, image: 'linear-gradient(45deg, #00b09b, #96c93d)' },
    { id: 'teacher-prank', title: 'Teacher Prank', genre: '3D', rating: 4.2, plays: '500K', isPremium: true, image: 'linear-gradient(45deg, #833ab4, #fd1d1d)' },
    { id: 'drift-king', title: 'Drift King', genre: 'Racing', rating: 4.4, plays: '900K', isPremium: false, image: 'linear-gradient(45deg, #DD2476, #FF512F)' },
    { id: 'moto-extreme', title: 'Moto Extreme', genre: 'Racing', rating: 4.7, plays: '1.8M', isPremium: false, image: 'linear-gradient(45deg, #1fa2ff, #12d8fa, #a6ffcb)' },
    { id: 'temple-dash', title: 'Temple Dash', genre: 'Action', rating: 4.5, plays: '5M', isPremium: true, image: 'linear-gradient(45deg, #16222A, #3A6073)' },
    { id: 'candy-match', title: 'Candy Match', genre: 'Puzzle', rating: 4.3, plays: '1.5M', isPremium: false, image: 'linear-gradient(45deg, #ff9a9e, #fecfef)' },
    { id: 'bubble-shooter', title: 'Bubble Shooter', genre: 'Puzzle', rating: 4.1, plays: '900K', isPremium: false, image: 'linear-gradient(45deg, #a18cd1, #fbc2eb)' },
    { id: 'stack-tower', title: 'Stack Tower', genre: 'Skill', rating: 4.0, plays: '600K', isPremium: false, image: 'linear-gradient(45deg, #84fab0, #8fd3f4)' },
    { id: 'helix-jump', title: 'Helix Jump', genre: 'Skill', rating: 4.6, plays: '3M', isPremium: false, image: 'linear-gradient(45deg, #fccb90, #d57eeb)' },
    { id: 'zombie-defense', title: 'Zombie Defense', genre: 'Strategy', rating: 4.7, plays: '800K', isPremium: true, image: 'linear-gradient(45deg, #e96443, #904e95)' },
    { id: 'chess-master', title: 'Chess Master', genre: 'Strategy', rating: 4.5, plays: '200K', isPremium: false, image: 'linear-gradient(45deg, #2C3E50, #4CA1AF)' },
    { id: 'solitaire-pro', title: 'Solitaire Pro', genre: 'Card', rating: 4.2, plays: '500K', isPremium: false, image: 'linear-gradient(45deg, #141E30, #243B55)' },
    { id: 'poker-night', title: 'Poker Night', genre: 'Card', rating: 4.4, plays: '300K', isPremium: true, image: 'linear-gradient(45deg, #DA22FF, #9733EE)' },
    { id: 'sniper-elite', title: 'Sniper Elite', genre: 'Shooting', rating: 4.8, plays: '1M', isPremium: true, image: 'linear-gradient(45deg, #0cebeb, #20e3b2, #29ffc6)' },
    { id: 'tank-wars', title: 'Tank Wars', genre: 'Action', rating: 4.3, plays: '700K', isPremium: false, image: 'linear-gradient(45deg, #CB356B, #BD3F32)' },
    { id: 'farm-simulator', title: 'Farm Simulator', genre: 'Simulation', rating: 4.5, plays: '600K', isPremium: false, image: 'linear-gradient(45deg, #56ab2f, #a8e063)' },
    { id: 'city-builder', title: 'City Builder', genre: 'Simulation', rating: 4.4, plays: '400K', isPremium: true, image: 'linear-gradient(45deg, #3a7bd5, #3a6073)' }
];

// --- UI Interaction ---

// Scroll Effect (Throttled)
let isScrolling = false;
window.addEventListener('scroll', () => {
    if (!isScrolling) {
        window.requestAnimationFrame(() => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            isScrolling = false;
        });
        isScrolling = true;
    }
});

// --- Stats & Filters ---
let currentFilter = 'All';

function renderFilters() {
    const categories = ['All', ...new Set(games.map(g => g.genre))];
    const container = document.getElementById('filters');
    container.innerHTML = '';

    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = `filter-btn ${cat === currentFilter ? 'active' : ''}`;
        btn.textContent = cat;
        btn.onclick = () => {
            currentFilter = cat;
            renderFilters();
            renderGames();
        };
        container.appendChild(btn);
    });
}

// Render Games (Optimized DOM updates)
function renderGames() {
    const container = document.getElementById('games-container');
    container.innerHTML = '';

    const filteredGames = currentFilter === 'All'
        ? games
        : games.filter(g => g.genre === currentFilter);

    if (filteredGames.length === 0) {
        container.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">No games found in this category.</div>';
        return;
    }

    const fragment = document.createDocumentFragment();
    filteredGames.forEach(game => {
        const card = document.createElement('div');
        card.className = 'game-card'; // content-visibility handled in CSS

        const btnClass = game.isPremium ? 'btn-glass' : 'btn-primary';
        const action = game.isPremium ? `checkPremium('${game.id}', '${game.title}')` : `playGame('${game.id}', '${game.title}')`;
        const tag = game.isPremium ? '<div class="premium-badge">PREMIUM</div>' : '';

        card.innerHTML = `
            <div class="card-inner" onclick="${action}">
                ${tag}
                <div class="game-thumb" style="background: ${game.image}">
                    <div class="play-icon-overlay">▶</div>
                </div>
                <div class="game-info-compact">
                    <h3>${game.title}</h3>
                    <div class="game-meta-compact">
                        <span>${game.genre}</span>
                        <span class="rating">★ ${game.rating}</span>
                    </div>
                </div>
            </div>
        `;
        fragment.appendChild(card);
    });
    container.appendChild(fragment);
}

// --- GAME ENGINES (Web Canvas) ---

let activeGameInterval = null;

function stopActiveGame() {
    if (activeGameInterval) cancelAnimationFrame(activeGameInterval);
    activeGameInterval = null;
    const canvas = document.querySelector('canvas');
    if (canvas) canvas.remove();
}

function startGameEngine(type, container) {
    stopActiveGame();
    container.innerHTML = ''; // Request clear

    // Create Canvas
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 400;
    canvas.style.background = '#1a1a2e';
    canvas.style.borderRadius = '8px';
    canvas.style.maxWidth = '100%';
    canvas.style.border = '2px solid #333';
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');

    // Engine Selector
    if (type === 'runner') startRunnerGame(ctx, canvas);
    else startShooterGame(ctx, canvas);
}

// --- ENGINE 1: BLOC RUNNER ---
function startRunnerGame(ctx, canvas) {
    let player = { x: 50, y: 300, w: 30, h: 30, dy: 0, jump: -12, grounded: true };
    let obstacles = [];
    let frame = 0;
    let score = 0;
    let gravity = 0.6;
    let speed = 5;
    let gameOver = false;

    function reset() {
        player.y = 300; player.dy = 0; obstacles = []; frame = 0; score = 0; gameOver = false; speed = 5;
    }

    // Input
    function jump() {
        if (player.grounded) {
            player.dy = player.jump;
            player.grounded = false;
        }
    }
    window.addEventListener('keydown', (e) => { if (e.code === 'Space') jump(); });
    canvas.addEventListener('click', jump);

    function update() {
        if (gameOver) {
            ctx.fillStyle = 'rgba(0,0,0,0.7)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = 'white';
            ctx.font = '30px Arial';
            ctx.fillText('Game Over! Score: ' + score, 260, 200);
            ctx.font = '20px Arial';
            ctx.fillText('Click to Restart', 320, 240);
            canvas.onclick = () => { canvas.onclick = jump; reset(); loop(); };
            return;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear

        // Ground
        ctx.fillStyle = '#444';
        ctx.fillRect(0, 330, canvas.width, 70);

        // Player
        player.dy += gravity;
        player.y += player.dy;
        if (player.y > 300) { player.y = 300; player.grounded = true; player.dy = 0; }

        ctx.fillStyle = '#00ffcc'; // Neon Cyan Player
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#00ffcc';
        ctx.fillRect(player.x, player.y, player.w, player.h);
        ctx.shadowBlur = 0;

        // Obstacles
        if (frame % 90 === 0) {
            obstacles.push({ x: canvas.width, w: 30, h: 30 + Math.random() * 50 });
            speed += 0.1;
        }

        obstacles.forEach((obs, index) => {
            obs.x -= speed;
            ctx.fillStyle = '#ff0055'; // Neon Red Obstacle
            ctx.fillRect(obs.x, 330 - obs.h, obs.w, obs.h);

            // Collision
            if (player.x < obs.x + obs.w && player.x + player.w > obs.x &&
                player.y < 330 && player.y + player.h > 330 - obs.h) {
                gameOver = true;
            }

            if (obs.x + obs.w < 0) {
                obstacles.splice(index, 1);
                score++;
            }
        });

        // Score
        ctx.fillStyle = 'white';
        ctx.font = '20px sans-serif';
        ctx.fillText('Score: ' + score, 20, 30);

        frame++;
        activeGameInterval = requestAnimationFrame(update);
    }
    loop = update;
    loop();
}

// --- ENGINE 2: SPACE SHOOTER ---
function startShooterGame(ctx, canvas) {
    let player = { x: 375, y: 350, w: 50, h: 30 };
    let bullets = [];
    let enemies = [];
    let frame = 0;
    let score = 0;
    let keys = {};

    window.onkeydown = (e) => keys[e.code] = true;
    window.onkeyup = (e) => keys[e.code] = false;

    function loop() {
        if (!activeGameInterval && frame > 0) return; // Stopped

        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Player Movement
        if (keys['ArrowLeft'] && player.x > 0) player.x -= 5;
        if (keys['ArrowRight'] && player.x < canvas.width - player.w) player.x += 5;
        if (keys['Space'] && frame % 10 === 0) bullets.push({ x: player.x + 22, y: player.y, dy: -7 });

        // Draw Player
        ctx.fillStyle = '#50c878';
        ctx.beginPath();
        ctx.moveTo(player.x + 25, player.y);
        ctx.lineTo(player.x, player.y + 30);
        ctx.lineTo(player.x + 50, player.y + 30);
        ctx.fill();

        // Enemies
        if (frame % 40 === 0) {
            enemies.push({ x: Math.random() * (canvas.width - 30), y: -30, dy: 2 + frame / 1000 });
        }

        enemies.forEach((en, i) => {
            en.y += en.dy;
            ctx.fillStyle = 'red';
            ctx.fillRect(en.x, en.y, 30, 30);

            if (en.y > canvas.height) {
                enemies.splice(i, 1); // Missed one
            }
        });

        // Bullets
        bullets.forEach((b, i) => {
            b.y += b.dy;
            ctx.fillStyle = 'yellow';
            ctx.fillRect(b.x, b.y, 6, 12);

            // Hit Check
            enemies.forEach((en, j) => {
                if (b.x > en.x && b.x < en.x + 30 && b.y < en.y + 30 && b.y > en.y) {
                    enemies.splice(j, 1);
                    bullets.splice(i, 1);
                    score += 10;
                }
            });

            if (b.y < 0) bullets.splice(i, 1);
        });

        ctx.fillStyle = 'white';
        ctx.fillText('Score: ' + score, 20, 30);

        frame++;
        activeGameInterval = requestAnimationFrame(loop);
    }
    loop();
}


// --- Game Actions ---
window.playGame = (gameId, gameTitle) => {
    // Open mocked game environment
    gameRunnerModal.classList.add('active');

    // Choose engine based on genre string hash or random
    const engineType = (gameTitle.length % 2 === 0) ? 'runner' : 'shooter';

    gameRunnerContainer.innerHTML = `
        <div style="text-align: center; color: white;">
            <h2>${gameTitle}</h2>
            <p style="margin-bottom: 1rem; color: #ccc;">Controls: Arrows to Move, Space to Jump/Shoot</p>
            <div id="canvas-wrapper"></div>
            <button class="btn-glass" onclick="closeGameRunner()" style="margin-top: 1rem;">Exit Game</button>
        </div>
    `;

    // Slight delay to ensure DOM exists
    setTimeout(() => {
        startGameEngine(engineType, document.getElementById('canvas-wrapper'));
    }, 100);
};

window.closeGameRunner = () => {
    gameRunnerModal.classList.remove('active');
    stopActiveGame();
};

window.checkPremium = (gameId, gameTitle) => {
    if (user.isMember) {
        playGame(gameId, gameTitle); // Skip paywall for members
    } else {
        paymentModal.classList.add('active');
        if (checkoutBtn) {
            checkoutBtn.dataset.gameId = gameId;
            checkoutBtn.dataset.gameTitle = gameTitle;
        }
    }
};

window.closeModal = () => {
    if (paymentModal) paymentModal.classList.remove('active');
};

// --- Stripe Payment (Mock/Template) ---
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', async () => {
        const gameId = checkoutBtn.dataset.gameId;
        const gameTitle = checkoutBtn.dataset.gameTitle;

        checkoutBtn.innerHTML = 'Processing...';
        checkoutBtn.disabled = true;

        setTimeout(() => {
            alert('Payment successful! (Mock)\nUnlocked: ' + gameTitle);
            paymentModal.classList.remove('active');
            checkoutBtn.innerHTML = 'Pay with Stripe';
            checkoutBtn.disabled = false;

            // Auto Play after purchase
            playGame(gameId, gameTitle);
        }, 1500);
    });
}

// --- User System & Store ---
let user = {
    isLoggedIn: false,
    balance: 500,
    isMember: false,
    inventory: []
};

const storeItems = [
    { id: 'elite-pass', type: 'membership', name: 'Elite Operator Pass', price: 14.99, icon: '🎖️', value: 0, description: 'Double XP, Monthly 1000 Coins, Elite Badge, Exclusive "Ghost" Skin.' },
    { id: '1000-coins', type: 'currency', name: '1000 Coins', price: 9.99, icon: '💰', value: 1000 },
    { id: '5000-coins', type: 'currency', name: '5000 Coins', price: 39.99, icon: '💰', value: 5000 },
    { id: 'skin-neon', type: 'skin', name: 'Neon Ops Skin', price: 2000, icon: '🧥' },
    { id: 'skin-stealth', type: 'skin', name: 'Stealth Camo', price: 1500, icon: '🧥' },
    { id: 'avatar-ghost', type: 'avatar', name: 'Ghost Avatar', price: 800, icon: '💀' },
    { id: 'avatar-skull', type: 'avatar', name: 'Golden Skull', price: 5000, icon: '💀' }
];

window.toggleAuth = async () => {
    if (user.isLoggedIn) {
        user = { isLoggedIn: false, balance: 0, isMember: false, inventory: [] };
        updateNav();
    } else {
        const email = prompt("Enter your email to sign in:");
        if (!email) return;
        const name = prompt("Enter your display name:", "Player 1");

        try {
            const userData = await convex.mutation("users:login", { email, name: name || "Player" });
            user = {
                isLoggedIn: true,
                id: userData._id,
                balance: userData.balance,
                isMember: userData.isMember,
                inventory: userData.inventory,
                name: userData.name
            };
            updateNav();
        } catch (err) {
            console.error(err);
            alert("Login failed. Check console.");
        }
    }
};

function updateNav() {
    const authBtn = document.getElementById('login-btn');
    const userSection = document.getElementById('user-section');
    const userBalance = document.getElementById('user-balance');
    const authLi = document.getElementById('auth-btn-li');
    const userProfile = document.getElementById('user-profile');

    if (user.isLoggedIn) {
        if (authLi) authLi.style.display = 'none';
        if (userSection) userSection.style.display = 'flex';
        if (userBalance) userBalance.innerText = user.balance;

        if (user.isMember) {
            if (userProfile) userProfile.innerHTML = `<span style="color: #ffd700; text-shadow: 0 0 10px #ffd700;">[ELITE]</span> ${user.name || 'USER'}`;
        } else {
            if (userProfile) userProfile.innerText = user.name || 'USER';
        }
    } else {
        if (authLi) authLi.style.display = 'block';
        if (userSection) userSection.style.display = 'none';
        if (authBtn) authBtn.innerText = 'Sign In';
    }
}

const storeModal = document.getElementById('store-modal');
const storeGrid = document.getElementById('store-grid');

window.openStore = (filter = 'featured') => {
    if (storeModal) storeModal.classList.add('active');
    filterStore(filter);
};

window.closeStore = () => {
    if (storeModal) storeModal.classList.remove('active');
};

window.filterStore = (filter) => {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.innerText.toLowerCase() === filter) btn.classList.add('active');
    });

    if (storeGrid) {
        storeGrid.innerHTML = '';
        let items = [];
        if (filter === 'featured') {
            items = storeItems.filter(i => i.type === 'membership' || i.price > 1000 || i.type === 'currency');
        } else {
            items = storeItems.filter(i => i.type === filter || (filter === 'currency' && i.type === 'currency'));
        }

        items.forEach(item => {
            const itemEl = document.createElement('div');
            itemEl.className = 'store-item';
            if (item.type === 'membership') {
                itemEl.style.borderColor = '#ffd700';
                itemEl.style.padding = '1.5rem';
                itemEl.style.background = 'linear-gradient(135deg, rgba(255, 215, 0, 0.1), transparent)';
                itemEl.style.gridColumn = '1 / -1';
            }

            const isRealMoney = item.type === 'currency' || item.type === 'membership';
            const costDisplay = isRealMoney ? `$${item.price}` : `🪙 ${item.price}`;
            let btnText = isRealMoney ? 'Buy' : 'Purchase';
            const action = `buyItem('${item.id}')`;

            if (item.type === 'membership' && user.isMember) {
                btnText = 'OWNED';
            } else if (user.inventory.includes(item.id)) {
                btnText = 'OWNED';
            }

            itemEl.innerHTML = `
                <div class="item-icon">${item.icon}</div>
                <div style="font-weight: bold; color: white; font-size: ${item.type === 'membership' ? '1.5rem' : '1rem'}">${item.name}</div>
                ${item.description ? `<div style="font-size: 0.8rem; color: var(--text-muted); margin: 0.5rem 0;">${item.description}</div>` : ''}
                <div class="item-price">${costDisplay}</div>
                <button class="btn-primary" 
                    style="margin-top: 0.5rem; width: 100%; font-size: 0.8rem;" 
                    onclick="${action}"
                    ${btnText === 'OWNED' ? 'disabled' : ''}>
                    ${btnText}
                </button>
            `;
            storeGrid.appendChild(itemEl);
        });
    }
};

window.buyItem = async (itemId) => {
    if (!user.isLoggedIn) {
        alert("Please sign in to make purchases.");
        return;
    }

    const item = storeItems.find(i => i.id === itemId);

    if (item.type === 'membership') {
        if (confirm(`Upgrade to Elite Status for $${item.price}?`)) {
            // In a real app, process Stripe here.
            try {
                // Simulate success then update DB
                await convex.mutation("users:upgradeMembership", { userId: user.id, cost: 0 }); // Cost 0 for logic if real money handled outside
                user.isMember = true;
                user.balance += 1000;
                alert('Welcome to the Elite. +1000 Coins.');
                updateNav();
                filterStore('membership');
            } catch (e) {
                alert("Transaction failed: " + e.message);
            }
        }
        return;
    }

    if (item.type === 'currency') {
        alert(`Redirecting to Stripe for ${item.name}...`);
        setTimeout(async () => {
            // Mock success
            try {
                await convex.mutation("users:updateBalance", { userId: user.id, amount: item.value });
                user.balance += item.value;
                alert(`Payment Successful! Added ${item.value} Coins.`);
                updateNav();
            } catch (e) { alert(e.message); }
        }, 1000);
        return;
    }

    // Virtual Items
    if (user.balance >= item.price) {
        try {
            await convex.mutation("users:purchaseItem", {
                userId: user.id,
                itemId: item.id,
                cost: item.price,
                type: item.type
            });
            user.balance -= item.price;
            user.inventory.push(itemId);
            alert(`Purchased ${item.name}!`);
            updateNav();
            filterStore('skins');
        } catch (e) {
            alert("Purchase failed: " + e.message);
        }
    } else {
        alert("Insufficient Funds!");
        filterStore('currency');
    }
};

document.addEventListener('DOMContentLoaded', () => {
    renderFilters();
    renderGames();
    updateNav();
});
