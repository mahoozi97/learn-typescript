//  Generics in TypeSceipt

// Generic function
const identity = <MyType>(arg: MyType): MyType => {
  return arg;
};

let number = identity(1);
let text = identity("text");

const list = <T>(arg: T[]): T[] => {
  return arg;
};

let list1 = list([1, 2, 3, 4, 5]);
let list2 = list(["Ahmed", "Hasan", "Ali"]);

const pairDifferent = <FirstType, SecondType>(
  first: FirstType,
  second: SecondType,
): [FirstType, SecondType] => {
  return [first, second];
};

// Generic interface
interface KeyValuePair<first, second> {
  key: first;
  value: second;
}

let stringNumerPair: KeyValuePair<string, number> = {
  key: "Test",
  value: 5,
};

interface KeyValuePair2<first, second> {
  key: {
    name: string;
    myKey: first;
  };
  value: second;
}

let stringNumerPair2: KeyValuePair2<string, number> = {
  key: {
    name: "Hasan",
    myKey: "key",
  },
  value: 5,
};


// Generic classes
class DataStorage<T> {
  private data: T[] = [];

  addItem(item: T): void {
    this.data.push(item);
  }

  removeItem(item: T): void {
    this.data = this.data.filter((i) => i !== item);
  }

  getItems(): T[] {
    return [...this.data];
  }
}

let textStorage = new DataStorage<string>();
textStorage.addItem("Hello");
textStorage.addItem("World");