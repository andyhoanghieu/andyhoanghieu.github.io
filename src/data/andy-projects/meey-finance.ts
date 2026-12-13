import type { ProjectItem } from './types';

export const meeyFinance: ProjectItem = {
  "slug": "meey-finance",
  "title": "Meey Finance",
  "description": "Ứng dụng quản lý tài sản, đầu tư và kết nối tư vấn tài chính đa vai trò cho người dùng phổ thông.",
  "imageUrl": "https://framerusercontent.com/images/IevzxMyIUYm7w9I2uMYXym2TzI.png?width=2544&height=1908",
  "featured": true,
  "client": "Meey Group",
  "role": "UI/UX Designer",
  "overview": "Meey Finance là ứng dụng tài chính cá nhân thuộc hệ sinh thái Meey Group, phục vụ đồng thời hai nhóm đối tượng: người dùng phổ thông (đầu tư, quản lý tài sản, nạp/rút vốn) và đội ngũ tư vấn viên/quản trị viên. Trọng tâm của dự án là hệ thống hóa các luồng nghiệp vụ tài chính phức tạp và xử lý chặt chẽ các trường hợp lỗi thiết bị, quyền truy cập.",
  "startDate": "3 thg 12, 2022",
  "articleBlocks": [
    {
      "type": "h2",
      "text": "1. Bối cảnh & Phạm vi thiết kế"
    },
    {
      "type": "p",
      "text": "Với người dùng phổ thông, các thao tác liên quan đến tiền bạc và hợp đồng điện tử luôn đi kèm tâm lý e ngại sai sót. Trong khi đó, đội ngũ tư vấn viên lại cần một giao diện gọn trên di động để theo dõi khách hàng và hợp đồng. Tôi phụ trách thiết kế UX Flow, UI và toàn bộ các trạng thái lỗi/ngoại lệ cho cả hai phân hệ trên."
    },
    {
      "type": "p",
      "text": "Trước khi vẽ chi tiết, tôi dựng App Map và User Journey cho hai vai trò (End User và Tư vấn viên/Admin) nhằm thống nhất phạm vi 12 nhóm màn hình với đội BA và kỹ thuật:"
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/Svj45lPGEv9LUyV0SR9Dzgawrc.png?width=19599&height=10112",
      "width": 9799,
      "height": 5056
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/w7JyVdhECy27TE6JFz8oiRrKo.png?width=4352&height=3760",
      "width": 2176,
      "height": 1880
    },
    {
      "type": "h2",
      "text": "2. Bản đồ luồng nghiệp vụ (User Flows)"
    },
    {
      "type": "p",
      "text": "Các luồng chính đều được vẽ chi tiết đến từng nhánh điều kiện (Yes/No) và trạng thái thất bại trước khi chuyển sang UI:"
    },
    {
      "type": "ul",
      "items": [
        "Luồng Đăng ký & Đăng nhập (hỗ trợ sinh trắc học, OTP và chuyển đổi tài khoản)."
      ]
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/kxBmd6crrJC9PPjnVpMyhAVNm9A.png?width=7904&height=4159",
      "width": 3952,
      "height": 2079
    },
    {
      "type": "ul",
      "items": [
        "Luồng Đầu tư (xác thực KYC, chọn gói, ký hợp đồng điện tử và chuyển khoản)."
      ]
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/BxSdfPOoH3K5K2RdvqDHdgFl1g.png?width=9344&height=2349",
      "width": 4672,
      "height": 1174
    },
    {
      "type": "ul",
      "items": [
        "Luồng Quản lý tài khoản & Nguồn vốn (liên kết ngân hàng, đối soát giao dịch)."
      ]
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/ohd11OAlUdOgEklHIZlzpJq2ztQ.png?width=9344&height=7328",
      "width": 4672,
      "height": 3664
    },
    {
      "type": "ul",
      "items": [
        "Luồng Đăng ký & Quản lý Tư vấn viên."
      ]
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/WfduQbJpT0HVkmxNnzZUCWmCso.png?width=9344&height=2349",
      "width": 4672,
      "height": 1174
    },
    {
      "type": "h2",
      "text": "3. Chi tiết các phân hệ thiết kế"
    },
    {
      "type": "h3",
      "text": "Nhóm A: Onboarding, Sinh trắc học & Lỗi hệ thống"
    },
    {
      "type": "p",
      "text": "Để tránh người dùng bị kẹt ngay ở bước vào app, tôi làm việc cùng BA để phân tách rõ lỗi từ Backend và lỗi từ hệ điều hành/phần cứng:"
    },
    {
      "type": "ul",
      "items": [
        "Khi người dùng hủy nhận diện FaceID/TouchID, con trỏ tự động chuyển về ô mật khẩu kèm tùy chọn chuyển đổi tài khoản.",
        "Người dùng quay lại được gợi nhắc thông tin tài khoản cũ; người mới có lối vào đăng ký thường, đăng ký qua link tư vấn viên hoặc quét QR."
      ]
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/wKokVGztcdcGUX8j6m2d2ixjY0.png?width=1814&height=1624",
      "width": 907,
      "height": 812
    },
    {
      "type": "p",
      "text": "Luồng OTP xử lý rõ từng trạng thái: sai ký tự, hết hạn mã, đếm ngược gửi lại và kiểm tra độ mạnh mật khẩu. Giao diện cũng được kiểm tra trên các tỉ lệ màn hình đặc biệt như Galaxy Fold và bổ sung skeleton loading."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/2FDFyDMRbmJAiqx6WzHqxLPIWc.png?width=750&height=1624",
      "width": 375,
      "height": 812
    },
    {
      "type": "p",
      "text": "Các màn hình System xử lý tình huống mất kết nối, bắt buộc cập nhật phiên bản, thiết bị thiếu NFC/camera hoặc người dùng chưa cấp quyền truy cập bộ nhớ ảnh."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/aWY6QElT2FYQLgEl4fzka75Z10.png?width=750&height=1624",
      "width": 375,
      "height": 812
    },
    {
      "type": "h3",
      "text": "Nhóm B: Home đa vai trò, Scan QR & Hộp thư"
    },
    {
      "type": "p",
      "text": "Màn hình Home tự động điều chỉnh khối nội dung theo vai trò đang đăng nhập: Nhà đầu tư thấy tổng tài sản và các gói đang mở bán; Tư vấn viên thấy danh sách khách hàng mới và liên kết giới thiệu nhanh."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/j2VVUxc6Hh3iIhvvQmu4H1gsRc.png?width=512&height=1109",
      "width": 256,
      "height": 554
    },
    {
      "type": "p",
      "text": "Tính năng Scan QR hỗ trợ bật/tắt đèn flash, chọn ảnh QR có sẵn từ thư viện và có luồng nhập mã thủ công nếu camera gặp lỗi."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/87mbGOmcfa5J6hyYKzRg6OMrfQ.png?width=375&height=812",
      "width": 187,
      "height": 406
    },
    {
      "type": "p",
      "text": "Hộp thư phân loại thông báo theo nhãn màu, hỗ trợ vuốt để xóa kèm popup xác nhận và thiết kế riêng trạng thái trống (Empty State) để điều hướng người dùng."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/KossunN7Ums2pAYed8BqMJJ4Q.png?width=375&height=1123",
      "width": 187,
      "height": 561
    },
    {
      "type": "h3",
      "text": "Nhóm C: Đầu tư, Quản lý Tài sản & Nguồn vốn"
    },
    {
      "type": "p",
      "text": "Luồng đầu tư được chia thành 5 bước tuần tự (Xác thực KYC → Chọn sản phẩm → Nhập số tiền → Ký hợp đồng điện tử → Xác nhận chuyển khoản). Nếu người dùng chưa KYC, hệ thống chặn thao tác bằng popup điều hướng sang bước định danh trước."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/eMQMG24DouggmUmkuCdO82KQOs.png?width=1500&height=3888",
      "width": 750,
      "height": 1944
    },
    {
      "type": "p",
      "text": "Màn hình Tài sản hiển thị tổng quan danh mục qua biểu đồ donut đơn giản, tách bạch 3 trạng thái hợp đồng: Đang hoạt động, Đang xét duyệt và Đã đáo hạn."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/qzA3OdvDKtvbNxG1BTlfwAzUkY.png?width=1500&height=5748",
      "width": 750,
      "height": 2874
    },
    {
      "type": "p",
      "text": "Phân hệ Nguồn vốn hiển thị rõ mã đối soát cá nhân, hướng dẫn chuyển khoản và luồng tra soát nếu giao dịch chưa được hệ thống ghi nhận tự động."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/BLuJIFgKLg6z33KvpY9Z9jbuPcY.png?width=1500&height=7040",
      "width": 750,
      "height": 3520
    },
    {
      "type": "h3",
      "text": "Nhóm D: Hồ sơ, Tư vấn viên & Liên kết Ngân hàng"
    },
    {
      "type": "p",
      "text": "Với người dùng kiêm cả hai vai trò (vừa là khách hàng đầu tư, vừa là tư vấn viên), giao diện cho phép chuyển đổi ngữ cảnh ngay trong app mà không cần đăng xuất. Bộ lọc khách hàng của tư vấn viên chia theo 3 trạng thái: Chưa đầu tư, Đang xử lý và Hoàn thành."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/tJMj0LOdAPBIz3JQewVksizfcR8.png?width=750&height=1864",
      "width": 375,
      "height": 932
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/hT8b46esyPEcnPULNv7HVKS1gY.png?width=750&height=1900",
      "width": 375,
      "height": 950
    },
    {
      "type": "p",
      "text": "Quản lý tài khoản ngân hàng kiểm tra trùng lặp số tài khoản khi thêm mới và quy định rõ chỉ có một tài khoản mặc định dùng để rút tiền."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/1njpNDDL7DZUBoSdpl8WfxS6s.png?width=1500&height=3248",
      "width": 750,
      "height": 1624
    },
    {
      "type": "p",
      "text": "Các màn hình xin quyền thiết bị (Camera, Flash, NFC) giải thích rõ lý do trước khi gọi hộp thoại hệ thống để hạn chế việc người dùng bấm từ chối theo thói quen."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/ZUW0BDnZcMJ9mIlDuK5gqH0YY8I.png?width=750&height=1624",
      "width": 375,
      "height": 812
    },
    {
      "type": "h2",
      "text": "4. Kết quả bàn giao"
    },
    {
      "type": "ul",
      "items": [
        "Hoàn thiện trọn bộ 12 nhóm màn hình cùng sơ đồ luồng nhánh và trạng thái lỗi, bàn giao trực tiếp cho đội ngũ BA và lập trình viên triển khai trên iOS, Android và Web.",
        "Sản phẩm đã được phát hành chính thức trên App Store và Google Play."
      ]
    }
  ]
};
