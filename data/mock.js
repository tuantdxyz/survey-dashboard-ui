// Mock survey questions used when API is in mock mode
// Each question includes a type and possible options where applicable
export const mockQuestions = [
  {
    id: 1,
    type: "rank",
    question: "Xếp hạng các tính năng sau từ 1 (yếu) đến 5 (tốt)",
    options: ["Tính năng A", "Tính năng B", "Tính năng C", "Tính năng D", "Tính năng E"]
  },
  {
    id: 2,
    type: "choice",
    question: "Bạn thích màu nào nhất?",
    options: ["Đỏ", "Xanh", "Vàng", "Xám"]
  },
  {
    id: 3,
    type: "checkbox",
    question: "Bạn sử dụng những công cụ nào sau đây?",
    options: ["Google Docs", "Microsoft Word", "Notion", "Evernote"]
  },
  {
    id: 4,
    type: "selectbox",
    question: "Chọn quốc gia của bạn",
    options: ["Việt Nam", "Thailand", "Singapore", "Malaysia"]
  },
  {
    id: 5,
    type: "text",
    question: "Bạn có đề xuất cải tiến nào không?",
    placeholder: "Nhập câu trả lời của bạn tại đây"
  }
];
