const gameMoves = ['rock', 'paper', 'scissors'];
let tie = 0;
let player = 0;
let computer = 0;

function computerMove() {
    const rnd = Math.floor(Math.random() * gameMoves.length);

    return gameMoves[rnd];
}

function playerMove(playerChoose) {
    let Pchoose = playerChoose.id;
    let Cchoose=computerMove();
    
    checkMoves(Cchoose,Pchoose);
}

function checkMoves(computerMove, playerMove) {

    const spanPlayer = document.getElementById('score-player');
    const spanTie = document.getElementById('score-tie');
    const spanComputer = document.getElementById('score-computer');


    setTimeout(()=>{spanPlayer.classList.remove('player')},1000);
    setTimeout(()=>{spanTie.classList.remove('tie')},1000);
    setTimeout(()=>{spanComputer.classList.remove('computer')},1000);

    if (playerMove === computerMove) {
        tie++;
        spanTie.textContent=tie;
        spanTie.classList.add('tie');
    } else if (
        (playerMove === 'rock' && computerMove === 'scissors') ||
        (playerMove === 'paper' && computerMove === 'rock') ||
        (playerMove === 'scissors' && computerMove === 'paper')
    ) {
        player++;
        spanPlayer.textContent=player;
        spanPlayer.classList.add('player');
    } else {
        computer++;
        spanComputer.textContent=computer;
        spanComputer.classList.add('computer');
    }
}

const spanRock=document.getElementById('rock-text');
const spanPaper=document.getElementById('paper-text');
const spanScissors=document.getElementById('scissors-text');


setInterval(()=>{
        spanRock.classList.add('rock-text');
        setTimeout(()=>{spanRock.classList.remove('rock-text')},500);
        spanPaper.classList.add('paper-text');
        setTimeout(()=>{spanPaper.classList.remove('paper-text')},500);
        spanScissors.classList.add('scissors-text');
        setTimeout(()=>{spanScissors.classList.remove('scissors-text')},500);
},1000);

const btnTheme=document.querySelector('#theme-toggle');

function changeTheme(){
    document.body.classList.toggle('light-theme');

    if (document.body.classList.contains('light-theme')) {
        themeBtn.textContent = "Dark";
    } else {
        themeBtn.textContent = "White";
    }
}

btnTheme.addEventListener('click',()=>{
    changeTheme();
});

document.body.addEventListener('keydown',(event)=>{
    if(event.key==='f'){
        window.location.assign("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
    }
});
