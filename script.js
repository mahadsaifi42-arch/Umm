document.addEventListener('DOMContentLoaded', () => {
    const yesButton = document.getElementById('yesButton');
    const noButton = document.getElementById('noButton');
    const dayNightToggle = document.getElementById('dayNightToggle');
    const musicToggle = document.getElementById('musicToggle');
    const backgroundMusic = document.getElementById('backgroundMusic');

    // --- Button Click Handlers (Simplified for Page 1) ---
    yesButton.addEventListener('click', () => {
        alert('Okay, let\'s see if you really are! (Transition to Page 3 concept)');
        // In a real app, you'd navigate to 'page3.html' or change content dynamically
        // window.location.href = 'page3.html';
    });

    noButton.addEventListener('click', () => {
        alert('Awww, that\'s what I hoped! (Transition to Page 2 concept)');
        // In a real app, you'd navigate to 'page2.html' or change content dynamically
        // window.location.href = 'page2.html';
    });

    // --- Day/Night Toggle ---
    dayNightToggle.addEventListener('change', () => {
        document.body.classList.toggle('dark-mode', dayNightToggle.checked);
        // Store user preference (optional)
        localStorage.setItem('darkMode', dayNightToggle.checked);
    });

    // Load dark mode preference
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        dayNightToggle.checked = true;
    } else {
        document.body.classList.remove('dark-mode');
        dayNightToggle.checked = false;
    }


    // --- Music Toggle ---
    let userInteracted = false; // Flag to check if user interacted for autoplay policy

    // Function to play music
    function playMusic() {
        if (backgroundMusic.paused) {
            backgroundMusic.play().catch(error => {
                console.log("Autoplay prevented, user interaction needed:", error);
                // Handle autoplay block, e.g., show a message to click to play
            });
        }
    }

    // Function to pause music
    function pauseMusic() {
        if (!backgroundMusic.paused) {
            backgroundMusic.pause();
        }
    }

    // Attempt to play music on first user interaction
    document.body.addEventListener('click', () => {
        if (!userInteracted && musicToggle.checked) {
            playMusic();
            userInteracted = true;
        }
    }, { once: true }); // Only run this once

    musicToggle.addEventListener('change', () => {
        if (musicToggle.checked) {
            playMusic();
        } else {
            pauseMusic();
        }
        localStorage.setItem('musicEnabled', musicToggle.checked);
    });

    // Load music preference
    if (localStorage.getItem('musicEnabled') === 'false') {
        musicToggle.checked = false;
        pauseMusic();
    } else {
        musicToggle.checked = true;
        // Music will attempt to play on first interaction due to browser policies
    }

    // Initial check if music was supposed to be on (won't autoplay without interaction)
    if (musicToggle.checked) {
        // You might want a subtle "click to enable sound" prompt here if desired
    }


    // --- Placeholder for Error Popups / Animations (Example) ---
    // You'd define functions like showErrorMessage(message) { ... }
    // or animateFloatingHearts() { ... } here.
    // For instance, for page 2's error:
    /*
    function showPopupError(message) {
        const errorPopup = document.createElement('div');
        errorPopup.classList.add('error-popup'); // Define this in CSS
        errorPopup.innerHTML = `❌ ${message} 😜`;
        document.body.appendChild(errorPopup);
        setTimeout(() => {
            errorPopup.remove();
        }, 3000);
    }
    // Call this from specific page logic:
    // if (wrongAnswer) showPopupError('Hmm, that doesn\'t look right! Try again!');
    */
});