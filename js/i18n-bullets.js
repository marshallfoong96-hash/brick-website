(function () {
  var BULLETS = {
    en: {
      pillar1Text:
        "<li>86 horizontal and 24 vertical injection machines</li><li>Dedicated mixing and match-color rooms</li><li>Product and mold warehouses</li><li>Lab: hardness, moisture, hydrolysis, aging, density, abrasion, tensile, retention</li>",
      pillar2Text:
        "<li>Tooling through finishing, coordinated end-to-end</li><li>Documented process control at every stage</li><li>Global partner discipline on programs</li>",
      pillar3Text:
        "<li>Tight tolerances and stable cavitation</li><li>Aesthetic surface standards</li><li>Validation aligned to brand checklists</li>",
      onestopLead:
        "<li>CAD design and 3D prototyping in-house</li><li>Mold making and mass production on site</li><li>Stable quality, faster iteration, confidential programs</li>",
      onestopBody:
        "<li>PEBAX, TPU, NYLON, PP, TPR, and BIO-friendly lines</li><li>Finishing partners nearby: dyeing, cold transfer, spray, water transfer, electroplating</li><li>Integrated solutions beyond parts or molds alone</li>",
      aboutOnestopText:
        "<li>CAD design and 3D prototyping in-house</li><li>Mold making and mass production on site</li><li>Stable quality, faster iteration, confidential programs</li><li>PEBAX, TPU, NYLON, PP, TPR, and BIO-friendly lines</li><li>Finishing partners nearby: dyeing, cold transfer, spray, water transfer, electroplating</li><li>Integrated solutions beyond parts or molds alone</li>",
      aboutCustomersText:
        "<li>Under Armour, adidas, Mizuno, New Balance, CCM</li><li>Danner, Reebok, Solid Gear, Caravan, ASICS</li><li>IDA, TravisMathew — global partners</li>",
      aboutCapacityText:
        "<li>Installed injection base for current programs</li><li>Roadmap toward 3.5M pairs/month</li><li>Samples: about 3–5 days (≈100 pairs)</li><li>Mass production: commonly 21–30 days by quantity</li>",
      moldPillar1Text:
        "<li>AutoCAD and Rhinoceros 3D for part and mold design</li><li>DFM reviews, cavitation balance, venting, and cooling layouts</li><li>Tuned for PEBAX, TPU, NYLON, PP, and TPR</li>",
      moldPillar2Text:
        "<li>3D printer and 3D scanner for rapid iterations</li><li>Mirror EDM and machining for cavities and inserts</li><li>Spotting, texture, and polish to your aesthetic brief</li>",
      moldPillar3Text:
        "<li>In-house mold shop; open injection molds as needed</li><li>T0 baseline dimensions and preventive maintenance</li><li>Direct handoff to injection production area</li>",
      moldOnestopText:
        "<li>Concept \u2192 3D print/scan \u2192 steel build \u2192 tryout \u2192 production</li><li>AutoCAD · Rhinoceros 3D · 3D printer · 3D scanner</li><li>Mirror EDM · machining · mold warehouse</li><li>Confidential programs and short timelines for global footwear brands</li>",
      surfacePillar1Text:
        "<li>Dyeing and color matching for TPU, PEBAX, NYLON, PP, and TPR components</li><li>Cold transfer and water-transfer graphics</li><li>Spray finishes and electroplating for metallic or high-gloss looks</li>",
      surfacePillar2Text:
        "<li>Single program owner across mold, injection, and finishing routes</li><li>Aligned color panels, texture references, and ship windows</li><li>Parts staged from BRICK warehouse to finishing partners nearby</li>",
      surfacePillar3Text:
        "<li>Appearance standards agreed before PP</li><li>Brand RSL and restricted-substance alignment</li><li>Pre-shipment checks coordinated with lab testing</li>",
      surfaceOnestopText:
        "<li>Mold and inject at BRICK — finish through qualified partners minutes away</li><li>One timeline from T0 samples through mass production</li><li>Ideal for outsoles, plates, midsole inserts, and technical components</li>",
      sustainRecycleText:
        "<li>Recycled-content and lower-impact resins when brand programs require</li><li>Recycled TPU and feedstock such as <strong>RNEW PEBAX</strong></li><li>Same lab checks before release: hardness, moisture, hydrolysis, aging, density, abrasion, tensile, retention</li>",
      sustainBioText:
        "<li><strong>RNEW PEBAX</strong>, <strong>BIO TPU</strong>, and <strong>BIO TPR</strong> for outsoles, plates, and technical inserts</li><li>Matched to color, flex, and durability targets</li><li>When your specification and validation path allow</li>",
      homeC1Text:
        "<li>110 injection machine units on site to support mass production</li><li>Short lead times — samples about 3–5 days (≈100 pairs); mass commonly 21–30 days</li>",
      homeC3Text:
        "<li>Dyeing, cold transfer, spray, water transfer, electroplating</li><li>Coordinated with mold and injection on the same program</li>",
      homeC4Text:
        "<li>Hardness, moisture, hydrolysis, aging, density, abrasion, tensile, retention</li><li>Dedicated in-house lab before release</li>",
      homeC2Text:
        "<li>In-house mold shop — 2D and 3D team</li><li>Rapid prototype with quick turnaround</li>",
      homeWhyKeyList:
        "<li>One-stop production — tooling through finishing, coordinated end-to-end</li><li>Competitive sample and mass lead times</li>",
      homeWhyList: "<li>Trusted by global brands</li>",
      rdP1:
        "<li>Structured reviews with product and sourcing teams</li><li>Decisions captured in a revision-controlled checklist</li>",
      rdP2:
        "<li>Printed patterns, soft tools, and bridge molds</li><li>Validate feel, acoustic signature (where relevant), and assembly before steel</li>",
      heelTestP:
        "<li>Align to your brand RSL before PP approval</li><li>Internal mechanical benchmarks on program</li>",
    },
    vi: {
      pillar1Text:
        "<li>86 máy ép ngang và 24 máy ép đứng</li><li>Phòng phối màu và so màu riêng</li><li>Kho thành phẩm và kho khuôn</li><li>Lab: độ cứng, ẩm, thủy phân, lão hóa, mật độ, mài mòn, kéo, giữ lực</li>",
      pillar2Text:
        "<li>Trọn gói từ khuôn đến hoàn thiện</li><li>Kiểm soát quy trình có tài liệu từng công đoạn</li><li>Kỷ luật đối tác toàn cầu trên chương trình</li>",
      pillar3Text:
        "<li>Dung sai chặt và ổn định số hốc</li><li>Tiêu chuẩn bề mặt thẩm mỹ</li><li>Validation theo checklist thương hiệu</li>",
      onestopLead:
        "<li>Thiết kế CAD và nguyên mẫu 3D nội bộ</li><li>Làm khuôn và sản xuất hàng loạt tại chỗ</li><li>Chất lượng ổn định, vòng lặp nhanh, bảo mật chương trình</li>",
      onestopBody:
        "<li>PEBAX, TPU, NYLON, PP, TPR và dòng BIO</li><li>Đối tác hoàn thiện gần nhà máy: nhuộm, in lạnh, phun, in nước, mạ</li><li>Giải pháp tích hợp vượt linh kiện hoặc khuôn đơn lẻ</li>",
      aboutOnestopText:
        "<li>Thiết kế CAD và nguyên mẫu 3D nội bộ</li><li>Làm khuôn và sản xuất hàng loạt tại chỗ</li><li>Chất lượng ổn định, vòng lặp nhanh, bảo mật chương trình</li><li>PEBAX, TPU, NYLON, PP, TPR và dòng BIO</li><li>Đối tác hoàn thiện gần nhà máy: nhuộm, in lạnh, phun, in nước, mạ</li><li>Giải pháp tích hợp vượt linh kiện hoặc khuôn đơn lẻ</li>",
      aboutCustomersText:
        "<li>Under Armour, adidas, Mizuno, New Balance, CCM</li><li>Danner, Reebok, Solid Gear, Caravan, ASICS</li><li>IDA, TravisMathew — đối tác toàn cầu</li>",
      aboutCapacityText:
        "<li>Năng lực ép nhựa hiện tại cho chương trình đang chạy</li><li>Lộ trình hướng 3,5 triệu đôi/tháng</li><li>Mẫu: khoảng 3–5 ngày (≈100 đôi)</li><li>Hàng loạt: thường 21–30 ngày tùy số lượng</li>",
      moldPillar1Text:
        "<li>AutoCAD và Rhinoceros 3D cho thiết kế chi tiết và khuôn</li><li>Rà soát DFM, cân bằng hốc, thoát khí và làm mát</li><li>Tối ưu cho PEBAX, TPU, NYLON, PP, TPR</li>",
      moldPillar2Text:
        "<li>Máy in 3D và scan 3D cho vòng lặp nhanh</li><li>EDM gương và gia công hốc/insert</li><li>So khuôn, vân và đánh bóng theo yêu cầu thẩm mỹ</li>",
      moldPillar3Text:
        "<li>Xưởng khuôn nội bộ; chủ động mở khuôn ép khi cần</li><li>Kích thước chuẩn T0 và bảo trì phòng ngừa</li><li>Bàn giao trực tiếp sang khu vực sản xuất ép nhựa</li>",
      moldOnestopText:
        "<li>Ý tưởng \u2192 in/scan 3D \u2192 gia công thép \u2192 thử khuôn \u2192 sản xuất</li><li>AutoCAD · Rhinoceros 3D · in 3D · scan 3D</li><li>EDM gương · gia công · kho khuôn</li><li>Bảo mật chương trình và rút ngắn tiến độ cho thương hiệu giày toàn cầu</li>",
      surfacePillar1Text:
        "<li>Nhuộm và so màu cho chi tiết TPU, PEBAX, NYLON, PP, TPR</li><li>In lạnh và in nước (water transfer)</li><li>Phun bóng và mạ — metallic hoặc bóng cao</li>",
      surfacePillar2Text:
        "<li>Một đầu mối chương trình cho khuôn, ép và hoàn thiện</li><li>Đồng bộ bảng màu, vân tham chiếu và cửa sổ giao hàng</li><li>Chi tiết xuất từ kho BRICK sang đối tác hoàn thiện gần nhà máy</li>",
      surfacePillar3Text:
        "<li>Tiêu chuẩn ngoại quan thống nhất trước PP</li><li>Căn chỉnh RSL và hạn chế hóa chất theo thương hiệu</li><li>Kiểm tra trước xuất phối hợp với lab</li>",
      surfaceOnestopText:
        "<li>Làm khuôn và ép tại BRICK — hoàn thiện qua đối tác đủ năng lực gần nhà máy</li><li>Một tiến độ từ mẫu T0 đến hàng loạt</li><li>Phù hợp đế, plate, lót giữa và chi tiết kỹ thuật</li>",
      sustainRecycleText:
        "<li>Hạt tái chế và resin ít tác động khi thương hiệu yêu cầu</li><li>TPU tái chế và nguồn như <strong>RNEW PEBAX</strong></li><li>Cùng bộ thử lab trước khi xuất xưởng</li>",
      sustainBioText:
        "<li><strong>RNEW PEBAX</strong>, <strong>BIO TPU</strong> và <strong>BIO TPR</strong> cho đế, plate và insert kỹ thuật</li><li>Đạt mục tiêu màu, uốn và độ bền</li><li>Khi quy trình validation của bạn cho phép</li>",
      homeC1Text:
        "<li>110 máy ép nhựa hỗ trợ sản xuất hàng loạt</li><li>Mẫu khoảng 3–5 ngày (≈100 đôi); hàng loạt thường 21–30 ngày</li>",
      homeC3Text:
        "<li>Nhuộm, in lạnh, phun, in nước, mạ</li><li>Phối hợp cùng khuôn và ép nhựa trong một chương trình</li>",
      homeC4Text:
        "<li>Độ cứng, ẩm, thủy phân, lão hóa, mật độ, mài mòn, kéo, giữ lực</li><li>Phòng lab nội bộ trước khi xuất xưởng</li>",
      homeC2Text:
        "<li>Xưởng khuôn nội bộ — đội 2D và 3D</li><li>Nguyên mẫu nhanh, tiến độ gọn</li><li>Bàn giao trực tiếp sang khu vực sản xuất ép nhựa</li>",
      homeWhyKeyList:
        "<li>Sản xuất trọn gói — từ khuôn đến hoàn thiện, phối hợp trọn chuỗi</li><li>Lead time cạnh tranh cho mẫu và hàng loạt</li>",
      homeWhyList: "<li>Được tin cậy bởi thương hiệu toàn cầu</li>",
      rdP1:
        "<li>Họp có cấu trúc với nhóm sản phẩm và mua hàng</li><li>Quyết định lưu trong checklist có kiểm soát phiên bản</li>",
      rdP2:
        "<li>Mẫu in, khuôn mềm, khuôn cầu</li><li>Kiểm tra cảm ứng, âm (khi cần), lắp ráp trước thép</li>",
      heelTestP:
        "<li>Căn chỉnh RSL thương hiệu trước phê duyệt PP</li><li>Benchmark cơ học nội bộ theo chương trình</li>",
    },
    "zh-CN": {
      pillar1Text:
        "<li>86 台卧式与 24 台立式注塑机</li><li>专用配色与对色室</li><li>成品仓与模具仓</li><li>实验室：硬度、含水、水解、老化、密度、耐磨、拉伸、保持力</li>",
      pillar2Text:
        "<li>自模具至表面加工之一站式整合</li><li>各工序纳入文件化制程管控</li><li>遵循全球合作伙伴之质量与合规准则</li>",
      pillar3Text:
        "<li>严格公差与稳定型腔</li><li>外观表面标准</li><li>验证周期对齐品牌清单</li>",
      onestopLead:
        "<li>厂内 CAD 设计与 3D 原型制作</li><li>模具制造与量产</li><li>制程稳定、开发周期可控并落实专案保密</li>",
      onestopBody:
        "<li>PEBAX、TPU、NYLON、PP、TPR 及生物基材料路线</li><li>厂区周边表面加工协力资源：染色、冷转印、喷涂、水转印、电镀</li><li>提供超越单件零件或模具之整合制造方案</li>",
      aboutOnestopText:
        "<li>厂内 CAD 设计与 3D 原型制作</li><li>模具制造与量产</li><li>制程稳定、开发周期可控并落实专案保密</li><li>PEBAX、TPU、NYLON、PP、TPR 及生物基材料路线</li><li>厂区周边表面加工协力资源：染色、冷转印、喷涂、水转印、电镀</li><li>提供超越单件零件或模具之整合制造方案</li>",
      aboutCustomersText:
        "<li>Under Armour、adidas、Mizuno、New Balance、CCM</li><li>Danner、Reebok、Solid Gear、Caravan、ASICS</li><li>IDA、TravisMathew — 全球合作伙伴</li>",
      aboutCapacityText:
        "<li>现有注塑产能服务在产项目</li><li>路线图目标 350 万双/月</li><li>样品约 3–5 天（约 100 双）</li><li>量产通常 21–30 天（视数量）</li>",
      moldPillar1Text:
        "<li>AutoCAD 与 Rhinoceros 3D 零件及模具设计</li><li>DFM 评审、型腔平衡、排气与冷却布局</li><li>适配 PEBAX、TPU、NYLON、PP、TPR</li>",
      moldPillar2Text:
        "<li>3D 打印与 3D 扫描快速迭代</li><li>镜面电火花与机加工型腔/镶件</li><li>合模、咬花与抛光按外观要求</li>",
      moldPillar3Text:
        "<li>自有模具厂，可按需开注塑模</li><li>T0 基准尺寸与预防性维护</li><li>直接衔接注塑生产区域</li>",
      moldOnestopText:
        "<li>概念 \u2192 3D 打印/扫描 \u2192 钢材加工 \u2192 试模 \u2192 量产</li><li>AutoCAD · Rhinoceros 3D · 3D 打印/扫描</li><li>镜面电火花 · 机加工 · 模具仓库</li><li>保护项目机密并缩短全球鞋类品牌交期</li>",
      surfacePillar1Text:
        "<li>TPU、PEBAX、NYLON、PP、TPR 件染色与对色</li><li>冷转印与水转印图案</li><li>喷涂与电镀（金属感或高光泽）</li>",
      surfacePillar2Text:
        "<li>模具、注塑与表面加工同一项目负责人</li><li>色板、纹理参考与出货窗口对齐</li><li>零件从 BRICK 仓库发至附近外协</li>",
      surfacePillar3Text:
        "<li>PP 前确认外观标准</li><li>对齐品牌 RSL 与限用物质</li><li>出货前检验与实验室检测协同</li>",
      surfaceOnestopText:
        "<li>BRICK 注塑 — 附近合格外协完成外加工</li><li>T0 样品到量产一条时间线</li><li>适用于大底、支撑片、中底嵌件及技术件</li>",
      sustainRecycleText:
        "<li>品牌项目需要时使用 <strong>含回收及低影响树脂</strong></li><li>含 <strong>回收 TPU</strong> 及 <strong>RNEW PEBAX</strong> 等原料</li><li>投产前须通过相同实验室检测</li>",
      sustainBioText:
        "<li><strong>RNEW PEBAX</strong>、<strong>BIO TPU</strong> 与 <strong>BIO TPR</strong> 用于大底、支撑片及技术嵌件</li><li>满足颜色、弯折与耐久目标</li><li>在规格与验证流程允许时提供</li>",
      homeC1Text:
        "<li>110 台注塑机支撑量产</li><li>样品约 3–5 天（约 100 双）；量产通常 21–30 天</li>",
      homeC3Text:
        "<li>外协表面加工：染色、冷转印、喷涂、水转印、电镀</li><li>与模具、注塑于同一专案内统筹安排</li>",
      homeC4Text:
        "<li>硬度、含水、水解、老化黄变、密度、耐磨、拉伸、保持力</li><li>出厂前厂内实验室检测</li>",
      homeC2Text:
        "<li>本厂模具车间，配置 2D／3D 设计团队</li><li>可支援快速打样并压缩开发周期</li><li>与注塑量产区域直接衔接</li>",
      homeWhyKeyList:
        "<li>自模具至表面加工之全流程制程整合</li><li>样品与量产交期具备市场竞争优势</li>",
      homeWhyList: "<li>已与多家国际鞋类品牌建立长期合作关系</li>",
      rdP1: "<li>与产品、采购团队结构化评审</li><li>决策记录在受控清单中</li>",
      rdP2: "<li>打印样、软模与过渡钢模</li><li>钢材前验证手感、声学（如需要）与装配</li>",
      heelTestP: "<li>PP 批准前对齐品牌 RSL</li><li>按项目执行内部力学基准</li>",
    },
  };

  BULLETS["zh-TW"] = Object.assign({}, BULLETS["zh-CN"], {
    pillar2Text:
      "<li>自模具至表面加工之一站式整合</li><li>各工序納入文件化製程管控</li><li>遵循全球合作夥伴之品質與合規準則</li>",
    onestopLead:
      "<li>廠內 CAD 設計與 3D 原型製作</li><li>模具製造與量產</li><li>製程穩定、開發週期可控並落實專案保密</li>",
    onestopBody:
      "<li>PEBAX、TPU、NYLON、PP、TPR 及生質材料路線</li><li>廠區周邊表面加工協力資源：染色、冷轉印、噴塗、水轉印、電鍍</li><li>提供超越單件零件或模具之整合製造方案</li>",
    aboutOnestopText:
      "<li>廠內 CAD 設計與 3D 原型製作</li><li>模具製造與量產</li><li>製程穩定、開發週期可控並落實專案保密</li><li>PEBAX、TPU、NYLON、PP、TPR 及生質材料路線</li><li>廠區周邊表面加工協力資源：染色、冷轉印、噴塗、水轉印、電鍍</li><li>提供超越單件零件或模具之整合製造方案</li>",
    surfacePillar3Text:
      "<li>PP 前確認外觀標準</li><li>對齊品牌 RSL 與限用物質</li><li>出貨前檢驗與實驗室檢測協同</li>",
    homeWhyKeyList:
      "<li>自模具至表面加工之全流程製程整合</li><li>樣品與量產交期具市場競爭優勢</li>",
    homeWhyList: "<li>已與多家國際鞋類品牌建立長期合作關係</li>",
    homeC2Text:
      "<li>本廠模具車間，配置 2D／3D 設計團隊</li><li>可支援快速打樣並壓縮開發週期</li><li>與射出量產區域直接銜接</li>",
    homeC3Text:
      "<li>外協表面加工：染色、冷轉印、噴塗、水轉印、電鍍</li><li>與模具、射出於同一專案內統籌配置</li>",
    moldPillar1Text:
      "<li>AutoCAD 與 Rhinoceros 3D 零件及模具設計</li><li>DFM 評審、型腔平衡、排氣與冷卻佈局</li><li>適配 PEBAX、TPU、NYLON、PP、TPR</li>",
  });

  function extend(target, source) {
    Object.keys(source).forEach(function (k) {
      target[k] = source[k];
    });
  }

  function mergeBullets() {
    if (!window.MoldVN || !window.MoldVN.i18n || !window.MoldVN.i18n.STRINGS) return;
    var S = window.MoldVN.i18n.STRINGS;
    Object.keys(BULLETS).forEach(function (lang) {
      if (!S[lang]) S[lang] = {};
      extend(S[lang], BULLETS[lang]);
    });
    if (S["zh-TW"] && BULLETS["zh-CN"]) {
      extend(S["zh-TW"], BULLETS["zh-CN"]);
      if (BULLETS["zh-TW"]) extend(S["zh-TW"], BULLETS["zh-TW"]);
    }
    ["es", "hi", "ar"].forEach(function (lang) {
      if (!S[lang]) S[lang] = {};
      extend(S[lang], BULLETS.en);
    });
  }

  mergeBullets();
  document.addEventListener("DOMContentLoaded", mergeBullets);
  window.MoldVN = window.MoldVN || {};
  window.MoldVN.mergeBullets = mergeBullets;
})();
