const flatten=(inputArray)=> {
    let flattenedArray = [];
    while(inputArray.length) {
    let value = inputArray.shift();
    if(Array.isArray(value)) {
    // this line preserve the order
    inputArray = value.concat(inputArray);
    } else {
    flattenedArray.push(value);
    }
    }
    console.log(flattenedArray);
    return(flattenedArray);
    }
    flatten([1,[2],[3,[4]]]);
    flatten([1,[1],[[1]]]);
    