import type { ProjectItem } from './types';

export const meeyLand: ProjectItem = {
  "slug": "meey-land",
  "title": "Meey Land",
  "description": "Tái thiết kế cổng thông tin bất động sản và luồng đăng tin đa kênh trên Web & Mobile App.",
  "imageUrl": "https://framerusercontent.com/images/HzVacDnr0sIglPM03EGCmJ8k8OY.png?width=1600&height=1200",
  "featured": true,
  "client": "Meey Group",
  "role": "UI/UX Designer",
  "overview": "Meey Land là cổng thông tin bất động sản cốt lõi trong hệ sinh thái Meey Group. Trong đợt tái thiết kế này, tôi tập trung vào trục nghiệp vụ chính: cải tiến luồng đăng tin (cho phép lưu nháp, tách trường theo loại BĐS, hỗ trợ gợi ý nội dung bằng AI), hoàn thiện trang hồ sơ môi giới, tìm kiếm và quy trình xác thực tin đăng.",
  "startDate": "15 thg 8, 2023",
  "articleBlocks": [
    {
      "type": "h2",
      "text": "1. Vấn đề của luồng đăng tin cũ"
    },
    {
      "type": "p",
      "text": "Trước khi cải tiến, quá trình đăng tin trên nền tảng gặp nhiều trở ngại khiến người dùng mới dễ bỏ dở hoặc đăng sai thông tin:"
    },
    {
      "type": "ul",
      "items": [
        "Biểu mẫu dồn quá nhiều trường thông tin một lúc, không phân biệt theo từng loại hình bất động sản.",
        "Thiếu cơ chế lưu nháp nên người dùng phải nhập lại từ đầu nếu thoát giữa chừng.",
        "Thiếu luồng xác thực người đăng và giấy tờ pháp lý, dễ phát sinh tin trùng lặp hoặc sai lệch.",
        "Chưa hỗ trợ xem trước trực quan đối với ảnh, video và tour 3D."
      ]
    },
    {
      "type": "h2",
      "text": "2. Phân nhóm đối tượng & Kiến trúc hệ thống"
    },
    {
      "type": "p",
      "text": "Giao diện được thiết kế để đáp ứng 3 nhóm người dùng chính: người bán/cho thuê cá nhân (cần hướng dẫn từng bước), môi giới chuyên nghiệp (cần trang cá nhân và quản lý tin thường xuyên) và chủ đầu tư/doanh nghiệp (cần tải lên tài liệu pháp lý, tour 3D)."
    },
    {
      "type": "h3",
      "text": "Trang chủ & Điều hướng tìm kiếm"
    },
    {
      "type": "p",
      "text": "Trang chủ đóng vai trò điểm xuất phát với thanh tìm kiếm gợi ý tự động (auto-suggest), phân nhóm bất động sản theo loại giao dịch (mua bán, cho thuê, sang nhượng, dự án) và kiểm tra trạng thái xác thực ngay khi bấm vào nút Đăng tin."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/PbhI3A6nMEngMlO60cN5iJbOoQ.png?width=1440&height=5758",
      "width": 720,
      "height": 2879
    },
    {
      "type": "h3",
      "text": "Trang cá nhân môi giới"
    },
    {
      "type": "p",
      "text": "Hồ sơ môi giới hiển thị rõ khu vực hoạt động, kinh nghiệm, danh sách tin đang đăng và trạng thái xác minh hành nghề (chưa gửi hồ sơ, đang chờ duyệt hoặc đã xác thực kèm thời hạn hiệu lực)."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/7nW7oEuQ3muGWJ1NmJbOeMx9mg.png?width=1440&height=2270",
      "width": 720,
      "height": 1135
    },
    {
      "type": "h2",
      "text": "3. Tái thiết kế luồng Đăng tin (7 bước & Trợ lý AI)"
    },
    {
      "type": "p",
      "text": "Biểu mẫu đăng tin được tách thành 7 bước rõ ràng: Chọn loại BĐS → Nhập thông tin cơ bản → Chi tiết pháp lý/hướng/tiện ích → Tải ảnh/video/3D (kéo thả sắp xếp thứ tự) → Chọn gói hiển thị → Thanh toán → Xem lại và hoàn tất."
    },
    {
      "type": "ul",
      "items": [
        "Cho phép lưu nháp ở bất kỳ bước nào để quay lại hoàn thiện sau.",
        "Hỗ trợ tính giá/m² theo thời gian thực khi người dùng nhập diện tích và tổng giá.",
        "Tích hợp chế độ gợi ý mô tả bằng AI (nhập hoặc ghi âm thông tin thô để hệ thống soạn sẵn nội dung, người dùng chỉnh sửa lại trước khi đăng)."
      ]
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/8cLYP79YCTSWHDh6uQTmWOEzMHc.png?width=1440&height=4974",
      "width": 720,
      "height": 2487
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/y2ZJXTKUP2vccvHo9475ScfvQQ.png?width=1440&height=3294",
      "width": 720,
      "height": 1647
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/2A1fhPerDvXoYLNfMpgna9vYn4.png?width=1440&height=3442",
      "width": 720,
      "height": 1721
    },
    {
      "type": "h2",
      "text": "4. Chi tiết tin đăng, Tìm kiếm & Quản lý"
    },
    {
      "type": "p",
      "text": "Trang chi tiết tin đăng, danh sách tìm kiếm (listing) và bộ lọc nâng cao được sắp xếp lại thứ tự ưu tiên thông tin: hình ảnh/tour 3D, mức giá, diện tích, bản đồ vị trí và thông tin liên hệ môi giới."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/aElRttAYBNkP66RETCcgJez9fM.png?width=3840&height=2160",
      "width": 1920,
      "height": 1080
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/IuzhCbed1Ao8MpoTIKOJcNz9mU.png?width=3840&height=2160",
      "width": 1920,
      "height": 1080
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/v0FrUdi3XvyyDqaahz0U1RhvrY.png?width=1440&height=4527",
      "width": 720,
      "height": 2263
    },
    {
      "type": "h2",
      "text": "5. Xác thực & Các trạng thái hệ thống"
    },
    {
      "type": "p",
      "text": "Hoàn thiện đầy đủ luồng quản lý tin đăng (theo dõi trạng thái chờ duyệt, đã xác thực, hết hạn, gia hạn), luồng upload giấy tờ xác thực CCCD/pháp lý BĐS và các màn hình xử lý lỗi (404, 403, cảnh báo chưa xác thực) cho cả phiên bản Web và Mobile App."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/ycGBi9EADhpUWu64kcVb7WjDlo.png?width=2880&height=2384",
      "width": 1440,
      "height": 1192
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/noV9xX192sBsn5NzWwlgdNR31i4.png?width=2880&height=1920",
      "width": 1440,
      "height": 960
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/XEd0d2oQFNnWpas4Dgwjvr5XqYI.png?width=1440&height=1248",
      "width": 720,
      "height": 624
    }
  ]
};
