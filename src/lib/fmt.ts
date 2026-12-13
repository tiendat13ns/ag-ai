// Định dạng chuỗi kiểu markdown rất gọn cho ô bảng và đoạn ngắn: `code` và **đậm**. Escape HTML trước.
export function fmt(text: string) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong class="text-ink">$1</strong>');
}
