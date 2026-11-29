import { dateLabel, img, money } from "./formatters.js";

describe("formatters", () => {
  test("formats Chilean pesos without decimal digits", () => {
    expect(money(84990)).toMatch(/84\.990/);
    expect(money(84990)).toMatch(/\$/);
  });

  test("formats date labels without changing the calendar day", () => {
    expect(dateLabel("2026-12-05")).toMatch(/5/);
    expect(dateLabel("2026-12-05")).toMatch(/dic/i);
  });

  test("builds an Unsplash image URL with the requested width", () => {
    expect(img("photo-example", 500)).toContain("photo-example");
    expect(img("photo-example", 500)).toContain("w=500");
  });
});
