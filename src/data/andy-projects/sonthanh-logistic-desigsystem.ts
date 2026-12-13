import type { ProjectItem } from './types';

export const sonthanhLogisticDesigsystem: ProjectItem = {
  "slug": "sonthanh-logistic-desigsystem",
  "title": "Sơn Thành Logistic - Design System",
  "description": "Xây dựng và chuẩn hóa thư viện 200+ UI component cùng hệ thống token lưới 8pt, dùng chung cho website quản trị và ứng dụng vận hành của Sơn Thành Holdings.",
  "imageUrl": "https://framerusercontent.com/images/MGLaJZGPPTJmFnchWVfsVYTkJ8.png?width=2544&height=1908",
  "featured": true,
  "client": "Sơn Thành Logistic",
  "role": "Design System Lead",
  "overview": "Sơn Thành Holdings cần đồng bộ giao diện giữa website quản trị nội bộ và ứng dụng di động trong bối cảnh đội ngũ chỉ có 1 nhà thiết kế đồ họa và 2 lập trình viên. Điểm đặc thù của dự án là Design System được xây dựng song song khi website admin đã hoàn thành hơn một nửa, đòi hỏi vừa tạo thư viện mới vừa quay lại thay thế các màn hình cũ.",
  "startDate": "16 thg 10, 2023",
  "articleBlocks": [
    {
      "type": "h2",
      "text": "1. Bối cảnh & Ràng buộc thực tế"
    },
    {
      "type": "p",
      "text": "Khi bắt đầu dự án website quản trị cho Sơn Thành Holdings, đội ngũ chưa có ý định xây dựng Design System ngay từ đầu. Tuy nhiên, khi sản phẩm đi được hơn nửa chặng đường, việc chỉnh sửa thủ công từng màn hình khiến thiết kế và lập trình mất nhiều thời gian đồng bộ."
    },
    {
      "type": "ul",
      "items": [
        "Nguồn lực hạn chế: Đội ngũ ban đầu gồm 1 Graphic Designer và 2 Dev, chưa từng triển khai Design System quy mô lớn.",
        "Áp lực song song: Phải xây dựng thư viện đủ gọn để dùng ngay cho các màn hình còn lại, đồng thời thay thế dần các phần đã thiết kế trước đó."
      ]
    },
    {
      "type": "h2",
      "text": "2. Kiến trúc Foundation & Lưới 8pt"
    },
    {
      "type": "p",
      "text": "Hệ thống được chia thành hai tầng rõ ràng: Foundation (lưu trữ các token nền tảng như màu sắc, kiểu chữ, khoảng cách) và Component (tập hợp các thành phần giao diện tái sử dụng). Toàn bộ kích thước và khoảng cách tuân theo lưới 8pt (bội số của 8) để dễ tính toán khi chuyển sang code và đảm bảo hiển thị đồng đều trên nhiều kích thước màn hình."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/PNMMU7Dccv2BlvNxQJj8GCHMBoI.png?width=2180&height=1915",
      "width": 1090,
      "height": 957
    },
    {
      "type": "h3",
      "text": "Màu sắc ngữ nghĩa (Semantic Colors)"
    },
    {
      "type": "p",
      "text": "Thay vì đặt tên theo sắc thái (như Xanh nhạt, Đỏ đậm), bảng màu được tổ chức theo mục đích sử dụng gồm 5 nhóm: chính (primary), phụ (secondary), ngữ nghĩa (semantic), trung tính (neutral) và nhấn thương hiệu. Độ tương phản chữ trên từng nền màu được kiểm tra qua công cụ của Material Design để đảm bảo khả năng đọc."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/WMKsVswz39a1s8nmwTFyBeD7w.png?width=786&height=605",
      "width": 393,
      "height": 302
    },
    {
      "type": "h3",
      "text": "Hệ thống kiểu chữ (Typography)"
    },
    {
      "type": "p",
      "text": "Kiểu chữ được phân nhóm theo vai trò hiển thị (Display, Heading, Body, Action, Caption) với chiều cao dòng (line-height) chia hết cho 8. Vì phần lớn nhân sự vận hành và chăm sóc khách hàng sử dụng hệ thống thường xuyên ở độ tuổi trung niên hoặc có tật khúc xạ, cỡ chữ mặc định và khoảng cách dòng được điều chỉnh đủ lớn để đọc thoải mái trong ca làm việc dài."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/lojcVd1r0FpAazKFwWg2hX5to.png?width=786&height=1045",
      "width": 393,
      "height": 522
    },
    {
      "type": "h3",
      "text": "Các token bổ trợ (Spacing, Radius, Shadow)"
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/Hel7ig7KZN9ZaIVW19xVFQr69Jc.png?width=2816&height=1500",
      "width": 1408,
      "height": 750
    },
    {
      "type": "h2",
      "text": "3. Xây dựng Component & Đồng bộ ngược màn hình cũ"
    },
    {
      "type": "p",
      "text": "Do triển khai khi dự án đã chạy được một nửa, tôi chia quá trình xây dựng thành từng sprint ngắn: ưu tiên các component xuất hiện với tần suất cao nhất (Button, Input, Table, Badge trạng thái, Modal) kèm đầy đủ biến thể (variants) và trạng thái tương tác."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/roQRzphXrlpPqciv75x10XS9rKE.png?width=1642&height=973",
      "width": 821,
      "height": 486
    },
    {
      "type": "p",
      "text": "Song song với việc dựng thư viện, tôi tổ chức các buổi workshop nội bộ để hướng dẫn Dev, BA, DA và Graphic Designer cách tra cứu tên token, kéo thả component và sử dụng Auto Layout thống nhất."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/SDuPb1MdiopNqs2kNEiRbTQo.png?width=1392&height=1613",
      "width": 696,
      "height": 806
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/3Syq8ZyG6IrkHxPIyTJTqsJYidA.png?width=2880&height=485",
      "width": 1440,
      "height": 242
    },
    {
      "type": "p",
      "text": "Sau khi thư viện ổn định, toàn bộ các màn hình đã thiết kế trước đó được rà soát và thay thế lại bằng component mới, căn chỉnh theo lưới 8pt và Auto Layout để dễ bảo trì về sau."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/3Az6UGyiQngXQvioPKZgNmZiQRs.png?width=2880&height=633",
      "width": 1440,
      "height": 316
    },
    {
      "type": "h2",
      "text": "4. Kết quả bàn giao & Thư viện thực tế"
    },
    {
      "type": "p",
      "text": "Hệ thống Design System hoàn thiện với hơn 200 component và bộ token thống nhất, trở thành nền tảng chung cho cả cổng quản trị Web (VTS, Kho) và ứng dụng di động của Sơn Thành Holdings."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/Zv6rG076WpiKo6ZiqylLfiodRcg.png?width=4140&height=2760",
      "width": 4140,
      "height": 2760
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/jI95jj35jm5YK8tu3GWC6OoI6o4.png?width=4140&height=2760",
      "width": 4140,
      "height": 2760
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/H00kTWMJztQbYoSmSeoPtykyjc.png?width=4140&height=2760",
      "width": 4140,
      "height": 2760
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/fobgYjVYN9ot6HHQCNv5k4IK6J0.png?width=4140&height=2760",
      "width": 4140,
      "height": 2760
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/kGpFrjnSiB4FINzf3tJhOdBeVHk.png?width=4140&height=2760",
      "width": 4140,
      "height": 2760
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/Y5eWv4yh8iVYIGt6uQerQF42pk.png?width=4140&height=2760",
      "width": 4140,
      "height": 2760
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/04R0B0wluBpqx1bGaRVSGgYB6y8.png?width=4140&height=2760",
      "width": 4140,
      "height": 2760
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/7JE8zsn8y65KxxOHH5JcBLaMmmw.png?width=4140&height=2760",
      "width": 4140,
      "height": 2760
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/Rfd0XWeNR6Gd3jpYFw5Od1fRwBs.png?width=4140&height=2760",
      "width": 4140,
      "height": 2760
    }
  ]
};
