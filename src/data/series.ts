// Danh sách bài học. Mỗi ngày học thêm một bài: tạo file trong src/pages/bai-viet/ rồi thêm một mục vào đây.
import { moduleNames, type ModuleKey } from './quiz';

export type Lesson = {
  slug: string;
  module: ModuleKey; // module chính của bài trong đề thi
  label: string; // tên ngắn hiện ở mục lục bên trái
  title: string;
  description: string;
  eyebrow: string;
  date: string;
  readTime: string;
  tags: string[];
};

export const lessons: Lesson[] = [
  {
    slug: 'ai-chatbot-agent',
    module: 'C',
    label: 'Bài 1 · AI, chatbot và AI agent',
    title: 'AI, chatbot và AI agent là gì?',
    description:
      'Ba khái niệm nghe ở khắp nơi, giải thích từ con số 0: AI là gì, máy “học” nghĩa là gì, chatbot trả lời bạn bằng cách nào, và AI agent khác chatbot ở đâu.',
    eyebrow: 'Bài 1',
    date: '12/12/2026',
    readTime: '12 phút đọc',
    tags: ['AI', 'Chatbot', 'AI Agent'],
  },
  {
    slug: 'rag-fine-tune',
    module: 'C',
    label: 'Bài 2 · RAG, fine-tuning và train model',
    title: 'RAG, fine-tuning hay train model: doanh nghiệp nên chọn cách nào?',
    description:
      'AI có sẵn không biết chuyện công ty bạn. Bốn cách giúp nó làm được việc: prompt engineering, RAG, fine-tuning, train từ đầu. Mỗi cách hợp với tình huống nào, và cách đọc đề để chọn đúng.',
    eyebrow: 'Bài 2',
    date: '13/12/2026',
    readTime: '15 phút đọc',
    tags: ['RAG', 'Fine-tuning', 'Train model'],
  },
  {
    slug: 'dung-ai-an-toan',
    module: 'D',
    label: 'Bài 3 · Dùng AI an toàn và đúng mực',
    title: 'Dùng AI sao cho an toàn và đúng mực?',
    description:
      'AI có thể bịa, làm lộ dữ liệu, thiên vị, bị dùng để giả mạo và bị lừa. Năm rủi ro này kể bằng những vụ việc có thật, kèm cách chọn đáp án cho câu tình huống “bạn nên làm gì?”.',
    eyebrow: 'Bài 3',
    date: '14/12/2026',
    readTime: '14 phút đọc',
    tags: ['An toàn', 'Dữ liệu cá nhân', 'Deepfake'],
  },
  {
    slug: 'co-nen-dung-ai',
    module: 'C',
    label: 'Bài 4 · Việc này có nên dùng AI không?',
    title: 'Việc này có nên dùng AI không?',
    description:
      'Bắt đầu từ vấn đề chứ không từ công cụ, biết khi nào một công thức Excel là đủ, đo trước đo sau, thử nhỏ rồi mới làm lớn, và xử lý tình huống “chatbot chỉ đúng 6 trên 10 câu”.',
    eyebrow: 'Bài 4',
    date: '15/12/2026',
    readTime: '13 phút đọc',
    tags: ['Tư duy sản phẩm', 'Đo lường', 'Triển khai'],
  },
  {
    slug: 'viet-prompt',
    module: 'C',
    label: 'Bài 5 · Viết prompt cho AI làm đúng ý',
    title: 'Viết prompt thế nào để AI làm đúng ý?',
    description:
      'Năm phần của một prompt tốt, cách cho AI xem ví dụ mẫu, cách sửa khi AI trả lời chưa ổn, và ba từ khóa hay gặp trong đề: token, context window, temperature.',
    eyebrow: 'Bài 5',
    date: '15/12/2026',
    readTime: '12 phút đọc',
    tags: ['Prompt', 'Token', 'Temperature'],
  },
  {
    slug: 'lap-luan-so-lieu',
    module: 'D',
    label: 'Bài 6 · Lập luận và đọc số liệu',
    title: 'Lập luận và đọc số liệu thế nào để không bị lừa?',
    description:
      'Câu “nếu… thì…”, cách phủ định cho đúng, những kiểu lập luận sai hay gặp, bẫy phần trăm, trung bình và trung vị, và vì sao AI “đúng 99%” vẫn báo nhầm nhiều.',
    eyebrow: 'Bài 6',
    date: '15/12/2026',
    readTime: '14 phút đọc',
    tags: ['Logic', 'Ngụy biện', 'Số liệu'],
  },
  {
    slug: 'toan-xac-suat',
    module: 'A',
    label: 'Bài 7 · Toán cơ bản 1: tỉ lệ và xác suất',
    title: 'Toán cơ bản 1: tỉ lệ, xác suất và độ lệch',
    description:
      'Chia theo tỉ lệ, trung bình có trọng số, ba quy tắc xác suất “và”, “hoặc”, “ít nhất một”, rút không hoàn lại, giá trị kỳ vọng và độ lệch chuẩn.',
    eyebrow: 'Bài 7',
    date: '15/12/2026',
    readTime: '15 phút đọc',
    tags: ['Toán', 'Xác suất', 'Độ lệch chuẩn'],
  },
  {
    slug: 'toan-ma-tran-dao-ham',
    module: 'A',
    label: 'Bài 8 · Toán cơ bản 2: ma trận',
    title: 'Toán cơ bản 2: ma trận và cách tính det',
    description:
      'Cộng, trừ, nhân ma trận, cách “chia” bằng ma trận nghịch đảo, và cách tính định thức (det) 2 × 2, 3 × 3, từng bước với số nhỏ.',
    eyebrow: 'Bài 8',
    date: '15/12/2026',
    readTime: '16 phút đọc',
    tags: ['Toán', 'Ma trận', 'Định thức'],
  },
  {
    slug: 'doc-code-python',
    module: 'B',
    label: 'Bài 9 · Đọc code Python cơ bản',
    title: 'Đọc code Python cơ bản: đoạn này in ra gì?',
    description:
      'Cách lần theo từng dòng code trên giấy: biến, phép tính, list, if, vòng lặp for, dict và hàm, kèm những bẫy hay gặp trong đề.',
    eyebrow: 'Bài 9',
    date: '16/12/2026',
    readTime: '15 phút đọc',
    tags: ['Python', 'List', 'Vòng lặp'],
  },
  {
    slug: 'numpy-co-ban',
    module: 'B',
    label: 'Bài 10 · NumPy cơ bản',
    title: 'NumPy cơ bản: tính toán trên cả dãy số',
    description:
      'Mảng và shape, lấy hàng và cột, hai kiểu nhân, tính theo axis, lọc theo điều kiện và broadcasting, giải thích bằng ma trận nhỏ ở bài 8.',
    eyebrow: 'Bài 10',
    date: '16/12/2026',
    readTime: '14 phút đọc',
    tags: ['NumPy', 'shape', 'axis'],
  },
  {
    slug: 'pandas-co-ban',
    module: 'B',
    label: 'Bài 11 · pandas cơ bản',
    title: 'pandas cơ bản: làm việc với bảng dữ liệu',
    description:
      'Chọn cột, lọc dòng, loc và iloc, sắp xếp, groupby, ô trống và ghép hai bảng, làm trên một bảng bán hàng nhỏ.',
    eyebrow: 'Bài 11',
    date: '16/12/2026',
    readTime: '15 phút đọc',
    tags: ['pandas', 'groupby', 'Bảng dữ liệu'],
  },
];

const moduleInfo: Record<ModuleKey, string> = {
  A: 'Tỉ lệ, xác suất, ma trận.',
  B: 'Đọc code Python, NumPy, pandas.',
  C: 'AI, chatbot, agent, RAG, viết prompt, dùng AI trong công việc.',
  D: 'An toàn khi dùng AI, dữ liệu cá nhân, lập luận, đọc số liệu.',
};

// Bốn module của đề thi kèm các bài thuộc module đó. Dùng cho trang chủ, trang từng module và mục lục bên trái.
export const lessonGroups = (['A', 'B', 'C', 'D'] as const).map((key) => ({
  key,
  href: `/module/${key.toLowerCase()}`,
  name: moduleNames[key],
  info: moduleInfo[key],
  lessons: lessons.filter((l) => l.module === key),
}));

export function findLesson(slug: string) {
  const lesson = lessons.find((item) => item.slug === slug);
  if (!lesson) throw new Error(`Không có bài: ${slug}`);
  return lesson;
}

export const href = (slug: string) => `/bai-viet/${slug}`;
