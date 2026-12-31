var arr1=[1,2,3,4];
var arr2=[1,2,3,7];
if(arr1.length==arr2.length){
  for(var i=0;i<=arr2.length;i++){
    if(arr1[i]===arr2[i]){
      continue;
    }else{
      console.log("Arrays are not equal");
      break;
    }
  }if(i == arr1.length+1){
    console.log("Arrays are equal");
  }
}else{
  console.log("Arrays are not equal");
}