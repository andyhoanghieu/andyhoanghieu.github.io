import type { ProjectItem } from './types';

export const jprepOnesource: ProjectItem = {
  "slug": "jprep-onesource",
  "title": "JPREP - OneSource",
  "description": "OneSource là hệ thống Quản trị Nội dung và Điều phối Học liệu đa kênh, phục vụ trực tiếp cho các nền tảng như Ouchi Eigo, Juku Kids và CAPS.",
  "imageUrl": "https://framerusercontent.com/images/gjOCT5An8Y9qDEpcJfSbCrnPCnw.png?width=3840&height=2160",
  "featured": true,
  "startDate": "1 thg 12, 2025",
  "client": "JPREP",
  "role": "UI/UX & Product Designer",
  "overview": "OneSource là hệ thống Quản trị Nội dung và Điều phối Học liệu đa kênh, phục vụ trực tiếp cho các nền tảng như Ouchi Eigo, Juku Kids và CAPS. Trọng tâm của hệ thống là giải quyết bài toán đồng bộ hóa và quản lý khối lượng khổng lồ tài nguyên giáo dục thông qua các phân hệ phức tạp như Authoring, Test Bank và kho Materials bao gồm Multimedia, Learning Item.",
  "articleBlocks": [
    {
      "type": "h2",
      "text": "1. Khởi động: Biến những mảnh ghép rời rạc thành một bức tranh liên màn"
    },
    {
      "type": "p",
      "text": "Khi bắt đầu giai đoạn đầu (cuối tháng 11 – đầu tháng 12/2025), dự án gần như chưa có tài liệu đặc tả (Spec) hoàn chỉnh. Đầu vào cốt lõi tôi nhận được chỉ gồm ba wireframe phác thảo từ khách hàng (Structure Setting, Edit Textbook và Search Test Bank), một số đoạn mô tả tiếng Nhật rời rạc, ảnh bảng trắng và giáo trình mẫu."
    },
    {
      "type": "p",
      "text": "Trong bối cảnh nhân sự còn mỏng, đầu mối BrSE phải kiêm nhiệm và chưa thể sắp xếp một buổi họp làm rõ trực tiếp với phía Nhật, tôi không ngồi chờ một bản Spec hoàn hảo. Tôi sử dụng AI làm công cụ hỗ trợ dịch thuật và đối chiếu tài liệu, dùng chính các màn hình và ví dụ nội dung thực tế để tự kiểm chứng từng giả định."
    },
    {
      "type": "p",
      "text": "Bài toán cốt lõi cần giải đáp trước khi đặt bất kỳ pixel nào là mối quan hệ giữa các màn:"
    },
    {
      "type": "ul",
      "trailingSpace": true,
      "items": [
        "Cấu hình nào ở màn thiết lập sẽ sinh ra vùng nhập liệu nào ở màn biên soạn?",
        "Đâu là nội dung tác giả tự nhập, đâu là dữ liệu kéo từ kho (Test Bank, Word Bank)?",
        "Khi một Unit đã có nội dung, việc thay đổi cấu trúc sẽ ảnh hưởng tới đâu?"
      ]
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/4xTA1bIQTBsl7jSpLciE0VKv54.svg?width=1120&height=420",
      "width": 560,
      "height": 210
    },
    {
      "type": "p",
      "italic": true,
      "text": "Sơ đồ hóa mối quan hệ tác vụ giữa Structure Setting, Edit Textbook và Search Test Bank trong giai đoạn đầu."
    },
    {
      "type": "p",
      "text": "Quá trình bóc tách logic giúp tôi nhanh chóng phát hiện những điểm vênh ngay trong tài liệu thô — chẳng hạn như AI từng hiểu nhầm vai trò giữa hai màn, hay thuật ngữ Chapter xuất hiện trong văn bản nhưng lại không khớp với cấu trúc Unit/Section trên ảnh. Tôi xác định lại rành mạch: Edit Textbook là không gian biên soạn chính; từ đó người dùng có thể mở Structure Setting để thiết lập bộ khung cấu trúc. Việc tách bạch này giúp mọi người nhìn rõ đâu là thao tác dựng khung và đâu là thao tác nhập liệu."
    },
    {
      "type": "h2",
      "text": "2. Giải pháp tương tác: Cấu hình động nhưng vẫn dễ kiểm soát"
    },
    {
      "type": "p",
      "text": "Một trong những bài toán hóc búa nhất ở Structure Setting là làm sao cho phép người biên soạn tạo cấu trúc Unit linh hoạt khi chưa biết trước số lượng khối nội dung cần dùng."
    },
    {
      "type": "p",
      "text": "Thay vì vẽ cứng nhiều dòng cấu hình gây rối mắt, tôi đề xuất một interaction pattern gọn gàng hơn: mỗi Section khởi tạo với một dòng ban đầu để tác giả chọn loại nội dung và thiết lập thông số, sau đó dùng nút Create item để thêm dòng mới theo nhu cầu thực tế."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/LjapQdIbdwSQ3UJQOcXjstLWg.svg?width=1120&height=470",
      "width": 560,
      "height": 235
    },
    {
      "type": "p",
      "italic": true,
      "text": "Cơ chế thêm dòng cấu hình theo nhu cầu với Create item, giúp bộ khung dễ mở rộng mà không làm nặng giao diện ban đầu."
    },
    {
      "type": "p",
      "text": "Không dừng ở luồng thao tác, tôi tiếp tục dùng nội dung thực tế ngay trên wireframe để \"thử lửa\" cho thiết kế qua hai trường hợp điển hình:"
    },
    {
      "type": "ul",
      "items": [
        "Kiểm tra chéo bằng Section A và Section B: Khi thấy mô hình lý thuyết bị khựng lúc ánh xạ Section B (chứa danh sách câu hỏi) và Section A (chứa ba vùng nội dung khác nhau), tôi không gò ép giao diện cho khớp ví dụ mà tách rõ ba khái niệm: số dòng cấu hình, loại nội dung và ý nghĩa con số đếm (×1) — kể cả với Free text vốn dễ bị bỏ qua phần đếm.",
        "Làm rõ hành vi Prompt và nội dung điền sẵn: Đối chiếu với mô tả ban đầu, tôi quy định rõ trạng thái hiển thị: ô chưa nhập sẽ hiện chữ gợi ý (prompt) nhạt màu, và tự động biến mất ngay khi tác giả bắt đầu gõ, tránh nhầm lẫn với dữ liệu thật."
      ]
    },
    {
      "type": "h2",
      "text": "3. Hiện thực hóa nghiệp vụ qua Hierarchy, Action và Trạng thái"
    },
    {
      "type": "p",
      "text": "Khi dự án bước sang giai đoạn bổ sung yêu cầu, khối lượng nghiệp vụ trở nên nặng và chi tiết hơn rất nhiều. Nhiệm vụ của tôi lúc này là thiết kế và cập nhật phân hệ Authoring sao cho giao diện tự nó giải thích được đối tượng đang thao tác, phạm vi ảnh hưởng và trạng thái công việc."
    },
    {
      "type": "h3",
      "text": "Structure Setting: Tổ chức nhiều lớp cấu hình trong một màn"
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/b6feqxZd1Ki1Yv4xcLVoowKs7o.png?width=1366&height=2316",
      "width": 683,
      "height": 1158
    },
    {
      "type": "p",
      "italic": true,
      "text": "Màn hình Structure Setting (giai đoạn cập nhật): phân tách trực quan 3 lớp cấu hình giúp người biên soạn luôn biết mình đang thao tác ở tầng nào."
    },
    {
      "type": "p",
      "text": "Để giải quyết sự phức tạp của dữ liệu đa phiên bản, tôi tổ chức giao diện thành ba lớp rõ rệt:"
    },
    {
      "type": "ol",
      "items": [
        "Mục lục (ToC): Quản lý danh sách Unit và các học mục.",
        "Edition Groups: Định vị phạm vi nhóm phiên bản đang áp dụng.",
        "Template theo nhóm: Hiển thị và chỉnh sửa cấu trúc nội dung tương ứng."
      ]
    },
    {
      "type": "p",
      "text": "Phần tab template luôn giữ phạm vi cấu hình hiện tại trong tầm mắt, còn các nút thao tác (action) được đặt ngay cạnh đối tượng mà nó tác động. Nhờ vậy, người dùng luôn trả lời được ngay câu hỏi: Mình đang sửa mục lục, đang chỉnh nhóm phiên bản, hay đang sửa cấu trúc bên trong?"
    },
    {
      "type": "h3",
      "text": "Edit Textbook: Giữ vững ngữ cảnh khi xử lý đa dạng nội dung"
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/YFcfhxXgtWpkn0MXvD53j9KC8A.png?width=1366&height=1620",
      "width": 683,
      "height": 810
    },
    {
      "type": "p",
      "italic": true,
      "text": "Không gian làm việc Edit Textbook: giữ cố định ngữ cảnh Unit bên trái, giải phóng toàn bộ canvas cho việc biên soạn nội dung."
    },
    {
      "type": "p",
      "text": "Ở không gian biên soạn chính, tôi giữ danh sách Unit ở cột điều hướng bên trái để tác giả không bao giờ bị mất dấu ngữ cảnh. Phần canvas trung tâm được thiết kế để phân biệt trực quan giữa các loại tài nguyên khác nhau (Free text, Word Bank, Test Bank), đồng thời tích hợp luôn các thao tác điều chỉnh cấu trúc phù hợp với quy trình mới. Người dùng có thể nhìn một lượt là biết mình đang ở Unit nào, làm việc với loại học liệu gì và nút bấm nào tác động lên vùng nào."
    },
    {
      "type": "h2",
      "text": "4. Từ màn hình tĩnh đến bản đồ tương tác cho đội ngũ triển khai"
    },
    {
      "type": "p",
      "text": "Với một hệ thống CMS có logic phức tạp như OneSource, chỉ bàn giao những màn hình tĩnh là chưa đủ — đội ngũ phát triển rất dễ hiểu sai hoặc bỏ sót các trường hợp biên. Vì thế, tôi tổ chức các Figma board như một bản đồ tương tác sống: nhóm các màn hình theo từng kịch bản sử dụng, nối luồng bằng đường dẫn và gắn ghi chú hành vi ngay cạnh từng cấu phần."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/ulM7znfTP3HdacxU6x5EounrcQ.png?width=2048&height=666",
      "width": 1024,
      "height": 333
    },
    {
      "type": "p",
      "italic": true,
      "text": "Board Structure Setting: hệ thống hóa các luồng tạo nhóm, chỉnh cấu trúc, chế độ chỉ đọc (read-only) và chọn Learning Item."
    },
    {
      "type": "img",
      "src": "https://framerusercontent.com/images/lAYuDICOlonVSPTCox6hTzAU.png?width=2048&height=1131",
      "width": 1024,
      "height": 566
    },
    {
      "type": "p",
      "italic": true,
      "text": "Board Edit Textbook: mô tả chi tiết các kịch bản thêm Section/Subsection, trạng thái lưu (save status), cập nhật tài nguyên và cơ chế khóa (lock)."
    },
    {
      "type": "p",
      "text": "Nhờ cách trình bày theo hai cấp độ — xem từng màn để nắm bố cục, và lần theo chuỗi để hiểu hệ quả sau mỗi thao tác — nhiều trạng thái dễ gây nhầm lẫn đã được làm rõ ngay trên bản thiết kế. Điển hình như cơ chế khóa chỉnh sửa: thay vì chỉ đặt một biểu tượng ổ khóa chung chung, board tách bạch rõ trạng thái đang khóa bởi chính mình và đang bị khóa bởi người khác, kèm theo phản hồi giao diện tương ứng."
    },
    {
      "type": "h2",
      "text": "5. Dấu mốc chuyển giao: Từ bản Draft đến người giữ nhịp logic nghiệp vụ"
    },
    {
      "type": "p",
      "text": "Sau khi hoàn thiện bản Draft đầu tiên, phía khách hàng đã yêu cầu xuất toàn bộ các màn hình thiết kế thành tài liệu PDF. Bộ khung kiến trúc và luồng xử lý từ bản Draft này trở thành nền tảng để khách hàng tiếp tục cụ thể hóa thành bộ Specification mới (kết hợp cùng Claude để mở rộng tài liệu và luồng tính năng)."
    },
    {
      "type": "p",
      "text": "Khi bộ Spec mới được chuyển về cho đội ngũ phát triển, một bài toán thực tế xuất hiện: logic nghiệp vụ của hệ thống cực kỳ nặng và chồng chéo. Nếu làm theo cách thông thường, cả team sẽ phải tốn rất nhiều cuộc họp qua lại với khách hàng Nhật chỉ để hỏi và giải thích lại cách hệ thống vận hành."
    },
    {
      "type": "p",
      "text": "Tuy nhiên, vì chính tôi là người đã dựng nên bộ khung ban đầu để khách hàng dựa vào, tôi nắm gần như toàn bộ mạch logic cốt lõi đằng sau bộ Spec đó. Thay vì đẩy team vào những buổi họp hỏi đáp kéo dài với khách, tôi chủ động đứng ra tổ chức các buổi họp nội bộ để trực tiếp giải thích toàn bộ luồng nghiệp vụ và cách vận hành cho team, đồng thời tiếp tục cập nhật giao diện Authoring bám sát theo Spec mới. Cách làm này giúp giảm tải đáng kể số lượng cuộc họp với khách hàng và giúp cả nhóm bắt nhịp rất nhanh vào phần thiết kế lẫn triển khai."
    },
    {
      "type": "h2",
      "text": "6. Kết quả & Bài học rút ra"
    },
    {
      "type": "p",
      "text": "Hai nguyên tắc thực tế rút ra trong quá trình làm OneSource:"
    },
    {
      "type": "ol",
      "items": [
        "Dùng thiết kế làm công cụ kiểm chứng logic: Phác thảo cấu trúc và thử nghiệm bằng dữ liệu thật giúp phát hiện các điểm vênh của yêu cầu sớm hơn nhiều so với việc chờ tài liệu hoàn chỉnh.",
        "Tách bạch giải pháp đề xuất và quy tắc đã chốt: Các giả định tạm thời về danh mục nội dung hay quy tắc đếm đều được đánh dấu trạng thái rõ ràng để xác nhận lại với khách hàng, tránh biến giả định thành quy tắc ngầm cho các màn sau."
      ]
    }
  ]
};
