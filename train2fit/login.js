// Handle login form submission
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Simple validation
    if (email && password) {
        // Simulate login process
        console.log('Login attempt:', { email });
        
        // Show success message
        alert('Login successful! Redirecting to dashboard...');
        
        // Redirect to personalized program page
        setTimeout(() => {
            window.location.href = 'personalized-program.html';
        }, 1000);
    } else {
        alert('Please fill in all fields');
    }
});

// Add input focus effects
const inputs = document.querySelectorAll('input');
inputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
    });
});

// Social login button
document.querySelector('.btn-social').addEventListener('click', function() {
    alert('Google Sign-In would be initiated here');
    console.log('Social login initiated');
});

// Forgot password link
document.querySelector('.forgot-link').addEventListener('click', function(e) {
    e.preventDefault();
    alert('Password reset link would be sent to your email');
});

console.log('Login page loaded successfully');