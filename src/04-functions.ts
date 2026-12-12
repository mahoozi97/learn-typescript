const add = (a: number, b: number): number => {
  return a + b;
};

// Optional parameters
const greet = (name: string, greeting?: string): string => {
  if (greeting) {
    return `${greeting}, ${name}!`;
  }
  return `Hello ${name}!`;
};

// Default parameters
const multiply = (a: number, b: number = 1): number => {
  return a * b;
};

const sum = (...number: number[]): number => {
  return number.reduce((total, n) => total + n, 0);
};
