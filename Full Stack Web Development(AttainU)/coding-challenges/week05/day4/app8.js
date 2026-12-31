function Adder(firstNumber) {
    return function(secondNumber) {
      return firstNumber + secondNumber;
    };
  }
  
  var add6 = Adder(6);
  var add7 = Adder(7);
  
  console.log(add6(2));  
  console.log(add7(2));