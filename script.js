// Select elements
const openLetterBtn = document.getElementById('openLetterBtn');
const letterSection = document.getElementById('letter-section');

const surpriseBtn = document.getElementById('surpriseBtn');
const surpriseMessage = document.getElementById('surpriseMessage');

// Open Letter Button
openLetterBtn.addEventListener('click', () => {

    // Show letter section
    letterSection.classList.remove('hidden');

    // Smooth scroll to letter
    letterSection.scrollIntoView({
        behavior: 'smooth'
    });

    // Hide welcome section
    document.getElementById('welcome-section').style.display = 'none';
});

// Surprise Button
surpriseBtn.addEventListener('click', () => {
    alert('I love you more than words can express! 💖');
    alert('Button works!');

    // Show surprise message
    surpriseMessage.classList.remove('hidden');

    // Scroll to message
    surpriseMessage.scrollIntoView({
        behavior: 'smooth'
    });

    // Disable button after clicking
    surpriseBtn.disabled = true;
    surpriseBtn.textContent = '❤️ Forever Yours ❤️';
});