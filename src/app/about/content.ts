export type Lang = "ko" | "en" | "ja";

type Item = { text: string; link?: string };

type Project = {
  name: string;
  sub?: string;
  period: string;
  note?: string;
  items: Item[];
};

type Career = {
  year: string;
  until: string;
  current?: boolean;
  company: string;
  role: string;
  location?: string;
  intro?: string;
  projects: Project[];
};

export type AboutContent = {
  name: string;
  altName: string;
  title: string;
  description: string;
  careerLine: [string, string];
  intro: string;
  photoAlt: string;
  toCareer: string;
  toContact: string;
  glanceLabel: string;
  glance: { num: string; unit: string; label: string }[];
  highlights: { title: string; desc: string }[];
  press: { source: string; title: string; cta: string };
  expertise: { title: string; desc: string }[];
  currentLabel: string;
  articleLabel: string;
  careers: Career[];
  education: { year: string; school: string; desc: string }[];
  certLabel: string;
  cert: string;
  languages: { name: string; level: string }[];
};

const NEWS_LINK = "https://n.news.naver.com/article/366/0000954577";

export const ABOUT: Record<Lang, AboutContent> = {
  ko: {
    name: "최재형",
    altName: "Jaehyung Choi",
    title: "소개",
    description: "재무전문가 21년, 제조업에서 IT 그리고 금융업까지. 최재형의 경력, 전문성, 연락처",
    careerLine: ["재무전문가 21년,", "제조업에서 IT 그리고 금융업까지"],
    intro:
      "삼성전자, NAVER, LINE 그룹에서 21년간 재무를 다뤄왔습니다. LINE에서는 모바일 결제 LINE Pay, 가상자산 거래소 LINE Xenesis, Web3 기업 LINE NEXT 세 신설 법인의 CFO를 맡아 금융 라이선스 취득과 서비스 출시부터 결산과 감사, 자금, 경영계획, 내부통제, 투자 유치까지 규제 산업 신사업의 재무 체계를 처음부터 설계하고 운영해 왔습니다. 일본에서 10년을 일하며 한국어, 일본어, 영어로 규제당국, 감사법인, 투자자와 직접 소통해 왔습니다. 2027년 1월부터는 넥스트증권에서 일합니다.",
    photoAlt: "책장이 벽을 채운 서재에서 책상에 기대 선 최재형",
    toCareer: "경력 보기 →",
    toContact: "연락하기 →",
    glanceLabel: "한눈에 보기",
    glance: [
      { num: "21", unit: "년", label: "재무 경력" },
      { num: "3", unit: "곳", label: "신설 법인 CFO" },
      { num: "3", unit: "개국", label: "결제 라이선스 취득" },
      { num: "1,800", unit: "억 원", label: "투자 유치 딜 리드" },
      { num: "10", unit: "년", label: "일본 주재" },
    ],
    highlights: [
      { title: "규제 금융 신사업 출시", desc: "일본, 대만, 태국 3개국 간편결제 라이선스를 나라마다 약 6개월 안에 취득하고, 일본 가상자산교환업 등록을 법인 설립 후 1년 안에 마쳐 사업을 열었습니다." },
      { title: "결산과 감사", desc: "LINE NEXT에서 Big 4 감사로 4개 회계연도 연속 적정의견의 개별, 연결 감사보고서를 발행했고, LINE Xenesis에서는 J-GAAP와 IFRS 두 기준의 감사를 함께 대응했습니다." },
      { title: "투자 유치와 상장", desc: "Crescendo Equity Partners의 1,800억 원 성장 투자를 딜 리드로 성사시켰고, LINE Pay 대만 법인의 투자 유치와 대만 증권거래소 상장을 재무 총괄로 지원했습니다." },
      { title: "플랫폼 성장 재무", desc: "LINE Pay Japan의 계획, 예산, 실적 관리를 총괄했고, 가상자산 서비스 Unifi의 사용량 기반 성장 모델을 만들어 출시 결정을 도왔습니다." },
      { title: "재무 조직 리딩", desc: "한국과 일본에 걸친 재무 조직을 총괄했고, 미국과 일본 자회사의 CFO와 현지 등기이사를 겸했습니다." },
    ],
    press: { source: "더벨, 2023.08.04", title: "라인, ‘블록체인’ 개척 5년…최재형 제네시스 CFO 뒷심", cta: "기사 읽기 ↗" },
    expertise: [
      { title: "결산과 연결회계", desc: "K-GAAP, J-GAAP, IFRS 결산과 Big 4 감사 대응. 신설 법인마다 연결회계를 직접 셋업" },
      { title: "규제 대응과 내부통제", desc: "일본 FSA, JVCEA를 포함한 3개국 금융 규제 대응, SOX와 ICFR 수준의 내부통제 설계" },
      { title: "신사업 재무기획", desc: "3개 신설 법인의 출범 단계 사업계획과 사업성 검토, 제약 요인을 미리 짚은 실행 대안 제시" },
      { title: "거래와 정산 구조", desc: "결제 서비스의 가맹점 정산과 이용자 자금 보전, 거래소 고객자산 분별관리 설계" },
      { title: "자금과 유동성", desc: "기업자금관리사. 해외 자회사 자금 조달과 글로벌 자회사 간 자금운영 프로세스 정립" },
      { title: "재무 시스템", desc: "일본 자회사(현 LINE)에 본사 재무와 빌링 시스템 도입, 신규 사업마다 초기 재무 시스템 구축" },
      { title: "AI 활용", desc: "리포팅, 기안 작성 같은 반복 업무의 AI 자동화, 개인 프로젝트 앱 MD Cast와 Lexi 출시" },
      { title: "외국어 커뮤니케이션", desc: "일본어로 정부 대관과 감사법인 협의, 영어로 미국과 싱가포르 자회사 설립 업무 수행" },
    ],
    currentLabel: "재직 중",
    articleLabel: "기사 ↗",
    careers: [
      { year: "2027", until: "1월부터", current: true, company: "넥스트증권", role: "CFO", projects: [] },
      {
        year: "2014",
        until: "2026년 12월까지",
        company: "LINE 그룹",
        role: "자회사 CFO, 결제와 가상자산, Web3 신사업",
        location: "서울, 도쿄 (2024년까지 일본 근무)",
        intro: "LINE Corporation의 뉴욕, 도쿄 증권거래소 상장 기간에 SOX와 ICFR 프로세스 상세 설계에 참여했고, 이후 각 자회사 CFO로서 모회사 기준에 맞춘 내부 프로세스와 통제를 구축했습니다.",
        projects: [
          {
            name: "LINE NEXT",
            sub: "Web3, CFO",
            period: "2022 – 2026",
            items: [
              { text: "개별과 연결 결산, 세무, 자금, 경영관리, 외부감사, 이사회와 주주총회 운영까지 재무 전 영역 총괄" },
              { text: "Crescendo Equity Partners의 1,800억 원 성장 투자를 딜 리드로 주도. 밸류에이션, 텀시트, 계약 협상, DD를 직접 수행", link: NEWS_LINK },
              { text: "미국, 일본 자회사 CFO와 현지 등기이사 겸직, Big 4 감사로 4개 회계연도 연속 적정의견" },
              { text: "가상자산 회계 정책과 지출, 가상자산 관리 내부통제 구축, 규제가 불명확한 영역의 리스크 검토 기준 정립" },
              { text: "경영회의, 이사회, 주주총회로 이어지는 거버넌스 체제와 규정 제정 주도" },
              { text: "Jira와 Confluence 데이터를 AI가 매일 정리하는 재무 조직 업무 관리 체계 구축" },
            ],
          },
          {
            name: "LINE Pay",
            sub: "일본, 대만, 태국 모바일 결제, CFO",
            period: "2014 – 2023",
            items: [
              { text: "3개국 간편결제 라이선스 취득과 은행 등 필수 제휴 계약 총괄, 일본 FSA 등 규제당국 심사 대응" },
              { text: "가맹점 정산 흐름과 자금이동업 규제에 따른 이용자 자금 보전 체계 설계" },
              { text: "LINE Pay Japan 연간 계획, Rolling Forecast, 예산, 실적 보고 총괄. 이후 PayPay로 통합" },
              { text: "VISA와 LINE Pay 전용 신용카드 출시 협상, 7-Eleven 도입 시 결제 수수료 협상 가이드 제시" },
              { text: "대만 법인의 투자 유치 협상과 대만 증권거래소 상장 지원" },
            ],
          },
          {
            name: "LINE Xenesis",
            sub: "가상자산 거래소, CFO",
            period: "2019 – 2026",
            note: "겸직",
            items: [
              { text: "법인 설립과 일본 가상자산교환업 등록 총괄, 설립 후 1년 안에 등록과 사업 개시" },
              { text: "고객 예치 자산의 분별관리 체계 설계" },
              { text: "규제 보고용 J-GAAP와 모회사 연결용 IFRS 재무제표를 함께 작성하고 각각 감사보고서 발행" },
              { text: "FSA 정기 검사와 JVCEA 자율규제 대응 체계 수립" },
            ],
          },
        ],
      },
      {
        year: "2008",
        until: "2014년까지",
        company: "NAVER",
        role: "경영관리팀",
        location: "서울, 도쿄",
        projects: [
          {
            name: "서울",
            period: "2008 – 2012",
            items: [
              { text: "NAVER 쇼핑 사업기획과 연간 예산 관리" },
              { text: "NAVER Cloud와 NAVER Financial 전신 법인의 분사 기획 지원" },
              { text: "광고주 부도로 생긴 매출채권을 법원 공탁금 배당 신청으로 사내 최초 회수하고, 광고주 부실 위험을 미리 판단하는 프로세스 구축" },
            ],
          },
          {
            name: "도쿄 파견",
            sub: "NHN Japan (현 LINE)",
            period: "2012 – 2014",
            items: [
              { text: "본사 재무 시스템을 도입하고 앱 결제를 추적하는 빌링 시스템을 구축해 결산 기반 마련" },
              { text: "LINE 상장 준비 과정에서 30여 개 자회사의 연결 결산 체제 정비" },
            ],
          },
        ],
      },
      {
        year: "2005",
        until: "2008년까지",
        company: "삼성전자",
        role: "경영지원, LCD 총괄",
        location: "기흥, 천안, 탕정",
        projects: [
          {
            name: "LCD 총괄 경영지원",
            period: "2005 – 2008",
            items: [
              { text: "설비투자 의사결정을 위한 중장기 경영계획 수립, 생산 capa와 수율, 제품 믹스 시나리오 시뮬레이션" },
              { text: "연간 사업계획, 제품별 원가 결산과 수익성 보고, 월간 경영진 보고 체계 정립" },
              { text: "Target Cost Management 프로세스를 만들고 과다 발주를 조기에 발견해 약 20억 원의 손실 가능성 차단 (우수사원 선정)" },
            ],
          },
        ],
      },
    ],
    education: [
      { year: "2025", school: "서울대학교", desc: "경영전문대학원 과정 수료 (비학위), 재무 전략과 기업가치평가" },
      { year: "2005", school: "연세대학교", desc: "경영학 학사, Yonsei Venture 회장 역임" },
    ],
    certLabel: "자격",
    cert: "기업자금관리사 (한국CFO협회)",
    languages: [
      { name: "한국어", level: "모국어" },
      { name: "일본어", level: "원어민 수준 (JLPT N1)" },
      { name: "영어", level: "비즈니스 유창 (TOEIC 950)" },
    ],
  },

  en: {
    name: "Jaehyung Choi",
    altName: "최재형",
    title: "About",
    description: "21 years in finance, from manufacturing to IT and financial services. Career, expertise and contact of Jaehyung Choi",
    careerLine: ["21 years in finance,", "from manufacturing to IT and financial services"],
    intro:
      "I have spent 21 years in finance at Samsung Electronics, NAVER and the LINE group. At LINE, I served as CFO of three newly founded companies: the mobile payment service LINE Pay, the crypto exchange LINE Xenesis and the Web3 company LINE NEXT. From securing financial licenses and launching services to closing and audit, treasury, business planning, internal control and fundraising, I designed and ran the finance function of new businesses in regulated industries from the ground up. Having worked in Japan for ten years, I work directly with regulators, auditors and investors in Korean, Japanese and English. From January 2027, I am with Next Securities.",
    photoAlt: "Jaehyung Choi leaning on a desk in a study lined with bookshelves",
    toCareer: "See career →",
    toContact: "Get in touch →",
    glanceLabel: "At a glance",
    glance: [
      { num: "21", unit: "yrs", label: "in finance" },
      { num: "3", unit: "", label: "new companies as CFO" },
      { num: "3", unit: "", label: "countries of payment licenses" },
      { num: "₩180", unit: "B", label: "fundraising led as deal lead" },
      { num: "10", unit: "yrs", label: "based in Japan" },
    ],
    highlights: [
      { title: "Launching regulated financial businesses", desc: "Secured mobile payment licenses in Japan, Taiwan and Thailand within about six months in each country, and completed crypto exchange registration in Japan within a year of incorporation." },
      { title: "Closing and audit", desc: "Issued standalone and consolidated audit reports with clean opinions from a Big 4 firm for four consecutive fiscal years at LINE NEXT, and handled audits under both J-GAAP and IFRS at LINE Xenesis." },
      { title: "Fundraising and listing", desc: "Closed a ₩180 billion growth investment from Crescendo Equity Partners as deal lead, and supported LINE Pay Taiwan’s fundraising and listing on the Taiwan Stock Exchange as head of finance." },
      { title: "Platform growth finance", desc: "Led planning, budgeting and performance management for LINE Pay Japan, and built a usage-based growth model for the crypto service Unifi to support its launch decision." },
      { title: "Leading finance teams", desc: "Led finance teams across Korea and Japan, and served as CFO and local director of subsidiaries in the US and Japan." },
    ],
    press: { source: "The Bell (Korean), 2023.08.04", title: "LINE’s five years pioneering blockchain, and the staying power of CFO Jaehyung Choi", cta: "Read the article ↗" },
    expertise: [
      { title: "Closing and consolidation", desc: "K-GAAP, J-GAAP and IFRS closing and Big 4 audits. Set up consolidation at every new company" },
      { title: "Regulation and internal control", desc: "Financial regulation in three countries including Japan’s FSA and JVCEA, and SOX and ICFR level controls" },
      { title: "New business finance", desc: "Business plans and feasibility reviews for three new companies, with workable options that address constraints early" },
      { title: "Transactions and settlement", desc: "Merchant settlement and user fund protection for payments, and segregation of customer assets at an exchange" },
      { title: "Treasury and liquidity", desc: "Certified Treasury Manager. Funding for overseas subsidiaries and cash management across global subsidiaries" },
      { title: "Finance systems", desc: "Brought HQ finance and billing systems to the Japanese subsidiary (now LINE), and built early finance systems for each new business" },
      { title: "Using AI", desc: "Automated recurring work such as reporting and approval drafts with AI, and released personal apps MD Cast and Lexi" },
      { title: "Working across languages", desc: "Government relations and audit discussions in Japanese, and subsidiary setups in the US and Singapore in English" },
    ],
    currentLabel: "Current",
    articleLabel: "Article ↗",
    careers: [
      { year: "2027", until: "from January", current: true, company: "Next Securities", role: "CFO", projects: [] },
      {
        year: "2014",
        until: "to December 2026",
        company: "LINE group",
        role: "CFO of subsidiaries in payments, crypto and Web3",
        location: "Seoul, Tokyo (based in Japan until 2024)",
        intro: "Took part in the detailed design of SOX and ICFR processes while LINE Corporation listed on the New York and Tokyo stock exchanges, then built processes and controls to the parent company’s standards as CFO of each subsidiary.",
        projects: [
          {
            name: "LINE NEXT",
            sub: "Web3, CFO",
            period: "2022 – 2026",
            items: [
              { text: "Led every area of finance: standalone and consolidated closing, tax, treasury, management accounting, external audit, and board and shareholder meetings" },
              { text: "Led the ₩180 billion growth investment from Crescendo Equity Partners as deal lead, handling valuation, term sheet, contract negotiation and due diligence directly", link: NEWS_LINK },
              { text: "CFO and local director of subsidiaries in the US and Japan, with clean Big 4 audit opinions for four consecutive fiscal years" },
              { text: "Set crypto accounting policies and internal controls for spending and crypto assets, and defined risk review criteria where regulation is unclear" },
              { text: "Led the governance structure from management meetings to the board and shareholders, along with its rules" },
              { text: "Built a work management system in which AI organizes Jira and Confluence data for the finance team every day" },
            ],
          },
          {
            name: "LINE Pay",
            sub: "Mobile payments in Japan, Taiwan and Thailand, CFO",
            period: "2014 – 2023",
            items: [
              { text: "Led payment licensing in three countries and essential partnerships with banks, including reviews by Japan’s FSA and other regulators" },
              { text: "Designed merchant settlement flows and user fund protection under funds transfer regulations" },
              { text: "Led annual plans, rolling forecasts, budgets and performance reports for LINE Pay Japan, later merged into PayPay" },
              { text: "Negotiated the launch of a LINE Pay credit card with VISA, and set fee negotiation guidelines for the 7-Eleven rollout" },
              { text: "Negotiated fundraising for the Taiwan entity and supported its listing on the Taiwan Stock Exchange" },
            ],
          },
          {
            name: "LINE Xenesis",
            sub: "Crypto exchange, CFO",
            period: "2019 – 2026",
            note: "Concurrent",
            items: [
              { text: "Led incorporation and crypto exchange registration in Japan, registering and launching within a year" },
              { text: "Designed the segregation of customer deposits" },
              { text: "Prepared J-GAAP statements for regulators and IFRS statements for the parent’s consolidation, with an audit report for each" },
              { text: "Set up compliance for FSA inspections and JVCEA self-regulation" },
            ],
          },
        ],
      },
      {
        year: "2008",
        until: "to 2014",
        company: "NAVER",
        role: "Management planning team",
        location: "Seoul, Tokyo",
        projects: [
          {
            name: "Seoul",
            period: "2008 – 2012",
            items: [
              { text: "Business planning and annual budgets for NAVER Shopping" },
              { text: "Supported spin-off planning for the predecessors of NAVER Cloud and NAVER Financial" },
              { text: "Recovered receivables from a bankrupt advertiser through a court deposit claim, a first for the company, and set up a process to spot advertiser credit risk early" },
            ],
          },
          {
            name: "Tokyo assignment",
            sub: "NHN Japan (now LINE)",
            period: "2012 – 2014",
            items: [
              { text: "Introduced HQ finance systems and built a billing system that tracks app payments, laying the ground for accurate closing" },
              { text: "Set up consolidated closing for about 30 subsidiaries ahead of LINE’s listing" },
            ],
          },
        ],
      },
      {
        year: "2005",
        until: "to 2008",
        company: "Samsung Electronics",
        role: "Management support, LCD business",
        location: "Giheung, Cheonan, Tangjung",
        projects: [
          {
            name: "LCD business management support",
            period: "2005 – 2008",
            items: [
              { text: "Mid to long term plans for capital expenditure decisions, with scenario simulations of capacity, yield and product mix" },
              { text: "Annual business plans, product cost closing and profitability reports, and monthly reporting to management" },
              { text: "Built a target cost management process and caught over-ordering early, preventing a possible loss of about ₩2 billion (named outstanding employee)" },
            ],
          },
        ],
      },
    ],
    education: [
      { year: "2025", school: "Seoul National University", desc: "Graduate School of Business executive course (non-degree), finance strategy and corporate valuation" },
      { year: "2005", school: "Yonsei University", desc: "BBA in Business Administration, president of Yonsei Venture" },
    ],
    certLabel: "Certificate",
    cert: "Certified Treasury Manager (Korea CFO Association)",
    languages: [
      { name: "Korean", level: "Native" },
      { name: "Japanese", level: "Near native (JLPT N1)" },
      { name: "English", level: "Fluent for business (TOEIC 950)" },
    ],
  },

  ja: {
    name: "崔在亨",
    altName: "Jaehyung Choi",
    title: "プロフィール",
    description: "財務一筋21年、製造業からIT、そして金融業まで。崔在亨の経歴、専門分野、連絡先",
    careerLine: ["財務一筋21年、", "製造業からIT、そして金融業まで"],
    intro:
      "Samsung電子、NAVER、LINEグループで21年間、財務に携わってきました。LINEではモバイル決済のLINE Pay、暗号資産取引所のLINE Xenesis、Web3企業のLINE NEXTという3つの新設法人のCFOを務め、金融ライセンスの取得とサービスのローンチから決算と監査、資金、経営計画、内部統制、資金調達まで、規制産業における新規事業の財務体制をゼロから設計し運営してきました。日本で10年間働き、韓国語、日本語、英語で規制当局、監査法人、投資家と直接やり取りしてきました。2027年1月からはネクスト証券に勤めています。",
    photoAlt: "本棚が壁一面に並ぶ書斎で机にもたれる崔在亨",
    toCareer: "経歴を見る →",
    toContact: "連絡する →",
    glanceLabel: "ひと目で",
    glance: [
      { num: "21", unit: "年", label: "財務キャリア" },
      { num: "3", unit: "社", label: "新設法人のCFO" },
      { num: "3", unit: "か国", label: "決済ライセンス取得" },
      { num: "1,800", unit: "億ウォン", label: "資金調達をディールリード" },
      { num: "10", unit: "年", label: "日本駐在" },
    ],
    highlights: [
      { title: "規制金融の新規事業ローンチ", desc: "日本、台湾、タイの3か国で決済ライセンスを各国約6か月以内に取得し、日本の暗号資産交換業登録を法人設立から1年以内に完了して事業を開始しました。" },
      { title: "決算と監査", desc: "LINE NEXTではBig 4の監査で4期連続の適正意見による単体、連結の監査報告書を発行し、LINE XenesisではJ-GAAPとIFRSの両基準の監査に対応しました。" },
      { title: "資金調達と上場", desc: "Crescendo Equity Partnersからの1,800億ウォンの成長投資をディールリードとして成立させ、LINE Pay台湾法人の資金調達と台湾証券取引所への上場を財務責任者として支援しました。" },
      { title: "プラットフォームの成長財務", desc: "LINE Pay Japanの計画、予算、実績管理を統括し、暗号資産サービスUnifiの利用量ベースの成長モデルを作ってローンチの判断を支えました。" },
      { title: "財務組織のリード", desc: "韓国と日本にまたがる財務組織を統括し、米国と日本の子会社のCFOと現地取締役を兼任しました。" },
    ],
    press: { source: "The Bell(韓国語)、2023.08.04", title: "LINE、「ブロックチェーン」開拓の5年…崔在亨LINE Xenesis CFOの底力", cta: "記事を読む ↗" },
    expertise: [
      { title: "決算と連結会計", desc: "K-GAAP、J-GAAP、IFRSの決算とBig 4監査対応。新設法人ごとに連結会計を自ら構築" },
      { title: "規制対応と内部統制", desc: "日本のFSA、JVCEAを含む3か国の金融規制対応、SOXとICFR水準の内部統制設計" },
      { title: "新規事業の財務企画", desc: "3つの新設法人の立ち上げ期の事業計画と事業性検討、制約を先回りした実行案の提示" },
      { title: "取引と精算の仕組み", desc: "決済サービスの加盟店精算と利用者資金の保全、取引所の顧客資産の分別管理の設計" },
      { title: "資金と流動性", desc: "企業資金管理士。海外子会社の資金調達とグローバル子会社間の資金運用プロセスの確立" },
      { title: "財務システム", desc: "日本子会社(現LINE)に本社の財務と課金システムを導入、新規事業ごとに初期の財務システムを構築" },
      { title: "AIの活用", desc: "レポーティングや稟議作成など定型業務のAI自動化、個人プロジェクトのアプリMD CastとLexiをリリース" },
      { title: "多言語のコミュニケーション", desc: "日本語で行政対応と監査法人との協議、英語で米国とシンガポールの子会社設立業務を担当" },
    ],
    currentLabel: "在職中",
    articleLabel: "記事 ↗",
    careers: [
      { year: "2027", until: "1月から", current: true, company: "ネクスト証券", role: "CFO", projects: [] },
      {
        year: "2014",
        until: "2026年12月まで",
        company: "LINEグループ",
        role: "子会社CFO、決済と暗号資産、Web3の新規事業",
        location: "ソウル、東京(2024年まで日本勤務)",
        intro: "LINE株式会社のニューヨーク、東京証券取引所への上場期間にSOXとICFRのプロセス詳細設計に参加し、その後は各子会社のCFOとして親会社の基準に沿った社内プロセスと統制を構築しました。",
        projects: [
          {
            name: "LINE NEXT",
            sub: "Web3、CFO",
            period: "2022 – 2026",
            items: [
              { text: "単体と連結の決算、税務、資金、経営管理、外部監査、取締役会と株主総会の運営まで財務の全領域を統括" },
              { text: "Crescendo Equity Partnersからの1,800億ウォンの成長投資をディールリードとして主導。バリュエーション、タームシート、契約交渉、DDを自ら担当", link: NEWS_LINK },
              { text: "米国、日本子会社のCFOと現地取締役を兼任、Big 4監査で4期連続の適正意見" },
              { text: "暗号資産の会計方針と支出、暗号資産管理の内部統制を構築し、規制が不明確な領域のリスク検討基準を確立" },
              { text: "経営会議、取締役会、株主総会へとつながるガバナンス体制と規程の制定を主導" },
              { text: "JiraとConfluenceのデータをAIが毎日整理する財務組織の業務管理体制を構築" },
            ],
          },
          {
            name: "LINE Pay",
            sub: "日本、台湾、タイのモバイル決済、CFO",
            period: "2014 – 2023",
            items: [
              { text: "3か国の決済ライセンス取得と銀行など必須の提携契約を統括し、日本のFSAなど規制当局の審査に対応" },
              { text: "加盟店精算の流れと資金移動業の規制に沿った利用者資金の保全体制を設計" },
              { text: "LINE Pay Japanの年間計画、ローリングフォーキャスト、予算、実績報告を統括。その後PayPayに統合" },
              { text: "VISAとLINE Pay専用クレジットカードのローンチを交渉し、セブン‐イレブン導入時の決済手数料交渉の指針を提示" },
              { text: "台湾法人の資金調達交渉と台湾証券取引所への上場を支援" },
            ],
          },
          {
            name: "LINE Xenesis",
            sub: "暗号資産取引所、CFO",
            period: "2019 – 2026",
            note: "兼任",
            items: [
              { text: "法人設立と日本の暗号資産交換業登録を統括し、設立から1年以内に登録と事業開始" },
              { text: "顧客預かり資産の分別管理体制を設計" },
              { text: "規制当局向けのJ-GAAPと親会社連結用のIFRSの財務諸表を並行して作成し、それぞれの監査報告書を発行" },
              { text: "FSAの定期検査とJVCEAの自主規制への対応体制を確立" },
            ],
          },
        ],
      },
      {
        year: "2008",
        until: "2014年まで",
        company: "NAVER",
        role: "経営管理チーム",
        location: "ソウル、東京",
        projects: [
          {
            name: "ソウル",
            period: "2008 – 2012",
            items: [
              { text: "NAVERショッピングの事業企画と年間予算管理" },
              { text: "NAVER CloudとNAVER Financialの前身法人の分社化企画を支援" },
              { text: "広告主の倒産で生じた売掛金を裁判所の供託金配当申請で社内初の回収に成功し、広告主の信用リスクを事前に判断するプロセスを構築" },
            ],
          },
          {
            name: "東京赴任",
            sub: "NHN Japan(現LINE)",
            period: "2012 – 2014",
            items: [
              { text: "本社の財務システムを導入し、アプリ決済を追跡する課金システムを構築して正確な決算の基盤を整備" },
              { text: "LINEの上場準備で30社余りの子会社の連結決算体制を整備" },
            ],
          },
        ],
      },
      {
        year: "2005",
        until: "2008年まで",
        company: "Samsung電子",
        role: "経営支援、LCD総括",
        location: "器興、天安、湯井",
        projects: [
          {
            name: "LCD総括の経営支援",
            period: "2005 – 2008",
            items: [
              { text: "設備投資の判断のための中長期経営計画を策定し、生産能力と歩留まり、製品ミックスのシナリオをシミュレーション" },
              { text: "年間事業計画、製品別の原価決算と収益性報告、月次の経営陣報告体制を確立" },
              { text: "目標原価管理のプロセスを作り、過剰発注を早期に発見して約20億ウォンの損失の可能性を防止(優秀社員に選定)" },
            ],
          },
        ],
      },
    ],
    education: [
      { year: "2025", school: "ソウル大学校", desc: "経営専門大学院課程修了(学位なし)、財務戦略と企業価値評価" },
      { year: "2005", school: "延世大学校", desc: "経営学士、Yonsei Venture会長" },
    ],
    certLabel: "資格",
    cert: "企業資金管理士(韓国CFO協会)",
    languages: [
      { name: "韓国語", level: "母語" },
      { name: "日本語", level: "ネイティブレベル(JLPT N1)" },
      { name: "英語", level: "ビジネスで流暢(TOEIC 950)" },
    ],
  },
};
