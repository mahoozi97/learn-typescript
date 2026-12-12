// Union types (OR)
type Status = "pending" | "approved" | "rejected";

const setStatus = (status: Status): void => {
  console.log(`Status set to: ${status}`);
};

setStatus("pending");
// setStatus("completed") // Error!

// Intersection types (AND)
interface Colorful {
  color: string;
}

interface Circle {
  radius: number;
}

type ColorfulCircle = Colorful & Circle;

let myCircle: ColorfulCircle = {
  color: "Red",
  radius: 50,
};
