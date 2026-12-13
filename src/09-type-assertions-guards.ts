// Type assertions

let someValue: unknown = "Subscribe to RoadsideCoder";
let strength: number = (someValue as string).length;

// Type guards
const processValue = (value: string | number) => {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else {
    console.log(value.toFixed(2));
  }
};

// instanceof type guard

class Dog {
  bark() {
    console.log("Woof!");
  }
}

class Cat {
  meow() {
    console.log("Meow!");
  }
}

const makeSound = (animal: Dog | Cat) => {
  if (animal instanceof Dog) {
    animal.bark();
  } else {
    animal.meow();
  }
};
