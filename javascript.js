// Variables
let name = "Maheswari";
console.log(name);

// Function
function add(a, b) {
  return a + b;
}
console.log(add(5, 3));

// Object
let student = {
  name: "Cha",
  age: 21
};
console.log(student);

// Constructor
function Car(brand, price) {
  this.brand = brand;
  this.price = price;
}

let c1 = new Car("BMW", 5000000);
let c2 = new Car("Audi", 4500000);

console.log(c1);
console.log(c2);