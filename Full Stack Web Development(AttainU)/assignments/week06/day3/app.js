$(document).ready(function () {
    var isNameValid = false
    var isEmailValid = false
    var isPasswordValid = false

    $("input").on("focus", function (event) {
        $(event.target).addClass("input--focus")
    })

    $("input").on("blur", function (event) {
        var elem = $(event.target)
        var value = $(event.target).val()
        if (!value.length){
            elem.next().text(elem.attr("name")+" is required")
            elem.addClass("input--invalid")
        } 
        else {
            elem.removeClass("input--focus")
            elem.addClass("input--valid")
        }
    })

    $("#name").on("input", function (event) {
        var elem = $(event.target)
        var value = $(event.target).val()
        var small = elem.next()
        small.text("")
        var value = $(event.target).val()
        if (value.length < 5) {
            small.text("Invalid name")
            elem.removeClass("input--valid")
            elem.addClass("input--invalid")
            isNameValid = false
            $("button").attr("disabled","disabled")
        } else {
            elem.addClass("input--valid")
            isNameValid = true
            if (isNameValid & isEmailValid & isPasswordValid){
                $("button").removeAttr("disabled");
            }
        }
    })

    $("#email").on("input", function (event) {
        var elem = $(event.target)
        var value = $(event.target).val()
        var small = elem.next()
        small.text("")
        var value = $(event.target).val()
        if (!/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/.test(value)) {
            small.text("Invalid email")
            elem.removeClass("input--valid")
            elem.addClass("input--invalid")
            isEmailValid = false
            $("button").attr("disabled","disabled")
        } else {
            isEmailValid = true
            elem.addClass("input--valid")
            if (isNameValid & isEmailValid & isPasswordValid){
                $("button").removeAttr("disabled");
            }
        }
    })

    $("#password").on("input", function (event) {
        var elem = $(event.target)
        var small = elem.next()
        small.text("")
        var value = $(event.target).val()
        if (value.length < 8) {
            small.text("Password must be atleast 8 characters")
            elem.removeClass("input--valid")
            elem.addClass("input--invalid")
            isPasswordValid = false
            $("button").attr("disabled","disabled")
        } else {
            isPasswordValid = true
            elem.addClass("input--valid")
            if (isNameValid & isEmailValid & isPasswordValid){
                $("button").removeAttr("disabled");
            }
        }
    })
})