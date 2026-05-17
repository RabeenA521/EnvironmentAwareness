// Pledge function
function takePledge() {
    const name = document.getElementById('name').value;
    const message = document.getElementById('pledge-message');

    if (name.trim() === '') {
        message.style.color = '#e63946';
        message.innerText = '⚠️ Please enter your name first!';
        return;
    }

    message.style.color = '#52b788';
    message.innerText = `🌿 Thank you, ${name}! You have taken the Green Pledge. Together we can make a difference!`;
    document.getElementById('name').value = '';
}

// Fade in animation on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
});

document.querySelectorAll('.card, .action-card, .issue-card, .stat').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s, transform 0.5s';
    observer.observe(el);
});

