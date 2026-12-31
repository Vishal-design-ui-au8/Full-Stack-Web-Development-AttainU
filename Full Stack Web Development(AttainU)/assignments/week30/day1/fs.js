var fs=require('fs');
fs.writeFile('mytext.txt', "terminal node fs", function(err){
    fs.readFile('mytext.txt', 'utf-8', function(err,data){
        if(err) throw err;
        console.log(data)
    });
    
    
    
    
});


