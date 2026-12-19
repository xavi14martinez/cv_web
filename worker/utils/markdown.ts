/**
 * Convert Markdown tables into readable lists.
 *
 * The assistant's responses are intended to be consumed as conversational
 * content, so tables are converted into lists before reaching the frontend.
 * Tables inside fenced code blocks are preserved.
 */

function splitTableRow(row: string): string[] {
  return row
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split(/(?<!\\)\|/)
    .map((cell) => cell.replace(/\\\|/g, "|").trim());
}

function isTableSeparator(line: string): boolean {
  const cells = splitTableRow(line);

  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function isTableRow(line: string): boolean {
  const trimmed = line.trim();

  return (
    trimmed.includes("|") &&
    trimmed.length > 0 &&
    !trimmed.startsWith("```") &&
    !trimmed.startsWith("~~~")
  );
}

function formatTableAsList(headers: string[], rows: string[][]): string {
  return rows
    .map((row) => {
      const fields = headers
        .map((header, index) => ({
          header,
          value: row[index] ?? "",
        }))
        .filter((field) => field.value.length > 0);

      if (fields.length === 0) {
        return "";
      }

      const [primary, ...secondary] = fields;

      const primaryLine = primary
        ? `- **${primary.header}:** ${primary.value}`
        : "";

      const secondaryLines = secondary.map(
        ({ header, value }) => `  - **${header}:** ${value}`,
      );

      return [primaryLine, ...secondaryLines].join("\n");
    })
    .filter(Boolean)
    .join("\n");
}

/**
 * Replace Markdown tables with lists while preserving other Markdown content.
 */
export function normalizeMarkdownTables(content: string): string {
  const lines = content.split(/\r?\n/);
  const output: string[] = [];

  let insideCodeBlock = false;
  let codeFence = "";

  for (let index = 0; index < lines.length;) {
    const line = lines[index];
    const fenceMatch = line.match(/^\s*(```+|~~~+)/);

    if (fenceMatch) {
      const fence = fenceMatch[1];

      if (!insideCodeBlock) {
        insideCodeBlock = true;
        codeFence = fence.slice(0, 3);
      } else if (fence.startsWith(codeFence)) {
        insideCodeBlock = false;
        codeFence = "";
      }

      output.push(line);
      index += 1;
      continue;
    }

    if (insideCodeBlock) {
      output.push(line);
      index += 1;
      continue;
    }

    const nextLine = lines[index + 1];

    if (
      nextLine !== undefined &&
      isTableRow(line) &&
      isTableSeparator(nextLine)
    ) {
      const headers = splitTableRow(line);
      const rows: string[][] = [];

      index += 2;

      while (index < lines.length && isTableRow(lines[index])) {
        rows.push(splitTableRow(lines[index]));
        index += 1;
      }

      output.push(formatTableAsList(headers, rows));
      continue;
    }

    output.push(line);
    index += 1;
  }

  return output.join("\n");
}
