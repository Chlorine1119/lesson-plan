export function exportAsMarkdown(title: string, sections: Array<{ title: string; content: string }>) {
  const body = sections.map((s) => `## ${s.title}\n\n${s.content}`).join("\n\n");
  return `# ${title}\n\n${body}`;
}
