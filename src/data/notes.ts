// Ghi chú ôn theo từ khóa. Mỗi mục: từ khóa + giải thích một câu (+ ví dụ nếu cần).
// Chỉ ghi những gì đã học trong các bài. Học bài mới: thêm nhóm mới hoặc thêm dòng vào nhóm phù hợp.
export type Note = {
  term: string;
  def: string;
  ex?: string;
};

export type NoteGroup = {
  lesson: number;
  id: string;
  title: string;
  notes: Note[];
};

export const noteGroups: NoteGroup[] = [
  {
    lesson: 1,
    id: 'ai',
    title: 'AI và học máy',
    notes: [
      { term: 'AI (Artificial Intelligence, trí tuệ nhân tạo)', def: 'máy tính làm được những việc trước đây cần trí thông minh của con người: nhìn và nhận ra khuôn mặt, nghe hiểu lời nói, dịch, viết, đưa ra gợi ý.', ex: 'mở khóa bằng khuôn mặt, Google Dịch, YouTube gợi ý video, lọc thư rác' },
      { term: 'Machine Learning (học máy)', def: 'máy tự rút ra quy luật từ dữ liệu, thay vì người viết luật sẵn.', ex: 'lọc thư rác, gợi ý phim' },
      { term: 'Deep Learning (học sâu)', def: 'Machine Learning dùng mạng nơ-ron nhiều lớp (mô phỏng não người), giỏi với ảnh, âm thanh, chữ.', ex: 'mở khóa bằng khuôn mặt, chuyển giọng nói thành chữ' },
      { term: 'LLM (Large Language Model, mô hình ngôn ngữ lớn)', def: 'Deep Learning luyện trên lượng chữ khổng lồ, đọc hiểu và viết được như người.', ex: 'ChatGPT, Gemini, Claude' },
      { term: 'AI ⊃ ML ⊃ DL ⊃ LLM', def: 'bốn khái niệm lồng vào nhau, vòng sau nằm trong vòng trước. AI rộng nhất, kể cả luật do người viết sẵn.', ex: 'máy chơi cờ, robot hút bụi tránh vật cản là AI nhưng không nhất thiết là ML' },
      { term: 'Lập trình thường', def: 'dữ liệu + luật do người viết → kết quả. Kẻ gian đổi cách viết là luật hết tác dụng.', ex: '“email có chữ trúng thưởng thì là thư rác”' },
      { term: 'Máy “học”', def: 'đưa cho máy rất nhiều ví dụ có sẵn đáp án, máy tự tìm ra luật. Giống dạy em bé nhận ra con mèo bằng cách cho xem thật nhiều con mèo.', ex: 'cho máy xem 100.000 email đã đánh dấu “rác” / “không rác”' },
      { term: 'Mô hình (model)', def: 'thứ máy học được.' },
      { term: 'Huấn luyện (training)', def: 'quá trình cho máy học.' },
      { term: 'Suy luận (inference)', def: 'dùng mô hình đã học xong để trả lời câu hỏi mới.' },
    ],
  },
  {
    lesson: 1,
    id: 'chatbot',
    title: 'Chatbot',
    notes: [
      { term: 'Chatbot', def: 'chương trình trò chuyện với người bằng chữ hoặc giọng nói: bạn hỏi, nó trả lời.' },
      { term: 'ELIZA', def: 'chatbot đầu tiên, ra đời năm 1966. Không hiểu gì cả, chỉ bắt từ khóa trong câu rồi lắp vào câu trả lời có sẵn.' },
      { term: 'Chatbot kịch bản', def: 'chạy theo kịch bản viết sẵn: bắt từ khóa, cho bấm nút chọn. Dễ kiểm soát, nhưng hỏi lệch kịch bản là không hiểu.', ex: 'ELIZA; tổng đài “bấm 1 để tra số dư”' },
      { term: 'Chatbot dùng LLM', def: 'tự viết câu trả lời mới cho từng câu hỏi. Hiểu câu hỏi tự nhiên, trả lời được nhiều chủ đề, nhưng có thể bịa.', ex: 'ChatGPT, Gemini, Claude' },
      { term: 'Đoán từ tiếp theo', def: 'cách LLM trả lời: chọn từ có khả năng cao nhất, nối vào câu, rồi lại đoán từ tiếp theo cho tới khi xong. Giống bàn phím điện thoại gợi ý từ.', ex: '“Thủ đô của Việt Nam là…” → “Hà Nội”' },
      { term: 'Hallucination (ảo giác)', def: 'LLM viết trôi chảy thông tin không có thật (tên sách, số liệu, điều luật), vì nó không tra cứu mà viết ra chữ nghe hợp lý nhất. Thông tin quan trọng phải kiểm tra lại ở nguồn gốc.' },
      { term: 'Kiến thức có hạn', def: 'chatbot chỉ biết những gì có trong dữ liệu lúc huấn luyện, trừ khi được cho công cụ tìm kiếm.' },
      { term: 'Không biết dữ liệu riêng', def: 'chatbot không biết dữ liệu của bạn hay công ty bạn, trừ khi được đưa tài liệu vào.' },
      { term: 'Chỉ nói, không làm', def: 'chatbot trả lời bằng chữ, không tự đặt lịch, gửi email hay mua hàng.' },
    ],
  },
  {
    lesson: 1,
    id: 'agent',
    title: 'AI agent',
    notes: [
      { term: 'AI agent', def: 'AI được giao mục tiêu, tự lên kế hoạch, dùng các công cụ được phép và làm nhiều bước cho tới khi xong.' },
      { term: 'Chatbot vs agent', def: 'chatbot giống nhân viên tư vấn: hỏi gì đáp nấy, kết quả là câu trả lời bằng chữ. Agent giống trợ lý được giao việc: kết quả là việc đã được làm xong.', ex: '“đặt bàn lẩu cho 4 người rồi báo nhóm”: chatbot chỉ hướng dẫn, agent tự tìm quán, đặt bàn, nhắn nhóm' },
      { term: 'Dùng công cụ', def: 'điểm cốt lõi phân biệt agent với chatbot. Chatbot thường không dùng công cụ.' },
      { term: 'ReAct (Reason + Act)', def: 'vòng lặp làm việc của agent: nghĩ bước tiếp theo → làm bằng một công cụ → xem kết quả → nghĩ tiếp.' },
      { term: 'Mô hình (LLM)', def: '“bộ não” của agent: hiểu yêu cầu, quyết định bước tiếp theo.' },
      { term: 'Công cụ (tools)', def: '“tay chân” của agent: tìm kiếm, đọc lịch, gửi email, chạy code.' },
      { term: 'Bộ nhớ', def: '“sổ ghi chép” của agent: nhớ đã làm gì, kết quả ra sao.' },
      { term: 'Luật kiểm soát', def: '“quy định công ty” của agent: được dùng công cụ nào, việc gì phải hỏi người.' },
    ],
  },
  {
    lesson: 1,
    id: 'rui-ro',
    title: 'Rủi ro và an toàn',
    notes: [
      { term: 'Rủi ro chính', def: 'AI nói chung: sai lệch do dữ liệu. Chatbot: bịa thông tin. Agent: làm sai việc thật, khó hoàn tác.', ex: 'email gửi nhầm cho khách, tiền chuyển nhầm không lấy lại được' },
      { term: 'Quyền tối thiểu', def: 'chỉ cho agent đúng những công cụ cần cho việc đó.' },
      { term: 'Con người duyệt', def: 'người phải duyệt mọi việc không hoàn tác được: chuyển tiền, xóa dữ liệu, gửi ra ngoài.' },
      { term: 'Giới hạn số bước và chi phí', def: 'để agent không chạy mãi.' },
      { term: 'Ghi nhật ký', def: 'ghi lại mọi việc agent đã làm để kiểm tra.' },
      { term: 'Mẹo đề thi', def: 'hỏi biện pháp quan trọng nhất trước khi cho agent dùng công cụ hoàn tiền / xóa / gửi email → chọn con người duyệt và quyền tối thiểu.' },
    ],
  },
  {
    lesson: 2,
    id: 'bon-cach',
    title: 'Bốn cách dạy AI chuyện công ty',
    notes: [
      { term: 'Foundation model (mô hình nền tảng)', def: 'mô hình lớn đã huấn luyện sẵn trên dữ liệu khổng lồ, dùng được cho nhiều việc. Doanh nghiệp gần như luôn bắt đầu từ đây.', ex: 'GPT, Gemini, Claude' },
      { term: 'Prompt engineering', def: 'viết câu lệnh, chỉ dẫn rõ ràng hơn mà không đổi mô hình. Rẻ nhất, nhanh nhất, thử đầu tiên. Như dặn dò nhân viên kỹ hơn.' },
      { term: 'RAG', def: 'tìm tài liệu liên quan, kẹp vào câu hỏi, rồi mới để mô hình trả lời. Mô hình không đổi. Như cho nhân viên thi được mở sổ tay công ty.' },
      { term: 'Fine-tuning (tinh chỉnh)', def: 'huấn luyện thêm mô hình có sẵn trên nhiều cặp ví dụ đầu vào → đầu ra để đổi cách nó trả lời. Như gửi nhân viên đi học khóa nghiệp vụ.' },
      { term: 'Train model từ đầu', def: 'tạo mô hình mới hoàn toàn từ con số 0. Với LLM: cực đắt, gần như không bao giờ là đáp án cho doanh nghiệp thường.' },
      { term: 'Thứ tự thử', def: 'prompt engineering → RAG → fine-tuning → train từ đầu. Rẻ, nhanh trước; chỉ lên nấc đắt khi cách rẻ không đủ.' },
    ],
  },
  {
    lesson: 2,
    id: 'rag',
    title: 'RAG',
    notes: [
      { term: 'RAG (Retrieval-Augmented Generation)', def: 'tạo câu trả lời có tìm tài liệu bổ trợ: trả lời theo dữ liệu doanh nghiệp, không chỉ theo những gì mô hình tự nhớ.' },
      { term: 'Pipeline RAG', def: 'thu thập → parse → chunking → embedding → vector store → retrieval → augmentation → generation. 5 bước đầu chuẩn bị trước, 3 bước sau chạy mỗi lần hỏi.' },
      { term: 'Parse', def: 'đọc và lấy chữ ra khỏi PDF, Word, HTML.' },
      { term: 'Chunking', def: 'cắt tài liệu dài thành đoạn nhỏ để tìm chính xác hơn.' },
      { term: 'Embedding', def: 'dãy số thể hiện ý nghĩa của một đoạn chữ. Gần nghĩa thì dãy số gần nhau, dù khác chữ.', ex: '“học phí bao nhiêu?” gần với “bảng giá khóa học”' },
      { term: 'Vector store / vector database', def: 'nơi lưu và lập chỉ mục embedding để tìm nhanh.' },
      { term: 'Nearest-neighbor search', def: 'tìm những đoạn có embedding gần câu hỏi nhất.' },
      { term: 'Retrieval', def: 'bước tìm các đoạn tài liệu liên quan nhất tới câu hỏi.' },
      { term: 'Augmentation', def: 'bước kẹp đoạn tài liệu tìm được vào prompt làm context.' },
      { term: 'Generation', def: 'bước mô hình dùng context để viết câu trả lời.' },
      { term: 'Dịch vụ AWS cho vector', def: 'nơi lưu embedding: Amazon OpenSearch Service / Serverless, Aurora PostgreSQL, RDS for PostgreSQL. Lo trọn quy trình RAG: Knowledge Bases của Amazon Bedrock.' },
    ],
  },
  {
    lesson: 2,
    id: 'chon-cach',
    title: 'Chọn cách nào',
    notes: [
      { term: 'Chọn RAG khi', def: 'dữ liệu hay thay đổi, phải trả lời theo tài liệu doanh nghiệp, cần dẫn nguồn, muốn giảm bịa, không muốn huấn luyện lại, cần giới hạn phạm vi kiến thức.', ex: 'chatbot học phí, lịch khai giảng đổi mỗi tháng' },
      { term: 'Chọn fine-tuning khi', def: 'cần đổi phong cách, giọng văn, cấu trúc câu trả lời, làm tốt tác vụ chuyên biệt, có nhiều cặp ví dụ mẫu.', ex: 'chatbot nói đúng giọng thương hiệu từ 5.000 hội thoại mẫu' },
      { term: 'Chọn prompt engineering khi', def: 'muốn cải thiện câu trả lời mà không đổi mô hình, nhanh, rẻ, chưa có dữ liệu.' },
      { term: 'Kết hợp RAG + fine-tuning', def: 'khi vừa cần kiến thức mới vừa cần phong cách riêng.' },
      { term: 'Train mô hình học máy', def: 'khi bài toán là dự đoán / phân loại trên dữ liệu bảng của công ty, không phải trò chuyện.', ex: 'đoán học sinh bỏ học, giao dịch gian lận' },
      { term: 'Bẫy fine-tune', def: 'fine-tune không phải cách cập nhật dữ kiện hay đổi: mô hình không nhớ chính xác con số và phải train lại mỗi lần dữ liệu đổi.' },
    ],
  },
  {
    lesson: 2,
    id: 'danh-gia-rag',
    title: 'Đánh giá chatbot RAG',
    notes: [
      { term: 'Context relevance', def: 'tài liệu tìm được có liên quan tới câu hỏi không. Thấp → hỏng bước tìm.' },
      { term: 'Faithfulness', def: 'câu trả lời có bám đúng tài liệu được đưa vào không. Thấp → hỏng bước viết, mô hình thêm thông tin không có.' },
      { term: 'Human evaluation', def: 'con người chấm những thứ máy khó đo: hữu ích, tự nhiên, đúng giọng thương hiệu, thuyết phục.' },
      { term: 'Recall', def: 'trong các trường hợp thật sự “có”, bắt được bao nhiêu. Ưu tiên khi bỏ sót nguy hiểm.', ex: 'phát hiện bệnh' },
      { term: 'F1 score', def: 'cân bằng precision và recall; dùng khi cả báo nhầm lẫn bỏ sót đều quan trọng, hoặc dữ liệu lệch.' },
    ],
  },
];
