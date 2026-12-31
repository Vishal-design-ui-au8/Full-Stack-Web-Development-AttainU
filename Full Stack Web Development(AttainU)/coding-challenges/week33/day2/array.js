function pushZerosToEnd(arr) {

    var k=0;

    for(let i=0; i<arr.length; i++)
    {
        if(arr[i] !==0)
        {
            let temp=arr[i];
            arr[i]=arr[k];
            arr[k]=temp;
            k++;
        }
    }
    return arr;
}
console.log(pushZerosToEnd([0, 1, 2, 0, 3, 0, 5, 6]));