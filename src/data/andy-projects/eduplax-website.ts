import type { ProjectItem } from './types';

export const eduplaxWebsite: ProjectItem = {
  "slug": "eduplax-website",
  "title": "EduplaX - Website",
  "description": "Thiết kế trang chủ, sàn khóa học (Marketplace) và luồng thanh toán cho nền tảng giáo dục trực tuyến EduplaX.",
  "imageUrl": "https://framerusercontent.com/images/z9kL2x1N9qP8vL6mQ9wP1X8pL8.png?width=1600&height=1200",
  "client": "EduplaX",
  "role": "UI/UX Designer",
  "overview": "EduplaX Website là cổng tiếp cận công khai và sàn thương mại điện tử cho các khóa học trực tuyến của EduplaX. Dự án bao gồm thiết kế Homepage, Marketplace lọc khóa học, trang Chi tiết khóa học/giảng viên và luồng Thanh toán đa kênh.",
  "startDate": "12 thg 6, 2022",
  "articleBlocks": [
    {
      "type": "h2",
      "text": "1. Bối cảnh & Nghiên cứu tham chiếu"
    },
    {
      "type": "p",
      "text": "Khác với các hệ thống quản lý học tập nội bộ, website công khai của EduplaX phải giải quyết hai nhiệm vụ: truyền tải rõ giá trị của nền tảng ngay từ trang chủ và tạo luồng mua khóa học đủ quen thuộc với người dùng Việt Nam."
    },
    {
      "type": "p",
      "text": "Trước khi dựng khung giao diện, tôi đối chiếu cấu trúc điều hướng và trang chi tiết khóa học của 3 nền tảng phổ biến (Udemy, Coursera, Kyna) để rút ra các điểm cần giữ lại: hiển thị sớm đánh giá và thông tin giảng viên, cho phép xem thử nội dung bài giảng trước khi đăng nhập, và rút gọn các bước thanh toán."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/vXdwOFMPl4hcAP8M71l8IU8co.png?width=1440&height=2245",
      "width": 720,
      "height": 1122
    },
    {
      "type": "h2",
      "text": "2. Hệ thống thành phần & Các trang chính"
    },
    {
      "type": "p",
      "text": "Giao diện được xây dựng theo cấu trúc Atomic Design để dùng chung cho cả 4 tuyến người dùng của hệ thống (Học viên, Giảng viên, Quản trị viên và Biên tập nội dung)."
    },
    {
      "type": "ul",
      "items": [
        "Homepage: Giới thiệu tổng quan hệ sinh thái EduplaX, danh mục môn học nổi bật và điều hướng nhanh sang sàn khóa học.",
        "Marketplace & Bộ lọc: Hỗ trợ tìm kiếm và lọc khóa học theo cấp độ, môn học, mức giá và đánh giá.",
        "Chi tiết khóa học: Trình bày lộ trình bài giảng, hồ sơ giảng viên, nhận xét từ học viên và tính năng học thử trước khi đăng nhập.",
        "Thanh toán (Checkout): Tích hợp cổng VNPay, liên kết gian hàng trên Tiki/Shopee/Lazada và tùy chọn đồng bộ thông tin người mua – người học chỉ bằng một checkbox."
      ]
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/PWiIAFNNUSMsCes66VAKtxcidkA.png?width=1440&height=5895",
      "width": 720,
      "height": 2947
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/kFUmxveKMzHfaLnFn2auCL9mh6A.png?width=1440&height=4128",
      "width": 720,
      "height": 2064
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/h1Jb29m5VL2VaGyLliqqexDA.png?width=1440&height=4312",
      "width": 720,
      "height": 2156
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/ZcRfOVKa1U0mnfDo2qVKyf5Ybo.png?width=1440&height=3935",
      "width": 720,
      "height": 1967
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/EeqyQK0uBg8AA6RXj4z65YLtc1M.png?width=1440&height=3265",
      "width": 720,
      "height": 1632
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/IrppfoTj1n6jtbN5YVNUzoXHUtg.png?width=1440&height=3168",
      "width": 720,
      "height": 1584
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/8CI3PcbEQ3vBhBBVXdbCGlcY.png?width=1440&height=1879",
      "width": 720,
      "height": 939
    }
  ]
};
