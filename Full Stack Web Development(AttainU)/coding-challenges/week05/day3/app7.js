function CustomObject(){
  this.data = {a : 1, b : 2, c : 3};
}
CustomObject.prototype.addCola = function () {
      var out = {}
      for (key in this.data){
        out[key] = this.data[key]+"Cola";
      }
      return out;
    }
var childData = new CustomObject();
console.log(childData.data)
console.log(childData.addCola());
console.log(childData.data)