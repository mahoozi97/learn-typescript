let username: string = "Ahmed";
let age: number = 60;
let isAdmin: boolean = true;

// Arrays
let numbers: number[] = [1, 22, 4];
let names: string[] = ["Ahmed", "Hasan", "Ali"];

// Tuples
let person: [string, number] = ["Hasan", 35];

// Enum
enum Color {
  Red,
  Green,
  Blue,
}

let selectedColor: Color = Color.Blue;

// Any (avoid when possible)
let randomValue: any = 4;
randomValue = "Hasan";
randomValue = true;

// Unknown (safer than any)
let userInput: unknown;
userInput = "Test";
userInput = 4;

// Void (for functions that don't return)
const subscribe = (message: string): void => {
  console.log(message);
  // return message;
};

// Null and Undefined
let nullValue: null = null;
let undefinedValue: undefined = undefined;
