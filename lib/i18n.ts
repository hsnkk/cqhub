export type Locale = "ko" | "ja";

export const defaultLocale: Locale = "ko";

export const isLocale = (value: string): value is Locale =>
  value === "ko" || value === "ja";

export type Dictionary = {
  common: {
    skipToMain: string;
    language: string;
  };
  nav: {
    home: string;
    about: string;
    portfolio: string;
    contact: string;
  };
  home: {
    heroLead: string;
    contactCta: string;
    currentSlideLabel: string;
    goToSlideLabel: string;
    prevImage: string;
    nextImage: string;
    slideAlt: {
      expoMeeting: string;
      simultaneousBooth: string;
      onSiteShoot: string;
      seminarMeeting: string;
      sportsInterview: string;
      factoryBriefing: string;
    };
    strengthTitle: string;
    strengthItems: Array<{ title: string; body: string }>;
    servicesPreviewTitle: string;
    servicesPreviewEyebrow: string;
    servicesPreviewCards: Array<{
      id: string;
      title: string;
      subTitle?: string;
      description: string;
      href: string;
    }>;
    ctaHeading: string;
    ctaBody: string;
  };
  pages: {
    about: {
      title: string;
      roleLine: string;
      bullets: string[];
      quote: string;
      bodyLines: string[];
    };
    contact: {
      title: string;
      lead: string;
      formTitle: string;
      fields: {
        company: string;
        position: string;
        name: string;
        phone: string;
        email: string;
        date: string;
        datePlaceholder: string;
        hours: string;
        hoursPlaceholder: string;
        location: string;
        locationPlaceholder: string;
        field: string;
        fieldPlaceholder: string;
        details: string;
        detailsPlaceholder: string;
      };
      actions: {
        submitting: string;
        submit: string;
        openMailApp: string;
      };
    };
    portfolio: {
      title: string;
      eyebrow: string;
      lead: string;
      categoryLabels: Record<"비즈니스" | "방송촬영" | "의료" | "전시회 및 세미나" | "일본어 교육", string>;
    };
    service: {
      title: string;
      sections: Array<{ id: string; title: string; bullets: string[] }>;
    };
  };
  header: {
    primaryNavLabel: string;
    mobileNavLabel: string;
    openMenu: string;
    closeMenu: string;
    switchToKo: string;
    switchToJa: string;
  };
  footer: {
    addressSr: string;
    brandLine: string;
    businessInfo: string;
  };
};

