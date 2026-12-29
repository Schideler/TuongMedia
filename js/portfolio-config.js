/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION (FILE CẤU HÌNH NỘI DUNG DUY NHẤT)
 * ----------------------------------------------------------------------------
 * Bạn chỉ cần sửa thông tin trong file này để cá nhân hóa toàn bộ:
 *  - Trang chủ Portfolio (index.html)
 *  - Trang xem & in CV chuẩn A4 (cv.html)
 *  - Hỗ trợ song ngữ Việt (vi) & Anh (en).
 *  - Có thể bật/tắt nhanh các mục mở rộng trong `sections` bên dưới.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  sections: {
    services: true,
    writing: false,
    testimonials: false
  },

  bgm: {
    enabled: false,
    youtubeUrl: "https://www.youtube.com/watch?v=ZX2mjf9dFH8",
    volume: 10, // Âm lượng mặc định 10%
    labelVi: "Nhạc nền",
    labelEn: "BGM"
  },

  marquee: {
    vi: [
      "Photography",
      "Videography",
      "UX UI Design",
      "Video Editor"
    ],
    en: [
      "Photography",
      "Videography",
      "UX UI Design",
      "Video Editor"
    ]
  },

  timelineClips: [
    { code: "01", label: "Photography", style: "mint", categoryKey: "photography" },
    { code: "02", label: "Videography", style: "coral", categoryKey: "videographer" },
    { code: "03", label: "UX / UI Design", style: "ink", categoryKey: "ux-ui-project" },
    { code: "04", label: "Video Editor", style: "outline", categoryKey: "videographer" }
  ],

  profile: {
    brandMark: "TM.",
    brandName: "Tường Media",
    fullNameVi: "Nguyễn Như Tường",
    fullNameEn: "Nhu Tuong Nguyen",
    handle: "nguyennhutuong7890@gmail.com",
    email: "nguyennhutuong7890@gmail.com",
    phone: "0964470771",
    website: "tuongmedia.vn",
    cvRoleVi: "Branding Design / Editor / Photographer / Videographer",
    cvRoleEn: "Branding Design / Editor / Photographer / Videographer",
    avatar: "assets/avatar.jpg",
    cvUrl: "cv.html", // Mặc định mở trang CV đồng bộ (cv.html). Có thể thay bằng link file .pdf riêng.
    timezone: "Asia/Ho_Chi_Minh",
    timezoneLabel: "GMT+7",
    formEndpoint: "", // Tùy chọn: dán URL Formspree hoặc Web3Forms để nhận tin nhắn trực tiếp

    socials: [
      { label: "GitHub", url: "https://github.com/Schideler" },
      { label: "Facebook", url: "https://www.facebook.com/nhutuongnnt/" },
      { label: "Instagram", url: "https://www.instagram.com/itizmer/" },
      { label: "Behance", url: "https://www.behance.net/nguyntng108" }
    ],

    vi: {
      pageTitle: "Tường Media — Portfolio & Creative Studio | tuongmedia.vn",
      role: "Photographer / Videographer",
      location: "Việt Nam · Làm việc từ xa",
      availability: "Sẵn sàng nhận dự án mới",
      headline: {
        before: "Thiết kế & xây dựng những sản phẩm số ",
        em: "tinh gọn",
        after: ", có chiều sâu."
      },
      subtitle:
        "Tường Media kết hợp tư duy hình ảnh, thiết kế hệ thống và kỹ thuật web hiện đại để tạo nên các sản phẩm số rõ ràng, nhanh nhẹn và ấn tượng.",
      avatarAlt: "Hình ảnh đại diện Tường Media",
      stats: [
        { value: "4+", label: "Năm kinh nghiệm" },
        { value: "18+", label: "Dự án hoàn thành" },
        { value: "99%", label: "Đúng tiến độ" },
        { value: "100%", label: "Tận tâm hậu kỳ" }
      ],
      aboutParagraphs: [
        "Sinh viên ngành Thiết kế Đồ họa tại Đại học FPT với định hướng tập trung vào nhận diện thương hiệu tối giản (Minimalist Branding).",
        "Bên cạnh thiết kế, tôi là người đam mê nhiếp ảnh và quay dựng phim, luôn mang nguồn năng lượng tích cực cùng tinh thần làm việc nghiêm túc, trách nhiệm vào từng dự án."
      ],
      cvSummary:
        "Sinh viên ngành Thiết kế Đồ họa tại Đại học FPT với định hướng nhận diện thương hiệu tối giản (Minimalist Branding). Bên cạnh thiết kế, tôi đam mê nhiếp ảnh và làm phim, luôn mang năng lượng tích cực cùng tinh thần làm việc chỉn chu vào từng dự án.",
      quote:
        "“Thiết kế tốt là khi người dùng cảm nhận được sự chỉn chu một cách tự nhiên mà không phải suy nghĩ về giao diện.”"
    },

    en: {
      pageTitle: "Tuong Media — Portfolio & Creative Studio | tuongmedia.vn",
      role: "Photographer / Videographer",
      location: "Vietnam · Remote",
      availability: "Available for new projects",
      headline: {
        before: "Designing & building ",
        em: "thoughtful",
        after: " digital experiences with clarity."
      },
      subtitle:
        "Tuong Media blends visual storytelling, design systems, and modern web engineering to craft digital products that feel calm, fast, and memorable.",
      avatarAlt: "Portrait of Tuong Media",
      stats: [
        { value: "4+", label: "Years Experience" },
        { value: "18+", label: "Shipped Projects" },
        { value: "99%", label: "On-time Delivery" },
        { value: "100%", label: "Post-Prod Polish" }
      ],
      aboutParagraphs: [
        "I am a Graphic Design student at FPT University with a focus on minimalist branding.",
        "Beyond design, I am a passionate photographer and filmmaker who brings positive energy and a strong work ethic to every project."
      ],
      cvSummary:
        "I am a Graphic Design student at FPT University with a focus on minimalist branding. Beyond design, I am a passionate photographer and filmmaker who brings positive energy and a strong work ethic to every project.",
      quote:
        "“Good design happens when people accomplish their goals effortlessly without noticing the interface.”"
    }
  },

  ui: {
    vi: {
      skipLink: "Bỏ qua đến nội dung chính",
      nav: {
        work: "Dự án",
        services: "Dịch vụ",
        about: "Giới thiệu",
        experience: "Kinh nghiệm",
        writing: "Bài viết",
        contact: "Liên hệ",
        cv: "Xem CV ↗"
      },
      hero: {
        ctaPrimary: "Xem dự án tiêu biểu",
        ctaSecondary: "Trao đổi công việc",
        cvLabel: "Xem & In CV ↗",
        cvMissingToast: "Hãy thêm đường dẫn file CV trong js/portfolio-config.js (cvUrl)."
      },
      work: {
        title: "Dự án tiêu biểu",
        desc: "",
        filterAll: "Tất cả",
        viewDetail: "Xem chi tiết →",
        roleLabel: "Vai trò",
        clientLabel: "Đối tác / Loại",
        timelineLabel: "Thời gian",
        challengeLabel: "Ý nghĩa",
        solutionLabel: "Giải pháp & Kết quả",
        liveDemo: "Xem sản phẩm / Google Drive ↗",
        driveOpen: "Mở trên Google Drive ↗",
        driveEmbedPlay: "▶ Xem nhanh tại đây",
        driveEmbedClose: "Quay lại ảnh bìa",
        sourceCode: "Behance / Case Study ↗",
        prevProject: "Dự án trước",
        nextProject: "Dự án tiếp theo",
        selectProject: "Chọn dự án",
        hoverVideoIdle: "Rê chuột xem preview",
        hoverVideoPlaying: "Đang phát · Tắt tiếng",
        linkPlaceholderToast: "Hãy dán link Google Drive hoặc link dự án của bạn vào mục liveUrl trong js/portfolio-config.js."
      },
      services: {
        title: "Dịch vụ Quay & Chụp",
        desc: "Các gói chụp ảnh và quay phim chuyên nghiệp dành cho cá nhân, sự kiện và thương hiệu.",
        deliverablesLabel: "Hạng mục chính",
        ctaLabel: "Đặt lịch & trao đổi →"
      },
      about: {
        title: "Giới thiệu & Chuyên môn"
      },
      experience: {
        title: "Kinh nghiệm & Học vấn",
        desc: "Hành trình làm việc cùng các đội ngũ sản phẩm và nền tảng đào tạo.",
        educationHeading: "Học vấn & Chứng chỉ"
      },
      writing: {
        title: "Bài viết & Ghi chú",
        desc: "Những ghi chép thực tế về thiết kế hệ thống, tối ưu frontend và quy trình làm sản phẩm.",
        readMore: "Đọc bài →"
      },
      testimonials: {
        title: "Nhận xét đồng hành",
        desc: "Chia sẻ từ đồng nghiệp, quản lý sản phẩm và khách hàng đã từng làm việc chung."
      },
      contact: {
        title: "Kết nối & Hợp tác",
        lead: "Bạn đang tìm kiếm người đồng hành cho sản phẩm mới hoặc vị trí Frontend / Product Designer? Hãy gửi lời nhắn cho tôi.",
        emailLabel: "EMAIL TRỰC TIẾP",
        copyBtn: "Sao chép",
        copiedToast: "Đã sao chép địa chỉ email!",
        socialsLabel: "MẠNG XÃ HỘI & HỒ SƠ",
        form: {
          nameLabel: "Họ và tên",
          namePlaceholder: "Nguyễn Văn A",
          emailLabel: "Email của bạn",
          emailPlaceholder: "ban@example.com",
          subjectLabel: "Chủ đề",
          subjectPlaceholder: "Hợp tác dự án / Tuyển dụng...",
          messageLabel: "Nội dung",
          messagePlaceholder: "Mô tả ngắn về dự án, thời gian hoặc cơ hội bạn muốn trao đổi...",
          note: "Bấm Gửi tin nhắn để mở Gmail với bản thư soạn sẵn (phản hồi trong 24h).",
          submit: "Gửi tin nhắn",
          sending: "Đang gửi...",
          validationError: "Vui lòng điền đầy đủ thông tin và email hợp lệ.",
          demoSentToast: "Đang mở Gmail với bản thư đã soạn sẵn...",
          endpointSuccessToast: "Đã gửi tin nhắn thành công! Cảm ơn bạn đã liên hệ.",
          endpointErrorToast: "Không thể gửi qua server lúc này. Bạn có thể gửi email trực tiếp nhé."
        }
      },
      footer: {
        copy: "© 2026 Tường Media · tuongmedia.vn",
        city: "Hà Nội",
        cvLink: "Bản CV in A4",
        backToTop: "Lên đầu trang ↑"
      },
      cv: {
        backLabel: "← Quay lại Portfolio",
        printLabel: "In / Lưu PDF (A4)",
        summaryHeading: "Tóm tắt chuyên môn",
        experienceHeading: "Kinh nghiệm làm việc",
        projectsHeading: "Dự án tiêu biểu",
        skillsHeading: "Kỹ năng & Công cụ",
        educationHeading: "Học vấn & Chứng chỉ",
        updatedLabel: "Cập nhật từ portfolio-config.js"
      },
      themeToggleLabel: "Chuyển giao diện sáng tối",
      menuToggleLabel: "Mở menu điều hướng",
      modalCloseLabel: "Đóng cửa sổ chi tiết"
    },

    en: {
      skipLink: "Skip to main content",
      nav: {
        work: "Work",
        services: "Services",
        about: "About",
        experience: "Experience",
        writing: "Writing",
        contact: "Contact",
        cv: "Resume ↗"
      },
      hero: {
        ctaPrimary: "View Selected Work",
        ctaSecondary: "Get in Touch",
        cvLabel: "View & Print CV ↗",
        cvMissingToast: "Add your resume PDF path in js/portfolio-config.js (cvUrl)."
      },
      work: {
        title: "Selected Work",
        desc: "",
        filterAll: "All",
        viewDetail: "Case study →",
        roleLabel: "Role",
        clientLabel: "Client / Type",
        timelineLabel: "Timeline",
        challengeLabel: "Meaning",
        solutionLabel: "Solution & Outcome",
        liveDemo: "View Project / Google Drive ↗",
        driveOpen: "Open in Google Drive ↗",
        driveEmbedPlay: "▶ Preview Inline",
        driveEmbedClose: "Back to Cover",
        sourceCode: "Behance / Case Study ↗",
        prevProject: "Previous project",
        nextProject: "Next project",
        selectProject: "Select project",
        hoverVideoIdle: "Hover to preview",
        hoverVideoPlaying: "Previewing · Muted",
        linkPlaceholderToast: "Paste your Google Drive or project link into liveUrl inside js/portfolio-config.js."
      },
      services: {
        title: "Photography & Videography",
        desc: "Focused photography and videography services tailored for individuals, events, and brands.",
        deliverablesLabel: "Key deliverables",
        ctaLabel: "Book & inquire →"
      },
      about: {
        title: "About & Capabilities"
      },
      experience: {
        title: "Experience & Education",
        desc: "Roles across product teams alongside my academic foundation.",
        educationHeading: "Education & Certifications"
      },
      writing: {
        title: "Writing & Notes",
        desc: "Field notes on design systems, frontend performance, and shipping thoughtful products.",
        readMore: "Read note →"
      },
      testimonials: {
        title: "Kind Words",
        desc: "Perspectives from product managers, engineers, and clients I partnered with."
      },
      contact: {
        title: "Let’s Connect",
        lead: "Looking for a collaborator on a new digital product or a Frontend / Product Designer? Feel free to reach out.",
        emailLabel: "DIRECT EMAIL",
        copyBtn: "Copy",
        copiedToast: "Email address copied to clipboard!",
        socialsLabel: "SOCIALS & PROFILES",
        form: {
          nameLabel: "Full Name",
          namePlaceholder: "Alex Nguyen",
          emailLabel: "Your Email",
          emailPlaceholder: "you@example.com",
          subjectLabel: "Subject",
          subjectPlaceholder: "Project inquiry / Full-time role...",
          messageLabel: "Message",
          messagePlaceholder: "Tell me briefly about your project, timeline, or opportunity...",
          note: "Click Send Message to open a pre-filled Gmail draft (replies within 24h).",
          submit: "Send Message",
          sending: "Sending...",
          validationError: "Please fill out all fields with a valid email address.",
          demoSentToast: "Opening Gmail with a ready-to-send email draft...",
          endpointSuccessToast: "Message sent successfully! Thank you for reaching out.",
          endpointErrorToast: "Unable to send via server right now. Please email directly."
        }
      },
      footer: {
        copy: "© 2026 Tuong Media · tuongmedia.vn",
        city: "Hanoi",
        cvLink: "Printable A4 Resume",
        backToTop: "Back to top ↑"
      },
      cv: {
        backLabel: "← Back to Portfolio",
        printLabel: "Print / Save PDF (A4)",
        summaryHeading: "Professional Summary",
        experienceHeading: "Work Experience",
        projectsHeading: "Selected Projects",
        skillsHeading: "Skills & Tooling",
        educationHeading: "Education & Certifications",
        updatedLabel: "Synced from portfolio-config.js"
      },
      themeToggleLabel: "Toggle light or dark theme",
      menuToggleLabel: "Toggle navigation menu",
      modalCloseLabel: "Close dialog"
    }
  },

  categories: [
    { key: "photography", vi: "Photography", en: "Photography" },
    { key: "videographer", vi: "Videographer", en: "Videographer" },
    { key: "ux-ui-project", vi: "UX UI Project", en: "UX UI Project" }
  ],

  projects: [
    {
      id: "hem202-mot-duong-no-hoa",
      featured: true,
      categoryKey: "videographer",
      year: "2026",
      image: "assets/project-hem202-poster.jpg",
      videoCover: "assets/project-hem202-cover.mp4",
      videoDuration: "0:06",
      liveUrl: "https://drive.google.com/drive/folders/1zVcNOx_4kaMHMthlLiHIKIRgZOkzoDL-?usp=sharing",
      liveLabelVi: "Xem video trên Google Drive ↗",
      liveLabelEn: "Open Full Recap on Google Drive ↗",
      repoUrl: "https://www.facebook.com/reel/2202971560351196?locale=vi_VN",
      repoLabelVi: "Xem trên Facebook Reel ↗",
      repoLabelEn: "Watch on Facebook Reel ↗",
      tags: ["Videography", "Event Recap", "Color Grading", "Video Editing"],
      vi: {
        title: "HẺM 202 — Một Đường Nở Hoa (Event Recap)",
        summary:
          "Video recap sự kiện Một Đường Nở Hoa cùng HẺM 202 tại FPT University HCM — ghi lại những khoảnh khắc check-in rạng rỡ, kết nối và năng lượng tích cực xuyên suốt chương trình.",
        role: "Videographer & Video Editor",
        client: "HẺM 202 · FPT University HCM",
        timeline: "2–3/11/2026",
        challenge:
          "Truyền tải trọn vẹn cảm xúc ấm áp và tinh thần gắn kết của sự kiện cộng đồng về sức khỏe tinh thần trong nhịp dựng gọn gàng, cuốn hút cho định dạng Reels.",
        solution:
          "Bám sát góc máy tự nhiên từ khu vực check-in đến hoạt động tương tác, kết hợp nhịp chuyển cảnh mượt và tông màu tươi sáng đồng nhất.",
        highlights: [
          "Rê chuột vào ảnh bìa để xem nhanh đoạn highlight 6 giây không tiếng.",
          "Quay dựng chuẩn Full HD 16:9 tối ưu hiển thị đa nền tảng."
        ]
      },
      en: {
        title: "HẺM 202 — Một Đường Nở Hoa (Event Recap)",
        summary:
          "Event highlight recap for Một Đường Nở Hoa with HẺM 202 at FPT University HCM — capturing candid check-in smiles, warm connections, and uplifting energy throughout the day.",
        role: "Videographer & Video Editor",
        client: "HẺM 202 · FPT University HCM",
        timeline: "2–3/11/2026",
        challenge:
          "Distill the warmth and genuine community spirit of a campus mental-health event into an engaging, fast-paced recap tailored for social reels.",
        solution:
          "Shot natural handheld B-roll across check-in and participant moments, paired with rhythmic transitions and a bright, cohesive color grade.",
        highlights: [
          "Hover over the cover image to preview a silent 6-second highlight clip.",
          "Filmed and edited in crisp Full HD 16:9 for cross-platform sharing."
        ]
      }
    },
    {
      id: "kinetix-analytics",
      featured: false,
      categoryKey: "ux-ui-project",
      year: "2026",
      image: "assets/project-1.svg",
      liveUrl: "",
      repoUrl: "",
      tags: ["TypeScript", "React", "D3.js", "Design System"],
      vi: {
        title: "Kinetix — Nền tảng phân tích dòng tiền cho SME",
        summary:
          "Thiết kế lại toàn bộ trải nghiệm bảng điều khiển tài chính giúp chủ doanh nghiệp nắm bắt dòng tiền theo thời gian thực chỉ trong 10 giây.",
        role: "Lead Product Designer & Frontend",
        client: "Fintech Startup (SaaS)",
        timeline: "12 tuần",
        challenge:
          "Hệ thống cũ chứa hơn 40 bảng biểu rời rạc khiến người dùng mới mất nhiều ngày làm quen và thường xuyên bỏ qua cảnh báo thanh khoản.",
        solution:
          "Tái cấu trúc kiến trúc thông tin theo nhóm quyết định, xây dựng thư viện biểu đồ nhẹ và hệ thống cảnh báo ưu tiên theo ngữ cảnh.",
        highlights: [
          "Giảm 42% thời gian tìm kiếm báo cáo doanh thu hàng tuần.",
          "Tăng tỷ lệ hoàn thành thiết lập tài khoản mới từ 54% lên 81%.",
          "Đóng gói 32 component tái sử dụng theo chuẩn WCAG AA."
        ]
      },
      en: {
        title: "Kinetix — Cashflow Analytics for SMEs",
        summary:
          "Redesigned a B2B financial dashboard enabling business owners to grasp real-time cashflow health within seconds.",
        role: "Lead Product Designer & Frontend",
        client: "Fintech Startup (SaaS)",
        timeline: "12 weeks",
        challenge:
          "The legacy dashboard spread metrics across 40+ disconnected tables, overwhelming new users and burying critical liquidity alerts.",
        solution:
          "Reorganized the information architecture around decision workflows, built lightweight interactive charts, and introduced contextual alerts.",
        highlights: [
          "Reduced time spent locating weekly revenue reports by 42%.",
          "Lifted onboarding completion rate from 54% to 81%.",
          "Delivered 32 reusable WCAG AA accessible UI components."
        ]
      }
    },
    {
      id: "satori-ui",
      featured: false,
      categoryKey: "photography",
      year: "2025",
      image: "assets/project-2.svg",
      liveUrl: "",
      repoUrl: "",
      tags: ["Figma Tokens", "CSS Variables", "Web Components"],
      vi: {
        title: "Satori UI — Hệ thống thiết kế đa thương hiệu",
        summary:
          "Xây dựng bộ design tokens và component đa nền tảng phục vụ đồng thời 3 sản phẩm nội bộ với khả năng chuyển theme tức thì.",
        role: "Design Systems Architect",
        client: "Internal Product Suite",
        timeline: "8 tuần",
        challenge:
          "Ba đội ngũ kỹ thuật phát triển giao diện tách biệt dẫn đến trùng lặp code, sai lệch khoảng cách và tốn công bảo trì.",
        solution:
          "Chuẩn hóa token màu sắc, typography và spacing từ Figma đồng bộ sang CSS Custom Properties cùng tài liệu hướng dẫn sống.",
        highlights: [
          "Cắt giảm 50% thời gian dựng màn hình mới cho đội frontend.",
          "Hỗ trợ Light/Dark mode và 3 bộ nhận diện thương hiệu."
        ]
      },
      en: {
        title: "Satori UI — Multi-Brand Design System",
        summary:
          "Created a shared token architecture and component kit powering three internal products with instant theme switching.",
        role: "Design Systems Architect",
        client: "Internal Product Suite",
        timeline: "8 weeks",
        challenge:
          "Three product squads maintained separate UI implementations, creating visual drift and duplicated styling effort.",
        solution:
          "Unified color, typography, and spacing tokens from Figma directly into CSS Custom Properties with living usage guidelines.",
        highlights: [
          "Cut new screen implementation time by 50% across teams.",
          "Supports light/dark themes and three brand palettes seamlessly."
        ]
      }
    },
    {
      id: "atelier-commerce",
      featured: false,
      categoryKey: "ux-ui-project",
      year: "2024",
      image: "assets/project-4.svg",
      liveUrl: "",
      repoUrl: "",
      tags: ["HTML/CSS", "Interactive UI", "Performance"],
      vi: {
        title: "Atelier Craft — Cửa hàng trực tuyến phong cách tạp chí",
        summary:
          "Trải nghiệm thương mại điện tử kết hợp kể chuyện thương hiệu thủ công với giỏ hàng trượt mượt và tối ưu trên di động.",
        role: "Frontend & UI Designer",
        client: "Boutique Brand",
        timeline: "6 tuần",
        challenge:
          "Giao diện bán hàng truyền thống khiến câu chuyện chế tác bị chìm giữa lưới sản phẩm dày đặc.",
        solution:
          "Áp dụng bố cục editorial bất đối xứng, ảnh tỷ lệ lớn cùng quy trình thanh toán rút gọn còn 2 bước.",
        highlights: [
          "Tăng 28% thời gian xem trang trung bình trên thiết bị di động.",
          "Tốc độ tải trang đầu (LCP) đạt dưới 1.1 giây."
        ]
      },
      en: {
        title: "Atelier Craft — Editorial Storefront Experience",
        summary:
          "An e-commerce experience blending artisan storytelling with a fluid slide-over cart and mobile-first checkout.",
        role: "Frontend & UI Designer",
        client: "Boutique Brand",
        timeline: "6 weeks",
        challenge:
          "Standard catalog templates buried the brand’s craftsmanship story underneath dense product grids.",
        solution:
          "Designed an asymmetric editorial layout paired with generous photography and a streamlined two-step checkout flow.",
        highlights: [
          "Increased average mobile session duration by 28%.",
          "Maintained Largest Contentful Paint (LCP) under 1.1s."
        ]
      }
    }
  ],

  services: [
    {
      number: "01",
      vi: {
        badge: "Photography",
        title: "Chụp ảnh Chân dung, Sản phẩm & Sự kiện",
        summary:
          "Ghi lại trọn vẹn khoảnh khắc, ánh sáng và chất riêng hình ảnh với bố cục chỉn chu, màu sắc đồng nhất theo phong cách bạn mong muốn.",
        deliverables: [
          "Chụp chân dung cá nhân, lookbook & sản phẩm thương hiệu",
          "Chụp phóng sự sự kiện, khai trương & doanh nghiệp",
          "Chỉnh màu, retouch sắc nét và bàn giao file độ phân giải cao"
        ]
      },
      en: {
        badge: "Photography",
        title: "Portrait, Product & Event Photography",
        summary:
          "Capturing authentic moments, intentional lighting, and cohesive visual storytelling tailored to your personal or brand aesthetic.",
        deliverables: [
          "Personal portraits, lookbooks & commercial product shoots",
          "Event coverage, launches & corporate photography",
          "Color grading, clean retouching & high-resolution delivery"
        ]
      }
    },
    {
      number: "02",
      vi: {
        badge: "Videography",
        title: "Quay phim Sự kiện, Thương hiệu & Short Video",
        summary:
          "Sản xuất hình ảnh chuyển động mượt mà, giàu cảm xúc — từ lên góc máy tiền kỳ đến cắt dựng, chỉnh màu và hoàn thiện âm thanh.",
        deliverables: [
          "Quay highlight sự kiện, recap & phóng sự ngắn",
          "Quay video quảng bá thương hiệu, TikTok / Reels / Shorts",
          "Hậu kỳ cắt dựng, chỉnh màu & xuất file chuẩn đa nền tảng"
        ]
      },
      en: {
        badge: "Videography",
        title: "Event, Brand & Short-Form Videography",
        summary:
          "Producing dynamic, engaging video content—from intentional framing on set to seamless editing, color grading, and sound polish.",
        deliverables: [
          "Event highlight reels, recaps & short features",
          "Brand promos, TikTok, Instagram Reels & YouTube Shorts",
          "Full editing, color grading & multi-platform export"
        ]
      }
    }
  ],

  cvTools: [
    { code: "Ai", name: "Adobe Illustrator", level: 78, color: "#330000", ink: "#ff9a00" },
    { code: "Ae", name: "Adobe After Effects", level: 84, color: "#00005b", ink: "#9999ff" },
    { code: "CC", name: "CapCut", level: 64, color: "#09090b", ink: "#ffffff" },
    { code: "Lr", name: "Adobe Lightroom", level: 52, color: "#001e36", ink: "#31a8ff" },
    { code: "Ps", name: "Adobe Photoshop", level: 38, color: "#001e36", ink: "#31a8ff" }
  ],

  capabilities: [
    {
      number: "01",
      skills: ["Branding & Identity Design", "Typography & Layout"],
      vi: {
        title: "Thiết kế Thương hiệu & Bố cục",
        desc: "Xây dựng nhận diện thương hiệu tối giản, hệ thống chữ và bố cục ấn phẩm sắc gọn."
      },
      en: {
        title: "Branding & Typography",
        desc: "Crafting minimalist brand identities, clear typographic hierarchy, and balanced layouts."
      }
    },
    {
      number: "02",
      skills: ["UI/UX & Web Design", "Motion Graphics & Video Editing"],
      vi: {
        title: "UI/UX, Motion & Dựng phim",
        desc: "Thiết kế trải nghiệm giao diện web, chuyển động đồ họa và dựng video sự kiện, thương hiệu."
      },
      en: {
        title: "UI/UX, Motion & Video",
        desc: "Designing digital web interfaces alongside motion graphics and engaging video editing."
      }
    }
  ],

  experience: [
    {
      period: "6/2025 — Hiện tại",
      periodEn: "6/2025 — Now",
      tags: ["Photography", "Video Editing", "Event Recap"],
      vi: {
        type: "Student Services Department",
        role: "Photographer & Editor",
        company: "Student Services Department",
        summary:
          "Chụp ảnh, quay dựng video recap và hoàn thiện hậu kỳ hình ảnh cho các hoạt động, sự kiện sinh viên.",
        bullets: [
          "Ghi lại trọn vẹn khoảnh khắc sự kiện, chỉnh màu ảnh và dựng video recap đúng nhịp cho các kênh truyền thông."
        ]
      },
      en: {
        type: "Student Services Department",
        role: "Photographer & Editor",
        company: "Student Services Department",
        summary:
          "Shooting event photography, filming highlight footage, and handling post-production video editing for campus activities.",
        bullets: [
          "Captured key event moments, graded photography sets, and edited timely highlight recaps for official media channels."
        ]
      }
    },
    {
      period: "9/2025 — 11/2025",
      periodEn: "9/2025 — 11/2025",
      tags: ["Graphic Design", "Visual Identity", "Layout"],
      vi: {
        type: "Student Services Department",
        role: "Designer",
        company: "Student Services Department",
        summary:
          "Thiết kế ấn phẩm truyền thông, key visual và các hạng mục đồ họa phục vụ chương trình của phòng Công tác Sinh viên.",
        bullets: [
          "Phối hợp triển khai đồng bộ bộ ấn phẩm online & offline đảm bảo đúng nhận diện và tiến độ sự kiện."
        ]
      },
      en: {
        type: "Student Services Department",
        role: "Designer",
        company: "Student Services Department",
        summary:
          "Designed campaign visuals, promotional graphics, and event collateral for Student Services Department programs.",
        bullets: [
          "Delivered cohesive digital and print assets aligned with brand guidelines under tight event schedules."
        ]
      }
    },
    {
      period: "2023 — Hiện tại",
      periodEn: "2023 — Now",
      tags: ["Branding", "Graphic Design", "Typography"],
      vi: {
        type: "FPT University",
        role: "Graphic Designer",
        company: "FPT University",
        summary:
          "Thiết kế đồ họa, nhận diện thương hiệu tối giản và ấn phẩm truyền thông cho các dự án, câu lạc bộ và hoạt động tại Đại học FPT.",
        bullets: [
          "Thực hiện các ấn phẩm poster, backdrop, bộ nhận diện sự kiện với phong cách hiện đại, rõ ràng."
        ]
      },
      en: {
        type: "FPT University",
        role: "Graphic Designer",
        company: "FPT University",
        summary:
          "Creating graphic design assets, minimalist branding systems, and visual communications for projects and clubs at FPT University.",
        bullets: [
          "Produced posters, backdrops, and cohesive event identities with clean typography and layout craft."
        ]
      }
    },
    {
      period: "6/2024 — 12/2024",
      periodEn: "6/2024 — 12/2024",
      tags: ["Collaboration", "Media", "Event"],
      vi: {
        type: "Dự án cộng đồng",
        role: "Collaborator",
        company: "Project Brother & Sister 2024",
        summary:
          "Đồng hành hỗ trợ triển khai nội dung, truyền thông và hoạt động kết nối sinh viên trong khuôn khổ Project Brother & Sister 2024.",
        bullets: [
          "Phối hợp cùng ban tổ chức trong khâu chuẩn bị và ghi nhận hình ảnh cho các buổi sinh hoạt, giao lưu."
        ]
      },
      en: {
        type: "Campus Project",
        role: "Collaborator",
        company: "Project Brother & Sister 2024",
        summary:
          "Collaborated on creative support, media coverage, and student engagement activities for Project Brother & Sister 2024.",
        bullets: [
          "Partnered with the organizing team to prepare event materials and document community sessions."
        ]
      }
    },
    {
      period: "11/2023 — 8/2024",
      periodEn: "11/2023 — 8/2024",
      tags: ["Event Operations", "Teamwork", "IC-PDP"],
      vi: {
        type: "IC-PDP · FPT University",
        role: "Event Staff",
        company: "IC-PDP at FPT University",
        summary:
          "Tham gia vận hành, điều phối và hỗ trợ hậu cần cho các chương trình, sự kiện sinh viên tại IC-PDP Đại học FPT.",
        bullets: [
          "Đảm bảo quy trình tổ chức suôn sẻ, hỗ trợ khách mời và phối hợp nhịp nhàng cùng đội ngũ truyền thông."
        ]
      },
      en: {
        type: "IC-PDP · FPT University",
        role: "Event Staff",
        company: "IC-PDP at FPT University",
        summary:
          "Supported event operations, logistics, and on-site coordination for student programs at IC-PDP, FPT University.",
        bullets: [
          "Helped ensure smooth run-of-show execution and coordinated closely with media and production crews."
        ]
      }
    }
  ],

  education: [
    {
      period: "2023 — Hiện tại",
      periodEn: "2023 — Now",
      vi: {
        degree: "Thiết kế Đồ họa (Graphic Design)",
        school: "FPT University",
        detail: "Tập trung vào Minimalist Branding, Typography, UI/UX & Media Production"
      },
      en: {
        degree: "Graphic Design",
        school: "FPT University",
        detail: "Focused on Minimalist Branding, Typography, UI/UX & Media Production"
      }
    }
  ],

  articles: [
    {
      id: "editorial-typography-vietnamese",
      date: "2026-09",
      readTimeVi: "5 phút đọc",
      readTimeEn: "5 min read",
      tag: "Typography",
      vi: {
        title: "Chọn cặp font tiếng Việt cho giao diện Editorial mà không bị vỡ dấu",
        excerpt:
          "Kinh nghiệm chọn font serif & sans-serif hỗ trợ đầy đủ bộ dấu tiếng Việt và cách chỉnh line-height để đoạn văn dễ thở.",
        paragraphs: [
          "Rất nhiều font chữ display phổ biến trên các trang showcase nước ngoài trông ấn tượng ở tiếng Anh, nhưng khi chuyển sang tiếng Việt lập tức xuất hiện dấu sắc, hỏi, nặng bị rơi sang font hệ thống khác hoặc dính sát vào nhau.",
          "Khi xây dựng giao diện phong cách tạp chí (editorial) cho người Việt, giải pháp an toàn và sắc nét nhất là ưu tiên các họ font có subset tiếng Việt được thiết kế đồng bộ ngay từ đầu như Lora, Newsreader, Be Vietnam Pro hay Plus Jakarta Sans.",
          "Ngoài font chữ, tiếng Việt có dấu mũ cao hơn tiếng Anh trung bình 15–20%. Việc tăng nhẹ line-height từ 1.4 lên khoảng 1.6 cho đoạn văn và 1.15–1.2 cho tiêu đề lớn sẽ giúp bố cục thoáng và dễ đọc hơn hẳn."
        ]
      },
      en: {
        title: "Pairing Editorial Fonts with Full Vietnamese Diacritic Support",
        excerpt:
          "Practical lessons on choosing serif and sans pairings for Vietnamese interfaces and tuning vertical rhythm.",
        paragraphs: [
          "Many trendy display fonts look crisp in English yet fail dramatically when rendering Vietnamese stacked diacritics, causing fallback glyphs or cramped accents.",
          "Choosing typefaces engineered with native Vietnamese subsets—such as Lora paired with Be Vietnam Pro—keeps tone marks balanced across weights and italic styles.",
          "Because stacked diacritics extend ascenders vertically, giving body copy around 1.65 line-height and display headings at least 1.15 keeps editorial layouts calm and legible."
        ]
      }
    },
    {
      id: "tokens-before-components",
      date: "2026-04",
      readTimeVi: "6 phút đọc",
      readTimeEn: "6 min read",
      tag: "Design Systems",
      vi: {
        title: "Thiết kế Design Tokens trước khi viết dòng component đầu tiên",
        excerpt:
          "Vì sao tách biệt màu ngữ nghĩa (--bg-elevated, --text-muted) giúp việc thêm Dark Mode trở nên nhẹ nhàng hơn nhiều.",
        paragraphs: [
          "Sai lầm thường gặp khi làm dự án nhỏ là gán thẳng mã màu hex (#ffffff, #333333) vào từng nút bấm và thẻ card. Đến khi cần đổi nhận diện hoặc thêm chế độ tối, bạn phải đi sửa hàng trăm dòng CSS.",
          "Chỉ cần một tầng biến ngữ nghĩa nhỏ: màu nền chính, màu bề mặt nổi, màu chữ phụ và đường viền mờ. Toàn bộ giao diện sẽ tự động chuyển đổi nhất quán chỉ bằng một thuộc tính data-theme.",
          "Cách tiếp cận này cũng giúp người thiết kế và lập trình viên nói chung một ngôn ngữ khi review giao diện."
        ]
      },
      en: {
        title: "Why Semantic Tokens Come Before Your First UI Component",
        excerpt:
          "Separating surface and ink roles from raw hex values makes theming and long-term maintenance effortless.",
        paragraphs: [
          "Hardcoding raw color hex values inside buttons and cards creates immediate friction the moment a brand refresh or dark theme is introduced.",
          "Introducing one small semantic token layer—surface, elevated, muted ink, and hairline border—lets an entire multi-page app switch themes cleanly with a single attribute.",
          "More importantly, shared token names bridge the communication gap between Figma files and CSS stylesheets."
        ]
      }
    },
    {
      id: "zero-build-fast-web",
      date: "2025-11",
      readTimeVi: "4 phút đọc",
      readTimeEn: "4 min read",
      tag: "Engineering",
      vi: {
        title: "Sức mạnh của web thuần HTML/CSS/JS cho website cá nhân",
        excerpt:
          "Không phải dự án nào cũng cần bundler phức tạp. Đôi khi một kiến trúc tách dữ liệu rõ ràng lại bền bỉ qua nhiều năm.",
        paragraphs: [
          "Một trang portfolio cá nhân hiếm khi cần tới hàng trăm megabyte node_modules để hiển thị thông tin giới thiệu và danh sách dự án.",
          "Khi tách phần dữ liệu vào một tệp cấu hình riêng biệt kết hợp CSS hiện đại (Grid, clamp, custom properties), bạn có được tốc độ tải tức thì, dễ sao lưu và hoạt động ổn định nhiều năm liền mà không lo lỗi thư viện cũ."
        ]
      },
      en: {
        title: "The Quiet Longevity of Zero-Build Personal Websites",
        excerpt:
          "Not every site needs a heavy toolchain. A clean data-driven HTML/CSS/JS setup stays fast and effortless for years.",
        paragraphs: [
          "Personal portfolios rarely need hundreds of megabytes of build dependencies just to present case studies and writing cleanly.",
          "Pairing a single structured configuration file with modern CSS Grid, clamp() typography, and progressive JavaScript gives you instant page loads and effortless maintenance."
        ]
      }
    }
  ],

  testimonials: [
    {
      vi: {
        quote:
          "“Tường Media có điểm hiếm gặp là vừa hiểu sâu tâm lý người dùng, vừa tự tay dựng được giao diện mượt mà đúng từng chi tiết như bản thiết kế.”",
        author: "Trần Quốc Bảo",
        role: "Head of Product · Lumen Labs"
      },
      en: {
        quote:
          "“Tuong Media brings a rare mix of sharp UX instincts and the frontend craft to ship pixel-accurate, fast interfaces without handoff friction.”",
        author: "Quoc Bao Tran",
        role: "Head of Product · Lumen Labs"
      }
    },
    {
      vi: {
        quote:
          "“Nhờ bộ Design System mà Tường Media dựng lại, team kỹ thuật của chúng tôi rút ngắn gần một nửa thời gian phát triển các màn hình báo cáo mới.”",
        author: "Lê Thu Thảo",
        role: "Engineering Lead · Kinetix"
      },
      en: {
        quote:
          "“The design system Tuong Media architected cut our frontend delivery time for new analytics screens nearly in half.”",
        author: "Thu Thao Le",
        role: "Engineering Lead · Kinetix"
      }
    },
    {
      vi: {
        quote:
          "“Làm việc rất đúng hẹn, đặt câu hỏi sắc bén ngay từ đầu dự án và luôn chủ động đề xuất giải pháp tinh gọn hơn cho trải nghiệm khách hàng.”",
        author: "Phạm Hoàng Nam",
        role: "Founder · Atelier Craft"
      },
      en: {
        quote:
          "“Always punctual, asks the right product questions early, and consistently finds simpler, cleaner ways to solve customer UX bottlenecks.”",
        author: "Hoang Nam Pham",
        role: "Founder · Atelier Craft"
      }
    }
  ]
};
