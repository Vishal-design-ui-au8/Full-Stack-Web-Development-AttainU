function Pager(cost, color) {
    this.cost = cost
    this.color = color
}
 
Pager.prototype.message = function () {
    console.log("send message")
}

function AntennaPhone(cost, color, keypad) {
    Pager.call(this, cost, color)
    this.keypad = keypad
}

AntennaPhone.prototype = Object.create(Pager.prototype)

AntennaPhone.prototype.call = function () {
    console.log("make a call")
}

function NokiaPhone(cost, color, keypad, noOfGames) {
    AntennaPhone.call(this, cost, color, keypad)
    this.noOfGames = noOfGames
}

NokiaPhone.prototype = Object.create(AntennaPhone.prototype)

NokiaPhone.prototype.playGame = function () {
    console.log("play game")
}

function SmartPhone(ram, cost, color, keypad, noOfGames) {
    NokiaPhone.call(this, cost, color, keypad, noOfGames)
    this.RAM = ram
}

SmartPhone.prototype = Object.create(NokiaPhone.prototype)

SmartPhone.prototype.surf = function () {
    console.log("surf websites")
}

function FoldablePhone(ram, cost, color, keypad, noOfGames) {
    SmartPhone.call(this, ram, cost, color, keypad, noOfGames)
}

FoldablePhone.prototype = Object.create(SmartPhone.prototype)

FoldablePhone.prototype.fold = function () {
    console.log("fold")
}

console.log(new FoldablePhone(10, 50000,'Black','qwerty', 2))