/*==================== SHOW SNOW ====================*/
let snowCanvas, snowCtx;
let snowParticles = [];
const maxSnowParticles = 100;

function initSnow() {
    // Create canvas
    snowCanvas = document.createElement('canvas');
    snowCanvas.style.position = 'fixed';
    snowCanvas.style.top = '0';
    snowCanvas.style.left = '0';
    snowCanvas.style.width = '100%';
    snowCanvas.style.height = '100%';
    snowCanvas.style.pointerEvents = 'none'; // Ensure clicks pass through
    snowCanvas.style.zIndex = '9999'; // High z-index to be on top
    document.body.appendChild(snowCanvas);

    snowCtx = snowCanvas.getContext('2d');
    
    // Set canvas size
    resizeSnowCanvas();
    window.addEventListener('resize', resizeSnowCanvas);

    // Create particles
    for (let i = 0; i < maxSnowParticles; i++) {
        snowParticles.push(createSnowParticle());
    }

    // Start animation
    animateSnow();
}

function resizeSnowCanvas() {
    snowCanvas.width = window.innerWidth;
    snowCanvas.height = window.innerHeight;
}

function createSnowParticle() {
    return {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 2 + 1, // Radius between 1 and 3
        density: Math.random() * maxSnowParticles,
        color: 'rgba(255, 255, 255, 0.8)',
        velocity: {
            x: (Math.random() - 0.5) * 1, // Horizontal drift
            y: Math.random() * 2 + 1      // Falling speed
        }
    };
}

function animateSnow() {
    snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);

    for (let i = 0; i < maxSnowParticles; i++) {
        let p = snowParticles[i];

        // Move particle
        p.y += p.velocity.y;
        p.x += p.velocity.x;

        // Reset if out of bounds
        if (p.y > snowCanvas.height) {
            p.y = 0;
            p.x = Math.random() * snowCanvas.width;
        }
        if (p.x > snowCanvas.width) {
            p.x = 0;
        } else if (p.x < 0) {
            p.x = snowCanvas.width;
        }

        // Draw particle
        snowCtx.beginPath();
        snowCtx.fillStyle = p.color;
        snowCtx.moveTo(p.x, p.y);
        snowCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2, true);
        snowCtx.fill();
    }

    requestAnimationFrame(animateSnow);
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initSnow);

