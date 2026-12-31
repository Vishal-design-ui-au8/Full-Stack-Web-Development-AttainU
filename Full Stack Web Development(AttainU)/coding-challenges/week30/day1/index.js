const prompt=require('prompt-sync')();

var i=1;
var win=0;
const chance=3;

while(i<=3){
    randNum=Math.floor(Math.random()*20);

    var inputNum=parseInt(prompt("What is your no."));
    console.log("user input", inputNum)

  if(inputNum==randNum) {
      console.log("correct,please go ahead")
      win+=1
  } else {
      console.log("you are wrong")
  }  
  console.log(`you have ${chance - i} chances left`);
  i++
}

if (win>=2) {
    console.log(`congratulations you have won ${win} rounds`)
} else {
    console.log("you loose")
    console.log(`correct answer ${randNum}`)
}