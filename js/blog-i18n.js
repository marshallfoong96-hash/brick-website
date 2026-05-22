(function () {
  var COPY = {
    en: {
      blogLede: "Technical notes on mold design and TPU / PEBAX injection.",
      blogBack: "← All content",
      blogPost1Tag: "Injection · May 2026",
      blogPost1Title: "Runners and gates for TPU footwear parts",
      blogPost1Text:
        "Footwear elastomers almost always use cold runners — here is when edge, tunnel, or fan gates make sense.",
      blogPost1Body:
        "<p>Before you chase hold pressure, the runner and gate already decide how plastic fills the cavity, where weld lines show up, and how much you trim off. For TPU and PEBAX shoe parts, we look at the job first — where it bends, where it bonds to the upper, and which face the customer sees — then pick the gate.</p>" +
        "<h3>Cold runner (normal for shoe TPU)</h3>" +
        "<p>Shoe programs here run sprue-and-runner in the mold plate. That is the practical choice: lower mold cost, easier color changes, and a process window operators already know on soft elastomers.</p>" +
        "<ul><li>Works well for single-cavity tools, low cavity counts, and trial molds.</li><li>Long cycles? Watch for a cold plug at the gate — bump nozzle temperature a little or use a smaller submarine gate.</li><li>Keep runner length reasonable; soft TPU does not like sitting in a long, cold runner.</li></ul>" +
        "<h3>Gate styles we actually use</h3>" +
        "<ul><li><strong>Edge / tab gate</strong> — simple and cheap to cut; good for flat tabs and heel counters away from the flex line.</li><li><strong>Tunnel (submarine) gate</strong> — breaks off when the mold opens; keep it off peel zones and glue lines.</li><li><strong>Fan gate</strong> — spreads flow on wide, thin areas so you see less jetting and flow marks.</li></ul>" +
        "<p>Simple rule: gate into the thickest wall that is not a living hinge, and vent on the side that fills last. Mark the gate on the DFM before tryout so you are not moving steel every afternoon.</p>",
      blogRead1: "7 min",
      blogPost2Tag: "Materials · Apr 2026",
      blogPost2Title: "PEBAX vs RNEW PEBAX: processing and validation",
      blogPost2Text:
        "Same mold steel, different feedstock rules — drying, melt window, and lab sign-off before PP.",
      blogPost2Body:
        "<p>Conventional PEBAX® grades and Arkema RNEW™ PEBAX (renewable / recycled-content routes) share similar elasticity targets but are not drop-in on the machine without checks.</p>" +
        "<h3>What is different</h3>" +
        "<ul><li><strong>Feedstock</strong> — RNEW lines use partially bio-based or recycled-content polyamide elastomer building blocks; lot-to-lot melt index can be tighter — verify COA every shipment.</li><li><strong>Moisture sensitivity</strong> — both families need dry material; RNEW lots may need the upper end of the dryer spec on humid days.</li><li><strong>Color &amp; UV</strong> — some RNEW grades show slightly different yellowness index; set customer limits in the lab before aesthetic approval.</li></ul>" +
        "<h3>Shop-floor window (starting point — confirm with supplier TDS)</h3>" +
        "<ul><li>Dry: typically 4–6 h at 80–90 °C in a desiccant dryer; dew point &lt; −20 °C.</li><li>Melt: follow TDS barrel profile; avoid long residence — PEBAX can degrade if the screw idles hot.</li><li>Mold temp: often 40–60 °C for thin shells; higher if fill is short on deep ribs.</li></ul>" +
        "<h3>Lab gate before production</h3>" +
        "<p>At BRICK we run the same panel for conventional and RNEW lots: hardness, density, tensile / elongation, flex fatigue, hydrolysis (if program requires), and yellowing after heat aging. Swap resin only after the brand RSL and internal mechanical targets pass — not after a single good cavity.</p>",
      blogRead2: "8 min",
      blogPost3Tag: "Injection · Mar 2026",
      blogPost3Title: "TPU drying and melt-window discipline",
      blogPost3Text:
        "Why wet TPU causes splay and weak knit lines, and how to lock a repeatable barrel profile.",
      blogPost3Body:
        "<p>TPU absorbs moisture quickly. Injection with wet pellets is the fastest way to get bubbles, silver streaks, and brittle knit lines on heel counters and sidewall clips — even when the mold is perfect.</p>" +
        "<h3>Drying</h3>" +
        "<ul><li>Use a desiccant dryer, not hot-air only, for production quantities.</li><li>Typical footwear TPU: 3–4 h minimum at 80–85 °C; heavy-wall grades or high hardness may need longer.</li><li>Check dew point and log dryer hours on the traveler — not just “we dried overnight.”</li></ul>" +
        "<h3>Barrel profile</h3>" +
        "<ul><li>Gradual ramp from rear to front; avoid a hot spot at the nozzle that degrades urethane bonds.</li><li>Keep back pressure moderate to homogenize without shearing the melt.</li><li>Shorten screw recovery time if degradation smell or gate drool appears.</li></ul>" +
        "<h3>Hold and cooling</h3>" +
        "<p>TPU is compressible — pack too aggressively and you flash thin edges; pack too light and you sink on ribs. Build a window table: injection speed steps, switch-over position, pack pressure band, and cooling time. Hand the next shift the median settings, not the best shot from one operator.</p>",
      blogRead3: "6 min",
      blogPost4Tag: "Mold · Feb 2026",
      blogPost4Title: "Venting thin-wall TPU and PEBAX cavities",
      blogPost4Text:
        "Depth, length, and placement to burn less and flash less on elastomer parts.",
      blogPost4Body:
        "<p>Elastomers need air escape paths but flash easily because clamp tonnage per mm² is high on small footwear tools. Venting is a balance: deep enough to clear air, shallow enough to wipe in production.</p>" +
        "<h3>Practical depths</h3>" +
        "<ul><li>Perimeter vents on parting line: often 0.02–0.04 mm deep × 3–6 mm wide before closing to steel.</li><li>Last-fill islands (toe box tips, rib ends): add ejector-pin vents or insert vents on the shutoff side.</li><li>Vent to atmosphere, not into another cavity — trapped air becomes burn on the next shot.</li></ul>" +
        "<h3>Weld lines</h3>" +
        "<p>When two flow fronts meet on a flex band, strength drops. Move the gate, add a flow leader (thickening locally in steel-safe areas), or shift venting so the knit line lands in a non-flex zone. Mark knit-line risk on the mold drawing so QC knows where to cut cross-section samples.</p>" +
        "<h3>Maintenance</h3>" +
        "<p>Vents clog with powder or oil mist. Include vent cleaning in PM after 20–30k shots on clear TPU, and re-polish flash lips when burrs appear — flash on elastomer parts is often a vent problem, not “more clamp.”</p>",
      blogRead4: "6 min",
      blogPost5Tag: "Mold · Jan 2026",
      blogPost5Title: "Multi-cavity balance for footwear molds",
      blogPost5Text:
        "Runner symmetry, gate size, and steel adjustments before you blame the resin.",
      blogPost5Body:
        "<p>Footwear programs often run 2–8 cavities for midsoles, plates, and heel counters. A balanced fill beats chasing pressure on one cavity with higher pack.</p>" +
        "<h3>Runner layout</h3>" +
        "<ul><li>Keep runner length and bend count symmetric from the sprue to each gate.</li><li>Start with the same gate land and gate diameter on every cavity; tweak steel only after a short-shot DOE.</li><li>If one cavity is always short, check runner balance and mold temperature before you blame the resin.</li></ul>" +
        "<h3>Steel adjustments</h3>" +
        "<ul><li>Thickness changes &gt;0.1 mm move fill — document every spot-facing on the traveler.</li><li>Cooling channels closer to the hot cavity before opening gate size — uneven mold temp mimics imbalance.</li></ul>" +
        "<h3>Tryout sequence</h3>" +
        "<ol><li>Fill-only (short shots) to map flow front.</li><li>Weigh parts per cavity at 95% fill, then at pack.</li><li>Lock dimensions on the slowest cavity, then fine-tune others — not the reverse.</li></ol>" +
        "<p>Balanced tools reduce scrap when you change from standard TPU to RNEW PEBAX or BIO TPU — the process window widens when fill is even cavity to cavity.</p>",
      blogRead5: "7 min",
    },
    vi: {
      blogLede: "Ghi chú kỹ thuật về thiết kế khuôn và ép TPU / PEBAX.",
      blogBack: "← Tất cả nội dung",
      blogPost1Tag: "Ép nhựa · Th5 2026",
      blogPost1Title: "Đường chạy và cổng dòng cho chi tiết TPU giày",
      blogPost1Text:
        "Giày TPU/PEBAX hầu như dùng đường chạy lạnh — khi nào dùng cổng cạnh, cổng ngầm hay cổng quạt.",
      blogPost1Body:
        "<p>Trước khi chỉnh áp giữ, đường chạy và cổng đã quyết định mẫu chảy, vị trí đường hàn và lượng phế. Với chi tiết giày TPU và PEBAX, chúng tôi xem trước chỗ uốn, chỗ dán và mặt nhìn — rồi mới chọn cổng.</p>" +
        "<h3>Đường chạy lạnh (chuẩn cho giày)</h3>" +
        "<p>Chương trình giày tại đây dùng cổ phun và đường chạy trên tấm khuôn — chi phí hợp lý, đổi màu dễ, xưởng quen vận hành trên nhựa mềm.</p>" +
        "<ul><li>Phù hợp khuôn một hốc, ít hốc và khuôn thử.</li><li>Chu kỳ dài: chú ý cục lạnh tại cổng — tăng nhẹ nhiệt vòi phun hoặc cổng ngầm nhỏ hơn.</li><li>Đường chạy không nên quá dài; TPU mềm không thích nằm lâu trong đường chạy lạnh.</li></ul>" +
        "<h3>Cổng hay dùng</h3>" +
        "<ul><li><strong>Cổng cạnh / tab</strong> — đơn giản, tốt cho tab phẳng và gót cố định xa chỗ uốn.</li><li><strong>Cổng ngầm (tunnel)</strong> — tự đứt khi mở khuôn; tránh vùng bóc keo.</li><li><strong>Cổng quạt (fan)</strong> — trải dòng vùng rộng mỏng, ít vệt phun.</li></ul>" +
        "<p>Ghi nhớ: cổng vào chỗ dày nhất, không phải bản lề sống; thông hơi phía fill cuối. Ghi cổng trên DFM trước thử khuôn.</p>",
      blogRead1: "7 phút",
      blogPost2Tag: "Vật liệu · Th4 2026",
      blogPost2Title: "PEBAX vs RNEW PEBAX: gia công và thử nghiệm",
      blogPost2Text:
        "Cùng thép khuôn, quy tắc nguyên liệu khác — sấy, cửa sổ nhiệt độ và phê duyệt lab trước PP.",
      blogPost2Body:
        "<p>PEBAX® thông thường và Arkema RNEW™ PEBAX (nguồn tái tạo / tái chế) có mục tiêu đàn hồi tương tự nhưng không thể đổi hạt trên máy mà không kiểm tra.</p>" +
        "<h3>Khác biệt chính</h3>" +
        "<ul><li><strong>Nguồn</strong> — RNEW dùng khối elastomer polyamide sinh học / tái chế một phần; chỉ số chảy theo lô có thể chặt hơn — kiểm COA mỗi lô.</li><li><strong>Độ ẩm</strong> — cả hai cần hạt khô; RNEW có thể cần mức sấy cao hơn ngày ẩm.</li><li><strong>Màu &amp; UV</strong> — một số hạt RNEW chỉ số vàng khác nhẹ; đặt giới hạn lab trước duyệt màu.</li></ul>" +
        "<h3>Cửa sổ xưởng (điểm khởi đầu — xác nhận TDS)</h3>" +
        "<ul><li>Sấy: thường 4–6 h ở 80–90 °C, máy sấy hóa học; điểm sương &lt; −20 °C.</li><li>Nhiệt độ nóng chảy: theo TDS; tránh lưu trú lâu — PEBAX suy giảm nếu trục quay nóng không ép.</li><li>Nhiệt khuôn: thường 40–60 °C cho vỏ mỏng.</li></ul>" +
        "<h3>Cổng lab trước sản xuất</h3>" +
        "<p>Tại BRICK chạy cùng bộ thử cho PEBAX thường và RNEW: độ cứng, mật độ, kéo / giãn, mỏi uốn, thủy phân (nếu yêu cầu), ố vàng sau lão hóa. Chỉ đổi hạt khi RSL thương hiệu và cơ học nội bộ đạt — không chỉ vì một hốc đẹp.</p>",
      blogRead2: "8 phút",
      blogPost3Tag: "Ép nhựa · Th3 2026",
      blogPost3Title: "Sấy TPU và kỷ luật cửa sổ nhiệt độ nóng chảy",
      blogPost3Text:
        "Vì sao TPU ẩm gây sọc bạc và đường hàn yếu, và cách khóa profile trục vít.",
      blogPost3Body:
        "<p>TPU hút ẩm nhanh. Ép hạt ướt là cách nhanh nhất có bọt, vệt bạc và đường hàn giòn trên gót cố định — dù khuôn hoàn hảo.</p>" +
        "<h3>Sấy</h3>" +
        "<ul><li>Dùng máy sấy hóa học cho sản xuất, không chỉ khí nóng.</li><li>TPU giày: tối thiểu 3–4 h ở 80–85 °C; hạt dày hoặc cứng cao có thể lâu hơn.</li><li>Ghi điểm sương và giờ sấy trên traveler.</li></ul>" +
        "<h3>Profile trục</h3>" +
        "<ul><li>Tăng dần từ sau tới trước; tránh điểm nóng tại vòi phun làm suy giảm urethane.</li><li>Áp ngược vừa đủ để đồng nhất, không cắt quá mạnh.</li><li>Rút ngắn thời gian nạp nếu có mùi suy giảm hoặc nhỏ giọt cổng.</li></ul>" +
        "<h3>Giữ áp và làm mát</h3>" +
        "<p>TPU nén được — giữ quá mạnh sẽ flash cạnh mỏng; giữ quá nhẹ co rút trên gân. Lập bảng cửa sổ: bước tốc độ bơm, vị trí chuyển, dải áp giữ, thời gian làm mát. Giao ca sau giá trị trung vị, không chỉ phát đẹp nhất của một người.</p>",
      blogRead3: "6 phút",
      blogPost4Tag: "Khuôn · Th2 2026",
      blogPost4Title: "Thông hơi hốc TPU và PEBAX thành mỏng",
      blogPost4Text:
        "Độ sâu, chiều dài và vị trí để ít cháy và ít burr trên chi tiết đàn hồi.",
      blogPost4Body:
        "<p>Vật liệu đàn hồi cần đường thoát khí nhưng dễ flash vì lực kẹp trên mm² cao trên khuôn giày nhỏ. Thông hơi là cân bằng: đủ sâu thoát khí, đủ nông để lau trong sản xuất.</p>" +
        "<h3>Độ sâu thực tế</h3>" +
        "<ul><li>Thông hơi mép khuôn: thường sâu 0,02–0,04 mm × rộng 3–6 mm trước khi khóa thép.</li><li>Đảo fill cuối (đầu mũi, đầu gân): thông hơi kim đẩy hoặc chèn trên mặt khóa.</li><li>Thông ra ngoài, không vào hốc khác — khí kẹt gây cháy mắt sau.</li></ul>" +
        "<h3>Đường hàn</h3>" +
        "<p>Hai mặt chảy gặp trên dải uốn làm giảm lực. Di chuyển cổng, thêm leader dòng (dày cục bộ an toàn thép) hoặc dời thông hơi để đường hàn nằm ngoài vùng uốn. Đánh dấu rủi ro trên bản vẽ khuôn để QC biết cắt mẫu.</p>" +
        "<h3>Bảo trì</h3>" +
        "<p>Thông hơi tắc bụi hoặc dầu. Thêm vệ sinh thông hơi trong PM sau 20–30k mắt trên TPU trong, mài lại mép flash khi có burr — flash trên đàn hồi thường là thông hơi, không phải “kẹp thêm.”</p>",
      blogRead4: "6 phút",
      blogPost5Tag: "Khuôn · Th1 2026",
      blogPost5Title: "Cân bằng khuôn nhiều hốc cho giày",
      blogPost5Text:
        "Đối xứng đường chạy, kích thước cổng và chỉnh thép trước khi đổ lỗi cho hạt.",
      blogPost5Body:
        "<p>Chương trình giày thường 2–8 hốc cho đế giữa, plate, gót cố định. Fill cân bằng tốt hơn việc tăng giữ áp một hốc.</p>" +
        "<h3>Bố trí đường chạy</h3>" +
        "<ul><li>Chiều dài và số uốn đường chạy đối xứng từ cổ phun tới mỗi cổng.</li><li>Bắt đầu cùng đường kính cổng mọi hốc; chỉnh thép sau DOE short-shot.</li><li>Một hốc luôn short: kiểm cân bằng đường chạy và nhiệt khuôn trước khi đổ lỗi hạt.</li></ul>" +
        "<h3>Chỉnh thép</h3>" +
        "<ul><li>Thay đổi dày &gt;0,1 mm làm lệch fill — ghi mọi spot-face trên traveler.</li><li>Đưa kênh làm mát gần hốc nóng trước khi mở cổng — nhiệt khuôn lệch giống mất cân bằng.</li></ul>" +
        "<h3>Trình tự thử khuôn</h3>" +
        "<ol><li>Chỉ fill (short) để vẽ mặt chảy.</li><li>Cân từng hốc ở 95% fill rồi ở pack.</li><li>Khóa kích thước hốc chậm nhất, tinh chỉnh các hốc khác.</li></ol>" +
        "<p>Khuôn cân bằng giảm phế khi đổi từ TPU thường sang RNEW PEBAX hoặc BIO TPU — cửa sổ quy trình rộng hơn khi fill đều từng hốc.</p>",
      blogRead5: "7 phút",
    },
    "zh-CN": {
      blogLede: "模具设计与 TPU / PEBAX 注塑技术笔记。",
      blogBack: "← 返回内容",
      blogPost1Tag: "注塑 · 2026年5月",
      blogPost1Title: "鞋类 TPU 怎么选流道和浇口",
      blogPost1Text: "鞋材基本都用冷流道；侧浇、潜伏浇、扇形浇各适合什么情况，白话说明。",
      blogPost1Body:
        "<p>保压还没调好之前，流道和浇口就已经决定了料怎么充满、熔接线在哪、水口料有多少。做 TPU、PEBAX 鞋件，我们一般会先看零件：哪里要弯、哪里要贴合鞋面、哪一面给客户看——再定浇口。</p>" +
        "<h3>冷流道（鞋材常规做法）</h3>" +
        "<p>鞋厂这边几乎都是「冷流道 + 模内流道」：模具成本可控、换色方便，现场师傅也熟悉软料在这套工艺上的窗口。</p>" +
        "<ul><li>单腔、少腔、试模模都很合适。</li><li>周期拉得长，浇口容易起冷料块——可以把喷嘴温度略调高，或把潜伏浇口做小一点。</li><li>流道别拉太长，软 TPU 在冷流道里停太久容易出问题。</li></ul>" +
        "<h3>几种常见浇口（我们真在用的）</h3>" +
        "<ul><li><strong>侧浇 / 搭接浇口</strong>——好加工，适合港宝、片材这类平面件，记得远离弯折活铰。</li><li><strong>潜伏浇口</strong>——开模时浇口会断掉，别开在要撕胶、要贴合的面上。</li><li><strong>扇形浇口</strong>——宽而薄的区域用它铺开料流，比较不容易出现喷射纹、停滞纹。</li></ul>" +
        "<p>记一条就好：浇口打在「够厚、又不是活铰」的地方，最后在填的一侧排气。试模前在 DFM 上把浇口位置定下来，别变成天天改浇口位置的试模。</p>",
      blogRead1: "7 分钟",
      blogPost2Tag: "材料 · 2026年4月",
      blogPost2Title: "PEBAX 与 RNEW PEBAX：工艺与验证差异",
      blogPost2Text: "同一套模具钢材，原料规则不同——干燥、熔融窗口与 PP 前实验室签核。",
      blogPost2Body:
        "<p>常规 PEBAX® 与 Arkema RNEW™ PEBAX（可再生 / 含回收成分路线）弹性目标相近，但不可未经验证直接在机台上互换粒料。</p>" +
        "<h3>主要差异</h3>" +
        "<ul><li><strong>原料来源</strong>——RNEW 采用部分生物基或回收聚酰胺弹性体嵌段；批间熔指可能更严——每批核对 COA。</li><li><strong>含水敏感</strong>——均需干燥；潮湿天气 RNEW 可能需要干燥机上沿。</li><li><strong>颜色与 UV</strong>——部分 RNEW 黄度指数略异；外观认可前在实验室设限。</li></ul>" +
        "<h3>车间窗口（起点——以供应商 TDS 为准）</h3>" +
        "<ul><li>干燥：通常 80–90 °C 除湿干燥 4–6 h；露点 &lt; −20 °C。</li><li>熔温：按 TDS 设料筒；避免高温空转——PEBAX 易降解。</li><li>模温：薄壳件常见 40–60 °C；深筋短射时可略升。</li></ul>" +
        "<h3>量产前实验室门槛</h3>" +
        "<p>BRICK 对常规与 RNEW 批次执行同一套项目：硬度、密度、拉伸/延伸、弯折疲劳、水解（如项目要求）及热老化黄变。须通过品牌 RSL 与内部力学指标后再换料——不能只因单腔外观良好。</p>",
      blogRead2: "8 分钟",
      blogPost3Tag: "注塑 · 2026年3月",
      blogPost3Title: "TPU 干燥与熔融窗口管理",
      blogPost3Text: "湿料 TPU 为何产生银纹与弱熔接线，以及如何锁定可重复的料筒曲线。",
      blogPost3Body:
        "<p>TPU 吸湿快。湿粒注塑是产生气泡、银纹与脆性熔接线的捷径——即使模具完美。</p>" +
        "<h3>干燥</h3>" +
        "<ul><li>量产使用除湿干燥机，不要仅靠热风。</li><li>鞋类 TPU 常见 80–85 °C 至少 3–4 h；厚壁或高硬度牌号可能更长。</li><li>记录露点与干燥时长——不要只写“烘了一夜”。</li></ul>" +
        "<h3>料筒温度</h3>" +
        "<ul><li>后段到喷嘴逐级升温；避免喷嘴热点降解聚氨酯键。</li><li>背压适中以均化，避免过度剪切。</li><li>出现降解味或浇口流涎时缩短塑化时间。</li></ul>" +
        "<h3>保压与冷却</h3>" +
        "<p>TPU 可压缩——保压过大薄边飞边；过小筋位缩痕。建立窗口表：射速分段、转保压位置、保压区间、冷却时间。交班传递中位参数，而非某位操作员的最佳单模。</p>",
      blogRead3: "6 分钟",
      blogPost4Tag: "模具 · 2026年2月",
      blogPost4Title: "薄壁 TPU / PEBAX 型腔排气",
      blogPost4Text: "深度、长度与位置——在弹性件上少烧焦、少飞边。",
      blogPost4Body:
        "<p>弹性体需要排气通道，但鞋类小模具单位面积锁模力高，易飞边。排气是平衡：足够深以排气，足够浅以便生产擦拭。</p>" +
        "<h3>实用深度</h3>" +
        "<ul><li>分型面排气：封钢前常见深 0.02–0.04 mm、宽 3–6 mm。</li><li>最后充填区（鞋头、筋端）：顶针排气或镶件排气。</li><li>排气通大气，不要通入另一型腔—— trapped air 会导致下一模烧焦。</li></ul>" +
        "<h3>熔接线</h3>" +
        "<p>两股料在弯折带汇合会降低强度。移动浇口、加导流凸台（在可改钢区域局部加厚）或调整排气，使熔接线落在非弯折区。在模具图上标注熔接线风险，便于 QC 取样。</p>" +
        "<h3>保养</h3>" +
        "<p>排气槽易被粉尘或油雾堵塞。透明 TPU 约 2–3 万模后纳入 PM 清理排气；飞边唇口起毛时重新抛光——弹性件飞边往往是排气问题，不是“再加锁模力”。</p>",
      blogRead4: "6 分钟",
      blogPost5Tag: "模具 · 2026年1月",
      blogPost5Title: "鞋类多腔模具充填平衡",
      blogPost5Text: "流道对称、浇口尺寸与钢材调整——在怪罪树脂之前先做的步骤。",
      blogPost5Body:
        "<p>鞋类项目常 2–8 腔生产中底、支撑片、港宝。充填平衡优于对某一腔单独加大保压。</p>" +
        "<h3>流道布置</h3>" +
        "<ul><li>从注料嘴到各浇口的流道长度、拐弯次数尽量对称。</li><li>各腔浇口直段、孔径先做成一样，短射 DOE 之后再动钢。</li><li>总是某一腔不满：先查流道平衡和模温，别一上来就怪料。</li></ul>" +
        "<h3>钢材调整</h3>" +
        "<ul><li>厚度变动 &gt;0.1 mm 即改变充填——traveler 记录每次铲面。</li><li>先让冷却靠近偏热型腔，再放大浇口——模温不均会像失衡。</li></ul>" +
        "<h3>试模顺序</h3>" +
        "<ol><li>仅充填（短射）绘制料流前沿。</li><li>95% 充填与保压后逐腔称重。</li><li>以最慢腔锁定尺寸，再微调其他腔——顺序不要颠倒。</li></ol>" +
        "<p>平衡模具在从常规 TPU 换到 RNEW PEBAX 或 BIO TPU 时降低废品——型腔间充填一致，工艺窗口更宽。</p>",
      blogRead5: "7 分钟",
    },
    "zh-TW": {
      blogLede: "模具設計與 TPU / PEBAX 射出技術筆記。",
      blogBack: "← 返回內容",
      blogPost1Tag: "射出 · 2026年5月",
      blogPost1Title: "鞋類 TPU 怎麼選流道與澆口",
      blogPost1Text: "鞋材多半用冷流道；側澆、潛伏澆、扇形澆各適合什麼情況，白話說明。",
      blogPost1Body:
        "<p>保壓還沒調好之前，流道與澆口就已決定料怎麼充滿、熔接線在哪、水口料有多少。做 TPU、PEBAX 鞋件，我們通常先看零件：哪裡要彎、哪裡要貼合鞋面、哪一面給客戶看——再定澆口。</p>" +
        "<h3>冷流道（鞋材常規做法）</h3>" +
        "<p>鞋廠這邊幾乎都是「冷流道 + 模內流道」：模具成本可控、換色方便，現場也熟悉軟料在這套製程上的窗口。</p>" +
        "<ul><li>單腔、少腔、試模模都很合適。</li><li>週期拉得長，澆口容易起冷料塊——可把射嘴溫度略調高，或把潛伏澆口做小一點。</li><li>流道別拉太長，軟 TPU 在冷流道裡停太久容易出問題。</li></ul>" +
        "<h3>幾種常見澆口（我們實際在用的）</h3>" +
        "<ul><li><strong>側澆 / 搭接澆口</strong>——好加工，適合港寶、片材這類平面件，記得遠離彎折活鉸。</li><li><strong>潛伏澆口</strong>——開模時澆口會斷掉，別開在要撕膠、要貼合的面上。</li><li><strong>扇形澆口</strong>——寬而薄的區域用它鋪開料流，較不容易出現噴射紋、停滯紋。</li></ul>" +
        "<p>記一條就好：澆口打在「夠厚、又不是活鉸」的地方，最後充填的一側排氣。試模前在 DFM 上把澆口位置定下來，別變成天天改澆口位置的試模。</p>",
      blogRead1: "7 分鐘",
    },
  };

  function extendLang(target, source) {
    if (!source) return;
    Object.keys(source).forEach(function (k) {
      target[k] = source[k];
    });
  }

  function merge() {
    if (!window.MoldVN || !window.MoldVN.i18n || !window.MoldVN.i18n.STRINGS) return;
    var S = window.MoldVN.i18n.STRINGS;
    Object.keys(COPY).forEach(function (lang) {
      if (!S[lang]) S[lang] = {};
      extendLang(S[lang], COPY[lang]);
    });
    if (window.MoldVN.i18n.apply) {
      var lang = window.MoldVN.i18n.getLang ? window.MoldVN.i18n.getLang() : "en";
      window.MoldVN.i18n.apply(lang);
    }
  }

  merge();
  document.addEventListener("DOMContentLoaded", merge);
})();
