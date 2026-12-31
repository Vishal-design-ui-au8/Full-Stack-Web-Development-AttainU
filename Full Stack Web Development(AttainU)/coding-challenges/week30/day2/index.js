const prompt=require("prompt-sync")();

let i=1;

while(i<=3) {
    let name=prompt("Please input something =>");
    let nameCapitalised=name.charAt(0).toUpperCase()+name.slice(1).toLowerCase()
    console.log("name", name);
    console.log("capitalised input=>", nameCapitalised)
    i++
}