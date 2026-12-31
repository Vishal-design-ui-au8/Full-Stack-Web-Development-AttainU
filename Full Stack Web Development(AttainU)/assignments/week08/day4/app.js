//  question 01
console.log("Question 01");
console.log("Count down timer");
console.log("");
const countDown = function* () {
  let i = 10;
  while (i > 1) {
    yield --i;
  }
};
console.log([...countDown()]);
console.log("");
// question 02
console.log("Question 03");
console.log("Fibonacci series");
console.log(
  "I am only showing this till 20,000 because the app was crashing. We can remove the condition in app.js line 36  and this will run infinite number of times"
);
console.log("");
function* fibonacci() {
  let [pre, cur] = [0, 1];
  yield pre;
  yield cur;
  while (true) {
    [pre, cur] = [cur, pre + cur];
    yield cur;
  }
}
for (const num of fibonacci()) {
  if (num > 20000) break; // remove this condition and it will run infinite times. I RECOMMEND TO NOT REMOVE IF YOU DONT WANT YOUR BROSWER TO CRASH
  console.log(num);
}
console.log("");
console.log("Question 02");
console.log("check the code for explanation");
// Question 03
// Assigning errorGenerator to a variable and calling its next method once will check its first value and if there is a value then it will print the value and then done will be false, as it is not the final value.
// Now calling its next function again will check for the next value and the next value here is to throw an error so this will just throw us an error....
// Now calling it using for of loop
// when we call it using for of loop it will run the loop continuously and will print the values all at once when the loop ends, i.e the last values is iterated, but not one at a time. So here it will iterate first object, wont print it then it will then it will iterate for next value and since the next value is to throw an error it will throw an error.......