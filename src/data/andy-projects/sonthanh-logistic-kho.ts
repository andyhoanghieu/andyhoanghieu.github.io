import type { ProjectItem } from './types';

export const sonthanhLogisticKho: ProjectItem = {
  slug: 'sonthanh-logistic-kho',
  title: 'Sơn Thành Logistic - Kho',
  description:
    'Cổng quản trị nội bộ giúp bộ phận Chăm sóc khách hàng điều phối đơn hàng, cập nhật trạng thái vận chuyển và phối hợp xử lý với kho bãi.',
  imageUrl:
    'https://framerusercontent.com/images/4u5JYv2GkzX4iTHO6HMb4lx7z7Q.png?width=1600&height=1200',
  client: 'Sơn Thành Logistic',
  role: 'UI/UX Designer',
  overview:
    'Đây là phân hệ quản trị nội bộ dành cho bộ phận Chăm sóc khách hàng (CS) và điều phối kho của Sơn Thành Holdings. Hệ thống tập trung vào việc hiển thị mật độ thông tin vận đơn cao trên bảng dữ liệu, lọc nhanh theo tuyến đường/kho bãi và cập nhật trạng thái xử lý theo thời gian thực.',
  startDate: '5 thg 7, 2023',
  articleBlocks: [
    {
      type: 'h2',
      text: '1. Trọng tâm thiết kế'
    },
    {
      type: 'ul',
      items: [
        'Quản lý bảng dữ liệu nhiều cột: Sắp xếp thứ tự cột theo tần suất tra cứu của nhân viên CS (mã đơn, khách hàng, tuyến vận chuyển, kho hiện tại, trạng thái).',
        'Bộ lọc đa điều kiện & Mã màu trạng thái: Cho phép lọc nhanh theo kho, tuyến đường và tình trạng xử lý; sử dụng hệ thống badge màu nhất quán để nhận diện ngay các đơn hàng cần ưu tiên hoặc đang gặp sự cố.',
        'Đồng bộ Design System: Áp dụng bộ token và component từ thư viện Sơn Thành để giữ sự thống nhất giữa cổng nội bộ (Kho/CS) và cổng khách hàng (VTS).'
      ]
    },
    {
      type: 'numbered-cards',
      title: 'Các vấn đề',
      columns: 4,
      cards: [
        {
          number: 1,
          title: 'Dữ liệu phức tạp',
          paragraphs: [
            {
              text: 'Hệ thống phải quản lý một lượng lớn thông tin về đơn hàng, tài xế, tuyến đường và khách hàng.'
            }
          ]
        },
        {
          number: 2,
          title: 'Thao tác thủ công',
          paragraphs: [
            {
              text: 'Nhân viên CS thường phải thực hiện các thao tác thủ công, gây nhầm lẫn và tốn thời gian.'
            }
          ]
        },
        {
          number: 3,
          title: 'Quy trình phức tạp',
          paragraphs: [
            {
              text: 'Việc quản lý, theo dõi và xử lý đơn hàng có sự tham gia của nhiều bộ phận khác nhau.'
            }
          ]
        },
        {
          number: 4,
          title: 'Kém về công nghệ',
          paragraphs: [
            {
              text: 'Phần lớn đối tượng người dùng có hiểu biết về công nghệ khá thấp.'
            }
          ]
        }
      ]
    },
    {
      type: 'bento-results',
      title: 'Kết quả',
      cards: [
        {
          theme: 'dark',
          title: 'Kiến trúc linh hoạt',
          description:
            'Các thành phần và hệ thống layer hợp lý giúp tăng tốc độ phát triển lên gấp 2 lần',
          variant: 'architecture'
        },
        {
          theme: 'light',
          title: 'Hơn 200 màn hình',
          description: 'Với cấu trúc ngữ nghĩa được chọn lựa cẩn thận',
          variant: 'screens'
        },
        {
          theme: 'light',
          title: 'Hệ thống thiết kế',
          variant: 'design-system'
        },
        {
          theme: 'dark',
          title: 'Kết quả ấn tượng',
          description: 'Tiến độ và chất lượng công việc được cải thiện rất nhiều.',
          variant: 'metrics',
          metrics: [
            {
              label: 'Thời gian xử lý đơn hàng trung bình',
              value: '15m',
              delta: '75%',
              trend: 'up'
            },
            {
              label: 'Tỷ lệ lỗi nhập dữ liệu',
              value: '3%',
              delta: '70%',
              trend: 'down'
            },
            {
              label: 'Nhân viên hài lòng',
              value: '83%',
              delta: '17%',
              trend: 'up'
            }
          ]
        }
      ]
    },
    {
      type: 'process-timeline',
      title: 'Quy trình',
      phases: [
        {
          title: 'Nghiên cứu người dùng',
          period: '6/2023 - 8/2023',
          steps: [
            {
              title: 'Thấu hiểu',
              description: 'Áp dụng quy trình Design Thinking để hiểu rõ người dùng',
              tags: ['Phỏng vấn', 'Chân dung ng.dùng']
            },
            {
              title: 'Xác định vấn đề',
              description:
                'Hiểu rõ nhu cầu và thách thức của các bên liên quan trong quá trình xử lý hàng hóa.',
              tags: ['Tuyên bố vấn đề', 'Bản đồ hành trình'],
              offset: true
            }
          ]
        },
        {
          title: 'Lên ý tưởng',
          period: '8/2023',
          steps: [
            {
              title: 'Đề xuất tính năng',
              description:
                'Đề xuất các tính năng khả dụng, lấy ý kiến và chọn lựa những gì cần thiết nhất.',
              tags: ['Luồng người dùng', 'Xếp thẻ']
            },
            {
              title: 'Sketch & Wireframe',
              description:
                'Vẽ tay các bản nháp, vẽ wireframe và tạo nguyên mẫu sớm để thử nghiệm tính khả dụng',
              tags: ['Tạo prototype'],
              offset: true
            }
          ]
        },
        {
          title: 'Thiết kế',
          period: '8/2023 - Hiện tại',
          steps: [
            {
              title: 'Tạo vật liệu thiết kế',
              description:
                'Định nghĩa phông chữ, màu sắc, đổ bóng, hệ thống lưới, tạo các component chính trong phase này',
              tags: ['Tạo Styleguide']
            },
            {
              title: 'Thiết kế',
              description:
                'Sau khi đã có UI KIT cũng như các component chính, tôi bắt tay vào thiết kế các màn hình chức năng.'
            },
            {
              title: 'Sửa chữa & Cải tiến',
              description:
                'Điều chỉnh và bổ sung các tính năng theo quy trình thực tế, đơn giản hoá quy trình nếu có thể.'
            }
          ],
          footerTag: 'Xây dựng Design System'
        }
      ]
    },
    {
      type: 'h2',
      text: 'UX Research'
    },
    {
      type: 'interview-cards',
      title: 'Phỏng vấn các bên liên quan',
      intro:
        'Khi thực hiện phỏng vấn Khách hàng, nhân viên CS, nhân viên khai báo hải quan và đối tác tài xế, mục tiêu của tôi là hiểu rõ những khó khăn, mong muốn, và nhu cầu của họ trong quy trình làm việc hàng ngày. Tôi đã xây dựng các câu hỏi để xác định rõ mục tiêu, khó khăn của họ, một số câu hỏi để hiểu rõ quy trình làm việc cụ thể, tôi khuyến khích họ nêu chi tiết nhất có thể quy trình làm việc bình thường của họ, ngoài ra, tôi có dùng một số câu hỏi để xác định những khó khăn tiềm tàng và cơ hội để cải tiến hệ thống khi có thể thông qua những câu hỏi nhằm xác định nhu cầu của họ, ví dụ anh chị có muốn thêm một tính năng khác không (từ những câu hỏi này, tôi xác định ngược và suy luận ra được những khó khăn có thể gặp phải sau này, ví dụ họ muốn có tính năng tự động đề xuất xe cần ghép, tôi có thể xác định được là CS có thể sẽ bị khó khăn nếu không có hệ thống đề xuất xe nếu dữ liệu xe cũng như số lượng đơn hàng mà họ điều phối trong hôm đó quá lớn).',
      groups: [
        {
          number: 1,
          title: 'Câu hỏi phỏng vấn khách hàng (5 người)',
          description:
            'Khách hàng là tập thể hoặc cá nhân có nhu cầu sử dụng dịch vụ của Sơn Thành Holdings.',
          questions: [
            'Anh/chị có gặp khó khăn gì khi nhập thông tin đơn hàng không?',
            'Anh/chị có cần tính năng quản lý và theo dõi đơn hàng không? Hay chỉ cần đơn giản gửi đơn và nhận cập nhật?',
            'Anh/chị mong muốn điều gì ở hệ thống khi xử lý đơn hàng?',
            'Anh/chị có gặp khó khăn trong việc thanh toán sau khi đơn hàng hoàn thành không?',
            'Anh/chị muốn thanh toán qua những hình thức nào?'
          ]
        },
        {
          number: 2,
          title: 'Câu hỏi phỏng vấn CS (10 người)',
          description:
            'Nhân viên CS là những người trực tiếp nhập liệu, xử lý đơn hàng và tương tác thường xuyên với hệ thống. Họ cũng là đối tượng cần sử dụng hệ thống nhiều nhất để hoàn thành công việc.',
          questions: [
            'Anh/chị thường gặp khó khăn gì khi điều phối đơn hàng và phân tổ xe?',
            'Quy trình phân phối và điều xe hiện tại mất bao nhiêu thời gian mỗi ngày? Có bước nào anh/chị cảm thấy có thể cải tiến không?',
            'Anh/chị có gặp vấn đề với giao diện hiện tại của hệ thống khi nhập liệu và phân tổ không? Nếu có, vấn đề chính là gì?',
            'Anh/chị có muốn hệ thống hỗ trợ thêm tính năng tự động ghép xe hoặc đề xuất phân tổ không? Điều này có giúp anh/chị làm việc hiệu quả hơn không?',
            'Anh/chị thường xuyên gặp phải những lỗi sai nào trong quá trình điều phối và phân tổ đơn hàng?'
          ]
        },
        {
          number: 3,
          title: 'Câu hỏi phỏng vấn nhân viên khai báo Hải quan (5 người)',
          description:
            'Nhân viên khai báo Hải quan có nhiệm vụ kiểm tra hàng hoá, kiểm kê số lượng, làm các thủ tục hành chính Hải quan.',
          questions: [
            'Anh/chị có gặp khó khăn gì khi làm việc tại hiện trường, đặc biệt trong việc kiểm hàng và làm thủ tục hải quan?',
            'Thông tin về hàng hóa mà anh/chị nhận được từ hệ thống có đầy đủ và dễ hiểu không?',
            'Anh/chị mong muốn tính năng nào trong hệ thống để giúp anh/chị quản lý việc kiểm hàng hiệu quả hơn?',
            'Thời gian kiểm tra hàng hóa hiện tại là bao lâu? Anh/chị nghĩ hệ thống có thể cải thiện như thế nào để rút ngắn thời gian này?',
            'Có khi nào anh/chị gặp vấn đề khi liên lạc với các bên liên quan qua hệ thống khi đang ở hiện trường không?'
          ]
        },
        {
          number: 4,
          title: 'Câu hỏi phỏng vấn đối tác tài xế (5 người)',
          description:
            'Tài xế sẽ là người tiếp nhận phân tổ, ghép xe theo sự điều phối của CS và phụ trách báo cáo tiến độ giao hàng theo thời gian thực.',
          questions: [
            'Anh thường nhận đơn hàng và lộ trình từ hệ thống như thế nào? Anh có cảm thấy rõ ràng và thuận tiện không?',
            'Có khi nào anh gặp khó khăn trong việc nhận thông tin về lộ trình hoặc đơn hàng từ hệ thống không?',
            'Khi giao hàng, anh gặp khó khăn gì trong việc báo cáo tiến độ giao hàng hoặc cập nhật tình trạng đơn hàng?',
            'Có lúc nào anh gặp trở ngại trong việc liên lạc với khách hàng hoặc nhân viên CS khi đang vận chuyển hàng hóa không?'
          ]
        }
      ]
    },
    {
      type: 'personas-grid',
      title: 'Personas',
      personas: [
        {
          name: 'Phạm Văn Khải',
          role: 'Giám đốc công ty xuất khẩu hoa quả',
          initials: 'PK',
          tasks:
            'Vận chuyển hàng hóa qua cửa khẩu để giao cho đối tác nhập khẩu bên phía Trung Quốc',
          goals:
            'Quản lý vận chuyển số lượng lớn, theo dõi lộ trình và thời gian giao hàng để tối ưu hóa chuỗi cung ứng.',
          needs:
            'Hệ thống đơn giản, giao tiếp trực tiếp và rõ ràng với CS, theo dõi và biết chính xác thời gian giao hàng'
        },
        {
          name: 'Nguyễn Thị Lan',
          role: 'Nhân viên Chăm sóc khách hàng (CS)',
          initials: 'NL',
          tasks:
            'Xử lý thông tin đơn hàng, nhập liệu, điều phối xe, phân tổ đơn hàng, giao tiếp với khách hàng và đối tác tài xế.',
          goals:
            'Hoàn thành công việc một cách nhanh chóng và chính xác, đảm bảo các đơn hàng được phân phối hợp lý và tránh sai sót trong điều phối.',
          needs:
            'Hệ thống cần đơn giản, giúp quản lý số lượng đơn hàng lớn và dễ dàng phân tổ, ghép xe mà không phải kiểm tra thủ công quá nhiều lần.'
        },
        {
          name: 'Trần Văn Tùng',
          role: 'Nhân viên khai báo hải quan',
          initials: 'TT',
          tasks: 'Quản lý thủ tục Hải quan cửa khẩu, kiểm hàng, xác nhận tình trạng hàng hóa.',
          goals:
            'Đảm bảo hàng hóa được kiểm tra đúng quy trình, thông suốt qua hải quan và không gặp trở ngại khi giao nhận.',
          needs:
            'Hệ thống cần cho phép kiểm tra tình trạng hàng hóa và nhập thông tin kiểm hàng dễ dàng khi làm việc tại hiện trường.'
        },
        {
          name: 'Vũ Minh Tuấn',
          role: 'Đối tác vận chuyển',
          initials: 'VT',
          tasks: 'Nhận đơn hàng qua hệ thống, vận chuyển hàng hóa và báo cáo tiến độ giao hàng.',
          goals:
            'Hoàn thành các đơn hàng đúng thời gian, tối ưu hóa lộ trình để tăng thu nhập và giảm chi phí nhiên liệu.',
          needs:
            'Hệ thống cần rõ ràng, dễ sử dụng, cung cấp thông tin chi tiết về lộ trình, đơn hàng và khả năng cập nhật tiến độ giao hàng nhanh chóng.'
        }
      ]
    },
    {
      type: 'numbered-cards',
      title: 'Tuyên bố vấn đề',
      columns: 2,
      cards: [
        {
          number: 1,
          title: 'Khách hàng',
          paragraphs: [
            {
              leadBold: 'Khách hàng thường xuyên',
              text: 'gặp khó khăn trong việc quản lý khối lượng đơn hàng lớn và thiếu công cụ hỗ trợ theo dõi vận chuyển thời gian thực. Họ cần một giải pháp toàn diện cho phép tự quản lý, điều chỉnh đơn hàng và theo dõi trạng thái mà không cần sự can thiệp liên tục của CS.'
            },
            {
              leadBold: 'Khách hàng vãng lai',
              text: 'thường gặp khó khăn trong việc tạo đơn và theo dõi tiến độ vận chuyển. Họ mong muốn có một hệ thống đơn giản, trực quan cho phép họ gửi đơn hàng nhanh chóng mà không cần phải quản lý thông tin chi tiết phức tạp, nhưng vẫn đảm bảo tính minh bạch và rõ ràng về tình trạng giao hàng.'
            }
          ]
        },
        {
          number: 2,
          title: 'Nhân viên CS',
          paragraphs: [
            {
              text: 'Hiện đang gặp khó khăn trong việc xử lý khối lượng đơn hàng lớn, phân tổ và điều phối xe, đặc biệt khi phải làm việc với các hệ thống nhập liệu thủ công và không có các công cụ tự động hỗ trợ. Việc thiếu khả năng theo dõi tiến độ giao hàng thời gian thực dẫn đến chậm trễ trong xử lý và khả năng xảy ra sai sót khi điều phối. CS cần một hệ thống hỗ trợ tự động hóa phân tổ và điều xe, đồng thời cung cấp thông tin chính xác về đơn hàng, trạng thái vận chuyển và tính năng theo dõi thời gian thực để cải thiện hiệu suất công việc và giảm thiểu lỗi phát sinh.'
            }
          ]
        },
        {
          number: 3,
          title: 'Nhân viên khai báo hải quan',
          paragraphs: [
            {
              text: 'Chịu áp lực lớn trong việc xử lý hàng hóa tại các cửa khẩu và bến bãi. Hệ thống hiện tại không đáp ứng tốt nhu cầu kiểm hàng di động và cập nhật thông tin từ hiện trường. Việc thiếu tính năng nhập liệu trực tiếp qua thiết bị di động dẫn đến chậm trễ trong quy trình kiểm hàng và tình trạng hàng hóa có thể không được cập nhật đầy đủ, chính xác. Họ cần một hệ thống hỗ trợ nhập liệu di động đơn giản, cho phép kiểm tra hàng hóa nhanh chóng và thông suốt trong giao tiếp với các bên liên quan.'
            }
          ]
        },
        {
          number: 4,
          title: 'Đối tác vận chuyển',
          paragraphs: [
            {
              text: 'Gặp nhiều thách thức khi nhận thông tin về đơn hàng và lộ trình. Hệ thống hiện tại không cung cấp đầy đủ và rõ ràng thông tin về lộ trình và trạng thái đơn hàng, gây khó khăn trong việc quản lý vận chuyển. Ngoài ra, việc cập nhật tiến độ giao hàng gặp trở ngại khi tài xế mất kết nối hoặc thiết bị di động gặp sự cố. Tài xế cần một hệ thống đơn giản, trực quan với thông tin lộ trình rõ ràng, đồng thời hỗ trợ cập nhật trạng thái đơn hàng và giao hàng một cách nhanh chóng, kể cả trong trường hợp không có kết nối liên tục.'
            }
          ]
        }
      ]
    },
    {
      type: 'user-flows',
      title: 'Luồng người dùng',
      flows: [
        {
          number: 1,
          role: 'Khách hàng',
          lanes: [
            {
              label: 'Luồng trực tiếp qua CS',
              steps: [
                'Liên hệ trực tiếp cho CS',
                'Thoả thuận khởi tạo đơn hàng',
                'Theo dõi đơn hàng',
                'Thanh toán'
              ]
            },
            {
              label: 'Luồng tự thao tác trên hệ thống',
              steps: [
                'Đăng nhập',
                'Vào màn hình dashboard',
                'Tạo đơn hàng mới',
                'Gửi đơn',
                'Chờ xác nhận',
                'Chờ vận chuyển',
                'Thanh toán'
              ]
            }
          ]
        },
        {
          number: 2,
          role: 'Nhân viên CS',
          lanes: [
            {
              label: 'Luồng tiếp nhận thủ công',
              steps: [
                'Tiếp nhận điện thoại, email của khách',
                'Trao đổi thông tin',
                'Tạo đơn hàng',
                'Theo dõi đơn hàng',
                'Thanh toán'
              ]
            },
            {
              label: 'Luồng xử lý trên hệ thống',
              steps: [
                'Đăng nhập',
                'Vào màn hình dashboard',
                'Tạo đơn hàng / Kiểm duyệt đơn của khách hàng tạo',
                'Đơn được đưa lên hệ thống',
                'Chờ nhân viên khai báo hải quan kiểm tra và làm các thủ tục Hải quan',
                'Phân tổ / Điều phối',
                'Chờ đối tác vận chuyển xác nhận',
                'Chờ đối tác vận chuyển giao hàng',
                'Xác nhận hoàn thành, liên hệ khách hàng để thông báo thanh toán'
              ]
            }
          ]
        },
        {
          number: 3,
          role: 'Nhân viên khai báo hải quan',
          lanes: [
            {
              steps: [
                'Đăng nhập',
                'Vào màn hình dashboard',
                'Kiểm tra công việc cần làm',
                'Kiểm tra chất lượng, số lượng hàng hoá mà khách đã vận chuyển đến',
                'Xác nhận trạng thái và số lượng hàng hoá',
                'Làm các thủ tục hành chính Hải quan',
                'Cập nhật file chứng từ, hoá đơn hợp lệ lên hệ thống'
              ]
            }
          ]
        },
        {
          number: 4,
          role: 'Đối tác vận chuyển',
          lanes: [
            {
              steps: [
                'Đăng nhập',
                'Vào màn hình dashboard',
                'Kiểm tra công việc cần làm',
                'Nhận / Từ chối đơn hàng',
                'Giao nhận hàng và cập nhật thông tin về lộ trình hoặc chi phí phát sinh nếu có',
                'Hoàn thành giao hàng'
              ]
            }
          ]
        }
      ]
    },
    {
      type: 'outcomes-grid',
      title: 'Kết quả',
      subtitle: 'Chúng tôi đã đạt được gì?',
      items: [
        {
          title: 'Tiết kiệm 35% thời gian cho mỗi tác vụ',
          description:
            'Sau khi tối ưu hóa quy trình làm việc và tự động hóa một số quy trình nhất định, thời gian trung bình cho mỗi lần tạo đơn hàng đã giảm 35%.'
        },
        {
          title: 'Quản lý tác vụ hợp lý',
          description:
            'Nhân viên CS hiện có thể tạo, chỉ định và giám sát các lần giao hàng bằng giao diện thống nhất, cải thiện sự phối hợp và tính minh bạch.'
        },
        {
          title: 'Giảm lỗi nhập liệu, sai số khi tạo đơn',
          description:
            'Tỷ lệ lỗi khi nhập dữ liệu đã giảm 25% nhờ các biểu mẫu nhập trực quan hơn và xác thực theo thời gian thực.'
        },
        {
          title: 'Tăng hiệu quả hoạt động',
          description:
            'Nền tảng hiện cho phép quản lý đồng thời tối đa 200 đơn hàng với các bản cập nhật trạng thái theo thời gian thực, cải thiện năng lực xử lý chung lên 40%.'
        },
        {
          title: 'Tích hợp trình điều khiển liền mạch',
          description:
            'Các trình điều khiển hiện nhận được các bản cập nhật giao hàng theo thời gian thực, tăng tỷ lệ chấp nhận các tác vụ giao hàng lên 20%.'
        },
        {
          title: 'Trải nghiệm khách hàng được đơn giản hóa',
          description:
            'Khách hàng có thể tạo và theo dõi các đơn hàng trong một cổng thông tin được đơn giản hóa, giảm 15% các yêu cầu hỗ trợ khách hàng.'
        }
      ]
    },
    {
      type: 'h2',
      text: '2. Giao diện các màn hình chính'
    },
    {
      type: 'img',
      src: 'https://framerusercontent.com/images/vcbpN3X0NECmTv8u2cGfEerKl4g.png?width=4140&height=2760',
      width: 4140,
      height: 2760
    },
    {
      type: 'img',
      src: 'https://framerusercontent.com/images/KuviolWfh6LJb5PWMP9JaL34lAk.png?width=4140&height=2760',
      width: 4140,
      height: 2760
    },
    {
      type: 'img',
      src: 'https://framerusercontent.com/images/sFfUBofNm3RsXqDjOw6Vn6VEE.png?width=4140&height=2760',
      width: 4140,
      height: 2760
    },
    {
      type: 'img',
      src: 'https://framerusercontent.com/images/1eSZaOcwHS32Ss4SODiiJjx524.png?width=4140&height=2760',
      width: 4140,
      height: 2760
    },
    {
      type: 'img',
      src: 'https://framerusercontent.com/images/6YuNLX3H55sZ0KS4H0rcTMPvkYc.png?width=4140&height=2760',
      width: 4140,
      height: 2760
    },
    {
      type: 'img',
      src: 'https://framerusercontent.com/images/clIj6svM2FtdGMKixdx6y5NIqY.png?width=4140&height=2760',
      width: 4140,
      height: 2760
    },
    {
      type: 'img',
      src: 'https://framerusercontent.com/images/kyF9WUwAuwEgPPLZO6Wqq9LxoY.png?width=4140&height=2760',
      width: 4140,
      height: 2760
    },
    {
      type: 'img',
      src: 'https://framerusercontent.com/images/NkfpUelND8sSCok8OYyx7ez8QQ.png?width=4140&height=2760',
      width: 4140,
      height: 2760
    },
    {
      type: 'img',
      src: 'https://framerusercontent.com/images/Kdqr9TzwX8UqbTxvSpO9Rve5jfQ.png?width=12288&height=8193',
      width: 12288,
      height: 8193
    }
  ]
};
