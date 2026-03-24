const addFive = require("./pruebaJest");

test("addFive", () => {
    expect(addFive(5)).toBe(10);
});

test('returns the number plus 5', () => {
    expect(addFive(0)).toBe(5);
})