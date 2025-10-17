let userscore=0;
let compscore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");

const genCompChoice=()=>{
    const options=["rock","paper","scissors"];
     const randIdx=Math.floor(Math.random()*3);
     return options[randIdx];

};
const drawGame=()=>{
    console.log("game was draw.");
     msg.innerText="play again!";
     msg.style.backgroundColor="#081b31";

};
const showWinner=( userWin,userChoice,compChoice)=>{
    if(userWin){
        userscore++;
        userScorePara.innerText=userscore;
        console.log("youwin ");
        msg.innerText=`you win!${userChoice}beats ${compChoice}`;
        msg.style.backgroundColor="green";

    }
    else{
        compscore++;
        compScorePara.innerText=compscore;
        console.log("you lost!");
         msg.innerText=`you lose!${compChoice}beats ${userChoice}`;
    msg.style.backgroundColor="red";
    }
};

    const playgame=( userChoice)=>{
       
        const compChoice=genCompChoice();

        if(userChoice===compChoice)
        {
            drawGame();
        }else
        {
let userWin=true;
if(userChoice==="rock"){
    userWin=compChoice==="paper"?false:true;
}else if(userChoice==="paper"){
userWin=compChoice==="scissors"?false:true;
}   else{
    userWin=compChoice==="rock"?false:true;
} 
showWinner(userWin,userChoice,compChoice); 
  }

};

choices.forEach((choice)=>
{
    
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
                playgame(userChoice);
    });
});