import type { ProjectItem } from './types';

export const jprepIms: ProjectItem = {
  "slug": "jprep-ims",
  "title": "JPREP IMS",
  "description": "Hệ thống quản trị vận hành nội bộ cho tổ chức giáo dục tại Nhật Bản, xử lý lịch giảng dạy, phân công giảng viên và phê duyệt chấm công.",
  "imageUrl": "https://framerusercontent.com/images/9fTx0ZWwTrzsP1VTLbhBBLV8.png?width=1600&height=1200",
  "client": "JPREP",
  "role": "UI/UX Designer",
  "overview": "JPREP IMS là nền tảng nội bộ phục vụ công tác quản lý vận hành giảng dạy của tổ chức giáo dục JPREP tại Nhật Bản. Hệ thống xử lý khối lượng dữ liệu lớn dạng bảng (table-heavy UI) với các nghiệp vụ chính: sắp xếp lịch dạy, phân công giảng viên, ghi nhận công việc, phê duyệt chấm công và xuất dữ liệu.",
  "startDate": "6 thg 5, 2022",
  "articleBlocks": [
    {
      "type": "h2",
      "text": "1. Bài toán thiết kế"
    },
    {
      "type": "p",
      "text": "Người dùng chính của hệ thống là giáo viên và nhân viên hành chính tại Nhật Bản — nhóm đối tượng cần thao tác nhanh, chính xác trong không gian màn hình giới hạn mà không phải mất thời gian làm quen lại giao diện."
    },
    {
      "type": "ul",
      "items": [
        "Hiển thị mật độ thông tin cao trong bảng: Thời gian, tên lớp, trạng thái bài giảng, kết quả chấm công và ghi chú cần nằm gọn trong tầm mắt.",
        "Luồng phê duyệt nhiều trạng thái: Phân biệt rõ các trạng thái đang xử lý, đã phê duyệt, từ chối và yêu cầu sửa đổi.",
        "Tối ưu popup xác nhận: Các biểu mẫu điều chỉnh công việc mở qua popup ngay trên bảng dữ liệu để giữ nguyên ngữ cảnh tra cứu."
      ]
    },
    {
      "type": "p",
      "text": "Vì lý do bảo mật thông tin nội bộ theo thỏa thuận NDA giữa VNEXT và khách hàng JPREP, phần hình ảnh minh họa chỉ hiển thị một số màn hình đại diện. Vui lòng liên hệ trực tiếp nếu cần trao đổi sâu hơn về quy trình nghiệp vụ của dự án.",
      "italic": true
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/kGZkv3mAobKjfV2NA3USBTlN4c.png",
      "width": 2182,
      "height": 1392
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/hnyw64nHA4XqctjpPbRXysKiBSI.png",
      "width": 1738,
      "height": 910
    }
  ]
};
