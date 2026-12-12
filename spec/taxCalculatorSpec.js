const { calculateTax, calculateNetIncome } = require("../taxCalculator");

describe("Tax Calculator Unit Tests", function () {
  it("calculates tax accurately for standard positive income and rate", function () {
    expect(calculateTax(50000, 20)).toBe(10000);
  });

  it("returns 0 tax when income is 0", function () {
    expect(calculateTax(0, 15)).toBe(0);
  });

  it("returns 0 tax when tax rate is 0", function () {
    expect(calculateTax(60000, 0)).toBe(0);
  });

  it("calculates decimal tax amounts accurately", function () {
    expect(calculateTax(1250, 7.5)).toBeCloseTo(93.75, 2);
  });

  it("throws an error when income is negative", function () {
    expect(function () {
      calculateTax(-1000, 10);
    }).toThrowError("Invalid input: income and rate cannot be negative");
  });

  it("throws an error when inputs are not numbers", function () {
    expect(function () {
      calculateTax("50000", 10);
    }).toThrowError("Invalid input: income and rate must be numbers");
  });

  it("calculates net income accurately after deducting tax", function () {
    expect(calculateNetIncome(50000, 10000)).toBe(40000);
  });
});
