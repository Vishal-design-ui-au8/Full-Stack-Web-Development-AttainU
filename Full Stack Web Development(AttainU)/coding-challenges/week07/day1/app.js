$(document).ready(function () {
    var data;
    var url = "https://raw.githubusercontent.com/attainu/curriculum-master-fullstack/master/coding-challenges/data/books.json?token=AOGF264MZS6LCBC5WIB7HR266BSOO";
        if (window.sessionStorage.getItem('data') === null) {
            $.ajax(url).done(function (res) {
                window.sessionStorage.setItem('data', res)
                data = JSON.parse(res) //converting string to JSON object
            })
        } else {
            data = JSON.parse(window.sessionStorage.getItem('data'))
        }
    
        // fetch(url).then(function (data) {
        //     return JSON.parse(data)
        // }).then(function () {
        //     //event binding
        // })
    
        $("button").on("click", function () {
            $("tbody").html('')
            var value = $("#search").val()
            if (data === undefined){
                alert("Api call in process")
                return
            }
            var filtered = data.filter(function (obj) {
                return obj.language === value
            })
            
            for (obj of filtered){
                var row = $("<tr></tr>")
                row.append("<td>"+obj.title+"</td>")
                row.append("<td>"+obj.author+"</td>")
                row.append("<td>"+obj.country+"</td>")
                row.append("<td>"+obj.language+"</td>")
                row.append("<td>"+obj.link+"</td>")
                row.append("<td>"+obj.pages+"</td>")
                row.append("<td>"+obj.year+"</td>")
                $("tbody").append(row)
            }
        })
    })    