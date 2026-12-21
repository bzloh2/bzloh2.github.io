const siteNav = document.getElementById('site-nav');
window.addEventListener('scroll', () => {
    siteNav.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

const demoStage = document.getElementById('window-smush-demo');
const demoWindow = demoStage.querySelector('.demo-window');
const demoWindowBar = demoStage.querySelector('.demo-window-bar');
const demoTry = demoStage.querySelector('.demo-try');
const demoReset = demoStage.querySelector('.demo-reset');
const demoLabel = demoStage.querySelector('.demo-screen-label');
let drag = null;

const resetDemo = () => {
    if (drag && demoWindowBar.hasPointerCapture(drag.pointerId)) {
        demoWindowBar.releasePointerCapture(drag.pointerId);
    }
    drag = null;
    demoStage.classList.remove('is-interactive', 'is-dragging', 'is-playing');
    demoWindow.style.removeProperty('left');
    demoWindow.style.removeProperty('width');
    demoLabel.textContent = 'Dragging to the right edge';
    demoTry.hidden = false;
    void demoStage.offsetWidth;
    demoStage.classList.add('is-playing');
};

demoTry.addEventListener('click', () => {
    demoStage.classList.remove('is-playing');
    demoStage.classList.add('is-interactive');
    demoWindow.style.left = '8%';
    demoWindow.style.width = '70%';
    demoLabel.textContent = 'Drag the title bar to the right edge';
    demoTry.hidden = true;
    demoTry.blur();
});

demoReset.addEventListener('click', resetDemo);

window.addEventListener('scroll', () => {
    if (!demoStage.classList.contains('is-interactive')) return;

    const stageRect = demoStage.getBoundingClientRect();
    if (stageRect.bottom <= 0 || stageRect.top >= window.innerHeight) {
        resetDemo();
    }
}, { passive: true });

demoWindowBar.addEventListener('pointerdown', event => {
    if (!demoStage.classList.contains('is-interactive') || event.button !== 0) return;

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
};

demoWindowBar.addEventListener('pointerup', endDemoDrag);
demoWindowBar.addEventListener('pointercancel', endDemoDrag);
