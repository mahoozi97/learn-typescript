// Type aliases
type Point = {
  x: number;
  y: number;
};

let point: Point = { x: 4, y: 50 };

// Type alias for primitives
type ID = string | number;

let userId: ID = "Ahmed123";
let productId: ID = 456;

// Type alias vs Interface

// Interfaces can be extended, type aliases cannot // **
// Interfaces can be declared multiple times and will merge // **
// Use interfaces for object shapes, type aliases for unions/intersections

// ** See example: 'file:///Users/alihasan/Desktop/code/learn-typescript/src/05-objects-interfaces.ts'