let Car ={
    make: "Toyota",
    model:"294jk",
    year: 2006,
    start: function(){
    console.log("The Car has Started " + this.make)
    }

}
console.log(Car.make);
console.log(Car.model);
console.log(Car.year);

console.log(Car.start());


