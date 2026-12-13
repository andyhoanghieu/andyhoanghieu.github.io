export interface PlaygroundItem {
  id: number;
  type: 'image' | 'video' | 'vimeo';
  src: string;
  title: string;
  instrument: 'Guitar & Vocal' | 'Sáo trúc';
  width: number;
  height: number;
  aspectRatio: number;
  alt: string;
  colX: number;
  colY: number;
}

export interface BlogBlock {
  type: 'h3' | 'p';
  text: string;
}

export interface BlogPost {
  id: number;
  slug: string;
  category: string;
  title: string;
  date: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  excerpt: string;
  blocks: BlogBlock[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    "id": 1,
    "slug": "handoff-thiet-ke-dung-chi-nem-cai-link-figma-roi-bo-chay",
    "category": "Tưởng không liên quan mà liên quan không tưởng",
    "title": "Handoff thiết kế: Đừng chỉ ném cái link Figma rồi bỏ chạy",
    "date": "21 Tháng 05, 2026",
    "readTime": "4 phút đọc",
    "coverImage": "https://framerusercontent.com/images/hp2XVqJrw6OWZnJ4EuiqsS7eYM.png?width=2400&height=1792",
    "coverAlt": "Handoff thiết kế — minh họa bài viết",
    "excerpt": "Câu chuyện thực tế từ dự án OneSource CMS: cái bẫy của sự \"tiện tay\" và buổi chiều sóng gió với tin nhắn của anh Dev.",
    "blocks": [
      {
        "type": "h3",
        "text": "Chapter 01: Cái bẫy của sự \"tiện tay\""
      },
      {
        "type": "p",
        "text": "Mình nhớ hồi mới vào nghề, quy trình handoff (bàn giao thiết kế) của mình gói gọn trong đúng ba thao tác: Copy link Figma - Paste vào khung chat - Bấm Send. \"Anh ơi, em xong UI rồi nhé, anh xem thế nào rồi vào việc luôn đi\"."
      },
      {
        "type": "p",
        "text": "Xong, nhẹ nợ!"
      },
      {
        "type": "p",
        "text": "Mình từng nghĩ thế là ngầu, là nhanh gọn lẹ. Mình vẽ đẹp mà, nút nào ra nút nấy, layer sắp xếp cũng gọi là có tí gọn gàng, anh em dev nhìn vào chắc chắn sẽ hiểu. Cái thói quen \"tiện tay\" ấy cứ theo mình qua vài dự án nhỏ, cho đến khi mình thực sự va phải một bài toán lớn, nơi mà sự cẩu thả bị trả giá bằng thời gian và vô số những cuộc gọi, tin nhắn của sếp lúc nửa đêm."
      },
      {
        "type": "h3",
        "text": "Chapter 02: Buổi chiều sóng gió và tin nhắn của anh Dev"
      },
      {
        "type": "p",
        "text": "Mọi chuyện \"toang\" khi mình nhận dự án OneSource. Đây không phải là một cái landing page bình thường, nó là một hệ thống CMS khổng lồ phục vụ điều phối học liệu, với cả mớ logic chằng chịt về Authoring, Test Bank, Word Bank, Learning Item, Multimedia và hàng chục trạng thái dữ liệu. Nhưng ngựa quen đường cũ, mình vẫn dùng bài cũ: thả nhẹ cái link Figma vào group chat."
      },
      {
        "type": "p",
        "text": "Và rồi một buổi chiều đẹp trời, màn hình Google Chat của mình nhảy thông báo liên tục với cả tá @Designer đập vào mặt."
      },
      {
        "type": "p",
        "text": "\"Chú ơi, cái nút 'Upload' này bấm vào thì logic check trạng thái thế nào?\""
      },
      {
        "type": "p",
        "text": "\"Cái đoạn Structure Setting này nó map với Edit Textbook ra sao? Anh đọc file Spec của khách Nhật mà không hình dung ra đoạn em vẽ trên UI?\""
      },
      {
        "type": "p",
        "text": "Nhìn đến đó là mình biết sắp rắc rối to rồi."
      },
      {
        "type": "p",
        "text": "Việc quăng một cái link Figma trơ trọi cho dev đối với một hệ thống phức tạp giống hệt như việc bạn đưa cho thợ xây một bức ảnh chụp bên ngoài ngôi biệt thự và bảo \"Anh xây y chang vầy cho tôi\", mà không hề đưa cho họ bản vẽ kết cấu điện nước hay móng nhà. Họ chỉ thấy cái vỏ, còn bên trong dòng chảy dữ liệu vận hành ra sao thì... mù tịt."
      },
      {
        "type": "h3",
        "text": "Chapter 03: Tỉnh mộng - UI đẹp không bằng UI \"biết nói\""
      },
      {
        "type": "p",
        "text": "Mình nhận ra giao diện có đẹp đến mấy mà không \"biết nói\" thì cũng vứt. Chẳng ai rảnh để đi đoán mò ý đồ của designer, nhất là khi deadline đang dí sát nút. Thế là mình lóc cóc mò vào Figma, bắt đầu một công việc tốn sức hơn cả lúc vẽ: gỡ rối bằng các dòng ghi chú."
      },
      {
        "type": "p",
        "text": "Tại mọi vị trí có phát sinh tương tác phức tạp, mình đều để lại chỉ dẫn. \"Nút này click vào thì check cơ chế Safety Gate, nếu dữ liệu chưa đồng bộ thì xám đi\", \"Trạng thái này lấy từ logic Edition Group ra\"... Từ một bản thiết kế chỉ toàn hình khối vô tri, workspace của mình bắt đầu dày đặc những dòng chú thích giải thích cặn kẽ hành vi của hệ thống."
      },
      {
        "type": "h3",
        "text": "Chapter 04: Cú \"hack\" năng suất với Redmine và Spec"
      },
      {
        "type": "p",
        "text": "Ghi chú thôi chưa đủ đô. Mình quan sát thấy team dev vẫn phải chật vật mở Figma ở một màn hình, rồi lật tung Redmine (Dự án này khách hàng Nhật dùng Redmine để quản lý tiến độ) ở màn hình bên kia để dò tìm ticket tương ứng. Đôi khi họ đọc nhầm ticket, thế là code sai bét luồng."
      },
      {
        "type": "p",
        "text": "Mình chợt nảy ra một ý: Sao không mang tất cả vào một chỗ?"
      },
      {
        "type": "p",
        "text": "Thế là ở mỗi cụm màn hình hoặc component cốt lõi, mình nhúng trực tiếp đường link tài liệu đặc tả (Spec) và mã ticket Redmine của khách hàng vào thẳng giao diện Figma. Việc này giống như gửi địa chỉ cho anh shipper vậy. Thay vì nói chung chung \"Nhà em ở ngõ 45, anh tự vào hỏi chị kế toán nhé\", mình thả luôn cái pin Google Maps chính xác đến từng centimet trước cửa nhà. Anh em dev bây giờ chỉ việc click vào link trên Figma là bay thẳng sang đúng trang Spec cần đọc, đúng cái ticket cần xử lý. Khỏi cần tìm kiếm, khỏi đoán mò."
      },
      {
        "type": "h3",
        "text": "Chapter 05: Nghệ thuật Handoff - Làm ơn hãy nghĩ cho người đến sau"
      },
      {
        "type": "p",
        "text": "Kết quả ngọt ngào ngoài sức tưởng tượng. Các buổi họp \"chất vấn\" giảm hẳn, các luồng logic phức tạp được code mượt mà hơn và quan trọng nhất là team không còn ném vào mặt nhau những cái nhìn ái ngại mỗi khi review chéo."
      },
      {
        "type": "p",
        "text": "Qua dự án đó, mình lại rút ra được một bài học: Handoff chưa bao giờ chỉ là câu chuyện của những layer và pixel. Nó là sự thấu cảm, là việc bạn đặt mình vào vị trí của người sẽ tiếp nhận \"đứa con tinh thần\" của mình để dọn sẵn đường cho họ. Không cần đợi đến một dự án lớn mới bắt đầu làm việc này. Chỉ cần bớt chút thời gian \"tiện tay\", chậm lại một nhịp để thêm vài dòng note, gắn vài cái link, bạn sẽ thấy mình không chỉ đang làm UI/UX cho người dùng cuối, mà còn đang làm UX cho chính những người đồng nghiệp ngồi ngay cạnh mình."
      }
    ]
  },
  {
    "id": 2,
    "slug": "token-ngu-nghia-khi-dat-ten-cung-khong-don-gian",
    "category": "Mình vừa biết",
    "title": "Token ngữ nghĩa - Khi đặt tên cũng... không đơn giản",
    "date": "29 thg 06, 2025",
    "readTime": "5 phút đọc",
    "coverImage": "https://framerusercontent.com/images/hNUOiL264k4lGBDHUntI8jq2W8.png?width=1024&height=1024",
    "coverAlt": "Token ngữ nghĩa — minh họa bài viết",
    "excerpt": "Bài học về cách đặt tên semantic token sao cho cả team Design lẫn Dev đọc vào hiểu ngay, không rối khi mở rộng hệ thống.",
    "blocks": [
      {
        "type": "h3",
        "text": "Chapter 01 - Khi màu xanh không nên là “blue”"
      },
      {
        "type": "p",
        "text": "Làm UI, chuyện có ba bốn màu xanh là bình thường. Trong một dự án cũ, mình có dùng ba sắc độ của màu xanh dương. Một màu dành cho nền, một màu dành cho button chính, và một màu để hover. Cả ba đều là xanh, nhìn thì khác biệt không rõ ràng lắm, nhưng từng cái mang vai trò khác nhau."
      },
      {
        "type": "p",
        "text": "Khi đặt tên trong Figma, mình chọn cách nhanh nhất: blue-1 , blue-2 , blue-3 . Lúc đó thấy cũng ổn. Nhưng rồi dự án kéo dài, người sửa không chỉ còn là mình. Mình từng nghĩ miễn nhớ được là đủ. Nhưng càng làm nhiều màn, càng thấy mỗi trí nhớ của mình thì không ăn thua. Không phải vì mình kém nhớ mà là những cái tên đó không nói gì về mục đích dùng ."
      },
      {
        "type": "p",
        "text": "Và thế là vào một ngày đẹp trời, anh dev Front-end ping hỏi mình:"
      },
      {
        "type": "p",
        "text": "“Màu blue-2 là dùng ở đâu vậy em?” “Check lại đi em, cái hover cho button này chú đang dùng là blue-3 đấy, anh thấy cái button ở popup trong màn login kia chú đang để hover là blue-2 cơ mà?”"
      },
      {
        "type": "p",
        "text": "Mình mở lại file thiết kế, mò từng màn một như lục một tủ quần áo bừa bộn chỉ để tìm một cái áo trắng có một cái cúc màu đen vậy. Thế là mình biết mình đang thiếu một thứ mà những người làm hệ thống luôn phải có, ngữ nghĩa."
      },
      {
        "type": "h3",
        "text": "Chapter 02 - Tên gọi không chỉ để phân biệt"
      },
      {
        "type": "p",
        "text": "Một thành phần thiết kế nếu chỉ được gọi bằng hình dáng hoặc mã kỹ thuật kiểu như #3A7DFF hay 16px bold , thì nó đang mất đi chức năng truyền thông tin . Nhưng nếu nó được gọi bằng chính vai trò trong hệ thống thì mọi người, dù là designer, developer hay QA đều hiểu nó xuất hiện để làm gì."
      },
      {
        "type": "p",
        "text": "Đó là lúc mình bắt đầu tìm hiểu và chuyển sang cách đặt tên theo semantic tokens , tức là token ngữ nghĩa ."
      },
      {
        "type": "p",
        "text": "Thay vì gọi #3A7DFF là blue-primary , mình gọi nó là color-button-primary . Thay vì font-16-bold , thì là text-label-medium . Spacing 24px thì là spacing-card-padding-lg ."
      },
      {
        "type": "p",
        "text": "Những cái tên này có vẻ dài hơn, nhưng rõ ràng hơn rất nhiều. Và hơn hết là nó không hề khó nhớ."
      },
      {
        "type": "h3",
        "text": "Chapter 03 - Token ngữ nghĩa giúp mình “gỡ rối” cả hệ thống"
      },
      {
        "type": "p",
        "text": "Lúc đầu mình tưởng token chỉ là cách giúp làm việc dễ hơn, nhưng sau vài lần áp dụng là mình nhận ra nó thay đổi cả cách mình tư duy hệ thống . Không còn là “màu đẹp thì chọn”, “font vừa mắt thì dùng” nữa mà là “chỗ này là tiêu đề cấp 2 thì phải dùng text-heading-h2 ”, “Khoảng cách này là khoảng cách chuẩn giữa thẻ và nội dung thì dùng spacing-card-gap ”,…"
      },
      {
        "type": "p",
        "text": "Cái tên không chỉ định nghĩa thành phần đó là gì, mà còn nhắc mình nhớ vị trí, ngữ cảnh và logic sử dụng. Nó giống như khi bạn gọi một người là “chị kế toán” thay vì “chị tóc ngắn” vậy. Gọi đúng, làm đúng, hiểu đúng."
      },
      {
        "type": "h3",
        "text": "Chapter 04 - Không hề mất công đâu"
      },
      {
        "type": "p",
        "text": "Mình không ngồi viết guideline dài mấy trang mà chỉ bắt đầu từ những thứ lặp đi lặp lại nhất: Button chính, Heading, Padding chuẩn của thẻ và Background mặc định. Sau đó từ từ tạo cấu trúc đặt tên theo mô hình: category-purpose-state. Ví dụ: color-button-primary-hover sẽ là \"màu sắc dùng cho button chính khi trạng thái button là hover\" text-heading-h3 sẽ là \"font size dùng cho tiêu đề cấp 3\" spacing-input-vertical sẽ là \"khoảng cách các input xếp theo chiều dọc\""
      },
      {
        "type": "p",
        "text": "Mình thử nghiệm trong 1 tuần và thấy file Figma rõ ràng hơn, dev không hỏi lại, và mình cũng thao tác nhanh hơn vì chỉ cần gõ token là ra đúng thành phần. Thấy không? Vừa dễ hiểu, vừa dễ dùng và vừa… hay ho hơn là blue-1 , blue-2 ,… đúng chứ?"
      },
      {
        "type": "h3",
        "text": "Chapter 05 – Không cần system to mới dùng được"
      },
      {
        "type": "p",
        "text": "Lúc trước mình tưởng phải có cả một đội chuyên làm design system thì mới cần tới token. Nhưng không! Chỉ cần bạn có từ hai thành viên trở lên cần dùng chung một file, hoặc bạn hay phải lặp lại UI tương tự nhiều lần, thì token đã là thứ nên có rồi."
      },
      {
        "type": "p",
        "text": "Dự án freelance, startup nhỏ, hoặc solo designer làm lâu dài lại càng cần. Vì mỗi lần sửa, mỗi lần update, nếu không có logic rõ ràng từ đầu là bạn sẽ phải tự mò lại chính file mình đã vẽ ra. Và khi mọi thứ bắt đầu xung đột, chỉ một cái tên rõ ràng cũng đủ để tránh cả chuỗi sai sót dây chuyền cũng như tiết kiệm cho bạn rất nhiều thời gian lục lọi đấy."
      },
      {
        "type": "h3",
        "text": "Chapter 06 – Và mọi thứ còn lại trở nên… đơn giản hơn"
      },
      {
        "type": "p",
        "text": "Design không chỉ là đẹp mà còn là rõ ràng, có thể tái sử dụng và bền lâu. Mình từng nghĩ điều đó chỉ đúng với wireframe hay hệ thống flow nhưng giờ thì mình tin là nó đúng ngay từ tên gọi đầu tiên bạn đặt cho một màu. Cách đặt tên cho thấy bạn hiểu hệ thống của mình đến đâu."
      },
      {
        "type": "p",
        "text": "Và nếu muốn bắt đầu xây dựng một thứ có thể mở rộng được thì token ngữ nghĩa là một khởi đầu rất quan trọng."
      },
      {
        "type": "p",
        "text": "Nếu bạn đã có bảng màu, spacing, text style trong file Figma thì đây là thời điểm thích hợp để gọi tên chúng một cách rõ ràng hơn. Không cần phức tạp hóa, không cần “chuẩn hóa” ngay từ đầu. Chỉ cần đặt một cái tên mà người khác đọc vào đã hiểu được ngay ý đồ thiết kế của bạn là đủ."
      }
    ]
  },
  {
    "id": 3,
    "slug": "design-token-khong-phai-la-tien-ao-dau-nha",
    "category": "Mình vừa biết",
    "title": "Design Token không phải là tiền ảo đâu nha",
    "date": "28 thg 06, 2025",
    "readTime": "4 phút đọc",
    "coverImage": "https://framerusercontent.com/images/oDyfD7q5WwuOGPanJRE2vEbXTo.png?width=1024&height=1024",
    "coverAlt": "Design Token — minh họa bài viết",
    "excerpt": "Giải thích Design Token theo cách dễ hiểu nhất: cầu nối trực tiếp giữa các quyết định thiết kế và dòng code thực tế.",
    "blocks": [
      {
        "type": "p",
        "text": "Lần đầu nghe đến cụm “Design Token”, thật lòng mà nói, mình nghĩ đến cái gì đó rất... blockchain, NFT hay gì đó đại loại vậy. Nhưng mãi sau khi đi làm được một khoảng thời gian khá dài, mình mới biết Token ở đây không để mua bán. Nó đơn giản là một cách gọi tên có hệ thống cho những thứ nhỏ xíu nhưng xuất hiện khắp nơi trong UI: Màu sắc. Font chữ. Khoảng cách. Bo góc…"
      },
      {
        "type": "p",
        "text": "Nhưng vì không tìm hiểu và cứ nghĩ mình đã nắm hết được figma rồi nên mình đã bỏ qua nó, và bỏ qua trong một khoảng thời gian… rất lâu."
      },
      {
        "type": "h3",
        "text": "Chapter 01 - Một ngày, câu hỏi tưởng đơn giản lại khiến mình bối rối"
      },
      {
        "type": "p",
        "text": "Khi làm một hệ thống UI cho app tài chính, mình chọn màu trực tiếp trong Figma theo cảm tính. Xanh thì mình chọn một tone dịu. Heading thì tăng font size tuỳ… tâm trạng. Padding giữa các nút và icon thì… theo tổ tiên mách bảo."
      },
      {
        "type": "p",
        "text": "Mọi thứ vẫn chạy ổn – cho đến khi dev hỏi:"
      },
      {
        "type": "p",
        "text": "“Hiếu ơi, màu này là mã gì em nhỉ?” “Khoảng cách chỗ này là bao nhiêu px vậy em?” “Sao nút bên màn kia hơi khác?”"
      },
      {
        "type": "p",
        "text": "Mình loay hoay mở từng frame, đo lại từng thành phần. Và BÙMMMM, mình nhận ra là mình không thật sự kiểm soát được hệ thống do chính tay mình đã vẽ ra."
      },
      {
        "type": "h3",
        "text": "Chapter 02 - Token cho mình thấy một lối đi ổn định hơn"
      },
      {
        "type": "p",
        "text": "Design token là cách đặt tên có hệ thống cho những giá trị thiết kế cơ bản: màu sắc, khoảng cách, font size, độ bo góc, v.v. Thay vì mỗi lần đều chọn lại mã màu #3278FF , mình đặt tên nó là primary/blue . Spacing 8px thì gọi là spacing/sm . Font 16px là text/base ."
      },
      {
        "type": "p",
        "text": "Cách này thoạt nghe thì có vẻ kỹ thuật và hơi \"coder\" một chút, nhưng tin mình đi, nó giúp cả team rất dễ hiểu và có tiếng nói chung, cũng như để dùng lại sau này. Mỗi lần cần thay đổi gì, ví dụ như điều chỉnh tone màu hoặc làm dark mode là mình chỉ cần sửa một token thay vì đi sửa tay từng frame."
      },
      {
        "type": "h3",
        "text": "Chapter 03 - Hiểu vấn đề và bắt đầu từ những thứ đơn giản"
      },
      {
        "type": "p",
        "text": "Là một UI/UX Designer nhưng đã từng xắn tay vào code, \"tranh việc\" với Front-end dev tại VNEXT Software, mình thấy nếu phần thiết kế của mình có logic rõ ràng, thì dev đỡ hỏi, QA đỡ nhầm, và việc bàn giao trơn tru hơn rất nhiều. Và đó cũng là lúc mình bắt đầu xem việc xây dựng token là một phần quan trọng trong thiết kế hệ thống. Không chỉ là “thêm thắt cho đẹp”, để thể hiện mình \"pro\", mà là để xây “nền móng giúp mọi thứ đi xa hơn”."
      },
      {
        "type": "p",
        "text": "Mình không dùng đến plugin hay công cụ gì cao siêu, mình chỉ ngồi lại, rà soát các giá trị hay dùng lặp đi lặp lại, gom nhóm, và đặt tên rõ ràng. Một file Figma gọn gàng, nhất quán, chính là bước đầu tiên để có một mini design system ổn định. Không cần phải quá đầy đủ, chỉ cần chính mình và dev hiểu và dùng được là được."
      },
      {
        "type": "h3",
        "text": "Lời khuyên"
      },
      {
        "type": "p",
        "text": "Mình từng nghĩ token là khái niệm xa vời, nhưng giờ mình thấy đó là một trong những điều cơ bản nhất để làm việc chuyên nghiệp hơn. Không chỉ cho team, mà cho chính mình. Để mỗi lần thiết kế lại, mình không phải bắt đầu lại từ đầu."
      },
      {
        "type": "p",
        "text": "Nếu bạn đang bắt đầu làm UI/UX và còn cảm thấy lúng túng với việc “hệ thống hóa” thiết kế, thì mình nghĩ token là thứ rất nên thử trước. Chỉ cần bắt đầu từ một vài thứ lặp lại và đặt tên cho chúng là mọi thứ sẽ dần dễ thở hơn. Thật đấy!"
      }
    ]
  },
  {
    "id": 4,
    "slug": "design-system-la-gi-va-vi-sao-minh-tung-ghet-no",
    "category": "Mình vừa biết",
    "title": "Design System là gì và vì sao mình từng ghét nó",
    "date": "28 thg 06, 2025",
    "readTime": "4 phút đọc",
    "coverImage": "https://framerusercontent.com/images/o2k1hMYGzyPrPmRU8FxJwtKCg.png?width=1024&height=1024",
    "coverAlt": "Design System — minh họa bài viết",
    "excerpt": "Từ cảm giác bị gò bó sáng tạo ban đầu đến lúc nhận ra Design System giúp giữ chất lượng và giải phóng thời gian tư duy.",
    "blocks": [
      {
        "type": "p",
        "text": "Hồi mới làm, mình được giao thiết kế một loạt màn hình cho web/app bất động sản. Lúc đó, mình cứ nghĩ \"Đẹp là được chứ gì. Vẽ mấy cái nút này có gì khó khăn đâu.\""
      },
      {
        "type": "p",
        "text": "Thế là mình cặm cụi làm một file Figma to đùng, component chi chít, có điều mỗi cái lại... hơi khác một chút. Cái nút ở màn hình A bo góc 8px. Sang cái form B tự dưng bo 12px. Text field bên này có label nằm trong, bên kia label nằm trên…"
      },
      {
        "type": "p",
        "text": "Mình thấy cũng… không sao? Miễn là nhìn vẫn ổn."
      },
      {
        "type": "p",
        "text": "Rồi team dev vào. Họ hỏi:"
      },
      {
        "type": "p",
        "text": "“Sao cái button này với cái hôm qua mày thiết kế khác gì nhau vậy em?” “Padding bao nhiêu đấy?” “Font size em để 14px được không anh, vì cùng một cấp body text mà chỗ 14px chỗ 16px nè?”"
      },
      {
        "type": "p",
        "text": "Lúc đó mình chỉ muốn chui xuống gầm bàn."
      },
      {
        "type": "h3",
        "text": "Lần đầu nghe cụm từ “Design System”, mình chả quan tâm lắm."
      },
      {
        "type": "p",
        "text": "Vì trong đầu mình lúc đó, “design system” nghe như kiểu công cụ của những công ty big tech, có cả team chuyên lo system, component, token, blah blah blah… cơ."
      },
      {
        "type": "p",
        "text": "Còn đây đang làm outsource, vừa vẽ UI vừa chạy khắp nơi nhờ BrSE test người dùng ở thị trường Nhật hộ cho thì system gì ở đây?"
      },
      {
        "type": "p",
        "text": "Nhưng rồi đến khi phải chỉnh sửa lần thứ 5 chỉ để thống nhất khoảng cách giữa icon và chữ, mình nhận ra không có design system, mình đang tự làm khổ chính mình và làm khổ cả mấy anh em dev nữa."
      },
      {
        "type": "h3",
        "text": "Vậy design system là gì?"
      },
      {
        "type": "p",
        "text": "Nói một cách dễ hiểu, design system không phải là một file UI Kit. N ó là ngôn ngữ thị giác có hệ thống , nơi mọi thứ đều có lý do để tồn tại. Nút bấm to hay nhỏ – vì mục tiêu nào? Màu success là xanh lá kiểu gì để dễ nhìn hơn, hay để người dùng không bị lẫn với warning? Khoảng cách giữa các thành phần là 8px vì lưới chuẩn hay vì dễ canh theo dev?"
      },
      {
        "type": "p",
        "text": "Design system là khi thiết kế không chỉ đúng, mà còn đồng bộ, dễ dùng lại, và dễ phát triển tiếp. Là khi dev không cần ping bạn hỏi “nút này mấy px nữa vậy”, và bạn cũng không cần đắn đo mỗi lần làm màn hình mới."
      },
      {
        "type": "h3",
        "text": "Và rồi mình không thể sống thiếu design system."
      },
      {
        "type": "p",
        "text": "Mình bắt đầu thấy hứng thú sau khi ngồi cùng dev để viết ra bộ button component đầu tiên. Khi prototype nhanh chỉ bằng cách kéo thả component đã có sẵn, mình cảm giác như có một “đội quân tí hon” giúp mình mỗi lần bắt tay vào việc."
      },
      {
        "type": "p",
        "text": "Quan trọng nhất là mình không phải vẽ lại cái nút “Submit” lần thứ 17, mình có nhiều thời gian hơn để lo những thứ... thực sự quan trọng như user flow có hợp lý không, text có rõ không, người dùng có hiểu thao tác không?"
      },
      {
        "type": "p",
        "text": "Nếu bạn cũng đang nghĩ “chắc công ty mình chưa đủ lớn để cần system đâu”, thì thử nghĩ xem bạn có đang thiết kế cái gì đó... nhiều hơn một lần không nha . Nếu có thì… Chào mừng bạn tới thế giới của những người từng rất ghét nhưng giờ rất cần design system."
      }
    ]
  },
  {
    "id": 5,
    "slug": "google-analytics-da-cho-minh-biet-dieu-nay",
    "category": "Mình vừa biết",
    "title": "Google Analytics đã cho mình biết điều này…",
    "date": "28 thg 06, 2025",
    "readTime": "5 phút đọc",
    "coverImage": "https://framerusercontent.com/images/IobhxLvz12xaJBdPVSFIrSXCfw.png?width=1024&height=901",
    "coverAlt": "Google Analytics — minh họa bài viết",
    "excerpt": "Những con số thực tế từ Google Analytics dạy mình cách nhìn lại hành vi người dùng thay vì chỉ thiết kế theo cảm tính.",
    "blocks": [
      {
        "type": "p",
        "text": "Mình có thể nói rất to và dõng dạc rằng, mình là UI/UX Designer. Cái kiểu designer hay lẩm bẩm “người dùng là trung tâm”, thích kéo figma cả đêm, có lúc nghĩ ra user flow trôi như đang hát bài tủ, nhưng cũng có lúc thì bí như não tạm ngưng hoạt động."
      },
      {
        "type": "p",
        "text": "Mình cũng có portfolio như mọi người và mình thấy nó cũng đã \"rất gì và này nọ\" rồi đấy. Và mình cũng từng nghĩ GA là món đồ nghề của các bạn BA, Data, hay mấy bạn Marketing mới dùng thôi. Còn mình thì chỉ cần thiết kế đẹp, flow mượt, prototype tử tế là quá đủ rồi."
      },
      {
        "type": "p",
        "text": "Nhưng rồi một buổi sáng không biết làm gì, mình mở Google Analytics ra nghịch, chỉ kiểu “coi thử có ai thèm xem không nào”."
      },
      {
        "type": "p",
        "text": "Và rồi đập vào mắt là: Trang dự án của mình có gần trăm view, nhưng chẳng ai ở lại đủ lâu để đọc những cái mình đã mất công \"thức đêm thức hôm\" để viết ra cả."
      },
      {
        "type": "p",
        "text": "Ủa? Tức là họ vào, lướt một cái, rồi đi luôn? Không click dự án, nhìn vào cái thumbnail và không làm gì nữa cả? Vậy là mình \"đứng hình mất 5 giây\" thực sự."
      },
      {
        "type": "h3",
        "text": "Chapter 1 - Cũng đẹp rồi mà?"
      },
      {
        "type": "p",
        "text": "Sau cú “đứng hình 5 giây”, mình bắt đầu kéo xuống xem kỹ hơn. Trang /works – nơi mình trưng bày tất cả dự án tâm huyết cũng có gần trăm view . Nhưng các trang chi tiết thì như bị \"người yêu cũ block Facebook\", không một click, không một dấu vết. Chẳng ai vào Meey Land, Meey Finance. Chẳng ai xem Sơn Thành, cũng không thấy ai ghé Vnext Software cả."
      },
      {
        "type": "p",
        "text": "Mình có hơi buồn đó. Kiểu như... mình viết bao nhiêu lời hay ý đẹp, chọn từng tấm ảnh đúng pixel, vậy mà người ta nhìn một cái rồi thoát trong 10 giây ."
      },
      {
        "type": "p",
        "text": "Và mình bắt đầu tự hỏi rằng có khi nào cái cách mình kể chưa đủ “gọi mời” không nhỉ?"
      },
      {
        "type": "p",
        "text": "Mình mở từng thẻ dự án ra, nhìn lại câu chữ: “Tôi tham gia dự án A với vai trò B để thực hiện C.” Tự thấy cũng ổn. Nhưng tự đặt mình vào vị trí HR hoặc các Manager thì… chẳng có gì đọng lại cả. Nó đúng, nhưng không hề có cảm xúc. Giống như CV chứ không phải một câu chuyện."
      },
      {
        "type": "p",
        "text": "Thế là mình xóa, xóa sạch, viết lại từng dòng như đang kể chuyện tâm sự thôi:"
      },
      {
        "type": "p",
        "text": "“App nạp tiền mà người dùng toàn review trên AppStore và CHPlay là ‘Chả thấy chỗ nạp đâu cả’, thì lỗi rõ là nằm ở tụi mình rồi. Mình ngồi với BA, ngồi với dev, rồi vẽ lại flow mới, UI mới cho nổi bật CTA hơn. Đơn giản hơn, ít rối hơn. Sau đó tỷ lệ hoàn tất tăng gần gấp đôi.”"
      },
      {
        "type": "h3",
        "text": "Chapter 2 - User journey thật ra chỉ cần một cú click."
      },
      {
        "type": "p",
        "text": "Mình bắt đầu mò tới phần Path Exploration . Nó là thứ giúp mình nhìn thấy người ta đã đi đâu sau khi vào site ."
      },
      {
        "type": "p",
        "text": "Và... đau lòng lắm."
      },
      {
        "type": "p",
        "text": "Đa phần người xem vào thẳng /works (chắc từ CV hoặc LinkedIn, Messenger), đứng một chút, rồi out. Không ghé vào bất kỳ dự án nào, không đọc tiếp và cũng chẳng liên hệ. Giống như mở cửa bước vào một quán cà phê, nhìn menu một cái, rồi lặng lẽ đi ra."
      },
      {
        "type": "p",
        "text": "Mình bắt đầu hiểu rằng: đẹp thôi chưa đủ . Mỗi thẻ dự án phải như một câu chuyện mở, phải khiến người ta muốn biết \"chuyện gì tiếp theo?\". Thế là mình thay visual preview, viết lại dòng mô tả như kiểu tagline của phim: “Thiết kế lại UI/UX giúp đội kho giảm 40% thời gian xử lý đơn hàng.” “Rút ngắn thao tác còn 3 bước thay vì 5 bước.”"
      },
      {
        "type": "p",
        "text": "Sau đó, GA cho thấy lượng click vào các dự án tăng rõ. Không cần phải thêm animation gì quá cao siêu, nhưng cuối cùng user đã có lý do để click."
      },
      {
        "type": "h3",
        "text": "Chapter 3 - GA không khô khan, mình mới khô."
      },
      {
        "type": "p",
        "text": "Hồi trước, mình từng nghĩ GA chỉ là nơi của những con số lạnh lùng. Nhưng khi mình gắn thêm một vài event nho nhỏ như scroll, click vào “Tải CV”, click “Liên hệ”,… mình bắt đầu thấy GA có… tim."
      },
      {
        "type": "p",
        "text": "Có người scroll tới tận cuối, nhưng không bấm gì. Có người chỉ ở lại 8 giây. Có người ghé 2 lần, mỗi lần một chút. GA chỉ ra rất rõ những khoảng trống mình bỏ sót."
      },
      {
        "type": "p",
        "text": "Và rồi mình hiểu rằng, design không kết thúc khi Figma được hand-off, nó vẫn tiếp tục trong từng cú click hay cả những lúc người ta “không click”."
      },
      {
        "type": "h3",
        "text": "Lời nhắn - Đôi khi, ta sẽ thu được những \"dấu vết\" cực đáng giá từ những điều nhỏ nhặt"
      },
      {
        "type": "p",
        "text": "Sau lần đó, mình sửa gần như toàn bộ phần nội dung trong portfolio. Mỗi dự án giờ đây là một câu chuyện nhỏ gọn, có kết quả. Mình không còn cố gắng “thể hiện” mình đã làm gì nữa. mình chỉ kể lại đúng thứ mình đã làm, nghĩ, sửa, và học được từ đó."
      },
      {
        "type": "p",
        "text": "Điều kỳ lạ là, khi mình bỏ bớt những phần “màu mè” đó thì người ta lại đọc lâu hơn. Đôi khi mình nói thật, cả những phần thất bại, thì GA lại cho thấy nhiều người \"ở lại tới cuối trang\" hơn."
      },
      {
        "type": "p",
        "text": "Và mình nhận ra, GA không phải là công cụ để đo lường mình giỏi thế nào mà là nơi để kiểm tra xem người khác có hiểu mình đang cung cấp gì thu hút không ."
      },
      {
        "type": "p",
        "text": "Kể từ đó, mỗi khi mình mở GA, mình không còn hỏi: “Có bao nhiêu view?” nữa, giờ đây mình sẽ tự hỏi: “Họ rời đi ở đâu?”, “Họ có click điều mình muốn họ click không?”, và nhất là, “Mình có đang nói rõ ràng, tử tế và trung thực không?”"
      }
    ]
  }
];

