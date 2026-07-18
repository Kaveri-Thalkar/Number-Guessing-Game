let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess(){

    const guess = Number(document.getElementById("guess").value);
    const message = document.getElementById("message");

    if(guess < 1 || guess > 100 || isNaN(guess)){
        message.innerHTML = "❌ Enter a number between 1 and 100.";
        return;
    }

    attempts++;

    document.getElementById("attempts").innerHTML =
    "Attempts: " + attempts;

    if(guess < randomNumber){

        message.innerHTML = "📉 Too Low! Try Again.";

    }
    else if(guess > randomNumber){

        message.innerHTML = "📈 Too High! Try Again.";

    }
    else{

        message.innerHTML =
        "🎉 Congratulations! You guessed the correct number in "
        + attempts + " attempts.";

    }

    document.getElementById("guess").value="";
}

function restartGame(){

    randomNumber = Math.floor(Math.random() * 100) + 1;

    attempts = 0;

    document.getElementById("attempts").innerHTML =
    "Attempts: 0";

    document.getElementById("message").innerHTML =
    "New game started!";

    document.getElementById("guess").value="";
}