/**
 * Normaliza algunos formatos HTML que el modelo puede devolver
 * aunque la interfaz espere Markdown.
 *
 * ReactMarkdown no interpreta HTML por defecto, por lo que etiquetas
 * como <br> acabarían mostrándose literalmente.
 */
export function normalizeAssistantMarkdown(content: string): string {
  return content.replace(/<br\s*\/?>/gi, "\n");
}
