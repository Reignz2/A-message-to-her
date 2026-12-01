// PASSWORD SETTING 
const correctPassword = "March 2025";

// UNLOCK THE WEBSITE

function unlock() {

    const password = document.getElementById("password").value;
    const error = document.getElementById("password");
    
    if (password === correctPassword) {
        document.getElementById("lockScreen").styledisplay = "none";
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
    const music = document.getElementById("musi");

    if (!music) {
        alert("Music file not found.");
    }
    if (music.paused) {
        music.play().catch(function() {
            alert("unable to play music. Please check the music file.");
        });
    } else {
        music.pause();
    }
}

// DISPLAY THE FINAL MESSAGE
 function showFinalLetter() {
    const finalLetter = document.getElementById("finalLetter");
    finalLetter.style.display = "block";
    finalLetter.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
 }
