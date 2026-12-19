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
    label: 'C1 · AI, chatbot và AI agent',
    title: 'AI, chatbot và AI agent là gì?',
    description:
      'Ba khái niệm nghe ở khắp nơi, giải thích từ con số 0: AI là gì, máy “học” nghĩa là gì, chatbot trả lời bạn bằng cách nào, và AI agent khác chatbot ở đâu.',
    eyebrow: 'Bài C1',
    date: '12/12/2026',
    readTime: '12 phút đọc',
    tags: ['AI', 'Chatbot', 'AI Agent'],
  },
  {
    slug: 'rag-fine-tune',
    module: 'C',
    label: 'C2 · RAG, fine-tuning và train model',
    title: 'RAG, fine-tuning hay train model: doanh nghiệp nên chọn cách nào?',
    description:
      'AI có sẵn không biết chuyện công ty bạn. Bốn cách giúp nó làm được việc: prompt engineering, RAG, fine-tuning, train từ đầu. Mỗi cách hợp với tình huống nào, và cách đọc đề để chọn đúng.',
    eyebrow: 'Bài C2',
    date: '13/12/2026',
    readTime: '15 phút đọc',
    tags: ['RAG', 'Fine-tuning', 'Train model'],
  },
  {
    slug: 'dung-ai-an-toan',
    module: 'D',
    label: 'D1 · Dùng AI an toàn và đúng mực',
    title: 'Dùng AI sao cho an toàn và đúng mực?',
    description:
      'AI có thể bịa, làm lộ dữ liệu, thiên vị, bị dùng để giả mạo và bị lừa. Năm rủi ro này kể bằng những vụ việc có thật, kèm cách chọn đáp án cho câu tình huống “bạn nên làm gì?”.',
    eyebrow: 'Bài D1',
    date: '14/12/2026',
    readTime: '14 phút đọc',
    tags: ['An toàn', 'Dữ liệu cá nhân', 'Deepfake'],
  },
  {
    slug: 'co-nen-dung-ai',
    module: 'C',
    label: 'C3 · Việc này có nên dùng AI không?',
    title: 'Việc này có nên dùng AI không?',
    description:
      'Bắt đầu từ vấn đề chứ không từ công cụ, biết khi nào một công thức Excel là đủ, đo trước đo sau, thử nhỏ rồi mới làm lớn, và xử lý tình huống “chatbot chỉ đúng 6 trên 10 câu”.',
    eyebrow: 'Bài C3',
    date: '15/12/2026',
    readTime: '13 phút đọc',
    tags: ['Tư duy sản phẩm', 'Đo lường', 'Triển khai'],
  },
  {
    slug: 'viet-prompt',
    module: 'C',
    label: 'C4 · Viết prompt cho AI làm đúng ý',
    title: 'Viết prompt thế nào để AI làm đúng ý?',
    description:
      'Năm phần của một prompt tốt, cách cho AI xem ví dụ mẫu, cách sửa khi AI trả lời chưa ổn, và ba từ khóa hay gặp trong đề: token, context window, temperature.',
    eyebrow: 'Bài C4',
    date: '15/12/2026',
    readTime: '12 phút đọc',
    tags: ['Prompt', 'Token', 'Temperature'],
  },
  {
    slug: 'lap-luan-so-lieu',
    module: 'D',
    label: 'D2 · Lập luận và đọc số liệu',
    title: 'Lập luận và đọc số liệu thế nào để không bị lừa?',
    description:
      'Câu “nếu… thì…”, cách phủ định cho đúng, những kiểu lập luận sai hay gặp, bẫy phần trăm, trung bình và trung vị, và vì sao AI “đúng 99%” vẫn báo nhầm nhiều.',
    eyebrow: 'Bài D2',
    date: '15/12/2026',
    readTime: '14 phút đọc',
    tags: ['Logic', 'Ngụy biện', 'Số liệu'],
  },
  {
    slug: 'toan-xac-suat',
    module: 'A',
    label: 'A1 · Toán cơ bản 1: tỉ lệ và xác suất',
    title: 'Toán cơ bản 1: tỉ lệ, xác suất và độ lệch',
    description:
      'Chia theo tỉ lệ, trung bình có trọng số, ba quy tắc xác suất “và”, “hoặc”, “ít nhất một”, rút không hoàn lại, giá trị kỳ vọng và độ lệch chuẩn.',
    eyebrow: 'Bài A1',
    date: '15/12/2026',
    readTime: '15 phút đọc',
    tags: ['Toán', 'Xác suất', 'Độ lệch chuẩn'],
  },
  {
    slug: 'toan-ma-tran-dao-ham',
    module: 'A',
    label: 'A2 · Toán cơ bản 2: ma trận',
    title: 'Toán cơ bản 2: ma trận và cách tính det',
    description:
      'Cộng, trừ, nhân ma trận, cách “chia” bằng ma trận nghịch đảo, và cách tính định thức (det) 2 × 2, 3 × 3, từng bước với số nhỏ.',
    eyebrow: 'Bài A2',
    date: '15/12/2026',
    readTime: '16 phút đọc',
    tags: ['Toán', 'Ma trận', 'Định thức'],
  },
  {
    slug: 'doc-code-python',
    module: 'B',
    label: 'B1 · Đọc code Python cơ bản',
    title: 'Đọc code Python cơ bản: đoạn này in ra gì?',
    description:
      'Cách lần theo từng dòng code trên giấy: biến, phép tính, list, if, vòng lặp for, dict và hàm, kèm những bẫy hay gặp trong đề.',
    eyebrow: 'Bài B1',
    date: '16/12/2026',
    readTime: '15 phút đọc',
    tags: ['Python', 'List', 'Vòng lặp'],
  },
  {
    slug: 'numpy-co-ban',
    module: 'B',
    label: 'B2 · NumPy cơ bản',
    title: 'NumPy cơ bản: tính toán trên cả dãy số',
    description:
      'Mảng và shape, lấy hàng và cột, hai kiểu nhân, tính theo axis, lọc theo điều kiện và broadcasting, giải thích bằng ma trận nhỏ ở bài A2.',
    eyebrow: 'Bài B2',
    date: '16/12/2026',
    readTime: '14 phút đọc',
    tags: ['NumPy', 'shape', 'axis'],
  },
  {
    slug: 'pandas-co-ban',
    module: 'B',
    label: 'B3 · pandas cơ bản',
    title: 'pandas cơ bản: làm việc với bảng dữ liệu',
    description:
      'Chọn cột, lọc dòng, loc và iloc, sắp xếp, groupby, ô trống và ghép hai bảng, làm trên một bảng bán hàng nhỏ.',
    eyebrow: 'Bài B3',
    date: '16/12/2026',
    readTime: '15 phút đọc',
    tags: ['pandas', 'groupby', 'Bảng dữ liệu'],
  },
  {
    slug: 'machine-learning-fundamentals',
    module: 'E',
    label: 'E1 · Machine Learning Fundamentals',
    title: 'Machine Learning Fundamentals',
    description:
      'Feature và label, supervised và unsupervised learning, regression và classification, cách chia train, validation, test và lỗi data leakage, giải thích bằng một ví dụ đoán học viên sắp nghỉ học.',
    eyebrow: 'Bài E1',
    date: '17/12/2026',
    readTime: '10 phút đọc',
    tags: ['Feature & label', 'Train/test split', 'Data leakage'],
  },
  {
    slug: 'linear-regression',
    module: 'E',
    label: 'E2 · Linear Regression',
    title: 'Linear Regression',
    description:
      'Đoán một con số bằng một đường thẳng: weight và bias nghĩa là gì, cách tính ra giá đoán, và máy dựa vào đâu để chọn đường thẳng tốt nhất.',
    eyebrow: 'Bài E2',
    date: '17/12/2026',
    readTime: '8 phút đọc',
    tags: ['Weight', 'Bias', 'Residual'],
  },
  {
    slug: 'gradient-descent',
    module: 'E',
    label: 'E3 · Gradient Descent',
    title: 'Gradient Descent',
    description:
      'Máy tự chỉnh weight thế nào để đoán bớt sai: loss, gradient, learning rate, epoch và batch, giải thích bằng chuyện xuống núi trong sương mù. Thêm phần một nơ-ron và backpropagation ở mức cơ bản.',
    eyebrow: 'Bài E3',
    date: '17/12/2026',
    readTime: '10 phút đọc',
    tags: ['Loss', 'Learning rate', 'Epoch'],
  },
  {
    slug: 'xac-suat-toan-phan-bayes',
    module: 'A',
    label: 'A3 · Toán cơ bản 3: xác suất toàn phần và Bayes',
    title: 'Toán cơ bản 3: xác suất toàn phần, Bayes và “đúng k lần”',
    description:
      'Phân biệt độc lập và xung khắc, vẽ cây xác suất, tính xác suất toàn phần, đoán ngược bằng Bayes (kể cả hai lần xét nghiệm dương tính), “đúng k lần” và phương sai của biến có–không.',
    eyebrow: 'Bài A3',
    date: '19/12/2026',
    readTime: '14 phút đọc',
    tags: ['Toán', 'Bayes', 'Xác suất toàn phần'],
  },
  {
    slug: 'he-phuong-trinh-rank',
    module: 'A',
    label: 'A4 · Toán cơ bản 4: hệ phương trình, rank, vector',
    title: 'Toán cơ bản 4: hệ phương trình, rank và vector',
    description:
      'Giải hệ hai phương trình, viết thành A · x = b, khi nào không có nghiệm duy nhất, rank là gì, và tích vô hướng, cosine similarity dùng trong RAG.',
    eyebrow: 'Bài A4',
    date: '19/12/2026',
    readTime: '13 phút đọc',
    tags: ['Toán', 'Rank', 'Cosine similarity'],
  },
  {
    slug: 'thuat-toan-euclid',
    module: 'B',
    label: 'B4 · Thuật toán Euclid và đọc vòng lặp',
    title: 'Thuật toán Euclid và đọc vòng lặp',
    description:
      'Tìm ước chung lớn nhất bằng chia lấy dư, viết bằng vòng lặp và đệ quy, bốn lỗi hay gặp trong đề “tìm lỗi”, và cách đọc continue, break, dict trong vòng lặp.',
    eyebrow: 'Bài B4',
    date: '19/12/2026',
    readTime: '13 phút đọc',
    tags: ['Python', 'Euclid', 'Vòng lặp'],
  },
  {
    slug: 'goi-api-python',
    module: 'B',
    label: 'B5 · Gọi API bằng Python',
    title: 'Gọi API bằng Python với requests',
    description:
      'GET và POST, params và json, timeout, token trong header, mã trạng thái 200 đến 500, raise_for_status, bắt lỗi, kiểm tra dữ liệu, và một hàm gọi API hoàn chỉnh cho câu code viết tay.',
    eyebrow: 'Bài B5',
    date: '19/12/2026',
    readTime: '14 phút đọc',
    tags: ['Python', 'API', 'requests'],
  },
  {
    slug: 'tu-luan-tinh-huong',
    module: 'C',
    label: 'C5 · Viết bài tự luận tình huống AI',
    title: 'Viết bài tự luận tình huống AI thế nào để đủ ý?',
    description:
      'Ba câu tự luận chiếm gần một phần tư điểm. Khung bốn phần, bài mẫu cho năm dạng hay gặp: chỉ số model, RAG hay fine-tune, RAG có phân quyền, model chạy thật kém, trợ lý FAQ có dữ liệu riêng tư.',
    eyebrow: 'Bài C5',
    date: '19/12/2026',
    readTime: '16 phút đọc',
    tags: ['Tự luận', 'RAG', 'Rubric'],
  },
  {
    slug: 'du-lieu-ca-nhan-phan-quyen',
    module: 'D',
    label: 'D3 · Dữ liệu cá nhân và phân quyền',
    title: 'Dữ liệu cá nhân và phân quyền trong sản phẩm AI',
    description:
      'Dữ liệu nhạy cảm, bảy nguyên tắc xử lý dữ liệu, quyền tối thiểu, phân quyền giữa các nhóm, dữ liệu giả cho demo, audit log, sự cố lộ dữ liệu và AI trong ngân hàng.',
    eyebrow: 'Bài D3',
    date: '19/12/2026',
    readTime: '13 phút đọc',
    tags: ['Dữ liệu cá nhân', 'Phân quyền', 'Audit log'],
  },
  {
    slug: 'ung-xu-nghe-nghiep',
    module: 'D',
    label: 'D4 · Ứng xử nghề nghiệp',
    title: 'Ứng xử nghề nghiệp: góp ý, nhận lỗi, giữ bí mật',
    description:
      'Góp ý khi cấp trên đề xuất hướng có rủi ro, nhận lỗi và rà soát sau sự cố không đổ lỗi, báo rủi ro sớm, bất đồng kỹ thuật, giữ bí mật công ty và khi bị yêu cầu làm điều sai.',
    eyebrow: 'Bài D4',
    date: '19/12/2026',
    readTime: '12 phút đọc',
    tags: ['Ứng xử', 'Góp ý', 'Bảo mật'],
  },
  {
    slug: 'classification-clustering',
    module: 'E',
    label: 'E4 · Classification & Clustering',
    title: 'Classification & Clustering',
    description:
      'Classification là vẽ ranh giới: Logistic Regression, KNN, Decision Tree và SVM với margin, support vectors. Clustering bằng K-means, làm tay với sáu con số.',
    eyebrow: 'Bài E4',
    date: '19/12/2026',
    readTime: '10 phút đọc',
    tags: ['SVM', 'K-means', 'Decision boundary'],
  },
  {
    slug: 'evaluation-metrics',
    module: 'E',
    label: 'E5 · Evaluation Metrics',
    title: 'Evaluation Metrics',
    description:
      'Confusion matrix, accuracy, precision, recall, F1, vì sao accuracy đánh lừa khi dữ liệu lệch lớp, đổi ngưỡng được gì mất gì, và chọn chỉ số theo cái sai nào đắt hơn.',
    eyebrow: 'Bài E5',
    date: '19/12/2026',
    readTime: '10 phút đọc',
    tags: ['Confusion matrix', 'Precision & recall', 'F1'],
  },
  {
    slug: 'overfitting-regularization',
    module: 'E',
    label: 'E6 · Overfitting & Regularization',
    title: 'Overfitting & Regularization',
    description:
      'Học vẹt và học hiểu: underfitting, overfitting, chẩn đoán bằng điểm train và validation, chữa bằng thêm dữ liệu, regularization và early stopping.',
    eyebrow: 'Bài E6',
    date: '19/12/2026',
    readTime: '9 phút đọc',
    tags: ['Overfitting', 'Regularization', 'Early stopping'],
  },
  {
    slug: 'on-tap-machine-learning',
    module: 'E',
    label: 'E7 · Ôn tập Machine Learning',
    title: 'Ôn tập Machine Learning',
    description:
      'Cả module E trên một trang, ghép thành một dự án từ đầu tới cuối, bảng “đề hay hỏi gì” và 10 câu tự kiểm tra tổng hợp.',
    eyebrow: 'Bài E7',
    date: '19/12/2026',
    readTime: '8 phút đọc',
    tags: ['Ôn tập', 'Machine Learning'],
  },
];

const moduleInfo: Record<ModuleKey, string> = {
  A: 'Tỉ lệ, xác suất, Bayes, ma trận, hệ phương trình, rank.',
  B: 'Đọc code Python, NumPy, pandas, thuật toán Euclid, gọi API.',
  C: 'AI, chatbot, agent, RAG, viết prompt, dùng AI trong công việc, viết bài tự luận.',
  D: 'An toàn khi dùng AI, dữ liệu cá nhân, phân quyền, lập luận, đọc số liệu, ứng xử nghề nghiệp.',
  E: 'Feature và label, Linear Regression, Gradient Descent, classification, metrics, overfitting.',
};

// Bốn module của đề thi (A–D) và module E học riêng về Machine Learning, kèm các bài thuộc module đó. Dùng cho trang chủ, trang từng module và mục lục bên trái.
export const lessonGroups = (['A', 'B', 'C', 'D', 'E'] as const).map((key) => ({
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
