/**
 * Japanese (ja) and Korean (ko) — merged after i18n.js, page-i18n.js, i18n-bullets.js, blog-i18n.js
 */
(function () {
  function extend(target, source) {
    if (!source) return;
    Object.keys(source).forEach(function (k) {
      target[k] = source[k];
    });
  }

  var SHELL_JA = {
    brand: "BRICK Co., Ltd.",
    brandShort: "BRICK CO.,LTD",
    tagline: "BRICK（ベトナム）· フットウェア樹脂のワンストップ製造",
    navHome: "ホーム",
    navAbout: "会社案内",
    navCustomers: "取引先",
    navServices: "サービス",
    navRd: "研究開発",
    navMold: "金型",
    navInjection: "射出成形",
    navSurface: "表面加工",
    navHeel: "ヒールカウンター",
    navSustain: "サステナビリティ",
    navContact: "お問い合わせ",
    navBlog: "技術情報",
    navJobs: "採用情報",
    langLabel: "言語",
    ctaPrimary: "プロジェクトのご相談",
    ctaSecondary: "会社案内",
    footerExplore: "サイトマップ",
    footerServices: "サービス",
    footerLegal: "法務",
    footerAbout: "会社案内",
    footerContact: "お問い合わせ",
    footerPrivacy: "プライバシー",
    footerCompliance: "コンプライアンス",
    footerSite: "サイトについて",
    footerRights: "All rights reserved.",
    skipMain: "本文へスキップ",
    navMenu: "メニューを開く",
    aboutTitle: "BRICK について",
    aboutEyebrow: "BRICK · ベトナム",
    aboutLede:
      "BRICKはベトナム拠点で、金型・射出成形・表面加工・社内実験室検査までをプロジェクト単位で一体運用し、グローバルフットウェアブランドと製造パートナーに製造サービスを提供しています。",
    aboutTagline: "高い生産効率、安定した工程、確実な納品を価値基準としています。",
    aboutExploreServices: "能力を見る",
    aboutFlowTitle: "生産フロー",
    aboutFlowStrip:
      "金型 <span class=\"journey__sep\">|</span> 射出成形 <span class=\"journey__sep\">|</span> 表面加工 <span class=\"journey__sep\">|</span> 実験室検査",
    aboutPillarsEyebrow: "コア能力",
    aboutPillarsTitle: "BRICKが提供するサービス",
    aboutFacilityEyebrow: "工場の様子",
    aboutFacilityTitle: "工場の中を見る",
    aboutFacilityLead: "金型工場、射出成形フロア、社内実験室——各工程が一つのプログラムでつながります。",
    aboutCtaTitle: "BRICKとプロジェクトを始める",
    aboutCtaLead:
      "部品仕様、材料、数量、希望スケジュールをお知らせください。評価のうえ、実行可能な製造計画をご提案します。",
    aboutStat1: "16,000㎡",
    aboutStat1Label: "生産フロア",
    aboutStat2: "110",
    aboutStat2Label: "射出成形機 · 量産対応",
    aboutStat3: "社内完結",
    aboutStat3Label: "金型工場・実験室",
    aboutStat4: "ワンストップ",
    aboutStat4Label: "金型 | 射出 | 表面加工",
    pillar1Title: "設備",
    pillar1Text:
      "量産を支える110台の射出成形機、専用配色室、製品・金型倉庫、硬度・含水・加水分解・老化、密度・耐摩耗・引張・保持力などの実験設備を備えています。",
    pillar2Title: "ワンストップ工程",
    pillar2Text:
      "金型、配色、射出、検査、表面加工の各工程を文書化された工程管理のもとで運用し、グローバルパートナーの品質・コンプライアンス基準に沿います。",
    pillar3Title: "品質と検証",
    pillar3Text:
      "部品品質を妥協しません。厳密な公差、安定したキャビティ、ブランド要件に沿った外観基準と検証サイクルを徹底します。",
    onestopTitle: "ワンストップ製造",
    aboutPartnersLead: "複数の国際フットウェアブランドの量産サプライチェーンにおける長期パートナーです。",
    onestopLead:
      "CAD設計・3D試作から金型製作・量産までをBRICK工場内で完結。工程の安定、開発リードタイムの管理、プロジェクト情報の保護を両立します。",
    onestopBody:
      "射出部品と金型にとどまらず、PEBAX、TPU、NYLON、PP、TPR、バイオ系材料路線を統合。工場周辺の染色、コールド転写、塗装、ウォータートランスファー、メッキなど表面加工の協力体制も整えています。",
    aboutCustomers: "グローバルパートナー",
    aboutCustomersText:
      "Under Armour、adidas、Mizuno、New Balance、CCM、Danner、Reebok、Solid Gear、Caravan、ASICS、IDA、TravisMathew ほか",
    aboutCapacity: "キャパシティ",
    aboutCapacityText:
      "既存射出能力で稼働中プログラムを支援。ロードマップ目標は月350万足。サンプル約3〜5日（約100足）、量産は数量により通常21〜30日。",
    moldLede:
      "フットウェア向け金型工場。CADから加工、放電加工、メンテナンスまで一貫対応します。",
    moldPillar1Title: "設計・エンジニアリング",
    moldPillar1Text:
      "AutoCAD・Rhinoceros 3D。DFMレビュー、キャビティバランス、ベント・冷却設計。PEBAX、TPU、NYLON、PP、TPRに対応。",
    moldPillar2Title: "金型設備",
    moldPillar2Text:
      "3Dプリンタ・3Dスキャナによる迅速なイテレーション。ミラー放電加工・機械加工。合わせ面、テクスチャ、研磨は外観仕様に合わせて実施。",
    moldPillar3Title: "ライフサイクルと生産連携",
    moldPillar3Text:
      "自社金型工場で必要に応じ射出金型を製作。T0基準寸法、予防保全、射出量産エリアへの直接連携。",
    moldOnestopTitle: "金型のエンドツーエンド",
    moldOnestopText:
      "コンセプト → 3Dプリント/スキャン → 鋼材加工 → 試作 → 量産。短納期とグローバルブランドプログラムの機密保持を両立。",
    surfaceLede:
      "射出成形部品の表面加工——染色、転写、塗装、メッキなどを工場近郊の認定協力先と連携。金型・射出と同一プロジェクトで管理します。",
    surfaceGalleryTitle: "表面加工",
    surfacePillar1Title: "加工能力",
    surfacePillar2Title: "プロジェクト連携",
    surfacePillar3Title: "品質・基準",
    surfaceOnestopTitle: "ワンストップ表面加工",
    surfaceOnestopText:
      "射出部品、表面加工スケジュール、リリースタイミングを同一プログラムで統括。T0から量産まで、色・テクスチャ・機械特性の検証を一貫させます。",
    labLede:
      "フットウェア樹脂の社内実験室検査——硬度、含水、加水分解、老化、耐摩耗、引張、保持力。出荷前に検査し記録を残します。",
    labGalleryTitle: "実験室",
    labCapTitle: "検査能力",
    sustainLede:
      "RNEW PEBAX、BIO TPU、BIO TPRなど、フットウェア向けの材料ソリューション。通常グレードと同じ実験室検査・現場管理体制を適用します。",
    sustainRecycleTitle: "リサイクル材料",
    sustainRecycleText:
      "ブランドプログラムの要件に応じ、<strong>リサイクル含有・低環境負荷の樹脂</strong>を採用。<strong>リサイクルTPU</strong>や<strong>RNEW PEBAX</strong>などのルートも対応。各ロットは硬度、含水、加水分解、老化黄変、密度、耐摩耗、引張、保持力の同一検査を経て投入します。",
    sustainBioTitle: "生分解性材料",
    sustainBioText:
      "仕様・検証プロセスが許す場合、<strong>RNEW PEBAX</strong>、<strong>BIO TPU</strong>、<strong>BIO TPR</strong>をアウトソール、プレート、技術インサートに供給。色、屈曲、耐久の目標に合わせます。",
    sustainOpsTitle: "オペレーション",
    sustainOps1: "樹脂ファミリー別に端材を分別し、認定リサイクルパートナーへ",
    sustainOps2: "金型の予防保全で寿命延長、計画外ロス低減",
    sustainOps3: "射出セルのエネルギー監視——良品あたりkWhを管理",
    customersTitle: "グローバルパートナー",
    customersLede: "世界のスポーツ・ランニング・アウトドアブランド向けに高性能樹脂部品を供給しています。",
    customersGridLabel: "ブランドロゴ",
    navMoldPreview: "社内金型工場 — 2D/3Dチーム",
    navInjectionPreview: "工場内 射出成形機110台",
    navSurfacePreview: "表面加工：染色・塗装・転写・メッキ（工場近郊）",
    footerMuted: "フットウェア・産業OEM向け高性能樹脂と金型",
  };

  var SHELL_KO = {
    brand: "BRICK Co., Ltd.",
    brandShort: "BRICK CO.,LTD",
    tagline: "BRICK(베트남) · 신발용 플라스틱 원스톱 제조",
    navHome: "홈",
    navAbout: "회사 소개",
    navCustomers: "고객사",
    navServices: "서비스",
    navRd: "연구개발",
    navMold: "금형",
    navInjection: "사출 성형",
    navSurface: "표면 가공",
    navHeel: "힐 카운터",
    navSustain: "지속가능",
    navContact: "문의",
    navBlog: "기술 콘텐츠",
    navJobs: "채용",
    langLabel: "언어",
    ctaPrimary: "프로젝트 문의",
    ctaSecondary: "회사 소개",
    footerExplore: "둘러보기",
    footerServices: "서비스",
    footerLegal: "법무",
    footerAbout: "소개",
    footerContact: "연락처",
    footerPrivacy: "개인정보",
    footerCompliance: "컴플라이언스",
    footerSite: "사이트 안내",
    footerRights: "All rights reserved.",
    skipMain: "본문으로 건너뛰기",
    navMenu: "메뉴 열기",
    aboutTitle: "BRICK 소개",
    aboutEyebrow: "BRICK · 베트남",
    aboutLede:
      "BRICK은 베트남 공장에서 금형·사출·표면 가공·사내 실험실 검사를 프로젝트 단위로 통합 운영하며, 글로벌 신발 브랜드와 제조 파트너에 일괄 제조 서비스를 제공합니다.",
    aboutTagline: "높은 생산 효율, 안정된 공정, 신뢰할 수 있는 납기를 핵심 가치로 합니다.",
    aboutExploreServices: "역량 보기",
    aboutFlowTitle: "생산 흐름",
    aboutFlowStrip:
      "금형 <span class=\"journey__sep\">|</span> 사출 <span class=\"journey__sep\">|</span> 표면 가공 <span class=\"journey__sep\">|</span> 실험실 검사",
    aboutPillarsEyebrow: "핵심 역량",
    aboutPillarsTitle: "BRICK이 제공하는 서비스",
    aboutFacilityEyebrow: "공장 현장",
    aboutFacilityTitle: "공장 둘러보기",
    aboutFacilityLead: "금형 공장, 사출 라인, 사내 실험실이 하나의 프로그램으로 연결됩니다.",
    aboutCtaTitle: "BRICK과 프로젝트 시작",
    aboutCtaLead:
      "부품 사양, 소재, 수량, 일정을 알려주시면 검토 후 실행 가능한 제조 계획을 회신드립니다.",
    aboutStat1: "16,000㎡",
    aboutStat1Label: "생산 동",
    aboutStat2: "110",
    aboutStat2Label: "사출기 · 양산 지원",
    aboutStat3: "사내",
    aboutStat3Label: "금형 공장·실험실",
    aboutStat4: "원스톱",
    aboutStat4Label: "금형 | 사출 | 표면 가공",
    pillar1Title: "설비",
    pillar1Text:
      "양산을 지원하는 사출기 110대, 전용 배색실, 제품·금형 창고, 경도·함수·가수분해·열화, 밀도·내마모·인장·유지력 등 실험 설비를 갖추고 있습니다.",
    pillar2Title: "원스톱 공정",
    pillar2Text:
      "금형, 배색, 사출, 검사, 표면 가공 전 공정을 문서화된 공정 관리하며 글로벌 파트너 품질·컴플라이언스 기준을 따릅니다.",
    pillar3Title: "품질·검증",
    pillar3Text:
      "부품 품질을 타협하지 않습니다. 정밀 공차, 안정된 캐비티, 브랜드 요구 외관 기준과 검증 주기를 준수합니다.",
    onestopTitle: "원스톱 제조",
    aboutPartnersLead: "다수 글로벌 신발 브랜드 양산 공급망의 장기 파트너입니다.",
    onestopLead:
      "CAD·3D 시제부터 금형 제작·양산까지 BRICK 공장 내 일괄 진행. 공정 안정, 개발 주기 관리, 프로젝트 기밀 보호를 동시에 달성합니다.",
    onestopBody:
      "사출 부품·금형을 넘어 PEBAX, TPU, NYLON, PP, TPR, 바이오 라인을 통합합니다. 공장 인근 염색, 콜드 전사, 도장, 워터 전사, 도금 등 표면 가공 협력 자원도 갖추고 있습니다.",
    aboutCustomers: "글로벌 파트너",
    aboutCustomersText:
      "Under Armour, adidas, Mizuno, New Balance, CCM, Danner, Reebok, Solid Gear, Caravan, ASICS, IDA, TravisMathew 등",
    aboutCapacity: "생산 능력",
    aboutCapacityText:
      "기존 사출 설비로 진행 중 프로그램 지원. 로드맵 목표 월 350만 켤레. 샘플 약 3–5일(약 100켤레), 양산은 수량에 따라 보통 21–30일.",
    moldLede: "신발용 금형 공장. CAD부터 가공, 방전, 유지보수까지 일원화합니다.",
    moldPillar1Title: "설계·엔지니어링",
    moldPillar1Text:
      "AutoCAD·Rhinoceros 3D. DFM 검토, 캐비티 밸런스, 배기·냉각 설계. PEBAX, TPU, NYLON, PP, TPR 대응.",
    moldPillar2Title: "금형 설비",
    moldPillar2Text:
      "3D 프린터·3D 스캐너로 빠른 반복. 미러 방전·기계 가공. 합형, 텍스처, 연마는 외관 사양에 맞춰 진행.",
    moldPillar3Title: "수명주기·생산 연계",
    moldPillar3Text:
      "자체 금형 공장, 필요 시 사출 금형 제작. T0 기준 치수, 예방 정비, 사출 양산 구역과 직접 연결.",
    moldOnestopTitle: "엔드투엔드 금형",
    moldOnestopText:
      "컨셉 → 3D 프린트/스캔 → 강재 가공 → 시금형 → 양산. 단기 납기와 글로벌 브랜드 기밀 유지.",
    surfaceLede:
      "사출 부품 표면 가공——염색, 전사, 도장, 도금 등을 공장 인근 인증 협력사와 연계. 금형·사출과 동일 프로젝트로 관리합니다.",
    surfaceGalleryTitle: "표면 가공",
    surfacePillar1Title: "가공 역량",
    surfacePillar2Title: "프로젝트 연계",
    surfacePillar3Title: "품질·기준",
    surfaceOnestopTitle: "원스톱 표면 가공",
    surfaceOnestopText:
      "사출 부품, 표면 가공 일정, 승인 시점을 한 프로그램에서 총괄. T0부터 양산까지 색상·텍스처·기계 검증을 일관되게 유지합니다.",
    labLede:
      "신발용 플라스틱 사내 실험실 검사——경도, 함수, 가수분해, 열화, 내마모, 인장, 유지력. 출하 전 검사·기록.",
    labGalleryTitle: "실험실",
    labCapTitle: "검사 역량",
    sustainLede:
      "RNEW PEBAX, BIO TPU, BIO TPR 등 신발용 소재 솔루션. 일반 그레이드와 동일한 실험실 검사·현장 관리.",
    sustainRecycleTitle: "재활용 소재",
    sustainRecycleText:
      "브랜드 프로그램 요건에 따라 <strong>재활용 함량·저환경 영향 수지</strong> 적용. <strong>재활용 TPU</strong>, <strong>RNEW PEBAX</strong> 등. 로트별 동일 실험실 검사 후 투입.",
    sustainBioTitle: "생분해성 소재",
    sustainBioText:
      "사양·검증 절차가 허용할 때 <strong>RNEW PEBAX</strong>, <strong>BIO TPU</strong>, <strong>BIO TPR</strong> 공급. 아웃솔, 플레이트, 기술 인서트에 적용.",
    sustainOpsTitle: "운영",
    sustainOps1: "수지별 스크랩 분리 후 인증 리사이클 파트너 연계",
    sustainOps2: "금형 예방 정비로 수명 연장",
    sustainOps3: "사출 셀 에너지 모니터링",
    customersTitle: "글로벌 파트너",
    customersLede: "글로벌 스포츠·러닝·아웃도어 브랜드에 고성능 플라스틱 부품을 공급합니다.",
    customersGridLabel: "브랜드 로고",
    navMoldPreview: "사내 금형 공장 — 2D/3D",
    navInjectionPreview: "공장 내 사출기 110대",
    navSurfacePreview: "표면 가공: 염색·도장·전사·도금(공장 인근)",
    footerMuted: "신발·산업 OEM용 고성능 플라스틱·금형",
  };

  var PAGE_JA = {
    homeHeroEyebrow: "BRICK · ベトナム",
    homeHeroTitle: "<em>フットウェア樹脂のワンストップ</em><br />グローバルブランドのパートナー",
    homeHeroLead:
      "ベトナム工場で、金型・射出成形・表面加工・社内実験室検査の各工程をプロジェクト単位で統合。グローバルフットウェアブランドの生産連携と技術支援を一括で提供します。",
    homeHeroHighlights:
      "<li>射出成形機110台</li><li>社内金型工場・実験室</li><li>材料：PEBAX、TPU、NYLON、PP、TPR、BIO</li>",
    homeServicesEyebrow: "コア能力",
    homeServicesTitle: "4つのコア工程 · 工場内一体プログラム",
    homeLearnAbout: "BRICKについて \u2192",
    homeTrustLead: "複数の国際フットウェアブランドの量産サプライチェーンにおける長期パートナーです。",
    homeCtaTitle: "BRICKとプロジェクトを始める",
    homeCtaLead:
      "部品仕様、材料、数量、希望スケジュールをお知らせください。評価後、実行可能な製造計画をご提案します。",
    homeCtaAbout: "会社案内",
    homeJourney1: "金型",
    homeJourney2: "射出成形",
    homeJourney3: "表面加工",
    homeJourney4: "実験室検査",
    homeJourneyAria: "ワンストップ生産フロー",
    homeWhoEyebrow: "会社案内",
    homeFactoryTitle: "金型開発から量産までの製造パートナー",
    homeFactoryLead:
      "BRICKは金型・射出成形・表面加工・社内実験室検査をプロジェクト単位で統合し、グローバルフットウェア顧客の連携窓口を整理し、開発・量産リードタイムの短縮を支援します。",
    homeFactoryTagline: "高い効率、安定した工程、確実な納品を価値基準としています。",
    homeC1Tag: "射出",
    homeC1Title: "射出成形",
    homeC1Text:
      "<li>110台の射出成形機で量産を支援</li><li>サンプル約3〜5日（約100足）、量産は通常21〜30日</li>",
    homeC1Link: "射出能力 \u2192",
    homeC2Title: "金型工場",
    homeC2Text:
      "社内金型工場に2D/3D設計チーム。迅速な試作で開発サイクルを短縮します。",
    homeC2Link: "金型工場 \u2192",
    homeC3Tag: "外注加工",
    homeC3Title: "表面加工",
    homeC3Text:
      "染色、コールド転写、塗装、ウォータートランスファー、メッキなどを同一プログラム内で金型・射出と連携。",
    homeC3Link: "表面加工 \u2192",
    homeC4Tag: "実験室",
    homeC4Title: "実験室検査",
    homeC4Text: "硬度、含水、加水分解、老化、密度、耐摩耗、引張、保持力——出荷前に社内検査。",
    homeC4Link: "実験室検査 \u2192",
    homeWhyTitle: "BRICKが選ばれる理由",
    homeWhyKeyTag: "強み",
    homeWhyKeyList:
      "<li>金型から表面加工までの工程を一体管理</li><li>サンプル・量産リードタイムに競争力</li>",
    homeWhyList: "<li>複数の国際フットウェアブランドと長期取引</li>",
    homeWhyMeet: "取引ブランドを見る \u2192",
    contactLede: "プログラム内容（部品、年間数量、材料、希望スケジュール）をお知らせください。",
    contactFormNote: "お問い合わせは営業チームに直接送信されます。通常1〜2営業日以内にご返信します。",
    formName: "お名前",
    formCompany: "会社名",
    formEmail: "メール",
    formInterest: "ご相談内容",
    formMessage: "メッセージ",
    formSubmit: "送信",
    formSending: "送信中…",
    formSuccess: "送信が完了しました。ありがとうございます。",
    contactThankTitle: "送信が完了しました。ありがとうございます。",
    contactThankRedirect: "トップページへ",
    contactThankRedirectSuffix: "秒後に移動します…",
    contactThankHomeNow: "今すぐトップへ",
    formError:
      "送信に失敗しました。再度お試しいただくか、marshallfoong@bricktpu.com.vn へ直接メールしてください。",
    formNeedServer:
      "正式サイト（https://bricktpu.com.vn）から開いてください。PCに保存したHTMLを直接開くと送信できません。",
    topicMold: "金型設計・製作",
    topicInjection: "射出成形",
    topicSurface: "表面加工",
    topicHeel: "ヒールカウンター",
    topicOther: "その他",
    injLede: "工場内に射出成形機110台。テクニカルフットウェアから量産まで対応。",
    injMachinesTitle: "射出成形機",
    injMachinesText:
      "<li>射出成形機110台で量産支援</li><li>フットウェア樹脂——サンプルから量産まで</li><li>社内金型・表面加工パートナーとワンストップ</li>",
    injMachinesBanner: "射出成形機110台 · 量産支援",
    injGalleryTitle: "射出成形フロア",
    moldShopGalleryTitle: "金型工場",
    blogLede: "金型設計とTPU / PEBAX射出の技術メモ。",
    blogBack: "← 一覧へ",
    privacyLede: "当サイトのご利用・お問い合わせ時の情報取扱いについて。",
    complianceLede: "倫理、製品基準、お問い合わせ窓口について。",
    noticeLede: "当サイトの会社情報。",
    noticeDisclaimer: "免責事項",
    heelLede: "スポーツ・ライフスタイル・安全靴向けの性能グレード。剛性プロファイルを管理します。",
    heelOptH: "最適化のポイント",
    heelLi1: "低温靭性と耐熱性のバランス",
    heelLi2: "ラスティング・履き込み時のしわ挙動",
    heelLi3: "貼り合わせ向けの表面仕上げとバッカー適合",
    heelTestH: "試験",
    heelTestP: "PP承認前にブランドRSLと社内力学基準に整合します。",
    rdLede: "壁厚遷移、ゲート位置、溶接線リスクなど、早期の設計判断が納期を守ります。",
    rdH1: "DFMレビュー",
    rdP1: "製品・調達チームとの構造化レビュー。決定事項は改訂管理チェックリストに記録します。",
    rdH2: "試作",
    rdP2: "プリント、ソフトツール、ブリッジ金型で、鋼材前に触感・音響（該当時）・組立を検証します。",
    contactAddressLabel: "所在地：",
    contactAddress:
      "Lot B-9A-CN &amp; B-10B-CN, NA5 road, My Phuoc 2 Industrial Park, Ben Cat Ward, Ho Chi Minh City, Vietnam",
    contactLocationLabel: "地図：",
    contactMapsLink: "Google Maps — BRICK CO., LTD",
    contactOpenMaps: "Google Mapsで開く",
    legalUpdated: "最終更新：2026年5月",
  };

  var PAGE_KO = {
    homeHeroEyebrow: "BRICK · 베트남",
    homeHeroTitle: "<em>신발용 플라스틱 원스톱</em><br />글로벌 브랜드 파트너",
    homeHeroLead:
      "베트남 공장에서 금형·사출·표면 가공·사내 실험실 검사를 프로젝트 단위로 통합해 글로벌 신발 브랜드의 생산 협업과 기술 지원을 제공합니다.",
    homeHeroHighlights:
      "<li>사출기 110대</li><li>사내 금형 공장·실험실</li><li>소재: PEBAX, TPU, NYLON, PP, TPR, BIO</li>",
    homeServicesEyebrow: "핵심 역량",
    homeServicesTitle: "4대 핵심 공정 · 공장 일체형 프로그램",
    homeLearnAbout: "BRICK 소개 \u2192",
    homeTrustLead: "다수 글로벌 신발 브랜드 양산 공급망의 장기 파트너입니다.",
    homeCtaTitle: "BRICK과 프로젝트 시작",
    homeCtaLead:
      "부품 사양, 소재, 수량, 일정을 알려주시면 검토 후 실행 가능한 제조 계획을 안내드립니다.",
    homeCtaAbout: "회사 소개",
    homeJourney1: "금형",
    homeJourney2: "사출",
    homeJourney3: "표면 가공",
    homeJourney4: "실험실 검사",
    homeJourneyAria: "원스톱 생산 흐름",
    homeWhoEyebrow: "회사 소개",
    homeFactoryTitle: "금형 개발부터 양산까지의 제조 파트너",
    homeFactoryLead:
      "BRICK은 금형·사출·표면 가공·사내 실험실 검사를 프로젝트 단위로 통합해 글로벌 신발 고객의 커뮤니케이션을 줄이고 개발·양산 주기를 단축합니다.",
    homeFactoryTagline: "높은 효율, 안정된 공정, 신뢰할 수 있는 납기를 핵심 가치로 합니다.",
    homeC1Tag: "사출",
    homeC1Title: "사출 성형",
    homeC1Text:
      "<li>사출기 110대로 양산 지원</li><li>샘플 약 3–5일(약 100켤레), 양산 보통 21–30일</li>",
    homeC1Link: "사출 역량 \u2192",
    homeC2Title: "금형 공장",
    homeC2Text: "사내 금형 공장, 2D/3D 설계팀. 빠른 시제로 개발 주기를 단축합니다.",
    homeC2Link: "금형 공장 \u2192",
    homeC3Tag: "외주",
    homeC3Title: "표면 가공",
    homeC3Text:
      "염색, 콜드 전사, 도장, 워터 전사, 도금 등을 금형·사출과 동일 프로그램에서 일괄 조율합니다.",
    homeC3Link: "표면 가공 \u2192",
    homeC4Tag: "실험실",
    homeC4Title: "실험실 검사",
    homeC4Text: "경도, 함수, 가수분해, 열화, 밀도, 내마모, 인장, 유지력——출하 전 사내 검사.",
    homeC4Link: "실험실 검사 \u2192",
    homeWhyTitle: "BRICK을 선택하는 이유",
    homeWhyKeyTag: "핵심 강점",
    homeWhyKeyList:
      "<li>금형부터 표면 가공까지 공정 일괄 통합</li><li>샘플·양산 납기 경쟁력</li>",
    homeWhyList: "<li>다수 글로벌 신발 브랜드와 장기 협력</li>",
    homeWhyMeet: "협력 브랜드 보기 \u2192",
    contactLede: "프로젝트(부품, 연간 수량, 소재, 일정)를 알려주세요.",
    contactFormNote: "문의 내용은 영업팀으로 직접 전달됩니다. 보통 1–2 영업일 내에 답변드립니다.",
    formName: "이름",
    formCompany: "회사",
    formEmail: "이메일",
    formInterest: "문의 유형",
    formMessage: "메시지",
    formSubmit: "보내기",
    formSending: "전송 중…",
    formSuccess: "제출이 완료되었습니다. 감사합니다.",
    contactThankTitle: "제출이 완료되었습니다. 감사합니다.",
    contactThankRedirect: "홈페이지로",
    contactThankRedirectSuffix: "초 후 이동합니다…",
    contactThankHomeNow: "지금 홈으로",
    formError:
      "전송에 실패했습니다. 다시 시도하거나 marshallfoong@bricktpu.com.vn 으로 직접 이메일을 보내 주세요.",
    formNeedServer:
      "공식 웹사이트(https://bricktpu.com.vn)에서 열어 주세요. PC에 저장한 HTML 파일로는 전송되지 않습니다.",
    topicMold: "금형 설계·제작",
    topicInjection: "사출 생산",
    topicSurface: "표면 가공",
    topicHeel: "힐 카운터",
    topicOther: "기타",
    injLede: "공장 내 사출기 110대. 테크니컬 신발부터 양산까지.",
    injMachinesTitle: "사출 설비",
    injMachinesText:
      "<li>사출기 110대 양산 지원</li><li>신발용 플라스틱 — 샘플부터 양산</li><li>사내 금형·표면 가공 파트너 원스톱</li>",
    injMachinesBanner: "사출기 110대 · 양산 지원",
    injGalleryTitle: "사출 현장",
    moldShopGalleryTitle: "금형 공장",
    blogLede: "금형 설계·TPU/PEBAX 사출 기술 노트.",
    blogBack: "← 목록",
    privacyLede: "사이트 이용·문의 시 정보 처리 안내.",
    complianceLede: "윤리, 제품 기준, 문의 경로.",
    noticeLede: "사이트 회사 정보.",
    noticeDisclaimer: "면책 조항",
    heelLede: "스포츠·라이프스타일·안전화용 성능 그레이드, 강성 프로파일을 관리합니다.",
    heelOptH: "최적화 포인트",
    heelLi1: "저온 인성과 내열성 균형",
    heelLi2: "라스팅·착화 시 주름 거동",
    heelLi3: "접착용 표면 가공·백커 호환",
    heelTestH: "시험",
    heelTestP: "PP 승인 전 브랜드 RSL·내부 역학 기준에 맞춥니다.",
    rdLede: "벽두 전환, 게이트 위치, 용착선 리스크 등 초기 설계 결정이 일정을 지킵니다.",
    rdH1: "DFM 검토",
    rdP1: "제품·소싱팀과 구조화 검토, 결정 사항은 개정 관리 체크리스트에 기록합니다.",
    rdH2: "시제",
    rdP2: "프린트·소프트 툴·브리지 금형으로 강재 전 촉감·음향(해당 시)·조립을 검증합니다.",
    contactAddressLabel: "주소:",
    contactAddress:
      "Lot B-9A-CN &amp; B-10B-CN, NA5 road, My Phuoc 2 Industrial Park, Ben Cat Ward, Ho Chi Minh City, Vietnam",
    contactLocationLabel: "위치:",
    contactMapsLink: "Google Maps — BRICK CO., LTD",
    contactOpenMaps: "Google Maps에서 열기",
    legalUpdated: "최종 업데이트: 2026년 5월",
  };

  var BULLETS_JA = {
    aboutCustomersText:
      "<li>Under Armour、adidas、Mizuno、New Balance、CCM</li><li>Danner、Reebok、Solid Gear、Caravan、ASICS</li><li>IDA、TravisMathew — グローバルパートナー</li>",
    aboutCapacityText:
      "<li>既存射出能力で現行プログラムを支援</li><li>ロードマップ目標 月350万足</li><li>サンプル約3〜5日（約100足）</li><li>量産は数量により通常21〜30日</li>",
    moldPillar1Text:
      "<li>AutoCAD・Rhinoceros 3Dで部品・金型設計</li><li>DFM、キャビティバランス、ベント・冷却</li><li>PEBAX、TPU、NYLON、PP、TPRに対応</li>",
    moldPillar2Text:
      "<li>3Dプリンタ・3Dスキャナで迅速イテレーション</li><li>ミラー放電・機械加工</li><li>合わせ面、テクスチャ、研磨は外観仕様に合わせる</li>",
    moldPillar3Text:
      "<li>社内金型工場、必要に応じ射出金型を製作</li><li>T0基準寸法と予防保全</li><li>射出量産エリアへ直接連携</li>",
    moldOnestopText:
      "<li>コンセプト → 3Dプリント/スキャン → 鋼材加工 → 試作 → 量産</li><li>AutoCAD · Rhinoceros 3D · 3Dプリンタ · 3Dスキャナ</li><li>ミラー放電 · 加工 · 金型倉庫</li><li>グローバル鞋プログラムの機密と短納期</li>",
    surfacePillar1Text:
      "<li>TPU、PEBAX、NYLON、PP、TPR部品の染色・配色</li><li>コールド転写・ウォータートランスファー</li><li>塗装・メッキ（メタル調・高光沢）</li>",
    surfacePillar2Text:
      "<li>金型・射出・表面加工を同一プログラムで統括</li><li>色パネル、テクスチャ、出荷ウィンドウを整合</li><li>BRICK倉庫から近隣協力先へ部品を手配</li>",
    surfaceOnestopText:
      "<li>BRICKで金型・射出——近隣認定協力先で表面加工</li><li>T0から量産まで一本のタイムライン</li><li>アウトソール、プレート、ミッドソールインサート、技術部品向け</li>",
    sustainRecycleText:
      "<li>ブランド要件に応じ<strong>リサイクル含有・低環境負荷樹脂</strong></li><li><strong>リサイクルTPU</strong>、<strong>RNEW PEBAX</strong>など</li><li>同一実験室検査合格後に投入</li>",
    sustainBioText:
      "<li><strong>RNEW PEBAX</strong>、<strong>BIO TPU</strong>、<strong>BIO TPR</strong>——アウトソール、プレート、技術インサート</li><li>色、屈曲、耐久目標に合わせる</li><li>仕様・検証プロセスが許す場合</li>",
    homeC1Text:
      "<li>射出成形機110台で量産支援</li><li>サンプル約3〜5日（約100足）、量産は通常21〜30日</li>",
    rdP1:
      "<li>製品・調達チームとの構造化レビュー</li><li>改訂管理チェックリストに決定を記録</li>",
    rdP2:
      "<li>プリント、ソフトツール、ブリッジ金型</li><li>鋼材前に触感・音響（該当時）・組立を検証</li>",
    heelTestP:
      "<li>PP承認前にブランドRSLに整合</li><li>プログラム別の社内力学基準</li>",
    pillar1Text:
      "<li>射出成形機110台</li><li>専用配色室</li><li>製品・金型倉庫</li><li>実験室：硬度、含水、加水分解、老化、密度、耐摩耗、引張、保持力</li>",
    pillar2Text:
      "<li>金型から表面加工までワンストップ統合</li><li>各工程を文書化された工程管理</li><li>グローバルパートナー品質・コンプライアンスに準拠</li>",
    pillar3Text:
      "<li>厳格な公差と安定キャビティ</li><li>外観表面基準</li><li>ブランド検証リストに沿った検証サイクル</li>",
    onestopLead:
      "<li>社内CAD・3D試作</li><li>金型製作・量産</li><li>工程安定・開発周期管理・機密保持</li>",
    onestopBody:
      "<li>PEBAX、TPU、NYLON、PP、TPR、バイオ系</li><li>工場周辺の表面加工協力（染色・転写・塗装・メッキ）</li><li>部品・金型を超えた統合ソリューション</li>",
    aboutOnestopText:
      "<li>社内CAD・3D試作</li><li>金型製作・量産</li><li>工程安定・開発周期管理・機密保持</li><li>PEBAX、TPU、NYLON、PP、TPR、バイオ系</li><li>工場周辺の表面加工協力</li><li>統合製造ソリューション</li>",
    homeC2Text:
      "<li>社内金型工場、2D/3D設計</li><li>迅速試作で開発短縮</li><li>射出量産エリアと直結</li>",
    homeC3Text:
      "<li>染色、コールド転写、塗装、転写、メッキ</li><li>金型・射出と同一プログラムで調整</li>",
    homeC4Text:
      "<li>硬度、含水、加水分解、老化黄変、密度、耐摩耗、引張、保持力</li><li>出荷前社内実験室検査</li>",
    homeWhyKeyList:
      "<li>金型から表面加工まで工程一体</li><li>サンプル・量産リードタイムに競争力</li>",
    homeWhyList: "<li>国際フットウェアブランドと長期取引</li>",
    surfacePillar3Text:
      "<li>PP前に外観基準合意</li><li>ブランドRSL・制限物質に整合</li><li>出荷前検査と実験室検査の連携</li>",
  };

  var BULLETS_KO = {
    aboutCustomersText:
      "<li>Under Armour, adidas, Mizuno, New Balance, CCM</li><li>Danner, Reebok, Solid Gear, Caravan, ASICS</li><li>IDA, TravisMathew — 글로벌 파트너</li>",
    aboutCapacityText:
      "<li>기존 사출 설비로 진행 프로그램 지원</li><li>로드맵 목표 월 350만 켤레</li><li>샘플 약 3–5일(약 100켤레)</li><li>양산 보통 21–30일(수량별)</li>",
    moldPillar1Text:
      "<li>AutoCAD·Rhinoceros 3D 부품·금형 설계</li><li>DFM, 캐비티 밸런스, 배기·냉각</li><li>PEBAX, TPU, NYLON, PP, TPR 대응</li>",
    moldPillar2Text:
      "<li>3D 프린터·스캐너로 빠른 반복</li><li>미러 방전·기계 가공</li><li>합형, 텍스처, 연마는 외관 사양에 맞춤</li>",
    moldPillar3Text:
      "<li>자체 금형 공장, 필요 시 사출 금형 제작</li><li>T0 기준 치수·예방 정비</li><li>사출 양산 구역 직결</li>",
    moldOnestopText:
      "<li>컨셉 → 3D 프린트/스캔 → 강재 가공 → 시금형 → 양산</li><li>AutoCAD · Rhinoceros 3D · 3D 프린터 · 스캐너</li><li>미러 방전 · 가공 · 금형 창고</li><li>글로벌 신발 프로그램 기밀·단기 납기</li>",
    surfacePillar1Text:
      "<li>TPU, PEBAX, NYLON, PP, TPR 부품 염색·배색</li><li>콜드 전사·워터 전사</li><li>도장·도금(메탈·고광택)</li>",
    surfacePillar2Text:
      "<li>금형·사출·표면 가공 단일 프로그램 총괄</li><li>색판, 텍스처, 출하 창 정렬</li><li>BRICK 창고에서 인근 협력사로 부품 이동</li>",
    surfaceOnestopText:
      "<li>BRICK 사출 — 인근 인증 협력사 표면 가공</li><li>T0부터 양산까지 단일 일정</li><li>아웃솔, 플레이트, 미드솔 인서트, 기술 부품</li>",
    sustainRecycleText:
      "<li>브랜드 요건 시 <strong>재활용 함량·저환경 영향 수지</strong></li><li><strong>재활용 TPU</strong>, <strong>RNEW PEBAX</strong> 등</li><li>동일 실험실 검사 후 투입</li>",
    sustainBioText:
      "<li><strong>RNEW PEBAX</strong>, <strong>BIO TPU</strong>, <strong>BIO TPR</strong> — 아웃솔, 플레이트, 기술 인서트</li><li>색상·굽힘·내구 목표 정렬</li><li>사양·검증 절차 허용 시</li>",
    homeC1Text:
      "<li>사출기 110대 양산 지원</li><li>샘플 약 3–5일(약 100켤레), 양산 보통 21–30일</li>",
    rdP1:
      "<li>제품·소싱팀 구조화 검토</li><li>개정 관리 체크리스트에 결정 기록</li>",
    rdP2:
      "<li>프린트, 소프트 툴, 브리지 금형</li><li>강재 전 촉감·음향(해당 시)·조립 검증</li>",
    heelTestP:
      "<li>PP 승인 전 브랜드 RSL 정렬</li><li>프로그램별 내부 역학 기준</li>",
    pillar1Text:
      "<li>사출기 110대</li><li>전용 배색실</li><li>제품·금형 창고</li><li>실험실: 경도, 함수, 가수분해, 열화, 밀도, 내마모, 인장, 유지력</li>",
    pillar2Text:
      "<li>금형부터 표면 가공까지 원스톱 통합</li><li>전 공정 문서화 공정 관리</li><li>글로벌 파트너 품질·컴플라이언스 준수</li>",
    pillar3Text:
      "<li>엄격한 공차·안정 캐비티</li><li>외관 표면 기준</li><li>브랜드 검증 주기 정렬</li>",
    onestopLead:
      "<li>사내 CAD·3D 시제</li><li>금형·양산</li><li>공정 안정·개발 주기·기밀</li>",
    onestopBody:
      "<li>PEBAX, TPU, NYLON, PP, TPR, 바이오</li><li>공장 인근 표면 가공 협력</li><li>부품·금형을 넘는 통합 솔루션</li>",
    aboutOnestopText:
      "<li>사내 CAD·3D 시제</li><li>금형·양산</li><li>공정 안정·개발 주기·기밀</li><li>PEBAX, TPU, NYLON, PP, TPR, 바이오</li><li>공장 인근 표면 가공 협력</li><li>통합 제조 솔루션</li>",
    homeC2Text:
      "<li>사내 금형 공장, 2D/3D</li><li>빠른 시제, 개발 단축</li><li>사출 양산 구역 직결</li>",
    homeC3Text:
      "<li>염색, 콜드 전사, 도장, 전사, 도금</li><li>금형·사출 동일 프로그램 조율</li>",
    homeC4Text:
      "<li>경도, 함수, 가수분해, 열화, 밀도, 내마모, 인장, 유지력</li><li>출하 전 사내 실험실 검사</li>",
    homeWhyKeyList:
      "<li>금형~표면 가공 공정 통합</li><li>샘플·양산 납기 경쟁력</li>",
    homeWhyList: "<li>글로벌 신발 브랜드 장기 협력</li>",
    surfacePillar3Text:
      "<li>PP 전 외관 기준 합의</li><li>브랜드 RSL·제한물질 정렬</li><li>출하 전 검사·실험실 검사 연계</li>",
  };

  var BLOG_JA = {
    blogPost1Tag: "射出 · 2026年5月",
    blogPost1Title: "TPU部品のランナーとゲート",
    blogPost1Text: "鞋材は冷流道が基本。サイド・潜伏・ファンゲートの使い分けを整理します。",
    blogPost1Body:
      "<p>保圧を詰める前に、ランナーとゲートで充填の仕方、溶接線の位置、取り除き量が決まります。TPU・PEBAXの鞋部品は、曲げる位置、貼り合わせ面、見える面を先に整理してからゲートを選びます。</p>" +
      "<h3>冷流道（鞋向けの定番）</h3>" +
      "<p>当社の鞋プログラムは、金型板内のスプルー・ランナーが基本。金型コストを抑え、色替えしやすく、軟質エラストマーで現場が慣れた運用が取りやすいからです。</p>" +
      "<ul><li>単キャビ・少キャビ・試作金型に向く</li><li>サイクルが長いときはゲート冷デリに注意——ノズル温度を少し上げる、または潜伏ゲートを小さく</li><li>ランナーは長くしすぎない。軟いTPUは冷えたランナーに長く留めない</li></ul>" +
      "<h3>よく使うゲート</h3>" +
      "<ul><li><strong>サイド／タブゲート</strong>——加工が簡単。ヒンジから離れたヒールカウンターなどに</li><li><strong>潜伏（サブマリン）ゲート</strong>——開型で自動カット。剥離・接着面は避ける</li><li><strong>ファンゲート</strong>——広く薄い面で流れを広げ、ジェット・停滞マークを抑える</li></ul>" +
      "<p>覚えておくこと：リビングヒンジ以外で一番厚い所にゲート、最後に充填する向かい側にベント。試作前にDFMへ位置を書き、毎日ゲート移動の試作にならないように。</p>",
    blogRead1: "7分",
    blogPost2Tag: "材料 · 2026年4月",
    blogPost2Title: "PEBAXとRNEW PEBAX：成形条件と検証",
    blogPost2Text: "同一金型でも原料ルールは異なる——乾燥、溶融ウィンドウ、PP前の実験室承認。",
    blogRead2: "8分",
    blogPost3Tag: "射出 · 2026年3月",
    blogPost3Title: "TPU乾燥と溶融ウィンドウの管理",
    blogPost3Text: "含水TPUがシルバー・弱い溶接線を招く理由と、再現可能なバレルプロファイル。",
    blogRead3: "6分",
    blogPost4Tag: "金型 · 2026年2月",
    blogPost4Title: "薄肉TPU・PEBAXキャビティのベント設計",
    blogPost4Text: "焼けとフラッシュのバランス——深さ、長さ、配置の実務。",
    blogRead4: "6分",
    blogPost5Tag: "金型 · 2026年1月",
    blogPost5Title: "鞋金型のマルチキャビティバランス",
    blogPost5Text: "ランナー対称、ゲート径、鋼材調整——樹脂のせいにする前に。",
    blogRead5: "7分",
  };

  var BLOG_KO = {
    blogPost1Tag: "사출 · 2026년 5월",
    blogPost1Title: "TPU 부품 러너·게이트",
    blogPost1Text: "신발 소재는 냉류도가 기본. 사이드·잠수·팬 게이트 용도 정리.",
    blogPost1Body:
      "<p>보압 조정 전에 러너·게이트가 충진 형태, 용착선 위치, 스크랩량을 좌우합니다. TPU·PEBAX 신발 부품은 굽힘 위치, 접착면, 외관면을 먼저 정한 뒤 게이트를 고릅니다.</p>" +
      "<h3>냉류도(신발 소재 일반)</h3>" +
      "<p>당사 신발 프로그램은 금형 내 스프루·러너가 기본입니다. 금형 비용·색 변경·연질 엘라스토머 현장 운영에 유리합니다.</p>" +
      "<ul><li>단캐비·저캐비·시제 금형에 적합</li><li>사이클이 길면 게이트 냉슬러그 주의——노즐 온도 소폭 상향 또는 잠수 게이트 축소</li><li>러너는 과도하게 길지 않게. 연질 TPU는 차가운 러너에 오래 두지 않음</li></ul>" +
      "<h3>자주 쓰는 게이트</h3>" +
      "<ul><li><strong>사이드·탭 게이트</strong>——가공 간단. 힌지에서 먼 힐 카운터 등</li><li><strong>잠수(서브마린) 게이트</strong>——개형 시 자동 절단. 박리·접착면 회피</li><li><strong>팬 게이트</strong>——넓고 얇은 영역 유동 확산, 제팅·정체 자국 완화</li></ul>" +
      "<p>한 줄 요약: 리빙 힌지가 아닌 가장 두꺼운 곳에 게이트, 최종 충진 반대편 배기. 시금형 전 DFM에 위치 표기.</p>",
    blogRead1: "7분",
    blogPost2Tag: "소재 · 2026년 4월",
    blogPost2Title: "PEBAX vs RNEW PEBAX: 가공·검증",
    blogPost2Text: "동일 금형, 다른 원료 규칙——건조, 용융 윈도우, PP 전 실험실 승인.",
    blogRead2: "8분",
    blogPost3Tag: "사출 · 2026년 3월",
    blogPost3Title: "TPU 건조·용융 윈도우 관리",
    blogPost3Text: "습기 TPU가 실버·약한 용착선을 만드는 이유와 재현 가능한 배럴 프로파일.",
    blogRead3: "6분",
    blogPost4Tag: "금형 · 2026년 2월",
    blogPost4Title: "박벽 TPU·PEBAX 캐비티 배기",
    blogPost4Text: "번과 플래시 균형——깊이, 길이, 위치 실무.",
    blogRead4: "6분",
    blogPost5Tag: "금형 · 2026년 1월",
    blogPost5Title: "신발 금형 멀티캐비티 밸런스",
    blogPost5Text: "러너 대칭, 게이트, 강재 조정——수지 탓 전에.",
    blogRead5: "7분",
  };

  function bootstrap() {
    if (!window.MoldVN || !window.MoldVN.i18n) return;
    var i18n = window.MoldVN.i18n;
    var S = i18n.STRINGS;
    ["ja", "ko"].forEach(function (code) {
      if (i18n.LANGS.indexOf(code) === -1) i18n.LANGS.push(code);
      if (!S[code]) S[code] = {};
      extend(S[code], code === "ja" ? SHELL_JA : SHELL_KO);
      extend(S[code], code === "ja" ? PAGE_JA : PAGE_KO);
      extend(S[code], code === "ja" ? BULLETS_JA : BULLETS_KO);
      extend(S[code], code === "ja" ? BLOG_JA : BLOG_KO);
    });
    if (window.MoldVN.mergePageCopy) window.MoldVN.mergePageCopy();
    if (window.MoldVN.mergeBullets) window.MoldVN.mergeBullets();
    if (i18n.apply) i18n.apply(i18n.getLang ? i18n.getLang() : "en");
  }

  bootstrap();
  document.addEventListener("DOMContentLoaded", bootstrap);
  window.MoldVN = window.MoldVN || {};
  window.MoldVN.mergeJaKo = bootstrap;
})();
