import { describe, expect, it } from "vitest";
import { normalizeAssistantMarkdown } from "./../utils/assistantMarkdown";

describe("normalizeAssistantMarkdown", () => {
  it("converts HTML br tags into line breaks", () => {
    expect(normalizeAssistantMarkdown("Primera línea<br>Segunda línea")).toBe(
      "Primera línea\nSegunda línea",
    );
  });

  it("supports self-closing br tags", () => {
    expect(normalizeAssistantMarkdown("Primera<br/>Segunda")).toBe("Primera\nSegunda");
  });

  it("supports br tags with spaces", () => {
    expect(normalizeAssistantMarkdown("Primera<br />Segunda")).toBe("Primera\nSegunda");
  });

  it("handles uppercase tags", () => {
    expect(normalizeAssistantMarkdown("Primera<BR>Segunda")).toBe("Primera\nSegunda");
  });

  it("does not modify normal Markdown", () => {
    const markdown = "## Experiencia\n\n- **Wattwin**\n- Node.js";

    expect(normalizeAssistantMarkdown(markdown)).toBe(markdown);
  });
});
