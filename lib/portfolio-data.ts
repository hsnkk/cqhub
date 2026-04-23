export type PortfolioCategory =
  | "비즈니스"
  | "방송촬영"
  | "의료"
  | "전시회 및 세미나"
  | "일본어 교육";

/** 포트폴리오 페이지 열 순서 */
export const portfolioCategoryOrder: readonly PortfolioCategory[] = [
  "비즈니스",
  "방송촬영",
  "의료",
  "전시회 및 세미나",
  "일본어 교육",
] as const;

/** 접근성·DOM id용 (공백·한글 제목과 분리) */
export const portfolioCategorySlug: Record<PortfolioCategory, string> = {
  비즈니스: "business",
  방송촬영: "broadcast",
  의료: "medical",
  "전시회 및 세미나": "exhibition-seminar",
  "일본어 교육": "japanese-education",
};

export type PortfolioItem = {
  id: string;
  title: string;
  titleJa?: string;
  description: string;
  descriptionJa?: string;
  category: PortfolioCategory;
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: "biz-webtoon-studios",
    title: "웹툰·웹소설 스튜디오 다수",
    titleJa: "ウェブトゥーン・ウェブ小説スタジオ（多数）",
    description: "작업물 관련 및 계약 미팅 통역, IR 미팅 통역",
    descriptionJa: "制作物関連・契約ミーティング通訳、IRミーティング通訳",
    category: "비즈니스",
  },
  {
    id: "biz-cosmetics-manufacturers",
    title: "화장품 제조사 다수",
    titleJa: "化粧品メーカー（多数）",
    description: "화장품 총판 계약 및 물류·유통 관련 통역",
    descriptionJa: "総代理店契約、物流・流通関連の通訳",
    category: "비즈니스",
  },
  {
    id: "biz-apparel-brands",
    title: "어패럴 브랜드 다수",
    titleJa: "アパレルブランド（多数）",
    description: "댄스웨어·골프웨어·슈즈 등 비즈니스 통역",
    descriptionJa: "ダンスウェア・ゴルフウェア・シューズ等のビジネス通訳",
    category: "비즈니스",
  },
  {
    id: "biz-export-manufacturers",
    title: "정수기·도어락·소화기 제조사",
    titleJa: "浄水器・ドアロック・消火器メーカー",
    description: "수출 관련 비즈니스 통역",
    descriptionJa: "輸出関連のビジネス通訳",
    category: "비즈니스",
  },
  {
    id: "biz-automation-process",
    title: "자동화공정 제조사",
    titleJa: "自動化工程メーカー",
    description: "자동화 공정 설계 과정 및 계약 통역",
    descriptionJa: "自動化工程の設計プロセスおよび契約通訳",
    category: "비즈니스",
  },
  {
    id: "biz-auto-parts-1",
    title: "차량부품 제조사①",
    titleJa: "自動車部品メーカー①",
    description: "차량용 부품 설계·계약 통역",
    descriptionJa: "車載部品の設計・契約通訳",
    category: "비즈니스",
  },
  {
    id: "biz-auto-parts-2",
    title: "차량부품 제조사②",
    titleJa: "自動車部品メーカー②",
    description: "공장 투어 및 일본 수출 관련 통역",
    descriptionJa: "工場見学および日本向け輸出関連の通訳",
    category: "비즈니스",
  },
  {
    id: "biz-auto-parts-3",
    title: "차량부품 제조사③",
    titleJa: "自動車部品メーカー③",
    description: "공장 투어 및 한일 협력 프로젝트 관련 통역",
    descriptionJa: "工場見学および日韓協力プロジェクト関連の通訳",
    category: "비즈니스",
  },
  {
    id: "broadcast-tvchosun-supermatch",
    title: "TV조선 추석특집 한일 슈퍼매치",
    titleJa: "TV朝鮮 旧正月特番 日韓スーパーマッチ",
    description: "씨름 VS 스모 편 총괄 코디네이트 및 통역",
    descriptionJa: "シルム vs 相撲 編：総括コーディネートおよび通訳",
    category: "방송촬영",
  },
  {
    id: "broadcast-tvchosun-bapban",
    title: "TV조선 허영만의 백반기행",
    titleJa: "TV朝鮮『ホ・ヨンマンの定食紀行』",
    description: "여수편 게스트 통역, 도쿠시마편 현지 코디네이트",
    descriptionJa: "麗水編：ゲスト通訳／徳島編：現地コーディネート",
    category: "방송촬영",
  },
  {
    id: "broadcast-illit-haagendaz",
    title: "ILLIT 하겐다즈 광고 촬영",
    titleJa: "ILLIT ハーゲンダッツ広告撮影",
    description: "현장 동시 통역",
    descriptionJa: "現場での同時通訳",
    category: "방송촬영",
  },
  {
    id: "broadcast-kj-film-press",
    title: "한일 합작 영화 제작발표회",
    titleJa: "日韓合作映画 制作発表会",
    description: "제작발표회 동시 통역",
    descriptionJa: "制作発表会の同時通訳",
    category: "방송촬영",
  },
  {
    id: "broadcast-actor-fanmeeting",
    title: "일본 배우 팬미팅",
    titleJa: "日本俳優 ファンミーティング",
    description:
      "배우 H씨 한국 팬미팅 전담 통역(2024~), 배우 K씨 한국 팬미팅 기획·운영 및 통역(2025~)",
    descriptionJa:
      "俳優H氏：韓国ファンミ専属通訳（2024〜）／俳優K氏：韓国ファンミの企画・運営および通訳（2025〜）",
    category: "방송촬영",
  },
  {
    id: "medical-clinics-100plus",
    title: "성형외과·피부과·안과·치과 현장",
    titleJa: "美容外科・皮膚科・眼科・歯科（現場）",
    description: "2026년 기준 100건 이상 통역 경력",
    descriptionJa: "2026年時点で100件以上の通訳経験",
    category: "의료",
  },
  {
    id: "medical-university-hospital",
    title: "대학병원",
    titleJa: "大学病院",
    description: "각종 질환 치료 관련 수행 통역",
    descriptionJa: "各種疾患の治療に関する随行通訳",
    category: "의료",
  },
  {
    id: "expo-sportec",
    title: "SPORTEC 전시회",
    titleJa: "SPORTEC 展示会",
    description: "일본 최대 피트니스 전시회 주최사 전담 통역(2025–2026)",
    descriptionJa: "日本最大級フィットネス展示会 主催社の専属通訳（2025–2026）",
    category: "전시회 및 세미나",
  },
  {
    id: "expo-spoex",
    title: "SPOEX 전시회",
    titleJa: "SPOEX 展示会",
    description: "피트니스 전시회 2025, 2026 비즈니스 통역",
    descriptionJa: "フィットネス展示会（2025・2026）ビジネス通訳",
    category: "전시회 및 세미나",
  },
  {
    id: "expo-content-insight",
    title: "CONTENT INS!GHT 세미나",
    titleJa: "CONTENT INS!GHT セミナー",
    description: "문체부·콘진원 주최 세미나 동시 통역",
    descriptionJa: "文化体育観光部・韓国コンテンツ振興院 主催セミナーの同時通訳",
    category: "전시회 및 세미나",
  },
  {
    id: "expo-smartfarm-ai",
    title: "스마트팜·AI 스타트업 박람회",
    titleJa: "スマートファーム・AIスタートアップ博覧会",
    description: "심포지엄·박람회 동시 통역",
    descriptionJa: "シンポジウム・展示会の同時通訳",
    category: "전시회 및 세미나",
  },
  {
    id: "expo-pet-cpr-society",
    title: "일본 펫 심폐소생술학회 세미나",
    titleJa: "日本 ペット心肺蘇生学会 セミナー",
    description: "세미나 동시 통역",
    descriptionJa: "セミナーの同時通訳",
    category: "전시회 및 세미나",
  },
  {
    id: "expo-pia-2024",
    title: "필라테스 아시아 컨벤션(PIA)",
    titleJa: "ピラティス・アジア・コンベンション（PIA）",
    description: "PIA 2024 세미나 동시 통역",
    descriptionJa: "PIA 2024 セミナーの同時通訳",
    category: "전시회 및 세미나",
  },
  {
    id: "edu-sme-2companies",
    title: "중소기업 2개사 일본어 교육",
    titleJa: "中小企業2社向け 日本語教育",
    description: "사원 대상 일본어 교육 및 세미나 진행",
    descriptionJa: "社員向け日本語教育およびセミナー実施",
    category: "일본어 교육",
  },
];
