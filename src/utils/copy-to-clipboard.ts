export const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text);
  // Simple success message without external toast
  const button = document.activeElement as HTMLButtonElement;
  const originalText = button.textContent;
  button.textContent = 'Copied!';
  setTimeout(() => {
    button.textContent = originalText;
  }, 1500);
};

