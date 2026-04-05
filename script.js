import {changeColor,themeButton,payRespect} from './modules/design.js';

const moves={
tie:0,
player:0,
computer:0,
gameMoves :['rock', 'paper', 'scissors'],
computerMove() {
    const rnd = Math.floor(Math.random() * this.gameMoves.length);

    return this.gameMoves[rnd];
}
};

window.playerMove=function (playerChoose) {
    let Pchoose = playerChoose.id;
    let Cchoose=moves.computerMove();
    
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
        moves.tie++;
        spanTie.textContent=moves.tie;
        spanTie.classList.add('tie');
    } else if (
        (playerMove === 'rock' && computerMove === 'scissors') ||
        (playerMove === 'paper' && computerMove === 'rock') ||
        (playerMove === 'scissors' && computerMove === 'paper')
    ) {
        moves.player++;
        spanPlayer.textContent=moves.player;
        spanPlayer.classList.add('player');
    } else {
        moves.computer++;
        spanComputer.textContent=moves.computer;
        spanComputer.classList.add('computer');
    }
}

changeColor();
themeButton();
payRespect();