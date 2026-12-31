class Apple {
    constructor(color) {
        this.color = color;
    }
}
function _classCallCheck(instance, Constructor)
{
    if (!(instance instanceof Constructor)) {
        throw new TypeError("Cannot call a class as a function");
    }
}
var Apple = function Apple(color) {
    _classCallCheck(this, Apple);
    this.color = color;
};
class Apple {
    constructor(color) {
        this.color = color;
    }
    grow() {
        console.log('I am growing');
    }
}
const redDelicious = new Apple('red')