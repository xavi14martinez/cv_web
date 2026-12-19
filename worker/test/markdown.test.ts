import { describe, expect, it } from "vitest";

import { normalizeMarkdownTables } from "../utils/markdown";

describe("normalizeMarkdownTables", () => {
  it("converts Markdown tables into readable lists", () => {
    const markdown = [
      "| Empresa | Puesto | Periodo |",
      "| --- | --- | --- |",
      "| Wattwin | Tech Lead | 2023-2026 |",
      "| Tellmebye | Full Stack Developer | 2017 |",
    ].join("\n");

    const result = normalizeMarkdownTables(markdown);

    expect(result).toBe(
      [
        "- **Empresa:** Wattwin",
        "  - **Puesto:** Tech Lead",
        "  - **Periodo:** 2023-2026",
        "- **Empresa:** Tellmebye",
        "  - **Puesto:** Full Stack Developer",
        "  - **Periodo:** 2017",
      ].join("\n"),
    );
  });

  it("preserves Markdown content surrounding tables", () => {
    const markdown = [
      "## Experiencia profesional",
      "",
      "Esta es mi trayectoria:",
      "",
      "| Empresa | Puesto |",
      "| --- | --- |",
      "| Wattwin | Tech Lead |",
      "",
      "Tengo más de 6 años de experiencia.",
    ].join("\n");

    const result = normalizeMarkdownTables(markdown);

    expect(result).toContain("## Experiencia profesional");
    expect(result).toContain("Esta es mi trayectoria:");
    expect(result).toContain("- **Empresa:** Wattwin");
    expect(result).toContain("Tengo más de 6 años de experiencia.");
    expect(result).not.toContain("| --- |");
  });

  it("does not modify tables inside fenced code blocks", () => {
    const markdown = [
      "Ejemplo:",
      "",
      "```markdown",
      "| Empresa | Puesto |",
      "| --- | --- |",
      "| Wattwin | Tech Lead |",
      "```",
    ].join("\n");

    expect(normalizeMarkdownTables(markdown)).toBe(markdown);
  });

  it("preserves escaped pipes inside table cells", () => {
    const markdown = [
      "| Proyecto | Descripción |",
      "| --- | --- |",
      "| API | Integración con Microsoft Graph \\| Signaturit |",
    ].join("\n");

    const result = normalizeMarkdownTables(markdown);

    expect(result).toContain(
      "**Descripción:** Integración con Microsoft Graph | Signaturit",
    );
  });

  it("returns the original content when there are no tables", () => {
    const markdown = [
      "## Sobre mí",
      "",
      "Soy desarrollador Full Stack.",
      "",
      "- Node.js",
      "- TypeScript",
      "- Angular",
    ].join("\n");

    expect(normalizeMarkdownTables(markdown)).toBe(markdown);
  });

  it("handles tables with empty cells", () => {
    const markdown = [
      "| Empresa | Puesto | Periodo |",
      "| --- | --- | --- |",
      "| Wattwin | Tech Lead | |",
    ].join("\n");

    const result = normalizeMarkdownTables(markdown);

    expect(result).toBe(
      ["- **Empresa:** Wattwin", "  - **Puesto:** Tech Lead"].join("\n"),
    );
  });
});
