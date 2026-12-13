import type { ProjectItem } from './types';

export const tadtSmarthome: ProjectItem = {
  "slug": "tadt-smarthome",
  "title": "TADT SmartHome",
  "description": "Ứng dụng điều khiển và tự động hóa thiết bị nhà thông minh, tập trung vào việc đơn giản hóa luồng ghép nối phần cứng và kịch bản sử dụng cho người dùng phổ thông.",
  "imageUrl": "https://framerusercontent.com/images/zvViHs9xfhgOc9UdeHAp6tR5MI.png?width=1380&height=920",
  "featured": true,
  "client": "TADT",
  "role": "UI/UX Designer",
  "overview": "TADT SmartHome là ứng dụng di động (iOS & Android) điều khiển hệ sinh thái thiết bị gia dụng thông minh như bình nóng lạnh, máy sấy khăn, công tắc và cảm biến. Bài toán chính của dự án là giảm rào cản kỹ thuật khi kết nối thiết bị lần đầu và giúp người dùng phổ thông tự thiết lập lịch trình, kịch bản mà không cần hiểu logic lập trình.",
  "startDate": "12 thg 11, 2026",
  "articleBlocks": [
    {
      "type": "h2",
      "text": "1. Bối cảnh & Rào cản thực tế"
    },
    {
      "type": "p",
      "text": "Khi làm việc với đội ngũ phần cứng và khảo sát các ứng dụng IoT tương tự trên thị trường, chúng tôi xác định 3 điểm nghẽn lớn nhất khiến người dùng phổ thông (đặc biệt là người lớn tuổi) dễ bỏ cuộc:"
    },
    {
      "type": "ol",
      "items": [
        "Rào cản ghép nối phần cứng: Người dùng thường lúng túng khi dò Bluetooth/Wifi hoặc không hiểu ý nghĩa tín hiệu đèn LED trên từng dòng thiết bị.",
        "Danh sách thiết bị dàn trải: Nhà có nhiều phòng và nhiều thiết bị dễ gây rối mắt, thiếu phản hồi rõ ràng khi thiết bị mất mạng (offline) hoặc trễ tín hiệu.",
        "Cấu hình tự động hóa phức tạp: Giao diện thiết lập điều kiện If-Then thường mang tính kỹ thuật, khiến người dùng ngại tạo kịch bản."
      ]
    },
    {
      "type": "h2",
      "text": "2. Cấu trúc hệ thống & Luồng xử lý"
    },
    {
      "type": "p",
      "text": "Tôi tổ chức toàn bộ ứng dụng thành 4 nhóm chức năng trên Figma để đội phát triển dễ theo dõi và chia sprint:"
    },
    {
      "type": "ul",
      "items": [
        "Onboarding & Xác thực: Splash, đăng nhập/đăng ký qua số điện thoại & OTP, kèm các màn hình xử lý lỗi kết nối server.",
        "Quản lý Nhà & Phòng: Trang chủ tổng quan, chuyển đổi giữa nhiều nhà, phân chia phòng và thiết lập định vị (Geofencing).",
        "Thiết bị & Kịch bản IoT: Luồng ghép nối phần cứng, hẹn giờ đếm ngược, lịch trình theo tuần và bộ tạo kịch bản tự động.",
        "Cảnh báo & Hệ thống: Phân cấp thông báo sự cố, biểu đồ tiêu thụ điện năng (Analyst) và bộ Design System chuẩn hóa."
      ]
    },
    {
      "type": "h2",
      "text": "3. Giải pháp thiết kế cho từng phân hệ"
    },
    {
      "type": "h3",
      "text": "Onboarding & Xử lý lỗi kết nối"
    },
    {
      "type": "p",
      "text": "Thay vì chỉ vẽ luồng đăng nhập thành công, tôi thiết kế đầy đủ các kịch bản ngoại lệ: nhập sai định dạng số điện thoại, đếm ngược giới hạn gửi lại OTP, tự động focus ô nhập và modal thông báo mất kết nối tới gateway bằng ngôn ngữ dễ hiểu thay vì mã lỗi kỹ thuật."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/ayyzOmp618jLf4Ic1fQutDbAq8.png?width=1607&height=1063",
      "width": 803.5,
      "height": 531.5
    },
    {
      "type": "h3",
      "text": "Trang chủ & Phân cấp Nhà / Phòng"
    },
    {
      "type": "ul",
      "items": [
        "Header hiển thị tên nhà đang chọn và thông tin thời tiết địa phương (dùng làm dữ liệu tham chiếu cho kịch bản thời tiết).",
        "Bộ lọc nhanh theo phòng (Phòng khách, Phòng ngủ, Phòng bếp...) kèm số lượng thiết bị đang bật.",
        "Màn hình chính chỉ giữ thao tác bật/tắt nhanh và thông số cốt lõi; các tùy chỉnh sâu hơn được đưa vào modal để tránh rối giao diện.",
        "Bổ sung Empty State với hướng dẫn thêm thiết bị đầu tiên cho tài khoản mới."
      ]
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/KrihnnnXJrAXngje3HYRHtbhI4M.png?width=750&height=1624",
      "width": 375,
      "height": 812
    },
    {
      "type": "h3",
      "text": "Ghép nối phần cứng & Hẹn giờ"
    },
    {
      "type": "p",
      "text": "Luồng kết nối thiết bị mới được chia thành các bước tuần tự: kiểm tra trạng thái Bluetooth, nhắc bật quyền hệ thống, dò quét thiết bị xung quanh và hiển thị minh họa thao tác vật lý cụ thể cho từng mã máy (ví dụ: giữ nút Wifi 5 giây trên bình nóng lạnh đến khi LED hiện 00, hoặc giữ nút Mode 5 giây trên máy sấy khăn)."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/xbG3YYUX07huIWzqZOvkSTdd8.png?width=1605&height=956",
      "width": 802.5,
      "height": 478
    },
    {
      "type": "p",
      "text": "Với tính năng Hẹn giờ (Timer) và Lịch trình (Schedule), giao diện tách riêng bộ đếm ngược nhanh cho các thiết bị dùng tức thời và bảng lặp lại theo thứ trong tuần."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/yzxCR25fKlRUqPNlfjr1CriypLs.png?width=1323&height=932",
      "width": 661.5,
      "height": 466
    },
    {
      "type": "h3",
      "text": "Kịch bản tự động hóa (If - Then)"
    },
    {
      "type": "p",
      "text": "Để người dùng không phải tự lắp ghép logic từ đầu, hệ thống cung cấp hai hướng tiếp cận:"
    },
    {
      "type": "ul",
      "items": [
        "Kịch bản đề xuất sẵn: Các mẫu phổ biến như Đi ngủ, Đi làm, Về nhà để người mới bật dùng ngay.",
        "Kịch bản tùy biến theo 4 nhóm điều kiện: Thời tiết (nhiệt độ, mưa), Vị trí (bán kính 200m quanh nhà), Thời gian (khung giờ cố định) và Trạng thái thiết bị (cảm biến cửa, công tắc)."
      ]
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/fceGNzLJ6F8wCUQC4ZkCBSgD9E.png?width=1525&height=722",
      "width": 762.5,
      "height": 361
    },
    {
      "type": "h3",
      "text": "Cảnh báo sự cố, Thống kê & Design System"
    },
    {
      "type": "ul",
      "items": [
        "Cảnh báo phân cấp theo mức độ (Thông tin, Chú ý, Nguy hiểm như quá nhiệt hoặc rò rỉ) kèm hướng dẫn ngắt thiết bị.",
        "Màn hình Analyst thống kê mức tiêu thụ điện theo ngày/tuần/tháng để người dùng theo dõi chi phí.",
        "Bộ UI Kit xây dựng theo token của TailwindCSS v3.3.3 (màu sắc, typography, spacing, radius) giúp đội lập trình đồng bộ nhanh khi code."
      ]
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/B7cQi2N4UDwRAyBQhJRqvrugk4I.png?width=1166&height=927",
      "width": 583,
      "height": 463.5
    },
    {
      "type": "h2",
      "text": "4. Kết quả triển khai"
    },
    {
      "type": "ul",
      "items": [
        "Ứng dụng đã hoàn thiện và phát hành trên cả hai nền tảng App Store và Google Play.",
        "Toàn bộ các trạng thái phần cứng (offline, mất kết nối gateway, lỗi ghép nối Bluetooth/Wifi) được chuẩn hóa ngay trên Figma trước khi bàn giao, giúp đội ngũ kỹ thuật triển khai sát với thực tế vận hành thiết bị."
      ]
    }
  ]
};
