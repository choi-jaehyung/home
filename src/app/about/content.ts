export type Lang = "ko" | "en" | "ja";

type Highlight = { text: string; link?: string };

type Project = {
  name: string;
  period?: string;
  note?: string;
  highlights: Highlight[];
};

type Career = {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  projects: Project[];
};

type AboutContent = {
  name: string;
  altName: string;
  title: string;
  description: string;
  intro: string;
  press: { source: string; title: string; summary: string };
  currentLabel: string;
  articleLabel: string;
  major: string;
  education: string[];
  expertise: { label: string; desc: string }[];
  careers: Career[];
};

export const ABOUT: Record<Lang, AboutContent> = {
  ko: {
    name: "최재형",
    altName: "Jaehyung Choi",
    title: "소개",
    description: "최재형 CFO — 삼성전자·네이버·LINE 20여년 재무 경력, 전문성, 연락처",
    intro: "삼성전자·네이버·LINE에 걸쳐 20여년 간 재무와 경영을 다뤄왔습니다. 투자 유치, 자회사 설립, 상장, 라이선스 취득까지 — 회사의 시작과 성장 과정 전반을 가까이서 이끌어왔습니다.",
    press: { source: "더벨, 2023.08.04", title: "라인, ‘블록체인’ 개척 5년…최재형 제네시스 CFO 뒷심", summary: "LINE NEXT(라인 제네시스) CFO로서 블록체인 사업 5년 여정을 조명. LINE Xenesis 가상자산거래소 운영, LINE NFT 구축, Web3 생태계 재무 인프라 정비 등 라인의 블록체인 사업 전반을 이끈 내용을 다룸." },
    currentLabel: "재직 중",
    articleLabel: "[기사]",
    major: "경영학과",
    education: ["2005년 2월 졸업", "Yonsei Venture 회장 역임"],
    expertise: [
      { label: "투자 유치", desc: "PE·VC 협상, SHA/SPA, Valuation" },
      { label: "사업 계획", desc: "장단기 경영계획, 예산관리" },
      { label: "재무 회계", desc: "결산, 재무제표 총괄, 감사 대응" },
      { label: "프로세스", desc: "의사결정 체계, 내부 통제 구축" },
      { label: "PM", desc: "라이센스 취득, 사업 런칭 리드" },
      { label: "언어", desc: "한국어, 영어(Fluent), 일본어(Native)" },
    ],
    careers: [
      {
        company: "LINE Group / LINE NEXT",
        role: "CFO",
        period: "2014 – Present",
        location: "Seoul, Tokyo (주재원 ~2024)",
        current: true,
        projects: [
          {
            name: "LINE NEXT",
            period: "2022 – 현재",
            highlights: [
              { text: "Web3 전문기업 LINE NEXT CFO 취임" },
              { text: "Crescendo(PE)로부터 1,800억원 투자 유치 리드", link: "https://n.news.naver.com/article/366/0000954577" },
            ],
          },
          {
            name: "LINE Pay Japan",
            period: "2014 – 2023",
            highlights: [
              { text: "일본 자금결제법 사업면허 취득 리드 (2014)" },
              { text: "LINE Pay Japan CFO 취임" },
              { text: "대만 LINE Pay 법인 대만증권시장 상장 지원" },
            ],
          },
          {
            name: "LINE Xenesis",
            period: "2018 – 현재",
            note: "겸직",
            highlights: [
              { text: "일본 가상화폐 거래소 LINE Xenesis 설립 및 재무 셋업" },
              { text: "LINE Xenesis CFO 취임" },
            ],
          },
        ],
      },
      {
        company: "Naver",
        role: "Finance / CFO 직속",
        period: "2008 – 2014",
        location: "Seoul, Tokyo (주재원 2012~)",
        projects: [
          {
            name: "Naver Corp (당시 NHN)",
            period: "2008 – 2009",
            highlights: [
              { text: "네이버 쇼핑부문 경영계획 수립 및 예산관리" },
            ],
          },
          {
            name: "Naver Business Platform",
            period: "2009 – 2012",
            highlights: [
              { text: "물적분할을 통한 자회사 설립 — 現 네이버 클라우드, 네이버 파이낸셜" },
            ],
          },
          {
            name: "일본 주재원, LINE Pay",
            period: "2012 – 2014",
            highlights: [
              { text: "일본 주재원 파견 — LINE 사업 초기 한국 본사 연결 역할" },
              { text: "LINE Pay 사업 런칭 PM 및 일본 결제 라이센스 취득 프로젝트 리드" },
            ],
          },
        ],
      },
      {
        company: "Samsung Electronics",
        role: "LCD 총괄 (現 삼성디스플레이) 재무팀",
        period: "2005 – 2008",
        location: "Giheung, Cheonan, Tangjung",
        projects: [
          {
            name: "LCD 총괄 재무",
            highlights: [
              { text: "제품별 매출원가 결산 및 보고" },
              { text: "생산 Capa, 수율에 따른 장단기 계획 시뮬레이션" },
              { text: "Target Cost Management" },
            ],
          },
        ],
      },
    ],
  },
  en: {
    name: "Jaehyung Choi",
    altName: "최재형",
    title: "About",
    description: "Jaehyung Choi — CFO with 20+ years across Samsung Electronics, Naver, and LINE",
    intro: "I have worked in finance and management for more than 20 years across Samsung Electronics, Naver, and LINE. From fundraising and founding subsidiaries to listings and licensing, I have helped lead companies through their beginnings and growth.",
    press: { source: "The Bell (Korean), 2023.08.04", title: "LINE’s five years pioneering blockchain, and the staying power of CFO Jaehyung Choi", summary: "A look at five years of LINE’s blockchain business through its CFO at LINE NEXT (LINE Xenesis), covering the operation of the LINE Xenesis crypto exchange, the building of LINE NFT, and the financial infrastructure behind its Web3 ecosystem." },
    currentLabel: "Current",
    articleLabel: "[Article]",
    major: "Business Administration",
    education: ["Graduated February 2005", "Former president of Yonsei Venture"],
    expertise: [
      { label: "Fundraising", desc: "PE/VC negotiations, SHA/SPA, valuation" },
      { label: "Business planning", desc: "Short- and long-term plans, budget management" },
      { label: "Financial accounting", desc: "Closing, financial statements, audit response" },
      { label: "Process", desc: "Decision-making structures, internal controls" },
      { label: "PM", desc: "Licensing, business launches" },
      { label: "Languages", desc: "Korean, English (fluent), Japanese (native)" },
    ],
    careers: [
      {
        company: "LINE Group / LINE NEXT",
        role: "CFO",
        period: "2014 – Present",
        location: "Seoul, Tokyo (expatriate until 2024)",
        current: true,
        projects: [
          {
            name: "LINE NEXT",
            period: "2022 – Present",
            highlights: [
              { text: "Appointed CFO of LINE NEXT, a Web3 company" },
              { text: "Led a KRW 180 billion investment round from Crescendo (PE)", link: "https://n.news.naver.com/article/366/0000954577" },
            ],
          },
          {
            name: "LINE Pay Japan",
            period: "2014 – 2023",
            highlights: [
              { text: "Led licensing under Japan’s Payment Services Act (2014)" },
              { text: "Appointed CFO of LINE Pay Japan" },
              { text: "Supported the listing of LINE Pay Taiwan on the Taiwan stock market" },
            ],
          },
          {
            name: "LINE Xenesis",
            period: "2018 – Present",
            note: "Concurrent",
            highlights: [
              { text: "Established LINE Xenesis, a Japanese crypto exchange, and set up its finance function" },
              { text: "Appointed CFO of LINE Xenesis" },
            ],
          },
        ],
      },
      {
        company: "Naver",
        role: "Finance, reporting directly to the CFO",
        period: "2008 – 2014",
        location: "Seoul, Tokyo (expatriate from 2012)",
        projects: [
          {
            name: "Naver Corp (then NHN)",
            period: "2008 – 2009",
            highlights: [
              { text: "Business planning and budget management for Naver Shopping" },
            ],
          },
          {
            name: "Naver Business Platform",
            period: "2009 – 2012",
            highlights: [
              { text: "Established subsidiaries through a corporate split — now Naver Cloud and Naver Financial" },
            ],
          },
          {
            name: "Japan assignment, LINE Pay",
            period: "2012 – 2014",
            highlights: [
              { text: "Assigned to Japan — liaison with the Korean headquarters in the early days of LINE" },
              { text: "PM for the LINE Pay launch and lead of the Japanese payment license project" },
            ],
          },
        ],
      },
      {
        company: "Samsung Electronics",
        role: "Finance Team, LCD Business (now Samsung Display)",
        period: "2005 – 2008",
        location: "Giheung, Cheonan, Tangjung",
        projects: [
          {
            name: "LCD Business Finance",
            highlights: [
              { text: "Closing and reporting of cost of sales by product" },
              { text: "Short- and long-term planning simulations based on production capacity and yield" },
              { text: "Target Cost Management" },
            ],
          },
        ],
      },
    ],
  },
  ja: {
    name: "崔在亨",
    altName: "Jaehyung Choi",
    title: "プロフィール",
    description: "崔在亨 CFO — サムスン電子・Naver・LINEでの20年以上の財務経歴",
    intro: "サムスン電子、NAVER、LINEで20年以上にわたり財務と経営に携わってきました。投資誘致、子会社設立、上場、ライセンス取得まで、会社の立ち上げと成長の過程を間近で率いてきました。",
    press: { source: "The Bell(韓国語), 2023.08.04", title: "LINE、「ブロックチェーン」開拓の5年…崔在亨LINE Xenesis CFOの底力", summary: "LINE NEXT(LINE Xenesis)のCFOとして歩んだブロックチェーン事業の5年間を紹介。暗号資産取引所LINE Xenesisの運営、LINE NFTの構築、Web3エコシステムの財務インフラ整備など、LINEのブロックチェーン事業全般を率いた内容を取り上げた記事。" },
    currentLabel: "在職中",
    articleLabel: "[記事]",
    major: "経営学科",
    education: ["2005年2月卒業", "Yonsei Venture 会長を歴任"],
    expertise: [
      { label: "投資誘致", desc: "PE・VC交渉、SHA/SPA、バリュエーション" },
      { label: "事業計画", desc: "短期・長期の経営計画、予算管理" },
      { label: "財務会計", desc: "決算、財務諸表の統括、監査対応" },
      { label: "プロセス", desc: "意思決定体制、内部統制の構築" },
      { label: "PM", desc: "ライセンス取得、事業立ち上げの主導" },
      { label: "言語", desc: "韓国語、英語(Fluent)、日本語(Native)" },
    ],
    careers: [
      {
        company: "LINE Group / LINE NEXT",
        role: "CFO",
        period: "2014 – 現在",
        location: "Seoul, Tokyo (駐在 ~2024)",
        current: true,
        projects: [
          {
            name: "LINE NEXT",
            period: "2022 – 現在",
            highlights: [
              { text: "Web3専門企業LINE NEXTのCFOに就任" },
              { text: "Crescendo(PE)からの1,800億ウォンの投資誘致を主導", link: "https://n.news.naver.com/article/366/0000954577" },
            ],
          },
          {
            name: "LINE Pay Japan",
            period: "2014 – 2023",
            highlights: [
              { text: "日本の資金決済法に基づく事業ライセンスの取得を主導 (2014)" },
              { text: "LINE Pay JapanのCFOに就任" },
              { text: "台湾LINE Pay法人の台湾証券市場への上場を支援" },
            ],
          },
          {
            name: "LINE Xenesis",
            period: "2018 – 現在",
            note: "兼務",
            highlights: [
              { text: "日本の暗号資産取引所LINE Xenesisの設立と財務体制の構築" },
              { text: "LINE XenesisのCFOに就任" },
            ],
          },
        ],
      },
      {
        company: "Naver",
        role: "Finance / CFO直属",
        period: "2008 – 2014",
        location: "Seoul, Tokyo (駐在 2012~)",
        projects: [
          {
            name: "Naver Corp (当時NHN)",
            period: "2008 – 2009",
            highlights: [
              { text: "NAVERショッピング部門の経営計画策定と予算管理" },
            ],
          },
          {
            name: "Naver Business Platform",
            period: "2009 – 2012",
            highlights: [
              { text: "会社分割による子会社設立 — 現NAVER Cloud、NAVER Financial" },
            ],
          },
          {
            name: "日本駐在、LINE Pay",
            period: "2012 – 2014",
            highlights: [
              { text: "日本駐在 — LINE事業の立ち上げ期に韓国本社との橋渡し役" },
              { text: "LINE Pay事業立ち上げのPM、日本の決済ライセンス取得プロジェクトを主導" },
            ],
          },
        ],
      },
      {
        company: "Samsung Electronics",
        role: "LCD総括 (現サムスンディスプレイ) 財務チーム",
        period: "2005 – 2008",
        location: "Giheung, Cheonan, Tangjung",
        projects: [
          {
            name: "LCD総括 財務",
            highlights: [
              { text: "製品別売上原価の決算と報告" },
              { text: "生産能力と歩留まりに基づく短期・長期計画のシミュレーション" },
              { text: "Target Cost Management" },
            ],
          },
        ],
      },
    ],
  },
};
