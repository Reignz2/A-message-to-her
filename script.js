// PASSWORD SETTING
const correctPassword = "March 2025";

// UNLOCK THE WEBSITE
function unlock() {
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");

    if (password === correctPassword) {
        document.getElementById("lockScreen").style.display = "none";
        document.getElementById("mainPage").style.display = "block";
        error.textContent = "";
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    } else {
        error.textContent = "Incorrect password. Try again.";
    }
}

// PRESS ENTER TO UNLOCK
document.getElementById("password").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        unlock();
    }
});

// MUSIC SETTINGS
function toggleMusic() {
    const music = document.getElementById("music");

    if (!music) {
        alert("Music file not found.");
        return;
    }

    if (music.paused) {
        music.play().catch(function() {
            alert("Unable to play music. Please check the music file.");
        });
    } else {
        music.pause();
    }
}

// DISPLAY THE FINAL MESSAGE
function showFinalLetter() {
    const finalLetter = document.getElementById("finalLetter");
    const finalButton = document.querySelector(".final-button");

    if (finalLetter.style.display === "block") {
        finalLetter.style.display = "none";
        finalButton.textContent = "💌 Open the final message";
    } else {
        finalLetter.style.display = "block";
        finalButton.textContent = "💌 Close the final message";
        finalLetter.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
}
