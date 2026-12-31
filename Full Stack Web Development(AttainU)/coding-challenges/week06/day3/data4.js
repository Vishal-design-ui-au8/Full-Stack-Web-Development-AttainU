$(document).ready(function () {
    var counter = 0
    while(true) {
        if (counter === 10) {
            alert("Stackflow")
            break
        }
        counter++
        var input = prompt("Enter a number")
        if (input === "enough") break
        var div = $("<div>"+input+"</div>")
        div.addClass("stack-element")
        var parent = $("#root")
        parent.prepend(div)
    }
    var pop = $("button")
    pop.on("click", function() {
        $("#root div").first().remove()
    })
})
