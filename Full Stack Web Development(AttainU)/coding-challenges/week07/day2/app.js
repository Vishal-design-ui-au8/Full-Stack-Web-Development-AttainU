import ms from 'ms'

document.querySelector('#btn1').addEventListener('click', function () {
    var input = document.querySelector('input[type = text]')
    var text = input.value
    var p = document.querySelector('#out1')
    p.textContent = ms(text)
})

document.querySelector('#btn2').addEventListener('click', function () {
    var input = document.querySelector('input[type = number]')
    var num = parseInt(input.value)
    var p = document.querySelector('#out2')
    p.textContent = ms(num)
})