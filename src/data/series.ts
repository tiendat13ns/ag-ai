// Danh sách bài học. Mỗi ngày học thêm một bài: tạo file trong src/pages/bai-viet/ rồi thêm một mục vào đây.
export type Lesson = {
  slug: string;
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
    label: 'Bài 2 · RAG, fine-tuning và train model',
    title: 'RAG, fine-tuning hay train model: doanh nghiệp nên chọn cách nào?',
    description:
      'AI có sẵn không biết chuyện công ty bạn. Bốn cách giúp nó làm được việc: prompt engineering, RAG, fine-tuning, train từ đầu. Mỗi cách hợp với tình huống nào, và cách đọc đề để chọn đúng.',
    eyebrow: 'Bài 2',
    date: '13/12/2026',
    readTime: '15 phút đọc',
    tags: ['RAG', 'Fine-tuning', 'Train model'],
  },
];

export function findLesson(slug: string) {
  const lesson = lessons.find((item) => item.slug === slug);
  if (!lesson) throw new Error(`Không có bài: ${slug}`);
  return lesson;
}

export const href = (slug: string) => `/bai-viet/${slug}`;
