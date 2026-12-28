import { Calculator } from "../src/Calculator";

let calculator: Calculator;

beforeEach(() => {
  calculator = new Calculator();
});

describe("add", () => {
  test("add two positive numbers", () => {
    expect(calculator.calculate("add", 4, 5)).toBe(9);
  });

  test("add positive and negative numbers", () => {
    expect(calculator.calculate("add", -2, 4)).toBe(2);
  });

  test("adds floating point numbers", () => {
    expect(calculator.calculate("add", 0.4, 0.5)).toBeCloseTo(0.9);
  });
});

describe("subtract", () => {
  test("subtract two positive numbers", () => {
    expect(calculator.calculate("subtract", 4, 2)).toBe(2);
  });

  test("returns negative when result is negative", () => {
    expect(calculator.calculate("subtract", 3, 7)).toBe(-4);
    expect(calculator.calculate("subtract", 3, 7)).toBeLessThan(0);
  });

  test("subtracts zero", () => {
    expect(calculator.calculate("subtract", 3, 0)).toEqual(3);
  });
});

describe("multiply", () => {
  test("multiplies two positive numbers", () => {
    expect(calculator.calculate("multiply", 2, 3)).toBe(6);
  });

  test("multiplying by zero gives zero", () => {
    expect(calculator.calculate("multiply", 250, 0)).toBe(0);
  });

  test("multiplies negative numbers gives positive", () => {
    expect(calculator.calculate("multiply", -4, -5)).toBe(20);
    expect(calculator.calculate("multiply", -4, -5)).toBeGreaterThan(0);
  });
});

describe("divide", () => {
  test("divides evenly", () => {
    expect(calculator.calculate("divide", 10, 5)).toBe(2);
  });

  test("divides with remainder", () => {
    expect(calculator.calculate("divide", 7, 2)).toBeCloseTo(3.5);
  });

  test("throws on division by zero", () => {
    expect(() => calculator.calculate("divide", 10, 0)).toThrow(
      "Division by zero",
    );
  });
});

describe("power", () => {
  test("raises to positive power", () => {
    expect(calculator.calculate("power", 2, 3)).toBe(8);
  });

  test("raises to zero power", () => {
    expect(calculator.calculate("power", 5, 0)).toBe(1);
  });

  test("raises negative number to even power", () => {
    expect(calculator.calculate("power", -4, 4)).toBe(256);
  });
});

describe("modulo", () => {
  test("returns remainder", () => {
    expect(calculator.calculate("modulo", 10, 3)).toBe(1);
  });

  test("returns zero when divisible", () => {
    expect(calculator.calculate("modulo", 9, 3)).toBe(0);
  });

  test("throws on modulo by zero", () => {
    expect(() => {
      calculator.calculate("modulo", 5, 0);
    }).toThrow("Modulo by zero");
  });
});

describe("unknown operation", () => {
  test("throws for unknown operation", () => {
    expect(() => calculator.calculate("unknown" as any, 1, 2)).toThrow(
      "Unknown operation",
    );
  });
});
