export interface RequirementItem {
  label: string | null;
  value: string;
}

export function parseRequirements(html: string | null | undefined): RequirementItem[] {
  if (!html) return [];
  const document = new DOMParser().parseFromString(html, 'text/html');
  const items = Array.from(document.querySelectorAll('li'));

  if (!items.length) {
    const text = document.body.textContent?.trim();
    return text ? [{ label: null, value: text }] : [];
  }

  return items
    .map((item) => {
      const labelText = item.querySelector('strong')?.textContent?.trim() ?? '';
      const fullText = item.textContent?.trim() ?? '';
      const value = labelText ? fullText.slice(labelText.length).trim() : fullText;
      return { label: labelText.replace(/:$/, '') || null, value };
    })
    .filter(({ value }) => value);
}
