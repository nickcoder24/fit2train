// Schedule session button
document.querySelector('.coach-card-main .btn-primary').addEventListener('click', function() {
    alert('Opening calendar to schedule a session with your coach...');
    console.log('Schedule session clicked');
});

// Send message button
document.querySelector('.coach-card-main .btn-secondary').addEventListener('click', function() {
    const messageInput = document.getElementById('messageInput');
    messageInput.focus();
    messageInput.scrollIntoView({ behavior: 'smooth' });
});

// Join session buttons
const joinButtons = document.querySelectorAll('.btn-join');
joinButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        const sessionCard = this.closest('.session-card');
        const sessionTitle = sessionCard.querySelector('h3').textContent;
        const sessionDate = sessionCard.querySelector('.date-day').textContent + ' ' + 
                           sessionCard.querySelector('.date-month').textContent;
        
        alert(`Joining session: ${sessionTitle}\nDate: ${sessionDate}\n\nYou will receive a video call link shortly.`);
        console.log('Joining session:', sessionTitle);
    });
});

// Send message functionality
const sendBtn = document.querySelector('.btn-send');
const messageInput = document.getElementById('messageInput');

function sendMessage() {
    const messageText = messageInput.value.trim();
    
    if (messageText) {
        const messagesContainer = document.querySelector('.messages-container');
        
        // Create new message element
        const messageCard = document.createElement('div');
        messageCard.className = 'message-card sent';
        messageCard.innerHTML = `
            <div class="message-content">
                <div class="message-header">
                    <span class="sender-name">You</span>
                    <span class="message-time">Just now</span>
                </div>
                <p>${messageText}</p>
            </div>
        `;
        
        messagesContainer.appendChild(messageCard);
        messageInput.value = '';
        
        // Scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        console.log('Message sent:', messageText);
        
        // Simulate coach response after 2 seconds
        setTimeout(() => {
            const responseCard = document.createElement('div');
            responseCard.className = 'message-card received';
            responseCard.innerHTML = `
                <div class="message-avatar">MT</div>
                <div class="message-content">
                    <div class="message-header">
                        <span class="sender-name">Michael Thompson</span>
                        <span class="message-time">Just now</span>
                    </div>
                    <p>Thanks for your message! I'll get back to you shortly with a detailed response. 👍</p>
                </div>
            `;
            messagesContainer.appendChild(responseCard);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }, 2000);
    }
}

sendBtn.addEventListener('click', sendMessage);

messageInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// View other coach profiles
const viewButtons = document.querySelectorAll('.btn-view');
viewButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        const coachCard = this.closest('.coach-card');
        const coachName = coachCard.querySelector('h3').textContent;
        const specialty = coachCard.querySelector('.coach-specialty').textContent;
        
        alert(`${coachName}\n${specialty}\n\nViewing full profile...`);
        console.log('Viewing coach profile:', coachName);
    });
});

// Animate elements on scroll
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

document.querySelectorAll('.session-card, .testimonial-card, .coach-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});

console.log('Expert coaching page loaded successfully');