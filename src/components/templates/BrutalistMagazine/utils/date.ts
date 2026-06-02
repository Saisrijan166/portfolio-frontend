export function getIssueDate(date: Date = new Date()): string {
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

export function getCopyrightYear(date: Date = new Date()): number {
  return date.getFullYear();
}
