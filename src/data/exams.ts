// Đề luyện lấy từ github.com/hieubui2409/ai20k-exam-prep (file index.html, biến EXAMS).
// ai20k.json: 6 đề tổng hợp (60 câu, 90 phút) và 12 chuyên đề (30 câu, 45 phút).
// Đề ôn tập (on-tap.json): 3 đề 60 câu theo bài A, C, D, E1–E2, gồm câu chọn từ ngân hàng trên và câu tự soạn.
// Đề sát cấu trúc thi (sat-de.json): 3 đề từ bộ mô phỏng ngày thi của hungbil.github.io/AI-TEST,
// 2 đề ghép theo cùng cấu trúc từ bộ đề đó và github.com/LysLama/vinuni-ai-thuc-chien.
// Đề nâng cao (nang-cao.json): 2 đề từ câu khó của LysLama. Lời giải chi tiết được soạn lại cho mọi câu.
import raw from './de/ai20k.json';
import review from './de/on-tap.json';
import mock from './de/sat-de.json';
import hard from './de/nang-cao.json';

export type QType = 'mcq' | 'numeric' | 'output' | 'essay' | 'code';

export interface Question {
  id: string;
  module: 'A' | 'B' | 'C' | 'D' | 'E';
  level: string;
  type: QType;
  points: number;
  prompt: string;
  explanation: string;
  long?: string;
  tags?: string[];
  ref?: string;
  domain?: string | null;
  sfia?: string | null;
  options?: { key: string; text: string }[];
  answer?: string;
  distractors?: Record<string, string>;
  value?: number | string;
  tol?: number;
  unit?: string | null;
  accept?: string[];
  ignore_case?: boolean;
  mistakes?: { value: number | string; why: string }[];
  rubric?: { criterion: string; points: number }[];
  model_answer?: string;
}

export interface Exam {
  id: string;
  code: string;
  title: string;
  kind: 'full' | 'topic' | 'review' | 'mock' | 'hard';
  group?: 'toan' | 'code' | 'ai' | 'logic';
  duration_minutes: number;
  total_points: number;
  instructions?: string;
  sources?: string[];
  desc?: { summary?: string; bullets?: string[]; types?: string };
  questions: Question[];
}

export const reviewExams = review as unknown as Exam[];
export const mockExams = mock as unknown as Exam[];
export const hardExams = hard as unknown as Exam[];
export const exams = [...reviewExams, ...mockExams, ...hardExams, ...(raw as unknown as Exam[])];

export const examSlug = (e: Exam) => e.id.toLowerCase();
export const examHref = (e: Exam) => `/luyen-de/${examSlug(e)}`;

export const fullExams = exams.filter((e) => e.kind === 'full');

export const topicGroups = (
  [
    ['toan', 'Toán'],
    ['code', 'Lập trình và dữ liệu'],
    ['ai', 'AI và vận hành'],
    ['logic', 'Logic và đạo đức'],
  ] as const
).map(([key, name]) => ({ key, name, exams: exams.filter((e) => e.kind === 'topic' && e.group === key) }));

// Đề tổng hợp chia phần theo module, chuyên đề chia phần theo mức độ
const MODULE: Record<string, string> = {
  A: 'Toán và định lượng',
  B: 'Lập trình và dữ liệu',
  C: 'AI và sản phẩm AI',
  D: 'Logic, đạo đức và hành vi',
};
const PART: Record<string, string> = { A: 'Nhận biết', B: 'Thông hiểu', C: 'Vận dụng', D: 'Vận dụng cao' };
const REVIEW: Record<string, string> = {
  A: 'Toán',
  C: 'AI và cách dùng AI',
  D: 'An toàn, đạo đức và lập luận',
  E: 'Machine Learning',
};
const NAMES = { full: MODULE, topic: PART, review: REVIEW, mock: MODULE, hard: MODULE };
// Đề ôn tập bỏ phần B (lập trình) nên chỉ ghi tên phần, không ghi chữ cái
export const sectionName = (e: Exam, m: string) =>
  e.kind === 'review' ? REVIEW[m] ?? '' : `Phần ${m} · ${NAMES[e.kind][m] ?? ''}`;

export const LEVEL: Record<string, string> = {
  'nhan-biet': 'Nhận biết',
  'thong-hieu': 'Thông hiểu',
  'van-dung': 'Vận dụng',
  'van-dung-cao': 'Vận dụng cao',
};

export const TYPE: Record<QType, string> = {
  mcq: 'Trắc nghiệm',
  numeric: 'Điền số',
  output: 'Điền kết quả',
  essay: 'Tự luận',
  code: 'Code viết tay',
};

export const pts = (n: number) => n.toLocaleString('vi-VN', { maximumFractionDigits: 2 });
