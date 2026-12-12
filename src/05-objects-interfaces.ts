// Interface
interface User {
  name: string;
  age: number;
  email?: string; // Optional property
  readonly id: number; // readonly property
}

// Object type annotation
let user: User = { name: "Hasan", age: 30, id: 1 };
user.name = "Ahmed";
// user.id = 2 // Error: read only

// Interface with method
interface Product {
  name: string;
  price: number;
  getDiscount?(percent: number): number; // Optional
}

let laptop: Product = {
  name: "MacBook Pro",
  price: 2000,
  getDiscount(percent: number): number {
    return this.price * (percent / 100);
  },
};

// Extended interface
interface Vehicle {
  model: number;
}

interface Car extends Vehicle {
  name: String;
}

let car: Car = {
  name: "Honda Accord",
  model: 2020,
};

// Interfaces can be declared multiple times and will merge
interface Staff {
  name: string;
}

interface Staff {
  id: number;
}

let newStaff: Staff = {
  name: "Qassim",
  id: 5,
};
