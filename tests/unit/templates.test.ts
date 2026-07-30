import { describe, expect, it } from "vitest";
import { generateTemplateCatalog } from "../../src/lib/templates";

describe("template marketplace", () => {
  it("includes hundreds of categorized templates", () => {
    const templates = generateTemplateCatalog();
    expect(templates.length).toBeGreaterThanOrEqual(200);
    expect(new Set(templates.map((t) => t.category)).size).toBeGreaterThan(10);
  });
});
