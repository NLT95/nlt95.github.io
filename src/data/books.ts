// Kệ sách ở trang chủ. Sửa danh sách này để đổi sách trên kệ.
// w, h: độ dày và chiều cao gáy sách (px); bg: màu gáy; fg: màu chữ; band: màu viền trang trí.
export const SHELF = [
  { t: 'Nhà đầu tư thông minh', a: 'B. Graham', w: 46, h: 246, bg: '#1F3A6B', fg: '#EFE6CF', band: '#D9B86A' },
  { t: 'Tâm lý học về tiền', a: 'M. Housel', w: 40, h: 216, bg: '#E6DFCC', fg: '#24262B', band: '#8A6A2F' },
  { t: 'Phép lạ của sự tỉnh thức', a: 'Nhất Hạnh', w: 36, h: 236, bg: '#9E3429', fg: '#F2E4C8', band: '#E0C27A' },
  { t: 'Trading in the Zone', a: 'M. Douglas', w: 38, h: 222, bg: '#2B2F36', fg: '#E8E2D2', band: '#B9A16A' },
  { t: 'Đường xưa mây trắng', a: 'Nhất Hạnh', w: 56, h: 250, bg: '#55624A', fg: '#F0E8D4', band: '#D6C08A' },
  { t: 'Tư duy nhanh và chậm', a: 'D. Kahneman', w: 34, h: 226, bg: '#6B4B2E', fg: '#F1E6CF', band: '#D4B57A' },
];
export const LEANING = { t: 'Đi tìm lẽ sống', a: 'V. Frankl', w: 40, h: 206, bg: '#C49A3E', fg: '#2A2116', band: '#2A2116' };
export const LYING = [
  { t: 'Kinh Pháp Cú', w: 150, h: 26, bg: '#3D4A5C', fg: '#E9E4D6' },
  { t: 'Market Wizards', w: 170, h: 30, bg: '#7B2D26', fg: '#F0E3C8' },
];

// "Sách hay tháng này". post: tên file bài ghi chép (không có .md).
export const BOOK_OF_MONTH = {
  title: 'Nhà đầu tư thông minh',
  author: 'Benjamin Graham',
  quote: 'Đọc lại lần này, mình gạch chân ít hơn nhưng dừng lại lâu hơn ở chương về biên an toàn.',
  coverColor: '#1F3A6B',
  post: 'nha-dau-tu-thong-minh',
};
