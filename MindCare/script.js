function selectMood(mood) {
    document.getElementById("mood-message").innerText =
        "Your mood has been recorded: " + mood + ". Take care of yourself ♡";
}

function checkStress(answer) {
    let result = document.getElementById("stress-result");

    if (answer === "yes") {
        result.innerText =
            "It's okay to feel overwhelmed. Take a small break and give yourself some time. ♡";
    } else {
        result.innerText =
            "That's good! Remember to make time for yourself too. 🌿";
    }
}