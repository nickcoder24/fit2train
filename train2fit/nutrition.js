// Mark meal as eaten functionality
const mealButtons = document.querySelectorAll('.btn-meal');
mealButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        const mealCard = this.closest('.meal-card');
        const mealName = mealCard.querySelector('h4').textContent;
        const macros = mealCard.querySelector('.meal-macros').textContent;
        
        if (this.textContent === 'Mark as Eaten') {
            this.textContent = '✓ Logged';
            this.style.background = 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)';
            this.style.color = '#fff';
            this.style.borderColor = 'transparent';
            mealCard.style.opacity = '0.7';
            
            console.log(`Meal logged: ${mealName}`);
            alert(`${mealName} logged successfully!`);
            
            // Update daily targets
            updateDailyTargets(macros);
        } else {
            this.textContent = 'Mark as Eaten';
            this.style.background = 'rgba(102, 126, 234, 0.2)';
            this.style.color = '#667eea';
            this.style.borderColor = '#667eea';
            mealCard.style.opacity = '1';
        }
    });
});

// Update daily targets when meal is logged
function updateDailyTargets(macros) {
    // This would typically update the progress bars
    // For now, just log the action
    console.log('Daily targets updated with:', macros);
}

// Animate progress bars on load
window.addEventListener('load', () => {
    const progressBars = document.querySelectorAll('.progress-fill');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
});

// Tip card interactions
const tipCards = document.querySelectorAll('.tip-card');
tipCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'all 0.3s ease';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Supplement card interactions
const supplementCards = document.querySelectorAll('.supplement-card');
supplementCards.forEach(card => {
    card.addEventListener('click', function() {
        const supplement = this.querySelector('h3').textContent;
        const dosage = this.querySelector('.dosage').textContent;
        alert(`${supplement}\nRecommended: ${dosage}\n\nConsult with your healthcare provider before starting any supplement regimen.`);
    });
});

// Target card click for details
const targetCards = document.querySelectorAll('.target-card');
targetCards.forEach(card => {
    card.addEventListener('click', function() {
        const nutrient = this.querySelector('h3').textContent;
        const target = this.querySelector('.target-value').textContent;
        const progress = this.querySelector('.progress-text').textContent;
        
        console.log(`${nutrient}: ${progress} of ${target}`);
    });
});

// Add scroll animation for meal cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.meal-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});

// Water intake reminder
let waterIntake = 0;
const waterGoal = 8;

function trackWater() {
    waterIntake++;
    if (waterIntake >= waterGoal) {
        console.log('💧 Great job! You\'ve reached your daily water goal!');
    } else {
        console.log(`💧 Water glasses: ${waterIntake}/${waterGoal}`);
    }
}

// You could add a button to track water intake
console.log('Nutrition plan page loaded successfully');
console.log('Tip: Click on supplement cards for more information');