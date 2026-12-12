let message: string = "Hello TypeScript!";
console.log(message);

let counter: number;
// counter = "test"; // compile error

let firstName: string = "John";
let age: number = 25;
let active: boolean = true;

let names: string[] = ["John", "Jane", "Peter", "David", "Mary"];

let person: {
  name: string;
  age: number;
};

person = {
  name: "John",
  age: 25,
}; // valid

function greeting(name: string): string {
  return `Hi ${name}`;
}

console.log(greeting("Ali"));

const myGreating = (name: string): string => {
  return `Hi ${name}`;
};

console.log(myGreating("Ali"));

function increment(counter: number): number {
  return counter++;
}

console.log(increment(2));

let num: number = 1;
console.log(num);

let bin = 0b100;
let anotherBin: number = 0b010;
console.log(typeof anotherBin);

let price: number;
price = 9.9999;
console.log(price);

let employee: object;

employee = {
  firstName: "John",
  lastName: "Doe",
  age: 25,
  jobTitle: "Web Developer",
};

console.log(employee);

// employee = "Jane";

// Empyt object (falis)
// let vacant: {};
// vacant.firstName = 'John';

type User = {
  firstName?: string;
  lastName?: string;
};

const vacant: User = {};
vacant.firstName = "John";
console.log(vacant.firstName);
