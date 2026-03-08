let score=JSON.parse(localStorage.getItem('score'));
  if(!score){
  score={win:0,
  losses:0,
  ties:0
}};
updatescore();
   
function play(s){
    const c1 = compmove();
    let result = '';

    if(s === "scissors"){
      if(c1 === 'rock'){
        result = 'You lose';
      }
      else if(c1 === 'paper'){
        result = 'You win';
      }
      else{
        result = 'Tie';
      }
    }

    if(s === "paper"){
      if(c1 === 'rock'){
        result = 'You win';
      }
      else if(c1 === 'paper'){
        result = 'Tie';
      }
      else{
        result = 'You lose';
      }
    }

    if(s === "rock"){
      if(c1 === 'rock'){
        result = 'Tie';
      }
      else if(c1 === 'paper'){
        result = 'You lose';
      }
      else{
        result = 'You win';
      }
    }
        if(result === 'You win'){
          score.win+=1;
        }
        else if(result === 'You lose'){
          score.losses+=1;
        }else if(result === 'Tie'){
          score.ties+=1;
        }
         
       localStorage.setItem('score',JSON.stringify(score));
       updatescore();
       document.querySelector('.result-update').innerHTML=result;
       document.querySelector('.moves').innerHTML=` You 
  <img src="photos/${s}-emoji.png" class="move">
  <img src="photos/${c1}-emoji.png" class="move"> computer`;
  }
  function updatescore(){
document.querySelector('.js-score')
.innerHTML=`Wins: ${score.win} ,Losses : ${score.losses} ,Ties: ${score.ties}`;
  }

  function compmove(){
    const r1 = Math.random();

    if(r1 < 1/3){
      return 'rock';
    } 
    else if(r1 < 2/3){
      return 'paper';
    } 
    else{
      return 'scissors';
    }
  }