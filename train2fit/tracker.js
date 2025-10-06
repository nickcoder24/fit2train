// Update PR buttons functionality
const updateButtons = document.querySelectorAll('.btn-update');
updateButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        const card = this.closest('.strength-card');
        const exercise = card.querySelector('h3').textContent;
        const currentWeight = card.querySelector('.strength-value').textContent;
        
        const newWeight = prompt(`Update your ${exercise} 1RM:\nCurrent: ${currentWeight}\nEnter new weight (lbs):`);
        
        if (newWeight && !isNaN(newWeight)) {
            card.querySelector('.strength-value').textContent = newWeight + ' lbs';
            alert(`${exercise} updated to ${newWeight} lbs! Great job! 💪`);
            console.log(`PR updated: ${exercise} - ${newWeight} lbs`);
        }
    });
});

// Animate stat values on page load
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value.toLocaleString();
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Animate stats on load
window.addEventListener('load', () => {
    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach(stat => {
        const finalValue = parseInt(stat.textContent.replace(/,/g, ''));
        stat.textContent = '0';
        animateValue(stat, 0, finalValue, 1500);
    });
});

// Animate progress bars
const progressBars = document.querySelectorAll('.progress-fill, .mini-progress-fill, .bar-fill');
progressBars.forEach(bar => {
    const width = bar.style.width || bar.parentElement.style.height;
    bar.style.width = '0';
    bar.style.height = '0';
    
    setTimeout(() => {
        bar.style.width = width;
        bar.style.height = '100%';
    }, 100);
});

// Achievement card hover effects
const achievementCards = document.querySelectorAll('.achievement-card');
achievementCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        if (this.classList.contains('unlocked')) {
            this.style.transform = 'scale(1.05) rotate(2deg)';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
    });
});

// Chart bar animation
const chartBars = document.querySelectorAll('.chart-bar');
chartBars.forEach((bar, index) => {
    setTimeout(() => {
        bar.style.opacity = '0';
        bar.style.transform = 'translateY(20px)';
        bar.style.transition = 'all 0.5s ease';
        
        setTimeout(() => {
            bar.style.opacity = '1';
            bar.style.transform = 'translateY(0)';
        }, 50);
    }, index * 100);
});

// Add tooltips to measurements
const measurementCards = document.querySelectorAll('.measurement-card');
measurementCards.forEach(card => {
    card.addEventListener('click', function() {
        const measurement = this.querySelector('h3').textContent;
        const value = this.querySelector('.current-value').textContent;
        console.log(`Measurement clicked: ${measurement} - ${value}`);
    });
});

// Streak celebration
const streakValue = document.querySelector('.stat-card:last-child .stat-value');
if (streakValue) {
    const streak = parseInt(streakValue.textContent);
    if (streak >= 7) {
        console.log(`🔥 Amazing streak! ${streak} days strong!`);
    }
}

console.log('Progress tracker page loaded successfully');