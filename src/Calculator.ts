export type Operation =
  | "add"
  | "subtract"
  | "multiply"
  | "divide"
  | "power"
  | "modulo";

export class Calculator {
  add(a: number, b: number): number {
    return a + b;
  }

  subtract(a: number, b: number): number {
    return a - b;
  }

  multiply(a: number, b: number): number {
    return a * b;
  }

  divide(a: number, b: number): number {
    if (b === 0) {
      throw new Error("Division by zero");
    }
    return a / b;
  }

  power(a: number, b: number): number {
    return Math.pow(a, b);
  }

  modulo(a: number, b: number): number {
    if (b === 0) {
      throw new Error("Modulo by zero");
    }
    return a % b;
  }

  calculate(operation: Operation, a: number, b: number) {
    switch (operation) {
      case "add":
        return this.add(a, b);
      case "subtract":
        return this.subtract(a, b);
      case "multiply":
        return this.multiply(a, b);
      case "divide":
        return this.divide(a, b);
      case "power":
        return this.power(a, b);
      case "modulo":
        return this.modulo(a, b);
      default:
        throw new Error(`Unknown operation: ${operation}`);
    }
  }
}
