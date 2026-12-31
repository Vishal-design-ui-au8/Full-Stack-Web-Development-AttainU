function fib(n) {
    if (n <= 1)
        return n
    return fib(n - 1) + fib(n - 2)
}
function countWays(s) {
    return fib(s + 1)
}
s = 5
console.log("Number of ways = ")
console.log(countWays(s))
