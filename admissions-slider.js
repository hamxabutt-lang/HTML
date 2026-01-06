const textElement = document.querySelector('.admissions-text span');

let position = window.innerWidth;

function scrollText() {
    position -= 2;
    if (position < -textElement.offsetWidth) {
        position = window.innerWidth;
    }
    textElement.style.transform = `translateX(${position}px)`;
    requestAnimationFrame(scrollText);
}

window.addEventListener('resize', () => {
    position = window.innerWidth;
});

scrollText();
