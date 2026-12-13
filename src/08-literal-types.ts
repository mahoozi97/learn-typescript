// String literal types
let direction: "north" | "south" | "east" | "west";
direction = "east";
// direction = "what" // Error!

// numeric literal types
let diceRoll: 1 | 2 | 3 | 4 | 5 | 6;

// Combining with other types
type SuccessResponse = {
  message: "success";
  data: any;
};

type ErrorResponse = {
  status: "Error";
  message: string;
};

type ApiResponse = SuccessResponse | ErrorResponse;