export const PLAYGROUND_ITEMS: PlaygroundItem[] = [
  {
    id: 1,
    type: 'video',
    src: 'https://framerusercontent.com/assets/DHp3FTYGsjBWJhjq6mZ1Bl2Oarw.mp4',
    title: 'Suýt nữa thì',
    instrument: 'Guitar & Vocal',
    width: 1080,
    height: 1350,
    aspectRatio: 0.8,
    alt: 'Suýt nữa thì — Guitar & Vocal cover by Andy Hoang Hieu',
    colX: 0,
    colY: 0
  },
  {
    id: 2,
    type: 'video',
    src: 'https://framerusercontent.com/assets/b8aypTvcpQ3PvYJiNAHma2kC7U.mp4',
    title: 'Để tôi ôm em bằng giai điệu này',
    instrument: 'Guitar & Vocal',
    width: 1080,
    height: 1080,
    aspectRatio: 1,
    alt: 'Để tôi ôm em bằng giai điệu này — Guitar & Vocal cover by Andy Hoang Hieu',
    colX: 1,
    colY: 0
  },
  {
    id: 3,
    type: 'video',
    src: 'https://framerusercontent.com/assets/iL1t2pbEs7OGqtJ6UpGbJT3xVHw.mp4',
    title: 'Thuận theo ý trời',
    instrument: 'Guitar & Vocal',
    width: 1080,
    height: 1440,
    aspectRatio: 0.75,
    alt: 'Thuận theo ý trời — Guitar & Vocal cover by Andy Hoang Hieu',
    colX: 2,
    colY: 0
  },
  {
    id: 4,
    type: 'video',
    src: 'https://framerusercontent.com/assets/YSIEoU3lG175l73Wn7KM3j2hzeA.mp4',
    title: 'Mất kết nối',
    instrument: 'Guitar & Vocal',
    width: 1280,
    height: 960,
    aspectRatio: 1.333,
    alt: 'Mất kết nối — Guitar & Vocal cover by Andy Hoang Hieu',
    colX: 0,
    colY: 1
  },
  {
    id: 5,
    type: 'video',
    src: 'https://framerusercontent.com/assets/NpO6hl5NYDqcd69gXQv6ZTKtr0I.mp4',
    title: 'Anh sẽ đợi',
    instrument: 'Guitar & Vocal',
    width: 1080,
    height: 1350,
    aspectRatio: 0.8,
    alt: 'Anh sẽ đợi — Guitar & Vocal cover by Andy Hoang Hieu',
    colX: 1,
    colY: 1
  },
  {
    id: 6,
    type: 'video',
    src: 'https://framerusercontent.com/assets/OKzU90rPnMDdFfGnnCLWuTVmI.mp4',
    title: 'Mây',
    instrument: 'Guitar & Vocal',
    width: 1080,
    height: 1080,
    aspectRatio: 1,
    alt: 'Mây — Guitar & Vocal cover by Andy Hoang Hieu',
    colX: 2,
    colY: 1
  },
  {
    id: 7,
    type: 'video',
    src: 'https://framerusercontent.com/assets/xEr410qF6GomTXUaOVG5yCQDO8.mp4',
    title: 'Phố không em',
    instrument: 'Guitar & Vocal',
    width: 1080,
    height: 1440,
    aspectRatio: 0.75,
    alt: 'Phố không em — Guitar & Vocal cover by Andy Hoang Hieu',
    colX: 0,
    colY: 2
  },
  {
    id: 8,
    type: 'video',
    src: 'https://framerusercontent.com/assets/DSaTUyhYxpFqAoxrdo20P3lhA.mp4',
    title: 'Gửi',
    instrument: 'Guitar & Vocal',
    width: 1280,
    height: 960,
    aspectRatio: 1.333,
    alt: 'Gửi — Guitar & Vocal cover by Andy Hoang Hieu',
    colX: 1,
    colY: 2
  },
  {
    id: 9,
    type: 'video',
    src: 'https://framerusercontent.com/assets/5WjrZLTWr8H94DIiFh6pzo77Ng.mp4',
    title: 'Bất bình thường',
    instrument: 'Guitar & Vocal',
    width: 1080,
    height: 1350,
    aspectRatio: 0.8,
    alt: 'Bất bình thường — Guitar & Vocal cover by Andy Hoang Hieu',
    colX: 2,
    colY: 2
  },
  {
    id: 10,
    type: 'video',
    src: 'https://framerusercontent.com/assets/WbeBETReXwED7qL8Hx4HPRj6j8.mp4',
    title: 'Sáo trúc - Bán nguyệt cầm',
    instrument: 'Sáo trúc',
    width: 1080,
    height: 1080,
    aspectRatio: 1,
    alt: 'Sáo trúc - Bán nguyệt cầm by Andy Hoang Hieu',
    colX: 0,
    colY: 3
  },
  {
    id: 11,
    type: 'video',
    src: 'https://framerusercontent.com/assets/ftpWiilM2xbNw2cMVnzCLAn8RQ.mp4',
    title: 'Những gì anh nói',
    instrument: 'Guitar & Vocal',
    width: 1080,
    height: 1440,
    aspectRatio: 0.75,
    alt: 'Những gì anh nói — Guitar & Vocal cover by Andy Hoang Hieu',
    colX: 1,
    colY: 3
  },
  {
    id: 12,
    type: 'video',
    src: 'https://framerusercontent.com/assets/cjRAC6KN43qtW481988FLxdaNJ4.mp4',
    title: 'Chúng ta chỉ giống tình yêu',
    instrument: 'Guitar & Vocal',
    width: 1280,
    height: 960,
    aspectRatio: 1.333,
    alt: 'Chúng ta chỉ giống tình yêu — Guitar & Vocal cover by Andy Hoang Hieu',
    colX: 2,
    colY: 3
  },
  {
    id: 13,
    type: 'video',
    src: 'https://framerusercontent.com/assets/8TDrymq1erVnPEyEnILytCaBkA.mp4',
    title: 'Anh thề đấy',
    instrument: 'Guitar & Vocal',
    width: 1080,
    height: 1350,
    aspectRatio: 0.8,
    alt: 'Anh thề đấy — Guitar & Vocal cover by Andy Hoang Hieu',
    colX: 0,
    colY: 4
  },
  {
    id: 14,
    type: 'video',
    src: 'https://framerusercontent.com/assets/OBrnR2B2obyFeUGKNXAS37yAEs.mp4',
    title: 'Ngoặt',
    instrument: 'Guitar & Vocal',
    width: 1080,
    height: 1080,
    aspectRatio: 1,
    alt: 'Ngoặt — Guitar & Vocal cover by Andy Hoang Hieu',
    colX: 1,
    colY: 4
  },
  {
    id: 15,
    type: 'video',
    src: 'https://framerusercontent.com/assets/ELGHAczO6Gh5U2LXyQpm1IKzKUc.mp4',
    title: 'Sáo trúc - Lăng hoa kính',
    instrument: 'Sáo trúc',
    width: 1080,
    height: 1440,
    aspectRatio: 0.75,
    alt: 'Sáo trúc - Lăng hoa kính by Andy Hoang Hieu',
    colX: 2,
    colY: 4
  },
  {
    id: 16,
    type: 'video',
    src: 'https://framerusercontent.com/assets/I1dOPWfxealU5U8Nm6ZVE1JSo.mp4',
    title: 'Anh biết',
    instrument: 'Guitar & Vocal',
    width: 1280,
    height: 960,
    aspectRatio: 1.333,
    alt: 'Anh biết — Guitar & Vocal cover by Andy Hoang Hieu',
    colX: 0,
    colY: 5
  },
  {
    id: 17,
    type: 'video',
    src: 'https://framerusercontent.com/assets/3Bn3but1NTsBu78yo0NWHqrmY.mp4',
    title: 'Anh không muốn bất công với em',
    instrument: 'Guitar & Vocal',
    width: 1080,
    height: 1350,
    aspectRatio: 0.8,
    alt: 'Anh không muốn bất công với em — Guitar & Vocal cover by Andy Hoang Hieu',
    colX: 1,
    colY: 5
  },
  {
    id: 18,
    type: 'video',
    src: 'https://framerusercontent.com/assets/5ChAwnyBJvmPFLlFELSkJbMEqA8.mp4',
    title: 'Là ai mang nắng đi xa',
    instrument: 'Guitar & Vocal',
    width: 1080,
    height: 1080,
    aspectRatio: 1,
    alt: 'Là ai mang nắng đi xa — Guitar & Vocal cover by Andy Hoang Hieu',
    colX: 2,
    colY: 5
  },
  {
    id: 19,
    type: 'video',
    src: 'https://framerusercontent.com/assets/zP3nRaFBRex5FyfBzl6KBXg7Akc.mp4',
    title: 'Họ không trân trọng thì để anh',
    instrument: 'Guitar & Vocal',
    width: 1080,
    height: 1440,
    aspectRatio: 0.75,
    alt: 'Họ không trân trọng thì để anh — Guitar & Vocal cover by Andy Hoang Hieu',
    colX: 0,
    colY: 6
  },
  {
    id: 20,
    type: 'video',
    src: 'https://framerusercontent.com/assets/FVuT0HB4mVKqqMrJ39RODnyTv4.mp4',
    title: 'Suy nghĩ trong anh',
    instrument: 'Guitar & Vocal',
    width: 1280,
    height: 960,
    aspectRatio: 1.333,
    alt: 'Suy nghĩ trong anh — Guitar & Vocal cover by Andy Hoang Hieu',
    colX: 1,
    colY: 6
  },
  {
    id: 21,
    type: 'video',
    src: 'https://framerusercontent.com/assets/JOEwgb6xS9QS9JozOCRzBlPsDGE.mp4',
    title: 'Nợ ai đó lời xin lỗi 2',
    instrument: 'Guitar & Vocal',
    width: 1080,
    height: 1350,
    aspectRatio: 0.8,
    alt: 'Nợ ai đó lời xin lỗi 2 — Guitar & Vocal cover by Andy Hoang Hieu',
    colX: 2,
    colY: 6
  },
  {
    id: 22,
    type: 'video',
    src: 'https://framerusercontent.com/assets/zgEAATMSnPQI5qpygkCH3pFcjM.mp4',
    title: 'Nợ ai đó lời xin lỗi',
    instrument: 'Guitar & Vocal',
    width: 1080,
    height: 1080,
    aspectRatio: 1,
    alt: 'Nợ ai đó lời xin lỗi — Guitar & Vocal cover by Andy Hoang Hieu',
    colX: 0,
    colY: 7
  }
];
