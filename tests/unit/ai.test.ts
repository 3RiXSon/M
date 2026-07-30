import { describe, expect, it } from "vitest";
import { generateInvitations, seatingOptimizer } from "../../src/lib/ai";

describe("AI deterministic fallback", () => {
  it("generates premium invitation variants without external credentials", async () => {
    const result = await generateInvitations({ eventType: "Wedding", theme: "Garden", date: "2026-09-12", language: "en", style: "Luxury" });
    expect(result.variants.length).toBeGreaterThan(3);
    expect(result.variants[0].design.elements.length).toBeGreaterThan(3);
  });
  it("groups guests into seating tables", () => {
    const plan = seatingOptimizer(Array.from({ length: 9 }, (_, i) => ({ id: String(i), name: `Guest ${i}`, groupName: i < 5 ? "Family" : "Friends" })), 4);
    expect(plan.tables.length).toBeGreaterThan(2);
    expect(plan.score).toBeGreaterThan(70);
  });
});
