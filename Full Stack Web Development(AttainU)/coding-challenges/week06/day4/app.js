function deciphertext(str, key) {
     var out = ""
     for(var i=0; i<str.length; i++){
         var ascii = str.charCodeAt(i)
         if (ascii+key >= 122) {
             ascii = ascii-26
         }
         out += String.fromCharCode(ascii+key)
     }
     setTimeout (function () {
         callback(null, out)
     }, 5000)
}
deciphertext("icecream",2,function(err,res) {
    if(err)alert(err)
    else console.log(res)
})
