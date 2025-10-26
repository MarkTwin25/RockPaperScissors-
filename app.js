const optionsDiv = document.querySelector(".game .options")
const player = document.getElementById("player");
const computer = document.getElementById("computer");
const winner = document.getElementById("winner");

const images = {
    "paper": "https://i.pinimg.com/736x/15/c4/d7/15c4d790bc41f466f3e210d3840c849d.jpg",
    "rock": "https://i.pinimg.com/736x/fe/0e/82/fe0e8236b49946995e7af8e02976e243.jpg",
    "scissors": "https://i.pinimg.com/736x/67/eb/fd/67ebfd32e898b4ec3ae4e59ae33832c8.jpg"
}

function getComputerChoice(){
    const options = ["paper", "scissors", "rock"];
    const choice = parseInt(Math.random()*3)+1;
    return options[choice-1];
}

optionsDiv.addEventListener("click", (e) => {
    if(e.target.classList.contains("option")){
        const choicePlayer = e.target.id;
        const choiceComputer = getComputerChoice();

        game(choicePlayer, choiceComputer);
    }
})


function game(choicePlayer, choiceComputer){
    player.querySelector("img").src = images[choicePlayer];
    computer.querySelector("img").src = images[choiceComputer];
    
    if(choicePlayer === choiceComputer){
        winner.innerHTML = "It's a Tie!"
        winner.style.backgroundColor = "#b1bd0dda";
    }else if(choicePlayer == "rock" && choiceComputer === "scissors"){
        winner.innerHTML = "You <br> Win!"
        winner.style.backgroundColor = "#30bd0dda";
    }else if(choicePlayer === "paper" && choiceComputer === "rock"){
        winner.innerHTML = "You <br> Win!"
        winner.style.backgroundColor = "#30bd0dda";
    }else if(choicePlayer === "scissors" && choiceComputer === "paper"){
        winner.innerHTML = "You <br> Win!"
        winner.style.backgroundColor = "#30bd0dda";
    }else{
        winner.style.backgroundColor = "#dd2822da";
        winner.innerHTML = "You <br> Lose!"
    }

    winner.classList.add("active");
    
}
