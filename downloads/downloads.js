// Prefer the latest signed GitHub release once one has been published.
fetch('https://api.github.com/repos/bzloh2/Window-Smusher/releases/latest')
    .then(response => response.ok ? response.json() : null)
    .then(release => {
        const asset = release?.assets?.find(item => item.name === 'Window-Smusher-macOS-universal.dmg');
        if (!asset) return;
        document.querySelector('.download-button').href =
            'https://github.com/bzloh2/Window-Smusher/releases/latest/download/Window-Smusher-macOS-universal.dmg';
        document.querySelector('.download-note').textContent = 'Requires macOS 13 or later.';
    })
    .catch(() => {});

const siteNav = document.getElementById('site-nav');
window.addEventListener('scroll', () => {
    siteNav.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

const demoStage = document.getElementById('window-smush-demo');
const demoWindow = demoStage.querySelector('.demo-window');
const demoWindowBar = demoStage.querySelector('.demo-window-bar');
const demoTry = demoStage.querySelector('.demo-try');
const demoLabel = demoStage.querySelector('.demo-screen-label');
const demoRetry = demoStage.querySelector('.demo-retry');
let drag = null;
let idleTimer = null;
let promptTimer = null;
let transitionTimer = null;
let completed = false;

const clearIdlePrompt = (keepPrompt = false) => {
    window.clearTimeout(idleTimer);
    window.clearTimeout(promptTimer);
    window.clearTimeout(transitionTimer);
    idleTimer = null;
    promptTimer = null;
    transitionTimer = null;
    if (!keepPrompt) demoRetry.hidden = true;
    demoStage.classList.remove('is-returning');
};

const returnToAnimation = () => {
    clearIdlePrompt(true);
    demoStage.classList.add('is-returning');
    transitionTimer = window.setTimeout(resetDemo, 260);
};

const scheduleIdlePrompt = () => {
    clearIdlePrompt();
    if (!demoStage.classList.contains('is-interactive') || drag) return;

    if (completed) {
        promptTimer = window.setTimeout(() => {
            demoRetry.hidden = false;
            promptTimer = null;
        }, 1000);
    }
    idleTimer = window.setTimeout(returnToAnimation, 2500);
};

const startTrial = () => {
    clearIdlePrompt();
    completed = false;
    demoStage.classList.remove('is-playing', 'is-dragging');
    demoStage.classList.add('is-interactive');
    demoWindow.style.left = '8%';
    demoWindow.style.width = '70%';
    demoLabel.textContent = 'Drag the title bar to the right edge';
    demoTry.hidden = true;
    demoWindowBar.tabIndex = 0;
    demoWindowBar.focus({ preventScroll: true });
    scheduleIdlePrompt();
};

const resetDemo = () => {
    clearIdlePrompt();
    if (drag && demoWindowBar.hasPointerCapture(drag.pointerId)) {
        demoWindowBar.releasePointerCapture(drag.pointerId);
    }
    drag = null;
    completed = false;
    demoStage.classList.remove('is-interactive', 'is-dragging', 'is-playing');
    demoWindow.style.removeProperty('left');
    demoWindow.style.removeProperty('width');
    demoLabel.textContent = 'Dragging to the right edge';
    demoTry.hidden = false;
    demoWindowBar.tabIndex = -1;
    void demoStage.offsetWidth;
    demoStage.classList.add('is-playing');
};

demoTry.addEventListener('click', () => {
    startTrial();
});

demoRetry.addEventListener('click', () => {
    clearIdlePrompt(true);
    demoStage.classList.add('is-returning');
    transitionTimer = window.setTimeout(startTrial, 260);
});


window.addEventListener('scroll', () => {
    if (!demoStage.classList.contains('is-interactive')) return;

    const stageRect = demoStage.getBoundingClientRect();
    if (stageRect.bottom <= 0 || stageRect.top >= window.innerHeight) {
        resetDemo();
    }
}, { passive: true });

demoWindowBar.addEventListener('pointerdown', event => {
    if (!demoStage.classList.contains('is-interactive') || event.button !== 0) return;

    clearIdlePrompt();
    event.preventDefault();
    const stageRect = demoStage.getBoundingClientRect();
    const left = demoWindow.offsetLeft;
    const width = demoWindow.offsetWidth;
    const pointerX = event.clientX - stageRect.left;

    drag = {
        pointerId: event.pointerId,
        width,
        grabOffset: pointerX - left,
        reachedEdge: false,
        maxEdgeProgress: 0
    };
    demoWindowBar.setPointerCapture(event.pointerId);
    demoStage.classList.add('is-dragging');
});

demoWindowBar.addEventListener('pointermove', event => {
    if (!drag || drag.pointerId !== event.pointerId) return;

    const stageRect = demoStage.getBoundingClientRect();
    const stageWidth = demoStage.clientWidth;
    const pointerX = event.clientX - stageRect.left;
    let left = pointerX - drag.grabOffset;

    if (!drag.reachedEdge && left + drag.width >= stageWidth) {
        drag.reachedEdge = true;
        drag.edgeContactX = pointerX;
        drag.edgeWidth = drag.width;
        drag.edgeGrabOffset = pointerX - (stageWidth - drag.width);
        left = stageWidth - drag.width;
    } else if (drag.reachedEdge) {
        if (pointerX >= drag.edgeContactX) {
            drag.maxEdgeProgress = Math.max(drag.maxEdgeProgress, pointerX - drag.edgeContactX);
            drag.width = Math.max(stageWidth * 0.28, drag.edgeWidth - drag.maxEdgeProgress);
            if (drag.edgeWidth - drag.width >= Math.min(12, stageWidth * 0.03)) {
                completed = true;
            }
            left = stageWidth - drag.width;
        } else {
            left = Math.max(0, Math.min(pointerX - drag.edgeGrabOffset, stageWidth - drag.width));
        }
    } else {
        left = Math.max(0, Math.min(left, stageWidth - drag.width));
    }

    demoWindow.style.left = `${left}px`;
    demoWindow.style.width = `${drag.width}px`;
});

const endDemoDrag = event => {
    if (!drag || drag.pointerId !== event.pointerId) return;
    drag = null;
    demoStage.classList.remove('is-dragging');
    scheduleIdlePrompt();
};

demoWindowBar.addEventListener('pointerup', endDemoDrag);
demoWindowBar.addEventListener('pointercancel', endDemoDrag);

demoWindowBar.addEventListener('keydown', event => {
    if (!demoStage.classList.contains('is-interactive') ||
        !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;

    event.preventDefault();
    clearIdlePrompt();
    const stageWidth = demoStage.clientWidth;
    const left = demoWindow.offsetLeft;
    const width = demoWindow.offsetWidth;
    const delta = event.key === 'ArrowRight' ? 12 : -12;
    const nextLeft = Math.max(0, Math.min(left + delta, stageWidth - width));
    const shrink = delta > 0 ? Math.max(0, left + width + delta - stageWidth) : 0;
    const nextWidth = Math.max(stageWidth * 0.28, width - shrink);
    if (nextWidth < stageWidth * 0.7 - Math.min(12, stageWidth * 0.03)) {
        completed = true;
    }
    demoWindow.style.left = `${shrink > 0 ? stageWidth - nextWidth : nextLeft}px`;
    demoWindow.style.width = `${nextWidth}px`;
    scheduleIdlePrompt();
});
