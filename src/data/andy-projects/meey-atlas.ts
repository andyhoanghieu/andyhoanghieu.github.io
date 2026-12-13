import type { ProjectItem } from './types';

export const meeyAtlas: ProjectItem = {
  "slug": "meey-atlas",
  "title": "Meey Atlas",
  "description": "Nền tảng bản đồ số cho người Việt tích hợp dữ liệu giao thông, thời tiết, chất lượng không khí, du lịch và bất động sản.",
  "imageUrl": "https://framerusercontent.com/images/xM0x0b7Y9uI7l1mQ7V6Z7Y8uI7.png?width=1600&height=1200",
  "featured": true,
  "client": "Meey Group",
  "role": "UI/UX Designer",
  "overview": "Meey Atlas là nền tảng bản đồ số đa lớp dữ liệu được bản địa hóa cho thị trường Việt Nam, kết nối trực tiếp với hệ sinh thái Meey Group. Thay vì chỉ phục vụ tìm đường, sản phẩm tích hợp thêm các lớp dữ liệu đời sống như thời tiết, chỉ số không khí (AQI), tuyến xe buýt, điểm du lịch 360° và giá đất theo m².",
  "startDate": "8 thg 2, 2023",
  "articleBlocks": [
    {
      "type": "h2",
      "text": "1. Kiến trúc hệ thống & Atomic Design"
    },
    {
      "type": "p",
      "text": "Do tích hợp nhiều lớp dữ liệu chuyên biệt trên cùng một không gian bản đồ, toàn bộ giao diện được tổ chức theo cấu trúc Atomic Design chia thành 12 nhóm màn hình/module độc lập. Cách tổ chức này giúp giữ cố định khung tương tác bản đồ (thanh tìm kiếm, bộ nút công cụ, bảng thông tin bên trái) khi người dùng chuyển đổi qua lại giữa các chế độ xem."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/hjFCmlWJYbWbnsiubH0ze0OyycI.png?width=13730&height=17817",
      "width": 6865,
      "height": 8908
    },
    {
      "type": "h2",
      "text": "2. Các phân hệ & Lớp dữ liệu chính"
    },
    {
      "type": "h3",
      "text": "Bản đồ nền Mapbox & Tìm kiếm địa điểm"
    },
    {
      "type": "p",
      "text": "Sử dụng nền bản đồ Mapbox tùy biến cho địa hình Việt Nam (hỗ trợ chuyển đổi chế độ vệ tinh). Thanh tìm kiếm tích hợp sẵn dự báo thời tiết 8 ngày tại khu vực đang xem."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/nW3JOJv0gdfHLbxbi6lYMTYis.png?width=2048&height=1456",
      "width": 1024,
      "height": 728
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/ACNndCfVkfevoBXn5EiXDccLIw.png?width=2048&height=1456",
      "width": 1024,
      "height": 728
    },
    {
      "type": "h3",
      "text": "Chi tiết địa điểm & Ranh giới hành chính"
    },
    {
      "type": "p",
      "text": "Hiển thị thông tin địa điểm kèm 4 trạng thái hoạt động theo thời gian thực (Đang mở cửa, Sắp đóng cửa, Đóng cửa, Mở 24h) và lớp phủ khoanh vùng ranh giới hành chính khi tìm kiếm theo phường/quận/tỉnh."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/mRvYL8Zah4AZE9yFy82NpMp6E1A.png?width=1440&height=1024",
      "width": 720,
      "height": 512
    },
    {
      "type": "h3",
      "text": "Chỉ đường đa chặng & Chia sẻ"
    },
    {
      "type": "p",
      "text": "Hỗ trợ tìm đường đa điểm dừng cho nhiều phương tiện phổ biến tại Việt Nam (ô tô, xe máy, xe đạp, đi bộ) cùng modal chia sẻ vị trí qua Zalo, Facebook hoặc sao chép liên kết."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/UGtNZZmc2H36HhOkuZN593Idg8Y.png?width=2048&height=1456",
      "width": 1024,
      "height": 728
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/xYDPFik00AeTf4pKW4VA2MGL3N0.png?width=2048&height=1456",
      "width": 1024,
      "height": 728
    },
    {
      "type": "h3",
      "text": "Lớp bản đồ Thời tiết & Chất lượng không khí (AQI)"
    },
    {
      "type": "p",
      "text": "Trực quan hóa các chỉ số môi trường ngay trên bản đồ: nhiệt độ, hướng gió, cảnh báo tia UV kèm khuyến nghị sức khỏe, và chỉ số AQI theo thang màu chuẩn EPA (kèm thông số PM2.5, PM10, CO, SO2 và biểu đồ 8 ngày)."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/G5wR9nHa8Ynmv9hEmCGqBbJGbEs.png?width=2048&height=1456",
      "width": 1024,
      "height": 728
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/60T45159sStX8aZX3ea3XdxRs4.png?width=2048&height=1456",
      "width": 1024,
      "height": 728
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/vtno5kwjt4qIIJv9gDBUFQ4b9U.png?width=2880&height=2048",
      "width": 1440,
      "height": 1024
    },
    {
      "type": "h3",
      "text": "Du lịch 360°, Giá bất động sản & Tuyến xe buýt"
    },
    {
      "type": "ul",
      "items": [
        "Du lịch: Xem ảnh toàn cảnh 360° (street view) tại các điểm tham quan và gợi ý tiện ích trong bán kính 5km.",
        "Bất động sản: Hiển thị lớp giá đất tham khảo theo m² trực tiếp trên bản đồ.",
        "Giao thông công cộng: Bố cục 3 cột hiển thị lộ trình, điểm dừng và giá vé cho từng tuyến xe buýt (như 09A, 22B)."
      ]
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/43H1SMAFIrAQfDSHQLhGUNlBmE.png?width=2880&height=2048",
      "width": 1440,
      "height": 1024
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/nTsVk3RAsUq358qyC27bTNRIRg.png?width=2048&height=1456",
      "width": 1024,
      "height": 728
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/Lp65Lq2rDDXDIr3WTEwM6zVTUsk.png?width=3474&height=2110",
      "width": 1737,
      "height": 1055
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/ROcqABDGDrHg9ATXOD1GxnMbac.png?width=1440&height=1024",
      "width": 720,
      "height": 512
    },
    {
      "type": "h3",
      "text": "Đóng góp dữ liệu cộng đồng"
    },
    {
      "type": "p",
      "text": "Luồng cho phép người dùng kéo ghim chọn tọa độ để thêm địa điểm mới, chỉnh sửa thông tin sai lệch trực tiếp (inline edit), báo cáo địa điểm đóng cửa hoặc xác nhận quyền sở hữu doanh nghiệp (Claim Business)."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/UAQkjMUF6YxFUVrvnukPI55RYFQ.png?width=2048&height=1459",
      "width": 1024,
      "height": 729
    }
  ]
};
