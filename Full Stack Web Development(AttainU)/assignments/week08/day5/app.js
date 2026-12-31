const URL = " http://jsonplaceholder.typicode.com/comments";
let newResultArr = [];
// callback for creating new array with only postid and body
console.log("Question 01");
const newArr = (arr) => {
  return {
    postId: arr.postId,
    body: arr.body,
  };
};
// filtering array with only 50 or less characters in body
const filterArr = (arr) => {
  return arr.body.length <= 50;
};
const filterArr2 = (arr) => {
  return arr.body.length <= 100;
};
// function that checks the instances if post ids
const checkOccurences = (ele) => {
  if (newResultArr.some((obj) => obj.postId == ele.postId)) {
    incrementCount(ele);
  } else {
    newResultArr.push({ postId: ele.postId, occurences: 1 });
  }
};
incrementCount = (ele) => {
  var index = newResultArr.findIndex((elem) => elem.postId == ele.postId);
  newResultArr[index].occurences += 1;
};
const fetchMethod = fetch(URL)
  .then((res) => {
    return res.json();
  })
  .then((res) => {
    console.log("fetched Data");
    console.log(res);
    let newArray = res.map(newArr);
    console.log("The New Array using array.prototype.map()");
    console.log(newArray);
    console.log(
      "Array of object with character length of body less than or equal to 50"
    );
    console.log(
      "NOTE: We dont have any object with character length of body less than 50 so the below array is empty "
    );
    let filteredArr = newArray.filter(filterArr);
    console.log(filteredArr);
    console.log(
      "Instead Here is an array of objects with body character lenght less than or equal to 100. Putting this just to show my function works"
    );
    console.log(newArray.filter(filterArr2));
    newArray.map((element) => checkOccurences(element));
    console.log("Number of instances of particular PostIds is as follows");
    console.log(newResultArr);
  });
//quetions 2
setTimeout(() => {
  console.log("");
  console.log("");
  console.log("question 02");
  // Fucntion to add up all the costs
  function shoppingSpree(acc, ele) {
    return (acc += ele.price);
  }
  var wishlist = [
    { title: "Tesla Model S", price: 90000 },
    { title: "4 carat diamond ring", price: 45000 },
    { title: "Fancy hacky Sack", price: 5 },
    { title: "Gold fidget spinner", price: 2000 },
    { title: "A second Tesla Model S", price: 90000 },
  ];
  console.log("total cost required to buy all items in wishlist at once");
  console.log(wishlist.reduce(shoppingSpree, 0)); // 227005
  // question 03
  console.log("");
  console.log("");
  console.log("Question 03");
  // flattening the array function
  function flatten(acc, ele) {
    return (acc = acc.concat(ele));
  }
  var arrays = [["1", "2", "3"], [true], [4, 5, 6]];
  console.log("concatenated final array is");
  console.log(arrays.reduce(flatten, [])); // ["1", "2", "3", true, 4, 5, 6];
}, 1000);