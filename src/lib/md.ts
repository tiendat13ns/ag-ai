// Chuyển nội dung đề (Markdown + công thức $...$ + sơ đồ mermaid + SVG) sang HTML lúc build.
// Công thức được KaTeX vẽ sẵn, sơ đồ mermaid để lại dạng <pre class="mermaid"> cho trình duyệt vẽ.
import { Marked, type TokenizerAndRendererExtension } from 'marked';
import katex from 'katex';

const tex = (src: string, display: boolean) =>
  katex.renderToString(src, { displayMode: display, throwOnError: false, strict: 'ignore', output: 'html' });

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const blockMath: TokenizerAndRendererExtension = {
  name: 'blockMath',
  level: 'block',
  start: (src) => src.match(/(^|\n) *\$\$/)?.index,
  tokenizer(src) {
    const m = /^ *\$\$([\s\S]+?)\$\$ *(?:\n|$)/.exec(src);
    if (m) return { type: 'blockMath', raw: m[0], text: m[1].trim() };
  },
  renderer: (t) => `<div class="md-math">${tex(t.text, true)}</div>`,
};

const inlineMath: TokenizerAndRendererExtension = {
  name: 'inlineMath',
  level: 'inline',
  start: (src) => src.match(/(?<!\\)\$/)?.index,
  tokenizer(src) {
    let m = /^\$\$([\s\S]+?)\$\$/.exec(src);
    if (m) return { type: 'inlineMath', raw: m[0], text: m[1].trim(), display: true };
    m = /^\$(?!\$)([^$\n]+?)(?<!\\)\$/.exec(src);
    if (m) return { type: 'inlineMath', raw: m[0], text: m[1], display: false };
  },
  renderer: (t) => tex(t.text, t.display),
};

const marked = new Marked({
  gfm: true,
  breaks: true,
  extensions: [blockMath, inlineMath],
  renderer: {
    code({ text, lang }) {
      if (lang === 'mermaid') return `<pre class="mermaid">${esc(text)}</pre>`;
      return `<pre class="md-code"><code>${esc(text)}</code></pre>`;
    },
    codespan({ text }) {
      return `<code class="inline-code">${text}</code>`;
    },
    table(token) {
      // Bọc bảng để cuộn ngang khi bảng rộng
      const head = token.header.map((c) => `<th>${this.parser.parseInline(c.tokens)}</th>`).join('');
      const rows = token.rows
        .map((r) => `<tr>${r.map((c) => `<td>${this.parser.parseInline(c.tokens)}</td>`).join('')}</tr>`)
        .join('');
      return `<div class="md-table"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
    },
    link({ href, tokens }) {
      return `<a href="${href}" target="_blank" rel="noopener">${this.parser.parseInline(tokens)}</a>`;
    },
  },
});

// Bỏ script và thuộc tính on...= trong SVG/HTML thô của đề (code đã được escape nên không bị đụng tới)
const clean = (html: string) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*')/gi, '');

export const md = (src: string | null | undefined) => (src ? clean(marked.parse(src, { async: false }) as string) : '');

export const mdInline = (src: string | null | undefined) =>
  src ? clean(marked.parseInline(src, { async: false }) as string) : '';
