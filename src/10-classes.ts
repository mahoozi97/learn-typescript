class Person {
  // Properties
  private name: string;
  protected age: number;
  public email: string;

  // Constructor
  constructor(name: string, age: number, email: string) {
    this.name = name;
    this.age = age;
    this.email = email;
  }

  public introduce(): string {
    return `Hi, I'm ${this.name} and I'm ${this.age} years old.`;
  }

  // Getter
  public getName(): string {
    return this.name;
  }

  // Setter
  public setName(name: string): void {
    this.name = name;
  }
}

// Shorter way

class Employee {
  constructor(
    private id: number,
    public name: string,
    protected department: string,
  ) {}

  getDetails(): string {
    return `${this.name} work in ${this.department}`;
  }
}

let hasan = new Employee(101, "Hasan", "Developer");
console.log(hasan.getDetails());

class Manager extends Employee {
  constructor(
    id: number,
    name: string,
    department: string,
    private teamSize: number,
  ) {
    super(id, name, department); // Call the Employee constructor
  }

  getTeamInfo(): string {
    return `${this.name} manages ${this.teamSize} people`;
  }
}
