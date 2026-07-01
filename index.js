const Rock = document.getElementById("Rock") ;  
const Paper = document.getElementById("Paper") ;
const playerchoice = document.getElementById("playerchoice")  ;
const Scissors = document.getElementById("Scissors") ;  
const display = document.getElementById("display");
const playerdisplay = document.getElementById("playerdisplay");
const calculatoruldisplay = document.getElementById("calculatoruldisplay");

const optiuni = ["Rock","Paper","Scissors"]
 
function playgame(playerchoice){


 const  calculatorul = optiuni[Math.floor(Math.random() * 3)]
 console.log(calculatorul)
  let result = "";

 if(playerchoice === calculatorul){
      result = "is a tie";
 }
 else{
      switch(playerchoice){
         case "Rock":
        result =  (calculatorul === "Scissors") ? "You win !" : "You lose !";
        break;
         case "Paper":
        result =  (calculatorul === "Rock") ? "You win !" : "You lose !";
        break;
        case "Scissors":
        result =  (calculatorul === "Paper") ? "You win !" : "You lose !";
        break;
      }






 }


  if (result.includes("win")) {
            display.style.color = "green"; 
        } else {
            display.style.color = "red";  
        }
  if(result.includes("tie"))   {
      display.style.color = "grey";
  }   


   playerdisplay.textContent = `Player : ${playerchoice}`
   calculatoruldisplay.textContent = `Calculatorul : ${calculatorul}`
    display.textContent = result;
}



