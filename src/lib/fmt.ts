// Định dạng chuỗi kiểu markdown rất gọn cho ô bảng và đoạn ngắn: `code`, **đậm** phân số {tử/mẫu}, chỉ số trên ^{n}, chỉ số dưới _{1}. Escape HTML trước.
export function fmt(text: string) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong class="text-ink">$1</strong>')
    .replace(/\{([^{}/]+)\/([^{}/]+)\}/g, '<span class="frac"><span>$1</span><span class="sr-only">/</span><span>$2</span></span>')
    .replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>')
    .replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>')
    .replace(/[∩∪]/g, '<span class="set-op">$&</span>');
}