export const dictionaries: Record<Locale, Dictionary> = {
  ko: {
    common: {
      skipToMain: "본문으로 건너뛰기",
      language: "언어",
    },
    nav: {
      home: "홈",
      about: "대표소개",
      portfolio: "분야별 경력",
      contact: "견적 문의",
    },
    home: {
      heroLead: "고객이 만족하는 현장을 이해하는 통역 에이전시",
      contactCta: "문의하기",
      currentSlideLabel: "현재 슬라이드 {current} / {total}",
      goToSlideLabel: "슬라이드 {n}로 이동",
      prevImage: "이전 이미지",
      nextImage: "다음 이미지",
      slideAlt: {
        expoMeeting: "전시회 비즈니스 미팅 통역",
        simultaneousBooth: "동시통역 부스 운영",
        onSiteShoot: "촬영 현장 통역 지원",
        seminarMeeting: "세미나·회의 통역",
        sportsInterview: "스포츠 인터뷰 통역",
        factoryBriefing: "제조 현장 브리핑 통역",
      },
      strengthTitle: "CQ HUB의 차별화 포인트",
      strengthItems: [
        {
          title: "일본 현지 실무 경험 기반 통역",
          body: "현지 업무와 문화를 정확히 이해하여, 상황에 맞는 자연스러운 커뮤니케이션을 제공합니다.",
        },
        {
          title: "전문 분야까지 대응 가능한 통역 역량",
          body: "수출무역・제조・IT・의료・방송촬영 등 다양한 현장 경험을 바탕으로, 전문적인 내용도 정확하게 전달합니다.",
        },
        {
          title: "전국 · 일본 현지까지 대응 가능한 통역",
          body: "한국 전 지역은 물론 일본 현지 출장까지, 다양한 현장 경험을 바탕으로 안정적으로 대응합니다.",
        },
      ],
      servicesPreviewTitle: "서비스",
      servicesPreviewEyebrow: "Services",
      servicesPreviewCards: [
        {
          id: "simultaneous",
          title: "동시통역",
          subTitle: "실시간으로 끊김 없이 전달되는 통역",
          description: "제조·IT·계약·IR 등 기업 간 소통을 정확하고 빠르게 지원합니다.",
          href: "",
        },
        {
          id: "consecutive",
          title: "순차통역",
          subTitle: "정확한 전달을 위한 통역 방식",
          description: "미팅·계약·상담 등 중요한 커뮤니케이션에서 정확도를 높입니다.",
          href: "",
        },
        {
          id: "escort",
          title: "수행통역",
          subTitle: "현장에 최적화된 동행통역",
          description: "출장·방문·미팅 등 상황에 맞춰 유연하게 대응합니다.",
          href: "",
        },
        {
          id: "business-interp",
          title: "비즈니스 통역",
          subTitle: "전문 분야 비즈니스 통역",
          description:
            "제조·IT·무역·방송촬영·의료 등 실무 중심 환경에서 안정적으로 지원합니다.",
          href: "",
        },
        {
          id: "local-coordinate",
          title: "한국·일본 현지 코디네이트",
          description:
            "촬영·출장·행사 진행 시 커뮤니케이션은 물론, 각종 캐스팅·차량·장소 섭외까지 통합 지원합니다.",
          href: "",
        },
        {
          id: "japan-edu",
          title: "일본어 교육",
          description: "기업 대상 사원 일본어 교육 및 세미나",
          href: "",
        },
      ],
      ctaHeading: "한국과 일본을 연결하는 통역",
      ctaBody: "현장에 맞는 최적의 통역을 제안드립니다.",
    },
    pages: {
      about: {
        title: "대표소개",
        roleLine: "대표",
        bullets: [
          "· 일본 현지 7년 거주",
          "· 前 일본 대기업 및 삼성 오사카 연구소 등 근무(통·번역 담당)",
          "· 現 일본어 통역 에이전시 CQ HUB 운영 (2024년 5월 개업)",
        ],
        quote: "현장을 연결하는 통역을 제공합니다.",
        bodyLines: [
          "안녕하세요.",
          "CQ HUB 대표 최찬규입니다.",
          "저희는 다양한 통역 현장에서 쌓은 경험을 바탕으로 상황과 맥락에 맞는 통역을 제공해 드리고 있습니다.",
          "단순한 언어 전달에 그치지 않고, 현장의 흐름과 의도를 함께 이해하여 실질적인 커뮤니케이션이 이루어지도록 지원합니다.",
          "또한 다양한 전문 분야를 아우르며, 국내 전 지역 및 일본 현지 출장까지 상황에 맞춰 유연하게 대응하고 있습니다.",
          "신뢰할 수 있는 파트너로 함께하겠습니다.",
        ],
      },
      contact: {
        title: "문의",
        lead: "통역 일정과 분야를 알려 주시면 빠르게 검토 후 연락드리겠습니다.",
        formTitle: "문의 양식",
        fields: {
          company: "회사명",
          position: "직책",
          name: "이름",
          phone: "연락처",
          email: "이메일",
          date: "통역 날짜",
          datePlaceholder: "예: 2026-04-15",
          hours: "통역 시간 (시간)",
          hoursPlaceholder: "0",
          location: "장소",
          locationPlaceholder: "도시·장소",
          field: "분야",
          fieldPlaceholder: "비즈니스 / 방송 / 의료 등",
          details: "내용",
          detailsPlaceholder: "일정, 언어 방향, 참석자 등",
        },
        actions: {
          submitting: "전송 중…",
          submit: "문의 보내기",
          openMailApp: "메일 앱으로 보내기",
        },
      },
      portfolio: {
        title: "분야별 경력",
        eyebrow: "Work",
        lead: "대표 프로젝트를 분야별로 정리했습니다. 자세한 레퍼런스는 문의 시 안내드립니다.",
        categoryLabels: {
          비즈니스: "비즈니스",
          방송촬영: "방송촬영",
          의료: "의료",
          "전시회 및 세미나": "전시회 및 세미나",
          "일본어 교육": "일본어 교육",
        },
      },
      service: {
        title: "서비스",
        sections: [
          {
            id: "business",
            title: "비즈니스 통역",
            bullets: [
              "설계·제조·기술·IT 미팅",
              "계약·수출입·IR 미팅",
              "삼성·혼다 등 대기업 동시 통역 경험",
              "주주총회·이사회·직원 교육",
            ],
          },
          {
            id: "broadcast",
            title: "방송 · 촬영 통역",
            bullets: [
              "인터뷰·다큐·언론 촬영",
              "콘서트·팬미팅 테크니컬 통역",
              "Netflix 등 드라마 현장 지원",
              "아이돌·모델 광고 촬영",
            ],
          },
          {
            id: "medical",
            title: "의료 통역",
            bullets: [
              "병원·외래 진료 동행",
              "피부과·성형외과 시술 설명",
              "희귀질환·치료 관련 통역",
              "2025년 기준 다수 현장 경험",
            ],
          },
        ],
      },
    },
    header: {
      primaryNavLabel: "주요 메뉴",
      mobileNavLabel: "모바일 메뉴",
      openMenu: "메뉴 열기",
      closeMenu: "메뉴 닫기",
      switchToKo: "한국어/日本語",
      switchToJa: "한국어/日本語",
    },
    footer: {
      addressSr: "주소",
      brandLine: "CQ HUB 씨큐허브",
      businessInfo:
        "사업자 : 104-11-69781\n대표 : 최찬규\n주소 : 인천광역시 부평구 부평대로 132, 1317호\nE-mail : info.cqhub@gmail.com",
    },
  },
  ja: {
    common: {
      skipToMain: "本文へスキップ",
      language: "言語",
    },
    nav: {
      home: "ホーム",
      about: "代表紹介",
      portfolio: "分野別実績",
      contact: "お問い合わせ",
    },
    home: {
      heroLead: "現場を深く理解し、価値あるコミュニケーションを実現する通訳エージェンシー",
      contactCta: "お問い合わせ",
      currentSlideLabel: "現在のスライド {current} / {total}",
      goToSlideLabel: "スライド {n} へ移動",
      prevImage: "前の画像",
      nextImage: "次の画像",
      slideAlt: {
        expoMeeting: "展示会での商談通訳",
        simultaneousBooth: "同時通訳ブース運営",
        onSiteShoot: "撮影現場での通訳サポート",
        seminarMeeting: "セミナー・会議通訳",
        sportsInterview: "スポーツインタビュー通訳",
        factoryBriefing: "製造現場でのブリーフィング通訳",
      },
      strengthTitle: "CQ HUBの強み",
      strengthItems: [
        {
          title: "日本現地での実務経験に基づく通訳",
          body: "現地の業務および文化を深く理解し、状況に応じた自然で的確なコミュニケーションを提供しております。",
        },
        {
          title: "専門分野にも対応可能な通訳力",
          body: "貿易・製造・IT・医療・放送撮影など幅広い現場経験をもとに、専門性の高い内容にも正確に対応しております。",
        },
        {
          title: "韓国全国および日本各地への対応力",
          body: "韓国全域はもちろん、日本現地への出張案件にも柔軟かつ安定的に対応しております。",
        },
      ],
      servicesPreviewTitle: "サービス",
      servicesPreviewEyebrow: "Services",
      servicesPreviewCards: [
        {
          id: "simultaneous",
          title: "同時通訳",
          subTitle: "リアルタイムで途切れのない通訳",
          description: "製造・IT・契約・IRなど、企業間コミュニケーションを正確かつ迅速に支援しております。",
          href: "",
        },
        {
          id: "consecutive",
          title: "逐次通訳",
          subTitle: "正確な意思伝達を実現する通訳方式",
          description: "ミーティング・契約・商談など重要な場面において、精度の高いコミュニケーションを支援いたします。",
          href: "",
        },
        {
          id: "escort",
          title: "随行通訳",
          subTitle: "現場に最適化された同行通訳",
          description: "出張・訪問・ミーティングなど、状況に応じて柔軟に対応しております。",
          href: "",
        },
        {
          id: "business-interp",
          title: "ビジネス通訳",
          subTitle: "専門分野に特化した通訳対応",
          description:
            "製造・IT・貿易・放送撮影・医療など、実務中心の現場において安定した通訳サービスを提供しております。",
          href: "",
        },
        {
          id: "local-coordinate",
          title: "韓国・日本現地コーディネート",
          description:
            "撮影・出張・イベント運営における通訳対応に加え、キャスティング・車両・ロケーション手配まで一括して支援しております。",
          href: "",
        },
        {
          id: "japan-edu",
          title: "日本語教育",
          description: "企業様向けの日本語研修およびセミナーを提供しております。",
          href: "",
        },
      ],
      ctaHeading: "韓国と日本をつなぐ通訳サービス",
      ctaBody: "現場に最適な通訳プランをご提案いたします。",
    },
    pages: {
      about: {
        title: "代表紹介",
        roleLine: "代表",
        bullets: [
          "・日本に7年間在住",
          "・元 日本の大手企業およびサムスン大阪研究所などに勤務（通訳・翻訳担当）",
          "・現 日韓通訳エージェンシー CQ HUB 運営（2024年5月開業）",
        ],
        quote: "現場をつなぐ通訳サービスを提供しております。",
        bodyLines: [
          "はじめまして。",
          "CQ HUB 代表のチェ・チャンギュと申します。",
          "これまで多様な通訳現場で培ってきた経験をもとに、状況や文脈に即した最適な通訳サービスを提供しております。",
          "単なる言語の置き換えにとどまらず、現場の流れや意図まで正確に把握し、実質的なコミュニケーションの実現を支援いたします。",
          "また幅広い専門分野に対応し、韓国全域および日本各地への出張案件にも柔軟に対応しております。",
          "信頼できるパートナーとして、長期的にご一緒できましたら幸いです。",
        ],
      },
      contact: {
        title: "お問い合わせ",
        lead: "通訳のご希望日程および分野をお知らせいただけましたら、内容を確認のうえ迅速にご連絡申し上げます。",
        formTitle: "お問い合わせフォーム",
        fields: {
          company: "会社名",
          position: "役職",
          name: "お名前",
          phone: "電話番号",
          email: "メールアドレス",
          date: "通訳日",
          datePlaceholder: "例: 2026-04-15",
          hours: "通訳時間（時間）",
          hoursPlaceholder: "0",
          location: "場所",
          locationPlaceholder: "都市・会場など",
          field: "分野",
          fieldPlaceholder: "ビジネス / 放送 / 医療 など",
          details: "詳細",
          detailsPlaceholder: "日程、言語方向、参加者情報などをご記入ください",
        },
        actions: {
          submitting: "送信中…",
          submit: "送信する",
          openMailApp: "メールアプリで送信",
        },
      },
      portfolio: {
        title: "分野別実績",
        eyebrow: "Work",
        lead: "代表的なプロジェクト実績を分野別にご紹介しております。詳細につきましてはお問い合わせ時にご案内いたします。",
        categoryLabels: {
          비즈니스: "ビジネス",
          방송촬영: "放送・撮影",
          의료: "医療",
          "전시회 및 세미나": "展示会・セミナー",
          "일본어 교육": "日本語教育",
        },
      },
      service: {
        title: "サービス",
        sections: [
          {
            id: "business",
            title: "ビジネス通訳",
            bullets: [
              "設計・製造・技術・IT関連ミーティング",
              "契約・輸出入・IR関連対応",
              "サムスン・ホンダ等 大手企業での同時通訳経験",
              "株主総会・取締役会・社員研修",
            ],
          },
          {
            id: "broadcast",
            title: "放送・撮影通訳",
            bullets: [
              "インタビュー・ドキュメンタリー・報道撮影",
              "コンサート・ファンミーティングでのテクニカル通訳",
              "Netflix等のドラマ現場での通訳支援",
              "アイドル・モデルの広告撮影対応",
            ],
          },
          {
            id: "medical",
            title: "医療通訳",
            bullets: [
              "病院・外来診療の同行通訳",
              "皮膚科・美容外科の施術説明対応",
              "希少疾患および治療関連通訳",
              "多数の現場経験に基づく対応",
            ],
          },
        ],
      },
    },
    header: {
      primaryNavLabel: "メインメニュー",
      mobileNavLabel: "モバイルメニュー",
      openMenu: "メニューを開く",
      closeMenu: "メニューを閉じる",
      switchToKo: "한국어/日本語",
      switchToJa: "한국어/日本語",
    },
    footer: {
      addressSr: "住所",
      brandLine: "CQ HUB シーキューハブ",
      businessInfo:
        "事業者番号 : 104-11-69781\n代表 : チェ・チャンギュ\n住所 : 大韓民国 仁川広域市 富平区 富平大路 132, 1317号\nE-mail : info.cqhub@gmail.com",
    },
  },
};

