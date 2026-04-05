const design={
spanRock:document.getElementById('rock-text'),
spanPaper:document.getElementById('paper-text'),
spanScissors:document.getElementById('scissors-text'),
btnTheme:document.querySelector('#theme-toggle'),
changeTheme(){
    document.body.classList.toggle('light-theme');
    

    if (document.body.classList.contains('light-theme')) {
        themeBtn.textContent = "Dark";
    } else {
        themeBtn.textContent = "White";
    }
}
};

export function changeColor(){
setInterval(()=>{
        design.spanRock.classList.add('rock-text');
        setTimeout(()=>{design.spanRock.classList.remove('rock-text')},500);
        design.spanPaper.classList.add('paper-text');
        setTimeout(()=>{design.spanPaper.classList.remove('paper-text')},500);
        design.spanScissors.classList.add('scissors-text');
        setTimeout(()=>{design.spanScissors.classList.remove('scissors-text')},500);
},1000);
}

export function themeButton(){
design.btnTheme.addEventListener('click',()=>{
    design.changeTheme();
});
}

export function payRespect(){
document.body.addEventListener('keydown',(event)=>{
    if(event.key==='f'){
        window.location.assign("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
    }
});
}
