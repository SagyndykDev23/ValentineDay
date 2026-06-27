const cursor = document.querySelector('.cursor');

window.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

document.querySelectorAll('a,button').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
    });

    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
    });
});

const btnNo = document.getElementById('btnNo');

if (btnNo) {
    const SAFE_DISTANCE = 90;
    const JUMP = 90;
    const MARGIN = 10;

    function clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }

    function dodge(mouseX, mouseY) {
        const rect = btnNo.getBoundingClientRect();


        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;


        let dx = cx - mouseX;
        let dy = cy - mouseY;
        let len = Math.hypot(dx, dy) || 1;
        dx /= len;
        dy /= len;


        let newLeft = rect.left + dx * JUMP;
        let newTop = rect.top + dy * JUMP;


        const maxLeft = window.innerWidth - rect.width - MARGIN;
        const maxTop = window.innerHeight - rect.height - MARGIN;


        newLeft = clamp(newLeft, MARGIN, maxLeft);
        newTop = clamp(newTop, MARGIN, maxTop);


        const moved = Math.hypot(newLeft - rect.left, newTop - rect.top);
        if (moved < JUMP / 2) {
            let tries = 0;
            do {
                newLeft = MARGIN + Math.random() * (maxLeft - MARGIN);
                newTop = MARGIN + Math.random() * (maxTop - MARGIN);
                tries++;
            } while (
                tries < 20 &&
                Math.hypot(
                    newLeft + rect.width / 2 - mouseX,
                    newTop + rect.height / 2 - mouseY
                ) < SAFE_DISTANCE * 2
            );
        }


        if (btnNo.parentElement !== document.body) {
            document.body.appendChild(btnNo);
        }

        btnNo.classList.add('runaway');
        btnNo.style.left = newLeft + 'px';
        btnNo.style.top = newTop + 'px';
    }

    window.addEventListener('mousemove', e => {
        const rect = btnNo.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(e.clientX - cx, e.clientY - cy);

        if (dist < SAFE_DISTANCE) {
            dodge(e.clientX, e.clientY);
        }
    });


    window.addEventListener('resize', () => {
        if (!btnNo.classList.contains('runaway')) return;
        const rect = btnNo.getBoundingClientRect();
        const maxLeft = window.innerWidth - rect.width - MARGIN;
        const maxTop = window.innerHeight - rect.height - MARGIN;
        btnNo.style.left = clamp(parseFloat(btnNo.style.left) || 0, MARGIN, maxLeft) + 'px';
        btnNo.style.top = clamp(parseFloat(btnNo.style.top) || 0, MARGIN, maxTop) + 'px';
    });
}

const container = document.querySelector(".hearts");

function createHeart() {
    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = "❤";


    heart.style.left = Math.random() * 100 + "vw";


    heart.style.fontSize = Math.random() * 25 + 15 + "px";


    const duration = Math.random() * 4 + 4;
    heart.style.animationDuration = duration + "s";


    heart.style.setProperty(
        "--x",
        (Math.random() - 0.5) * 200 + "px"
    );

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

setInterval(createHeart, 250);