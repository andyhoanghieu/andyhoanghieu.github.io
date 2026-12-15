import type { ProjectItem } from './types';

export const eduplaxQuiz: ProjectItem = {
  "slug": "eduplax-quiz",
  "title": "EduplaX - Quiz",
  "description": "Hệ thống ngân hàng câu hỏi, giao bài kiểm tra và chấm điểm trực tuyến phục vụ đồng thời giáo viên và học sinh.",
  "imageUrl": "https://framerusercontent.com/images/hLE0HCT9hILpnBGjxWy1grY56hA.png?width=1440&height=1024",
  "featured": true,
  "client": "EduplaX",
  "role": "UI/UX Designer",
  "overview": "EduplaX Quiz là phân hệ kiểm tra và đánh giá trực tuyến trong nền tảng EduplaX. Tôi phụ trách thiết kế trọn vẹn 3 luồng cốt lõi: Trình tạo câu hỏi cho giáo viên, Modal cấu hình giao bài (chấm điểm, hệ số, điều kiện nộp) và Giao diện làm bài thi cho học sinh.",
  "startDate": "3 thg 8, 2022",
  "articleBlocks": [
    {
      "type": "h2",
      "text": "1. Bài toán & Luồng nghiệp vụ"
    },
    {
      "type": "p",
      "text": "Các công cụ tạo đề kiểm tra truyền thống thường tách việc nhập nội dung, gán thẻ chương trình học và cấu hình đáp án sang nhiều màn hình khác nhau, khiến giáo viên mất nhiều thời gian thao tác lặp lại khi soạn một bộ đề lớn (tối đa 50 câu/đề). Trong khi đó, học sinh cần một giao diện làm bài rõ ràng, dễ theo dõi tiến độ câu chưa làm và không bị rối khi gặp câu hỏi nhiều lựa chọn."
    },
    {
      "type": "h2",
      "text": "2. Giải pháp cho 3 phân hệ chính"
    },
    {
      "type": "h3",
      "text": "Phân hệ 1: Trình tạo câu hỏi một trang (Single-page Creator)"
    },
    {
      "type": "p",
      "text": "Toàn bộ thao tác soạn câu hỏi được gom vào một không gian làm việc duy nhất:"
    },
    {
      "type": "ul",
      "items": [
        "Vùng nhập nội dung trung tâm: Hỗ trợ tạo câu hỏi trắc nghiệm, tự luận hoặc điền khuyết (fill-in-the-blank) kèm ô nhập giới hạn ký tự (50–200 ký tự) và thêm/xóa linh hoạt các phương án A/B/C/D.",
        "Thanh cấu hình metadata: 3 dropdown chọn nhanh dạng câu hỏi, mức độ khó và thang điểm.",
        "Cột cây thư mục bên trái: Cho phép giáo viên gắn thẻ câu hỏi trực tiếp theo cấu trúc Trường → Lớp → Chương học và thêm hashtag kỹ năng để tái sử dụng trong ngân hàng đề."
      ]
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/hLE0HCT9hILpnBGjxWy1grY56hA.png?width=1440&height=1024",
      "width": 720,
      "height": 512
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/Nxp5IXYyeMx9APivcg9G820YuaA.png?width=1440&height=1024",
      "width": 720,
      "height": 512
    },
    {
      "type": "h3",
      "text": "Phân hệ 2: Modal Giao bài & Cấu hình chấm điểm"
    },
    {
      "type": "p",
      "text": "Thay vì chuyển sang một trang cài đặt riêng, thao tác giao bài được đóng gói trong modal để giáo viên cấu hình nhanh ngay sau khi chọn đề: chọn lớp hoặc nhóm học sinh, thiết lập hệ số điểm và công thức tính, bật/tắt quyền làm lại, nộp muộn hoặc xem đáp án sau khi hoàn thành."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/AQKpFTwBL90SW3GAV65ctpChCQ.png?width=1440&height=1024",
      "width": 720,
      "height": 512
    },
    {
      "type": "h3",
      "text": "Phân hệ 3: Giao diện làm bài & Phản hồi kết quả"
    },
    {
      "type": "ul",
      "items": [
        "Bố cục 2 cột rõ ràng: Cột trái hiển thị nội dung câu hỏi; cột phải là bảng điều hướng toàn bộ câu hỏi đánh dấu theo mã màu (đã làm, chưa làm, đang chọn) cùng đồng hồ đếm ngược.",
        "Chống chọn sai logic: Với câu hỏi nhiều đáp án (multiple choice), hệ thống tự động khóa các lựa chọn còn lại khi học sinh đã chọn đủ số lượng tối đa quy định.",
        "Phản hồi tức thì sau khi nộp: Hiển thị trực quan câu đúng/sai bằng màu xanh/đỏ và liệt kê các biến thể đáp án được chấp nhận đối với dạng câu điền khuyết."
      ]
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/eioa0f3sJgHCSUVJdnRoRpQx0c.png?width=2880&height=2048",
      "width": 1440,
      "height": 1024
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/Kd1U7tkKqm4aqryafmxM55Yphg.png?width=2880&height=2048",
      "width": 1440,
      "height": 1024
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/Hk8kJDTr3THGACDVyBsPJVFhaM.png?width=2880&height=2048",
      "width": 1440,
      "height": 1024
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/EzRR2OrmOwReHYsv4NW447DvCU.png?width=2880&height=2048",
      "width": 1440,
      "height": 1024
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/l1IBkXJqhpROjJCidmWroQ3Qug.png?width=2880&height=2048",
      "width": 1440,
      "height": 1024
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/iAiJ8IEDHTy7SJQwG04eIvExixQ.png?width=2880&height=2048",
      "width": 1440,
      "height": 1024
    }
  ]
};
