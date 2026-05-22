(function () {
  var LANGS = ["en", "vi", "zh-CN", "zh-TW", "ja", "ko", "es", "hi", "ar"];

  var STRINGS = {
    en: {
      brand: "BRICK Co., Ltd.",
      brandShort: "BRICK CO.,LTD",
      tagline: "BRICK (Vietnam) · footwear plastics & one-stop manufacturing",
      navHome: "Home",
      navAbout: "About",
      navCustomers: "Customers",
      navServices: "Services",
      navRd: "R&D",
      navMold: "Mold",
      navInjection: "Injection",
      navSurface: "Surface treatment",
      navHeel: "Heel counter",
      navSustain: "Sustainability",
      navContact: "Contact",
      navBlog: "Content",
      navJobs: "Jobs",
      langLabel: "Language",
      ctaPrimary: "Start your project",
      ctaSecondary: "About us",
      footerExplore: "Explore",
      footerServices: "Services",
      footerLegal: "Legal",
      footerAbout: "About",
      footerContact: "Contact",
      footerPrivacy: "Privacy notice",
      footerCompliance: "Compliance",
      footerSite: "Site notice",
      footerRights: "All rights reserved.",
      skipMain: "Skip to content",
      navMenu: "Open menu",
      aboutTitle: "About BRICK",
      aboutEyebrow: "BRICK · Vietnam",
      aboutLede:
        "From tooling and plastic injection to finishing and in-house testing, BRICK delivers integrated manufacturing support for footwear brands and factories.",
      aboutTagline: "Built around speed, consistency, and reliable execution.",
      aboutExploreServices: "Explore capabilities",
      aboutFlowTitle: "Production flow",
      aboutFlowStrip:
        "Tooling <span class=\"journey__sep\">|</span> Injection <span class=\"journey__sep\">|</span> Surface treatment <span class=\"journey__sep\">|</span> Lab testing",
      aboutPillarsEyebrow: "Capabilities",
      aboutPillarsTitle: "What BRICK delivers",
      aboutFacilityEyebrow: "On site",
      aboutFacilityTitle: "Inside the factory",
      aboutFacilityLead: "Mold factory, injection floor, and in-house laboratory — connected across each stage of your program.",
      aboutCtaTitle: "Start your program with BRICK",
      aboutCtaLead: "Share your component, material, volume, and timeline — we will respond with a practical manufacturing path.",
      aboutStat1: "16,000 sqm",
      aboutStat1Label: "Production floor",
      aboutStat2: "110",
      aboutStat2Label: "Injection units · mass production",
      aboutStat3: "In-house",
      aboutStat3Label: "Mold factory & lab",
      aboutStat4: "One-stop",
      aboutStat4Label: "tooling | injection | finishing",
      pillar1Title: "Factory & equipment",
      pillar1Text:
        "110 injection machine units on site to support mass production, plus dedicated mixing and match-color rooms, product and mold warehouses, and lab equipment for hardness, moisture, hydrolysis, aging, density, abrasion, tensile, and retention testing.",
      pillar2Title: "One-stop process",
      pillar2Text:
        "Every stage — tooling, color matching, injection, QA, and finishing — is run with documented process control and global partner discipline.",
      pillar3Title: "Quality & validation",
      pillar3Text:
        "We do not compromise on part quality: tight tolerances, stable cavitation, aesthetic surface standards, and validation cycles aligned to your brand checklists.",
      onestopTitle: "One-stop manufacturing",
      aboutPartnersLead: "Trusted by leading footwear brands worldwide.",
      onestopLead:
        "From CAD design and 3D prototyping through mold making and mass production — completed in-house at BRICK for stable quality, faster iteration, and confidential programs.",
      onestopBody:
        "We deliver more than molded parts or molds alone: integrated solutions across PEBAX, TPU, NYLON, PP, TPR, and BIO-friendly lines, with finishing partners near our facility for dyeing, cold transfer, spray, water transfer, and electroplating.",
      aboutCustomers: "Global partners",
      aboutCustomersText:
        "Under Armour, adidas, Mizuno, New Balance, CCM, Danner, Reebok, Solid Gear, Caravan, ASICS, IDA, TravisMathew — global partners.",
      aboutCapacity: "Capacity roadmap",
      aboutCapacityText:
        "Current programs run on the installed injection base; development roadmap toward 3.5M pairs/month. Sample windows from about 3–5 days (≈100 pairs); mass programs commonly 21–30 days depending on quantity.",
      moldLede:
        "In-house mold shop for footwear programs — CAD through machining, EDM, and maintenance on site.",
      moldPillar1Title: "Design & engineering",
      moldPillar1Text:
        "AutoCAD and Rhinoceros 3D for part and mold design; DFM reviews, cavitation balance, venting, and cooling layouts tuned for PEBAX, TPU, NYLON, PP, and TPR.",
      moldPillar2Title: "Toolroom equipment",
      moldPillar2Text:
        "3D printer and 3D scanner for rapid iterations; mirror EDM and machining for cavities and inserts; spotting, texture, and polish to your aesthetic brief.",
      moldPillar3Title: "Lifecycle & production link",
      moldPillar3Text:
        "We own the mold shop and open injection molds as needed — T0 baseline dimensions, preventive maintenance, and direct handoff to the injection production area.",
      moldOnestopTitle: "End-to-end tooling",
      moldOnestopText:
        "Like a full-service injection partner: concept \u2192 3D print/scan \u2192 steel build \u2192 tryout \u2192 production — keeping programs confidential and timelines short for global footwear brands.",
      surfaceLede:
        "Surface treatment for molded footwear components — dyeing, transfer, spray, and plating through qualified partners near BRICK, coordinated with in-house tooling and injection.",
      surfaceGalleryTitle: "Surface finishing",
      surfacePillar1Title: "Processes",
      surfacePillar2Title: "Program coordination",
      surfacePillar3Title: "Quality & standards",
      surfaceOnestopTitle: "Finishing in your one-stop program",
      surfaceOnestopText:
        "BRICK schedules molded parts, finishing routes, and release timing in one program — so color, texture, and mechanical validation stay aligned from T0 through mass production.",
      labLede:
        "In-house laboratory for footwear plastics — hardness, moisture, hydrolysis, aging, abrasion, tensile, and retention testing before parts are released to finishing or shipment.",
      labGalleryTitle: "Laboratory",
      labCapTitle: "Testing capability",
      sustainLede:
        "BRICK offers biodegradable material options for footwear — RNEW PEBAX, BIO TPU, and BIO TPR — with the same lab validation and shop-floor discipline as conventional grades.",
      sustainRecycleTitle: "Recycled materials",
      sustainRecycleText:
        "As outlined in the BRICK company presentation, we work with <strong>recycled-content and lower-impact resin options</strong> where global brand programs require them — including <strong>TPU with recycled content</strong> and renewable / recycled feedstock such as <strong>RNEW PEBAX</strong>. Lots are approved through the same lab checks (hardness, moisture, hydrolysis, aging &amp; yellowing, density, abrasion, tensile, retention) before release to production.",
      sustainBioTitle: "Biodegradable materials",
      sustainBioText:
        "<strong>RNEW PEBAX</strong>, <strong>BIO TPU</strong>, and <strong>BIO TPR</strong> are available for outsoles, plates, and technical inserts when your specification and validation path allow — matched to color, flex, and durability targets.",
      sustainOpsTitle: "Operations &amp; circularity",
      sustainOps1: "Segregated scrap by resin family for qualified recycling partners",
      sustainOps2: "Preventive mold maintenance to extend tool life and reduce unplanned waste",
      sustainOps3: "Energy monitoring on injection cells — tracking kWh per good part",
      customersTitle: "Global partners",
      customersLede:
        "BRICK supplies performance plastic components to leading global footwear, sports, and outdoor brands.",
      customersGridLabel: "Customer brand logos",
    },
    vi: {
      brand: "BRICK Co., Ltd.",
      brandShort: "BRICK CO.,LTD",
      tagline: "BRICK (Việt Nam) · nhựa giày & sản xuất trọn gói",
      navHome: "Trang chủ",
      navAbout: "Giới thiệu",
      navCustomers: "Khách hàng",
      navServices: "Dịch vụ",
      navRd: "R&D",
      navMold: "Khuôn",
      navInjection: "Ép nhựa",
      navSurface: "Xử lý bề mặt",
      navHeel: "Gót cố định",
      navSustain: "Phát triển bền vững",
      navContact: "Liên hệ",
      navBlog: "Nội dung",
      navJobs: "Tuyển dụng",
      langLabel: "Ngôn ngữ",
      ctaPrimary: "Bắt đầu dự án",
      ctaSecondary: "Giới thiệu",
      footerExplore: "Khám phá",
      footerServices: "Dịch vụ",
      footerLegal: "Pháp lý",
      footerAbout: "Giới thiệu",
      footerContact: "Liên hệ",
      footerPrivacy: "Thông báo quyền riêng tư",
      footerCompliance: "Tuân thủ",
      footerSite: "Thông tin trang web",
      footerRights: "Bảo lưu mọi quyền.",
      skipMain: "Bỏ qua đến nội dung",
      navMenu: "Mở menu",
      aboutTitle: "Về BRICK",
      aboutEyebrow: "BRICK · Việt Nam",
      aboutLede:
        "Từ khuôn và ép nhựa đến hoàn thiện và thử nghiệm nội bộ, BRICK cung cấp hỗ trợ sản xuất tích hợp cho thương hiệu giày và nhà máy.",
      aboutTagline: "Tốc độ, ổn định và thực thi đáng tin cậy.",
      aboutExploreServices: "Xem năng lực",
      aboutFlowTitle: "Luồng sản xuất",
      aboutFlowStrip:
        "Khuôn <span class=\"journey__sep\">|</span> Ép nhựa <span class=\"journey__sep\">|</span> Xử lý bề mặt <span class=\"journey__sep\">|</span> Phòng lab",
      aboutPillarsEyebrow: "Năng lực",
      aboutPillarsTitle: "BRICK mang lại gì",
      aboutFacilityEyebrow: "Tại nhà máy",
      aboutFacilityTitle: "Bên trong nhà máy",
      aboutFacilityLead: "Xưởng khuôn, sàn ép và phòng lab nội bộ — liên kết trong một chương trình.",
      aboutCtaTitle: "Bắt đầu chương trình với BRICK",
      aboutCtaLead: "Chia sẻ chi tiết, vật liệu, sản lượng và tiến độ — chúng tôi phản hồi lộ trình sản xuất thực tế.",
      aboutStat1: "16.000 m²",
      aboutStat1Label: "Sàn sản xuất",
      aboutStat2: "110",
      aboutStat2Label: "Máy ép · sản xuất hàng loạt",
      aboutStat3: "Nội bộ",
      aboutStat3Label: "Xưởng khuôn & phòng lab",
      aboutStat4: "Trọn gói",
      aboutStat4Label: "khuôn | ép nhựa | hoàn thiện",
      pillar1Title: "Nhà máy & thiết bị",
      pillar1Text:
        "110 máy ép nhựa hỗ trợ sản xuất hàng loạt, khu phối trộn và so màu, kho thành phẩm và kho khuôn, thiết bị lab (độ cứng, ẩm, thủy phân, lão hóa, mật độ, mài mòn, kéo, giữ lực).",
      pillar2Title: "Quy trình trọn gói",
      pillar2Text:
        "Mỗi công đoạn — khuôn, so màu, ép, QA, hoàn thiện — có kiểm soát quy trình và kỷ luật đối tác toàn cầu.",
      pillar3Title: "Chất lượng & thử nghiệm",
      pillar3Text:
        "Không thỏa hiệp chất lượng: dung sai chặt, hốc ổn định, bề mặt theo brief và vòng thử nghiệm phù hợp checklist thương hiệu.",
      onestopTitle: "Sản xuất trọn gói",
      aboutPartnersLead: "Được tin cậy bởi các thương hiệu giày hàng đầu toàn cầu.",
      onestopLead:
        "Từ thiết kế CAD và in 3D đến làm khuôn và sản xuất hàng loạt — hoàn thành nội bộ tại BRICK để chất lượng ổn định, vòng lặp nhanh và bảo mật chương trình.",
      onestopBody:
        "Chúng tôi cung cấp giải pháp tích hợp trên PEBAX, TPU, NYLON, PP, TPR và dòng BIO, với đối tác hoàn thiện gần nhà máy (nhuộm, chuyển lạnh, phun, water transfer, mạ).",
      aboutCustomers: "Đối tác toàn cầu",
      aboutCustomersText:
        "Under Armour, adidas, Mizuno, New Balance, CCM, Danner, Reebok, Solid Gear, Caravan, ASICS, IDA, TravisMathew — đối tác toàn cầu.",
      aboutCapacity: "Lộ trình năng lực",
      aboutCapacityText:
        "Chương trình hiện tại trên nền ép đã lắp; lộ trình phát triển hướng tới 3,5 triệu đôi/tháng. Mẫu khoảng 3–5 ngày (≈100 đôi); hàng loạt thường 21–30 ngày tùy số lượng.",
      moldLede:
        "Xưởng khuôn nội bộ cho chương trình giày — từ CAD đến gia công, EDM và bảo dưỡng tại nhà máy.",
      moldPillar1Title: "Thiết kế & kỹ thuật",
      moldPillar1Text:
        "AutoCAD và Rhinoceros 3D; đánh giá DFM, cân bằng hốc, thông hơi và làm mát cho PEBAX, TPU, NYLON, PP, TPR.",
      moldPillar2Title: "Thiết bị phòng khuôn",
      moldPillar2Text:
        "Máy in 3D và scan 3D; EDM gương và gia công; ghép khuôn, vân bề mặt và độ bóng theo brief.",
      moldPillar3Title: "Vòng đời & liên kết sản xuất",
      moldPillar3Text:
        "Sở hữu xưởng khuôn, chủ động mở khuôn ép; kích thước chuẩn T0, bảo dưỡng phòng ngừa, bàn giao trực tiếp sang khu vực sản xuất ép nhựa.",
      moldOnestopTitle: "Khuôn trọn gói",
      moldOnestopText:
        "Ý tưởng \u2192 in/scan 3D \u2192 gia công thép \u2192 chạy thử \u2192 sản xuất — giữ bí mật chương trình và rút ngắn thời gian cho thương hiệu toàn cầu.",
      surfaceLede:
        "Xử lý bề mặt cho chi tiết nhựa giày — nhuộm, in, phun, mạ qua đối tác đủ năng lực gần BRICK, phối hợp khuôn và ép nhựa nội bộ.",
      surfaceGalleryTitle: "Hoàn thiện bề mặt",
      surfacePillar1Title: "Công nghệ",
      surfacePillar2Title: "Phối hợp chương trình",
      surfacePillar3Title: "Chất lượng & tiêu chuẩn",
      surfaceOnestopTitle: "Hoàn thiện trong chương trình trọn gói",
      surfaceOnestopText:
        "BRICK sắp xếp chi tiết ép, tuyến hoàn thiện và thời điểm xuất xưởng trong một chương trình — giữ màu, vân và validation cơ học đồng bộ từ T0 đến hàng loạt.",
      labLede:
        "Phòng lab nội bộ cho nhựa giày — thử độ cứng, ẩm, thủy phân, lão hóa, mài mòn, kéo và giữ lực trước khi xuất xưởng.",
      labGalleryTitle: "Phòng thí nghiệm",
      labCapTitle: "Năng lực thử nghiệm",
      sustainLede:
        "BRICK cung cấp lựa chọn vật liệu phân hủy sinh học cho giày — RNEW PEBAX, BIO TPU và BIO TPR — cùng quy trình thử phòng lab và kỷ luật xưởng như hạt thông thường.",
      sustainRecycleTitle: "Vật liệu tái chế",
      sustainRecycleText:
        "Theo bản trình bày BRICK, chúng tôi triển khai <strong>nhựa có hàm lượng tái chế và lựa chọn ít tác động hơn</strong> khi chương trình thương hiệu yêu cầu — gồm <strong>TPU tái chế</strong> và nguồn tái tạo / tái chế như <strong>RNEW PEBAX</strong>. Mỗi lô qua cùng bài kiểm lab (độ cứng, ẩm, thủy phân, lão hóa &amp; ố vàng, mật độ, mài mòn, kéo, giữ lực) trước khi vào sản xuất.",
      sustainBioTitle: "Vật liệu phân hủy sinh học",
      sustainBioText:
        "<strong>RNEW PEBAX</strong>, <strong>BIO TPU</strong> và <strong>BIO TPR</strong> dùng cho đế, plate và chi tiết kỹ thuật khi tiêu chuẩn và quy trình thử của bạn cho phép — đạt màu, độ uốn và độ bền mục tiêu.",
      sustainOpsTitle: "Vận hành &amp; tuần hoàn",
      sustainOps1: "Tách phế liệu theo họ nhựa cho đối tác tái chế đủ điều kiện",
      sustainOps2: "Bảo dưỡng khuôn dự phòng kéo dài tuổi thọ khuôn, giảm phế ngoài kế hoạch",
      sustainOps3: "Giám sát năng lượng máy ép — theo dõi kWh trên phần đạt",
      customersTitle: "Đối tác toàn cầu",
      customersLede:
        "BRICK cung cấp linh kiện nhựa kỹ thuật cho các thương hiệu giày, thể thao và outdoor hàng đầu thế giới.",
      customersGridLabel: "Logo thương hiệu khách hàng",
    },
    "zh-CN": {
      brand: "BRICK Co., Ltd.",
      brandShort: "BRICK CO.,LTD",
      tagline: "BRICK（越南）· 鞋类塑料与一站式制造",
      navHome: "首页",
      navAbout: "关于我们",
      navCustomers: "合作伙伴",
      navServices: "服务",
      navRd: "研发",
      navMold: "模具",
      navInjection: "注塑",
      navSurface: "表面加工",
      navHeel: "后跟补强",
      navSustain: "可持续",
      navContact: "联系",
      navBlog: "内容",
      navJobs: "招聘",
      langLabel: "语言",
      ctaPrimary: "开始项目",
      ctaSecondary: "关于我们",
      footerExplore: "浏览",
      footerServices: "服务",
      footerLegal: "法律",
      footerAbout: "关于",
      footerContact: "联系",
      footerPrivacy: "隐私声明",
      footerCompliance: "合规",
      footerSite: "网站声明",
      footerRights: "版权所有。",
      skipMain: "跳到主要内容",
      navMenu: "打开菜单",
      aboutTitle: "关于 BRICK",
      aboutEyebrow: "BRICK · 越南",
      aboutLede:
        "BRICK 立足越南，以专案化方式整合模具与注塑、表面加工及厂内实验室检测，为全球鞋类品牌与制造伙伴提供一体化制造服务。",
      aboutTagline: "我们坚持以高效率、制程稳定与可信赖交付为核心价值。",
      aboutExploreServices: "查看能力",
      aboutFlowTitle: "生产流程",
      aboutFlowStrip:
        "模具 <span class=\"journey__sep\">|</span> 注塑 <span class=\"journey__sep\">|</span> 表面加工 <span class=\"journey__sep\">|</span> 实验室检测",
      aboutPillarsEyebrow: "核心能力",
      aboutPillarsTitle: "BRICK 可提供之核心服务",
      aboutFacilityEyebrow: "厂内实景",
      aboutFacilityTitle: "走进工厂",
      aboutFacilityLead: "模具厂、注塑车间与厂内实验室——各工序衔接顺畅。",
      aboutCtaTitle: "与 BRICK 启动项目",
      aboutCtaLead:
        "请提供零件规格、材料、需求量与预期时间；我们将在评估后回复可行之制造规划与建议。",
      aboutStat1: "16,000 平方米",
      aboutStat1Label: "生产车间",
      aboutStat2: "110",
      aboutStat2Label: "注塑机 · 支撑量产",
      aboutStat3: "厂内",
      aboutStat3Label: "模具厂与实验室",
      aboutStat4: "一站式",
      aboutStat4Label: "模具 | 注塑 | 表面加工",
      pillar1Title: "工厂与设备",
      pillar1Text:
        "110 台注塑机支撑量产，专用配色间，成品与模具仓库，以及硬度、含水、水解、老化黄变、密度、耐磨、拉伸与保持力等实验室设备。",
      pillar2Title: "一站式流程",
      pillar2Text:
        "各环节——模具、配色、注塑、质检、表面加工——均纳入文件化制程管控，并遵循全球合作伙伴之质量与合规准则。",
      pillar3Title: "品质与验证",
      pillar3Text:
        "在零件质量上毫不妥协：精密公差、稳定型腔、符合品牌要求的外观标准与验证周期。",
      onestopTitle: "一站式制造",
      aboutPartnersLead: "已为多家国际鞋类品牌量产供应链之长期合作制造伙伴。",
      onestopLead:
        "从 CAD 设计与 3D 打样到模具制造与量产——均在 BRICK 厂内完成，确保制程稳定、开发周期可控并落实专案机密保护。",
      onestopBody:
        "我们不仅交付注塑件与模具，更整合 PEBAX、TPU、NYLON、PP、TPR 及生物基路线；厂区周边配套染色、冷转印、喷涂、水转印与电镀等表面加工协作资源。",
      aboutCustomers: "全球合作伙伴",
      aboutCustomersText:
        "Under Armour、adidas、Mizuno、New Balance、CCM、Danner、Reebok、Solid Gear、Caravan、ASICS、IDA、TravisMathew — 全球合作伙伴。",
      aboutCapacity: "产能规划",
      aboutCapacityText:
        "现有注塑产能服务在产项目；发展路线图目标 350 万双/月。样品约 3–5 天（约 100 双）；量产通常 21–30 天视数量而定。",
      moldLede:
        "本厂模具车间服务鞋类专案，涵盖自 CAD、加工、电火花至维护之完整技术能力。",
      moldPillar1Title: "设计与工程",
      moldPillar1Text:
        "AutoCAD 与 Rhinoceros 3D；DFM 评审、型腔平衡、排气与冷却设计，适配 PEBAX、TPU、NYLON、PP、TPR。",
      moldPillar2Title: "模具设备",
      moldPillar2Text:
        "3D 打印机与 3D 扫描仪快速迭代；镜面电火花与机加工；合模、咬花与抛光按外观要求执行。",
      moldPillar3Title: "生命周期与生产衔接",
      moldPillar3Text:
        "自有模具厂并可按需开注塑模；T0 基准尺寸、预防性维护，直接衔接注塑生产区域。",
      moldOnestopTitle: "端到端模具",
      moldOnestopText:
        "概念 \u2192 3D 打印/扫描 \u2192 钢材加工 \u2192 试模 \u2192 量产——缩短交期并保护全球鞋类品牌项目机密。",
      surfaceLede:
        "鞋类注塑件表面加工——染色、转印、喷涂、电镀等，由厂区附近合格外协完成，与模具厂、注塑同一项目协同。",
      surfaceGalleryTitle: "表面加工",
      surfacePillar1Title: "工艺能力",
      surfacePillar2Title: "项目协同",
      surfacePillar3Title: "质量与标准",
      surfaceOnestopTitle: "一站式表面加工",
      surfaceOnestopText:
        "BRICK 在同一项目内统筹注塑件、表面加工排程与放行节点——从 T0 到量产，保持颜色、纹理与力学验证一致。",
      labLede:
        "厂内实验室检测鞋类塑料——硬度、含水、水解、老化、耐磨、拉伸、保持力，于出厂前完成检测并留存纪录。",
      labGalleryTitle: "实验室",
      labCapTitle: "检测能力",
      sustainLede:
        "BRICK 提供鞋类可降解材料方案——RNEW PEBAX、BIO TPU、BIO TPR——与常规料号采用相同之实验室检测与车间管理制度。",
      sustainRecycleTitle: "回收材料",
      sustainRecycleText:
        "根据 BRICK 公司介绍，在品牌项目需要时，我们使用 <strong>含回收成分及更低环境影响的树脂</strong>，包括 <strong>回收 TPU</strong> 以及 <strong>RNEW PEBAX</strong> 等可再生/回收原料路线。每批材料须通过相同实验室检测（硬度、含水、水解、老化黄变、密度、耐磨、拉伸、保持力）后方可投产。",
      sustainBioTitle: "可降解材料",
      sustainBioText:
        "在规格与验证流程允许时，可提供 <strong>RNEW PEBAX</strong>、<strong>BIO TPU</strong> 与 <strong>BIO TPR</strong>，用于大底、支撑片及技术嵌件，并满足颜色、弯折与耐久目标。",
      sustainOpsTitle: "运营与循环",
      sustainOps1: "按树脂族分类隔离边角料，交予合格回收伙伴",
      sustainOps2: "模具预防性维护，延长模具寿命、减少计划外废料",
      sustainOps3: "注塑单元能耗监控——跟踪每良品千瓦时",
      customersTitle: "全球合作伙伴",
      customersLede: "BRICK 长期为全球领先运动鞋、运动及户外品牌供应高性能塑料部件。",
      customersGridLabel: "客户品牌标志",
    },
    "zh-TW": {
      brand: "BRICK Co., Ltd.",
      brandShort: "BRICK CO.,LTD",
      tagline: "BRICK（越南）· 鞋類塑膠與一站式製造",
      navHome: "首頁",
      navAbout: "關於我們",
      navCustomers: "合作夥伴",
      navServices: "服務",
      navRd: "研發",
      navMold: "模具",
      navInjection: "射出",
      navSurface: "表面加工",
      navHeel: "後跟補強",
      navSustain: "永續",
      navContact: "聯絡",
      navBlog: "內容",
      navJobs: "徵才",
      langLabel: "語言",
      ctaPrimary: "開始專案",
      ctaSecondary: "關於我們",
      footerExplore: "瀏覽",
      footerServices: "服務",
      footerLegal: "法律",
      footerAbout: "關於",
      footerContact: "聯絡",
      footerPrivacy: "隱私聲明",
      footerCompliance: "合規",
      footerSite: "網站聲明",
      footerRights: "版權所有。",
      skipMain: "跳到主要內容",
      navMenu: "開啟選單",
      aboutTitle: "關於 BRICK",
      aboutEyebrow: "BRICK · 越南",
      aboutLede:
        "BRICK 立足越南，以專案化方式整合模具與射出、表面加工及廠內實驗室檢測，為全球鞋類品牌與製造夥伴提供一體化製造服務。",
      aboutTagline: "我們以高效率、製程穩定與可信賴之交付表現為核心價值。",
      aboutExploreServices: "檢視核心能力",
      aboutFlowTitle: "生產流程",
      aboutFlowStrip:
        "模具 <span class=\"journey__sep\">|</span> 射出 <span class=\"journey__sep\">|</span> 表面加工 <span class=\"journey__sep\">|</span> 實驗室檢測",
      aboutPillarsEyebrow: "核心能力",
      aboutPillarsTitle: "BRICK 可提供之核心服務",
      aboutFacilityEyebrow: "廠內實景",
      aboutFacilityTitle: "走進工廠",
      aboutFacilityLead: "模具廠、射出車間與廠內實驗室——各工序銜接順暢。",
      aboutCtaTitle: "與 BRICK 啟動專案",
      aboutCtaLead:
        "請提供零件規格、材料、需求量與預期時程；我們將於評估後回覆可行之製造規劃與建議。",
      aboutStat1: "16,000 平方公尺",
      aboutStat1Label: "生產車間",
      aboutStat2: "110",
      aboutStat2Label: "射出機 · 支援量產",
      aboutStat3: "廠內",
      aboutStat3Label: "模具廠與實驗室",
      aboutStat4: "一站式",
      aboutStat4Label: "模具 | 射出 | 表面加工",
      aboutPartnersLead: "已為多家國際鞋類品牌之量產供應鏈長期合作製造夥伴。",
      pillar1Title: "設備完善化",
      pillar1Text:
        "110 台射出機支援量產，專用配色間，成品與模具倉庫，以及硬度、含水、水解、老化黃變、密度、耐磨、拉伸與保持力等實驗室設備。",
      pillar2Title: "生產專業化",
      pillar2Text:
        "各環節——模具、配色、射出、品檢、表面加工——均納入文件化製程管控，並遵循全球合作夥伴之品質與合規準則。",
      pillar3Title: "產品精緻化",
      pillar3Text:
        "在零件品質上毫不妥協：精密公差、穩定型腔、符合品牌要求的外觀標準與驗證週期。",
      onestopTitle: "一站式服務",
      onestopLead:
        "從 CAD 設計與 3D 打樣到模具製造與量產——均在 BRICK 廠內完成，確保製程穩定、開發週期可控並落實專案機密保護。",
      onestopBody:
        "我們不只供應射出件與模具，更整合 PEBAX、TPU、NYLON、PP、TPR 與生質等料線；廠區周邊並有染色、冷轉印、噴塗、水轉印、電鍍等表面加工協力資源，有利於製程銜接與專案推進。",
      aboutCustomers: "全球合作夥伴",
      aboutCustomersText:
        "Under Armour、adidas、Mizuno、New Balance、CCM、Danner、Reebok、Solid Gear、Caravan、ASICS、IDA、TravisMathew — 全球合作夥伴。",
      aboutCapacity: "產能規劃",
      aboutCapacityText:
        "現有射出產能服務在產專案；發展路線圖目標 350 萬雙/月。樣品約 3–5 天（約 100 雙）；量產通常 21–30 天視數量而定。",
      moldLede:
        "本廠模具車間服務鞋類專案，涵蓋自 CAD、加工、放電至維護之完整技術能力。",
      moldPillar1Title: "設計與工程",
      moldPillar1Text:
        "AutoCAD 與 Rhinoceros 3D；DFM 評審、型腔平衡、排氣與冷卻設計，適配 PEBAX、TPU、NYLON、PP、TPR。",
      moldPillar2Title: "模具設備",
      moldPillar2Text:
        "3D 列印機與 3D 掃描儀快速迭代；鏡面放電與機加工；合模、咬花與拋光依外觀要求執行。",
      moldPillar3Title: "生命週期與生產銜接",
      moldPillar3Text:
        "自有模具廠並可按需開射出模；T0 基準尺寸、預防性維護，並直接對接廠內 110 台射出機量產區。",
      moldOnestopTitle: "端到端模具",
      moldOnestopText:
        "概念 \u2192 3D 列印/掃描 \u2192 鋼材加工 \u2192 試模 \u2192 量產——縮短交期並保護全球鞋類品牌專案機密。",
      surfaceLede:
        "鞋類射出件表面加工——染色、轉印、噴塗、電鍍等，由廠區附近合格外協完成，與模具廠、射出同一專案協同。",
      surfaceGalleryTitle: "表面加工",
      surfacePillar1Title: "工藝能力",
      surfacePillar2Title: "專案協同",
      surfacePillar3Title: "品質與標準",
      surfaceOnestopTitle: "一站式表面加工",
      surfaceOnestopText:
        "BRICK 在同一專案內統籌射出件、表面加工排程與放行節點——從 T0 到量產，維持色澤、紋理與力學驗證一致。",
      labLede:
        "廠內實驗室檢測鞋類塑膠——硬度、含水、水解、老化、耐磨、拉伸、保持力，於出廠前完成檢測並留存紀錄。",
      labGalleryTitle: "實驗室",
      labCapTitle: "檢測能力",
      sustainLede:
        "BRICK 提供鞋類可降解材料方案——RNEW PEBAX、BIO TPU、BIO TPR——與一般料號採用相同之實驗室檢測與車間管理制度。",
      sustainRecycleTitle: "回收材料",
      sustainRecycleText:
        "依 BRICK 公司簡報，在品牌專案需要時，我們使用 <strong>含回收成分及較低環境衝擊的樹脂</strong>，包括 <strong>回收 TPU</strong> 以及 <strong>RNEW PEBAX</strong> 等可再生/回收原料路線。每批材料須通過相同實驗室檢測（硬度、含水、水解、老化黃變、密度、耐磨、拉伸、保持力）後方可投產。",
      sustainBioTitle: "可降解材料",
      sustainBioText:
        "在規格與驗證流程允許時，可提供 <strong>RNEW PEBAX</strong>、<strong>BIO TPU</strong> 與 <strong>BIO TPR</strong>，用於大底、支撐片及技術嵌件，並滿足顏色、彎折與耐久目標。",
      sustainOpsTitle: "營運與循環",
      sustainOps1: "依樹脂族分類隔離邊角料，交予合格回收夥伴",
      sustainOps2: "模具預防性維護，延長模具壽命、減少計畫外廢料",
      sustainOps3: "射出單元能耗監控——追蹤每良品千瓦時",
      customersTitle: "全球合作夥伴",
      customersLede: "BRICK 為全球領先的運動鞋、運動與戶外品牌供應高性能塑膠部件。",
      customersGridLabel: "客戶品牌標誌",
    },
    es: {
      brand: "BRICK Co., Ltd.",
      brandShort: "BRICK CO.,LTD",
      tagline: "BRICK (Vietnam) · plásticos para calzado y fabricación integral",
      navHome: "Inicio",
      navAbout: "Nosotros",
      navCustomers: "Clientes",
      navServices: "Servicios",
      navRd: "I+D",
      navMold: "Moldes",
      navInjection: "Inyección",
      navSurface: "Tratamiento superficial",
      navHeel: "Contrafuerte",
      navSustain: "Sostenibilidad",
      navContact: "Contacto",
      navBlog: "Contenido",
      navJobs: "Empleo",
      langLabel: "Idioma",
      ctaPrimary: "Iniciar proyecto",
      ctaSecondary: "Sobre nosotros",
      footerExplore: "Explorar",
      footerServices: "Servicios",
      footerLegal: "Legal",
      footerAbout: "Nosotros",
      footerContact: "Contacto",
      footerPrivacy: "Privacidad",
      footerCompliance: "Cumplimiento",
      footerSite: "Aviso legal",
      footerRights: "Todos los derechos reservados.",
      skipMain: "Ir al contenido",
      navMenu: "Abrir menú",
      aboutTitle: "Empresa",
      aboutLede:
        "BRICK es un socio vietnamita de plásticos para calzado para marcas globales: fabricación de moldes, inyección y acabado superficial.",
      pillar1Title: "Modernización de equipos",
      pillar1Text:
        "110 unidades de inyección en planta para producción en serie, salas de mezcla y color, almacenes y laboratorio (dureza, humedad, hidrólisis, envejecimiento, densidad, abrasión, tracción, retención).",
      pillar2Title: "Especialización productiva",
      pillar2Text:
        "Cada etapa — herramental, color, inyección, QA y acabado — con control documentado y disciplina de socio global.",
      pillar3Title: "Refinamiento del producto",
      pillar3Text:
        "Sin comprometer la calidad: tolerancias estrictas, cavidades estables, superficies según brief y ciclos de validación alineados a su marca.",
      onestopTitle: "Servicio integral",
      onestopLead:
        "Del diseño CAD y prototipos 3D al molde y producción en serie — todo en BRICK para calidad estable, iteración rápida y confidencialidad.",
      onestopBody:
        "Soluciones integradas en PEBAX, TPU, NYLON, PP, TPR y líneas BIO, con socios de acabado cercanos (tintura, transfer en frío, spray, water transfer, galvanizado).",
      aboutCustomers: "Socios globales",
      aboutCustomersText:
        "Under Armour, adidas, Mizuno, New Balance, CCM, Danner, Reebok, Solid Gear, Caravan, ASICS, IDA, TravisMathew — socios globales.",
      aboutCapacity: "Hoja de ruta de capacidad",
      aboutCapacityText:
        "Programas actuales en la base instalada; objetivo de desarrollo hacia 3,5 M pares/mes. Muestras ~3–5 días (≈100 pares); serie 21–30 días según volumen.",
      moldLede:
        "Taller de moldes interno para calzado — de CAD a mecanizado, EDM y mantenimiento en un solo sitio.",
      moldPillar1Title: "Diseño e ingeniería",
      moldPillar1Text:
        "AutoCAD y Rhinoceros 3D; revisiones DFM, balance de cavidades y refrigeración para PEBAX, TPU, NYLON, PP y TPR.",
      moldPillar2Title: "Equipamiento de taller",
      moldPillar2Text:
        "Impresora y escáner 3D; EDM espejo y mecanizado; spotting, textura y pulido según su brief estético.",
      moldPillar3Title: "Ciclo de vida y producción",
      moldPillar3Text:
        "Taller propio y apertura de moldes según necesidad; dimensiones T0, mantenimiento preventivo y enlace directo a 110 unidades de inyección en planta.",
      moldOnestopTitle: "Herramental de extremo a extremo",
      moldOnestopText:
        "Concepto \u2192 3D \u2192 acero \u2192 prueba \u2192 producción — plazos cortos y confidencialidad para marcas globales de calzado.",
      surfaceLede:
        "Tratamiento superficial de componentes moldeados para calzado — teñido, transfer, spray y galvanizado con socios cualificados cerca de BRICK, coordinado con moldes e inyección internos.",
      surfaceGalleryTitle: "Acabado superficial",
      surfacePillar1Title: "Procesos",
      surfacePillar2Title: "Coordinación de programa",
      surfacePillar3Title: "Calidad y normas",
      surfaceOnestopTitle: "Acabado en su programa integral",
      surfaceOnestopText:
        "BRICK planifica piezas moldeadas, rutas de acabado y liberación en un solo programa — alineando color, textura y validación mecánica de T0 a producción en serie.",
      labLede:
        "Laboratorio interno para plásticos de calzado — dureza, humedad, hidrólisis, envejecimiento, abrasión, tracción y retención antes del envío.",
      labGalleryTitle: "Laboratorio",
      labCapTitle: "Capacidad de pruebas",
      sustainLede:
        "BRICK ofrece opciones de materiales biodegradables para calzado — RNEW PEBAX, BIO TPU y BIO TPR — con la misma validación de laboratorio y disciplina de planta que los grados convencionales.",
      sustainRecycleTitle: "Materiales reciclados",
      sustainRecycleText:
        "Según la presentación de BRICK, trabajamos con <strong>resinas con contenido reciclado y de menor impacto</strong> cuando el programa de marca lo requiere — incluyendo <strong>TPU reciclado</strong> y rutas renovables/recicladas como <strong>RNEW PEBAX</strong>. Cada lote pasa las mismas pruebas de laboratorio (dureza, humedad, hidrólisis, envejecimiento, densidad, abrasión, tracción, retención) antes de producción.",
      sustainBioTitle: "Materiales biodegradables",
      sustainBioText:
        "<strong>RNEW PEBAX</strong>, <strong>BIO TPU</strong> y <strong>BIO TPR</strong> están disponibles para suelas, placas e insertos técnicos cuando su especificación y validación lo permitan.",
      sustainOpsTitle: "Operaciones y circularidad",
      sustainOps1: "Chatarra segregada por familia de resina para socios de reciclaje cualificados",
      sustainOps2: "Mantenimiento preventivo de moldes para reducir desperdicio no planificado",
      sustainOps3: "Monitoreo energético en celdas de inyección — kWh por pieza buena",
      customersTitle: "Socios globales",
      customersLede:
        "BRICK suministra componentes plásticos de alto rendimiento a marcas globales de calzado, deporte y outdoor.",
      customersGridLabel: "Logotipos de marcas",
    },
    hi: {
      brand: "BRICK Co., Ltd.",
      brandShort: "BRICK CO.,LTD",
      tagline: "BRICK (वियतनाम) · फुटवियर प्लास्टिक और एक-स्टॉप निर्माण",
      navHome: "होम",
      navAbout: "हमारे बारे में",
      navCustomers: "ग्राहक",
      navServices: "सेवाएँ",
      navRd: "अनुसंधान",
      navMold: "मोल्ड",
      navInjection: "इंजेक्शन",
      navSurface: "सतह उपचार",
      navHeel: "हील काउंटर",
      navSustain: "सततता",
      navContact: "संपर्क",
      navBlog: "सामग्री",
      navJobs: "करियर",
      langLabel: "भाषा",
      ctaPrimary: "प्रोजेक्ट शुरू करें",
      ctaSecondary: "हमारे बारे में",
      footerExplore: "एक्सप्लोर",
      footerServices: "सेवाएँ",
      footerLegal: "कानूनी",
      footerAbout: "परिचय",
      footerContact: "संपर्क",
      footerPrivacy: "गोपनीयता",
      footerCompliance: "अनुपालन",
      footerSite: "साइट सूचना",
      footerRights: "सर्वाधिकार सुरक्षित।",
      skipMain: "मुख्य सामग्री पर जाएँ",
      navMenu: "मेनू खोलें",
      aboutTitle: "कंपनी",
      aboutLede:
        "BRICK वियतनाम में वैश्विक ब्रांडों के लिए फुटवियर प्लास्टिक साझीदार है — मोल्ड निर्माण, इंजेक्शन और सतह फिनिशिंग से।",
      pillar1Title: "उपकरण आधुनिकीकरण",
      pillar1Text:
        "110 इंजेक्शन मशीन इकाइयाँ बड़े पैमाने पर उत्पादन के लिए, मिक्स/मैच कलर कक्ष, गोदाम और लैब (कठोरता, नमी, हाइड्रोलिसिस, उम्र बढ़ना, घनत्व, घर्षण, तन्य, प्रतिधारण)।",
      pillar2Title: "उत्पादन विशेषज्ञता",
      pillar2Text:
        "प्रत्येक चरण — टूलिंग, रंग, इंजेक्शन, QA, फिनिश — दस्तावेज़ी प्रक्रिया नियंत्रण और वैश्विक भागीदार अनुशासन के साथ।",
      pillar3Title: "उत्पाद परिष्करण",
      pillar3Text:
        "गुणवत्ता में कोई समझौता नहीं: सटीक सहनशीलता, स्थिर कैविटी, सतह मानक और ब्रांड चेकलिस्ट के अनुरूप सत्यापन।",
      onestopTitle: "एक-स्टॉप सेवा",
      onestopLead:
        "CAD और 3D प्रोटोटाइप से मोल्ड और मास उत्पादन तक — BRICK में पूर्ण इन-हाउस, स्थिर गुणवत्ता और गोपनीयता के लिए।",
      onestopBody:
        "PEBAX, TPU, NYLON, PP, TPR और BIO लाइनों में एकीकृत समाधान; निकट फिनिशिंग भागीदार (डाईंग, कोल्ड ट्रांसफर, स्प्रे, वॉटर ट्रांसफर, इलेक्ट्रोप्लेटिंग)।",
      aboutCustomers: "वैश्विक भागीदार",
      aboutCustomersText:
        "Under Armour, adidas, Mizuno, New Balance, CCM, Danner, Reebok, Solid Gear, Caravan, ASICS, IDA, TravisMathew — वैश्विक भागीदार।",
      aboutCapacity: "क्षमता रोडमैप",
      aboutCapacityText:
        "वर्तमान कार्यक्रम स्थापित आधार पर; विकास लक्ष्य 3.5M जोड़ी/माह। नमूना ~3–5 दिन (≈100 जोड़ी); मास 21–30 दिन मात्रा अनुसार।",
      moldLede: "इन-हाउस मोल्ड शॉप — CAD से मशीनिंग, EDM और रखरखाव एक छत के नीचे।",
      moldPillar1Title: "डिज़ाइन और इंजीनियरिंग",
      moldPillar1Text:
        "AutoCAD और Rhinoceros 3D; DFM, कैविटी संतुलन, वेंटिंग और कूलिंग — PEBAX, TPU, NYLON, PP, TPR के लिए।",
      moldPillar2Title: "टूलरूम उपकरण",
      moldPillar2Text:
        "3D प्रिंटर और स्कैनर; मिरर EDM और मशीनिंग; स्पॉटिंग, टेक्सचर और पॉलिश आपके ब्रीफ के अनुसार।",
      moldPillar3Title: "जीवनचक्र और उत्पादन लिंक",
      moldPillar3Text:
        "अपना मोल्ड शॉप; T0 आयाम, निवारक रखरखाव; साइट पर 110 इंजेक्शन इकाइयों से सीधा हैंडऑफ।",
      moldOnestopTitle: "एंड-टू-एंड टूलिंग",
      moldOnestopText:
        "अवधारणा \u2192 3D \u2192 स्टील \u2192 ट्रायआउट \u2192 उत्पादन — वैश्विक फुटवियर ब्रांडों के लिए तेज़ समयसीमा और गोपनीयता।",
      surfaceLede:
        "फुटवियर मोल्डेड पार्ट्स के लिए सतह उपचार — BRICK के पास योग्य पार्टनर्स के माध्यम से डाईिंग, ट्रांसफर, स्प्रे और प्लेटिंग, इन-हाउस टूलिंग और इंजेक्शन के साथ समन्वित।",
      surfaceGalleryTitle: "सतह फिनिशिंग",
      surfacePillar1Title: "प्रक्रियाएँ",
      surfacePillar2Title: "प्रोग्राम समन्वय",
      surfacePillar3Title: "गुणवत्ता और मानक",
      surfaceOnestopTitle: "आपके वन-स्टॉप प्रोग्राम में फिनिशिंग",
      surfaceOnestopText:
        "BRICK एक प्रोग्राम में मोल्डेड पार्ट्स, फिनिशिंग रूट और रिलीज़ शेड्यूल करता है — T0 से मास तक रंग, टेक्सचर और मैकेनिकल वैलिडेशन संरेखित रखता है।",
      labLede:
        "फुटवियर प्लास्टिक के लिए इन-हाउस लैब — शिपमेंट से पहले कठोरता, नमी, जल अपघटन, उम्र बढ़ना, घर्षण, तन्य और प्रतिधारण परीक्षण।",
      labGalleryTitle: "प्रयोगशाला",
      labCapTitle: "परीक्षण क्षमता",
      sustainLede:
        "BRICK जूते के लिए बायोडिग्रेडेबल सामग्री विकल्प प्रदान करता है — RNEW PEBAX, BIO TPU और BIO TPR — पारंपरिक ग्रेड जैसी ही लैब मान्यता और शॉप-फ्लोर अनुशासन के साथ।",
      sustainRecycleTitle: "रीसाइक्ल सामग्री",
      sustainRecycleText:
        "BRICK प्रस्तुति के अनुसार, हम <strong>रीसाइक्ल सामग्री और कम-प्रभाव रेजिन</strong> पर काम करते हैं जब ब्रांड कार्यक्रम चाहते हैं — <strong>रीसाइक्ल TPU</strong> और <strong>RNEW PEBAX</strong> जैसे नवीकरणीय/रीसाइक्ल फीडस्टॉक सहित। प्रत्येक लॉट उत्पादन से पहले समान लैब जांच से गुजरता है।",
      sustainBioTitle: "बायोडिग्रेडेबल सामग्री",
      sustainBioText:
        "<strong>RNEW PEBAX</strong>, <strong>BIO TPU</strong> और <strong>BIO TPR</strong> आउटसोल, प्लेट और तकनीकी इन्सर्ट के लिए उपलब्ध हैं जब आपकी विशिष्टता और मान्यता अनुमति दे।",
      sustainOpsTitle: "संचालन और परिपत्रता",
      sustainOps1: "योग्य रीसाइक्लिंग भागीदारों के लिए रेजिन परिवार के अनुसार अलग स्क्रैप",
      sustainOps2: "अनियोजित अपशिष्ट कम करने के लिए निवारक मोल्ड रखरखाव",
      sustainOps3: "इंजेक्शन सेल पर ऊर्जा निगरानी — प्रति अच्छा पार्ट kWh",
      customersTitle: "वैश्विक भागीदार",
      customersLede:
        "BRICK वैश्विक फुटवियर, खेल और आउटडोर ब्रांडों को उच्च-प्रदर्शन प्लास्टिक घटक आपूर्ति करता है।",
      customersGridLabel: "ब्रांड लोगो",
    },
    ar: {
      brand: "BRICK Co., Ltd.",
      brandShort: "BRICK CO.,LTD",
      tagline: "BRICK (فيتنام) · بلاستيك الأحذية والتصنيع المتكامل",
      navHome: "الرئيسية",
      navAbout: "من نحن",
      navCustomers: "العملاء",
      navServices: "الخدمات",
      navRd: "البحث",
      navMold: "القوالب",
      navInjection: "الحقن",
      navSurface: "معالجة السطح",
      navHeel: "دعامة الكعب",
      navSustain: "الاستدامة",
      navContact: "اتصل",
      navBlog: "المحتوى",
      navJobs: "وظائف",
      langLabel: "اللغة",
      ctaPrimary: "ابدأ مشروعك",
      ctaSecondary: "من نحن",
      footerExplore: "استكشف",
      footerServices: "الخدمات",
      footerLegal: "قانوني",
      footerAbout: "من نحن",
      footerContact: "اتصل",
      footerPrivacy: "الخصوصية",
      footerCompliance: "الامتثال",
      footerSite: "إشعار الموقع",
      footerRights: "جميع الحقوق محفوظة.",
      skipMain: "انتقل إلى المحتوى",
      navMenu: "فتح القائمة",
      aboutTitle: "الشركة",
      aboutLede:
        "BRICK شريك فيتنامي لبلاستيك الأحذية للعلامات العالمية — من تصنيع القوالب والحقن والتشطيب السطحي.",
      pillar1Title: "تحديث المعدات",
      pillar1Text:
        "110 وحدة حقن في المصنع لدعم الإنتاج الضخم، غرف خلط ومطابقة ألوان، مستودعات ومختبر (صلابة، رطوبة، تحلل مائي، شيخوخة، كثافة، احتكاك، شد، احتفاظ).",
      pillar2Title: "تخصص الإنتاج",
      pillar2Text:
        "كل مرحلة — أدوات، لون، حقن، جودة، تشطيب — بتحكم موثّق وانضباط شريك عالمي.",
      pillar3Title: "إتقان المنتج",
      pillar3Text:
        "لا مساومة على الجودة: تفاوتات دقيقة، تجاويف مستقرة، معايير سطحية ودورات تحقق وفق قائمة علامتكم.",
      onestopTitle: "خدمة متكاملة",
      onestopLead:
        "من CAD والنماذج ثلاثية الأبعاد إلى صناعة القالب والإنتاج الكمي — داخل BRICK لجودة مستقرة وسرعة وسرية.",
      onestopBody:
        "حلول متكاملة في PEBAX وTPU وNYLON وPP وTPR وخطوط BIO، مع شركاء تشطيب قريبين (صباغة، نقل بارد، رش، نقل مائي، طلاء).",
      aboutCustomers: "شركاء عالميون",
      aboutCustomersText:
        "Under Armour وadidas وMizuno وNew Balance وCCM وDanner وReebok وSolid Gear وCaravan وASICS وIDA وTravisMathew — شركاء عالميون.",
      aboutCapacity: "خارطة القدرة",
      aboutCapacityText:
        "البرامج الحالية على الأساس المثبت؛ هدف التطوير نحو 3.5 مليون زوج/شهر. عينات ~3–5 أيام (≈100 زوج)； الكمي 21–30 يومًا حسب الحجم.",
      moldLede: "ورشة قوالب داخلية — من CAD إلى التشغيل والEDM والصيانة تحت سقف واحد.",
      moldPillar1Title: "التصميم والهندسة",
      moldPillar1Text:
        "AutoCAD وRhinoceros 3D؛ مراجعات DFM وتوازن التجاويف والتهوية والتبريد لـ PEBAX وTPU وNYLON وPP وTPR.",
      moldPillar2Title: "معدات الورشة",
      moldPillar2Text:
        "طابعة وماسح 3D؛ EDM مرآوي وتشغيل؛ مطابقة ونسيج ولمعة حسب موجزكم.",
      moldPillar3Title: "دورة الحياة والإنتاج",
      moldPillar3Text:
        "ورشة قوالب مملوكة؛ أبعاد T0 وصيانة وقائية وتسليم مباشر إلى 110 وحدة حقن في المصنع.",
      moldOnestopTitle: "أدوات من البداية للنهاية",
      moldOnestopText:
        "فكرة \u2192 طباعة/مسح 3D \u2192 فولاذ \u2192 تجربة \u2192 إنتاج — مواعيد قصيرة وسرية لعلامات الأحذية العالمية.",
      surfaceLede:
        "معالجة سطحية لمكونات الأحذية المحقونة — صباغة ونقل و رش وطلاء عبر شركاء مؤهلين قرب BRICK، منسقة مع القوالب والحقن الداخليين.",
      surfaceGalleryTitle: "تشطيب السطح",
      surfacePillar1Title: "العمليات",
      surfacePillar2Title: "تنسيق البرنامج",
      surfacePillar3Title: "الجودة والمعايير",
      surfaceOnestopTitle: "التشطيب ضمن برنامجكم الشامل",
      surfaceOnestopText:
        "تنسق BRICK القطع المحقونة ومسارات التشطيب ومواعيد الإفراج في برنامج واحد — لمواءمة اللون والملمس والتحقق الميكانيكي من T0 إلى الإنتاج الكمي.",
      labLede:
        "مختبر داخلي لبلاستيك الأحذية — اختبارات الصلابة والرطوبة والتحلل المائي والشيخوخة والتآكل والشد والاحتفاظ قبل الشحن.",
      labGalleryTitle: "المختبر",
      labCapTitle: "قدرة الاختبار",
      sustainLede:
        "تقدم BRICK خيارات مواد قابلة للتحلل الحيوي للأحذية — RNEW PEBAX وBIO TPU وBIO TPR — بنفس تحقق المختبر وانضباط المصنع للدرجات التقليدية.",
      sustainRecycleTitle: "مواد معاد تدويرها",
      sustainRecycleText:
        "وفق عرض BRICK، نعمل مع <strong>راتينات بمحتوى معاد التدوير وأقل تأثير</strong> عندما يتطلب برنامج العلامة ذلك — بما في ذلك <strong>TPU معاد التدوير</strong> ومسارات متجددة/معاد تدويرها مثل <strong>RNEW PEBAX</strong>. تمر كل دفعة بنفس فحوصات المختبر قبل الإنتاج.",
      sustainBioTitle: "مواد قابلة للتحلل الحيوي",
      sustainBioText:
        "<strong>RNEW PEBAX</strong> و<strong>BIO TPU</strong> و<strong>BIO TPR</strong> متاحة للنعل الخارجي والألواح والإدراجات التقنية عندما تسمح المواصفات والتحقق.",
      sustainOpsTitle: "التشغيل والدائرية",
      sustainOps1: "فصل الخردة حسب عائلة الراتين لشركاء إعادة تدوير مؤهلين",
      sustainOps2: "صيانة وقائية للقوالب لتقليل الهدر غير المخطط",
      sustainOps3: "مراقبة الطاقة على خلايا الحقن — kWh لكل قطعة جيدة",
      customersTitle: "شركاء عالميون",
      customersLede:
        "يوفر BRICK مكونات بلاستيكية عالية الأداء لعلامات الأحذية والرياضة والأنشطة الخارجية الرائدة عالميًا.",
      customersGridLabel: "شعارات العلامات التجارية",
    },
  };

  function getLang() {
    var stored = localStorage.getItem("moldvn-lang") || "en";
    return STRINGS[stored] ? stored : "en";
  }

  function htmlLang(code) {
    if (code === "zh-CN") return "zh-Hans";
    if (code === "zh-TW") return "zh-Hant";
    if (code === "ar") return "ar";
    return code;
  }

  function applyDataLang(lang) {
    document.querySelectorAll("[data-lang]").forEach(function (el) {
      el.hidden = true;
    });
    var seen = new WeakSet();
    document.querySelectorAll("[data-lang]").forEach(function (el) {
      if (seen.has(el)) return;
      var parent = el.parentElement;
      if (!parent) return;
      var siblings = Array.prototype.filter.call(parent.children, function (c) {
        return c.hasAttribute("data-lang");
      });
      siblings.forEach(function (s) {
        seen.add(s);
      });
      var active =
        siblings.find(function (s) {
          return s.getAttribute("data-lang") === lang;
        }) ||
        siblings.find(function (s) {
          return s.getAttribute("data-lang") === "en";
        }) ||
        siblings[0];
      if (active) active.hidden = false;
    });
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }

  function setLang(lang) {
    if (!STRINGS[lang]) lang = "en";
    localStorage.setItem("moldvn-lang", lang);
    document.documentElement.lang = htmlLang(lang);
    document.documentElement.setAttribute("data-ui-lang", lang);
    if (window.MoldVN && window.MoldVN.mergePageCopy) {
      window.MoldVN.mergePageCopy();
    }
    if (window.MoldVN && window.MoldVN.mergeBullets) {
      window.MoldVN.mergeBullets();
    }
    apply(lang);
    applyDataLang(lang);
    if (window.MoldVN && window.MoldVN.syncLangButtons) {
      window.MoldVN.syncLangButtons();
    }
    document.dispatchEvent(new CustomEvent("moldvn:lang", { detail: { lang: lang } }));
  }

  function t(lang, key) {
    return (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.en[key] || key;
  }

  function apply(lang) {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = t(lang, key);
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        if (el.hasAttribute("data-i18n-placeholder")) {
          el.placeholder = val;
        } else {
          el.value = val;
        }
      } else {
        el.textContent = val;
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      el.placeholder = t(lang, key);
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      el.innerHTML = t(lang, key);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", t(lang, key));
    });
  }

  window.MoldVN = window.MoldVN || {};
  window.MoldVN.i18n = { LANGS: LANGS, STRINGS: STRINGS, getLang: getLang, setLang: setLang, t: t, apply: apply };
})();
