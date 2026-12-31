

   var data = [
    {
      id: 1,
      name: "Leanne Graham",
      email: "Sincere@april.biz"
    },
    {
      id: 2,
      name: "Ervin Howell",
      email: "Shanna@melissa.tv"
    },
    {
      id: 3,
      name: "Clementine Bauch",
      email: "Nathan@yesenia.net"
    },
    {
      id: 4,
      name: "Patricia Lebsack",
      email: "Julianne.OConner@kory.org"
    },
    {
      id: 5,
      name: "Chelsey Dietrich",
      email: "Lucio_Hettinger@annie.ca"
    },
    {
      id: 6,
      name: "Mrs. Dennis Schulist",
      email: "Karley_Dach@jasper.info"
    },
    {
      id: 7,
      name: "Kurtis Weissnat",
      email: "Telly.Hoeger@billy.biz"
    },
    {
      id: 8,
      name: "Nicholas Runolfsdottir V",
      email: "Sherwood@rosamond.me"
    },
    {
      id: 9,
      name: "Glenna Reichert",
      email: "Chaim_McDermott@dana.io"
    },
    {
      id: 10,
      name: "Clementina DuBuque",
      email: "Rey.Padberg@karina.biz"
    }
  ];
  function find(id) {
    var prom = new Promise(function (resolve,reject) {
        setTimeout(function () {
            for (obj of data){
                if (obj.id === id){
                    resolve(obj)
                }
            }
            reject("No object found")
        }, 3000)
    })
    return prom
}

function add(name,email) {
    var id = data.length+1
    var prom = new Promise(function (resolve,reject) {
        setTimeout(function () {
            for (obj of data){
                if (obj.email === email){
                    reject("Email is already present")
                }
            }
            var obj = {id,name,email}
            data.push(obj)
            resolve(obj)
        }, 3000)
    })
    return prom
}

find(2).then(function (obj) {
    console.log(obj)
}).catch(function (err) {
    console.log(err)
})