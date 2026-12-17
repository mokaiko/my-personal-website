import type { Dictionary } from "../types";

export const en = {
  meta: {
    title: "Mo Kaiko | Applied AI Engineer (FDE)",
    description:
      "Portfolio of Mo Kaiko, an applied AI engineer (FDE) and blockchain engineer based in Tokyo: AI skills, certificates and projects.",
  },
  profile: {
    name: "Mo Kaiko",
    location: "Shinjuku, Tokyo, Japan",
    position: "Applied AI Engineer",
    positionBadge: { abbr: "FDE", full: "Forward Deployed Engineer" },
    positionSub: "Blockchain & Web3 Engineer",
    bio: [
      "AI application engineer focused on LLM-powered products and autonomous agents. Works inside client teams as a forward deployed engineer (FDE), taking AI from requirements and PoC through to production.",
      "Also a blockchain engineer specializing in Web3, NFT and smart contract development.",
    ],
  },
  skills: {
    heading: "Skills",
    groups: {
      llm: "LLM Application Development",
      tools: "AI Development Tools",
      ml: "Machine Learning Basics",
      web3: "Blockchain / Web3 Development",
    },
  },
  certificates: {
    heading: "AI Certificates / NFT Certificates",
    groups: {
      ai: "AI Certificates",
      nft: "NFT Certificates",
    },
    items: {
      claudeCode101: {
        title: "Claude Code 101 Certification",
        description: [
          "Claude Academy Course Completion Badge.",
          "This course covers the core of Claude Code:",
          "✓ Driving a complete development workflow in natural language from the terminal",
          "✓ Understanding, writing, refactoring and debugging real codebases",
          "✓ Context management and project-level instruction setup",
          "✓ Tool use and custom workflow extensions",
        ],
      },
      aiCapabilities: {
        title: "AI Capabilities and Limitations Certification",
        description: [
          "Claude Academy Course Completion Badge.",
          "This course maps out the boundaries of AI:",
          "✓ The capability range and typical limits of large language models",
          "✓ Recognizing hallucination, knowledge cutoffs and scope boundaries",
          "✓ Verification habits and practices that reduce risk",
          "✓ Using AI responsibly inside real workflows",
        ],
      },
      alchemyU: {
        title: "Alchemy University EVM Chain Certification",
        description: [
          "This NFT certifies that the holder has successfully completed the Alchemy University EVM Chain Certification, demonstrating proficiency in:",
          "✓ EVM architecture and fundamentals",
          "✓ Smart contract development with Solidity",
          "✓ DApp development and deployment",
          "✓ Blockchain security best practices",
          "✓ Interaction with Ethereum and Layer 2 solutions",
        ],
      },
      encode: {
        title: "Encode Graduate Certificate",
        description: [
          "🎓 ETHDenver × Encode Club Solidity Bootcamp Cohort 1 Graduate",
          "Successfully completed the inaugural Solidity development bootcamp (October 2022), demonstrating proficiency in:",
          "✓ Smart contract development & deployment",
          "✓ Advanced Solidity programming",
          "✓ DeFi protocol architecture",
          "✓ Blockchain security best practices",
          "✓ DApp design patterns",
        ],
      },
      ethereum10Years: {
        title: "Ten Years Of Ethereum",
        description: [
          "A Decade Forging Legends, Code Transforming the World.",
          "This NFT bears witness to the holder's journey of growth alongside Ethereum, serving as a profound tribute to blockchain pioneers and symbolizing the relentless pursuit of a decentralized future.",
        ],
      },
    },
  },
  projects: {
    heading: "Projects",
    groups: {
      edu: "Education / Productivity",
      life: "Life / Tools",
      web3: "Blockchain / Web3",
    },
    items: {
      uecAiTutor: {
        title: "AI Tutor - Algorithms and Data Structures",
        description: [
          'A study AI tutor for the University of Electro-Communications course "Algorithms and Data Structures with Programming Exercises". Its motto: not the answer, but how to think. Students can ask about the course at any time, and the tutor works through each problem with them, starting from hints at their level.',
          '・Step-by-step hints: no answers up front — hint → approach → explanation, so students solve it themselves, with "More hints" and "Explain in detail" one tap away',
          "・Fitted to this course: explanations follow the syllabus and the C style used in class, and answers take the student's progress in the study notes into account",
          "・Companion study site: notes, a knowledge map and a review game for every lecture, with progress saved to the university account",
          "・UI and answers in 3 languages: JA / ZH / EN, with Japanese alongside technical terms",
          "・Privacy first: questions and answers are never stored on the server; chat history stays in the student's browser",
          "・For UEC students only (sign in with a university Google account)",
        ],
      },
      nyushi: {
        title: "Graduate Entrance Exam Prep",
        description: [
          "An AI study platform for applicants to Japanese graduate schools — built on past exam papers, starting from zero.",
          "・Past exam analysis: in-depth analysis of 13 years of past exams to reveal question patterns",
          "・Learning roadmaps: study efficiently through prerequisites and exam topic areas",
          "・Year-by-year practice: practise each question by year, take notes, and master them one by one",
          "・Exam predictions: predict next year's topics by subject from past-exam trends",
          "・High-frequency mock exams: exam-style practice built around frequently tested topics",
          "・AI explanations: 24/7 personalised AI explanations for every topic",
          "・5 languages: JA / ZH-CN / ZH-TW / KO / EN",
        ],
      },
      firstra: {
        title: "Firstra - Learning & Task Management Tool",
        description: [
          "A learning and task management app for self-study — register your textbooks, set goals, log daily progress, and visualize your journey with interactive charts.",
          "・Register reference books with target goals (pages/problems/units) and study period",
          "・Log daily progress and visualize your learning curve with interactive charts comparing plan vs. actual",
          "・Built-in Pomodoro timer with customizable sounds to boost focus",
          "・Custom task management with repeat scheduling and color labels",
          "・10-language support: JA / EN / ZH-CN / ZH-TW / KO / HI / FR / ID / VI / ES",
          "・Pro features: custom themes, cover images, chart backgrounds, premium sounds, custom avatars, and more",
          "・Available as a web app and native iOS app",
        ],
      },
      integralPractice: {
        title: "Integral Practice",
        description: [
          "An integral calculus drill app (iOS / Android) with problems written by a cram-school instructor.",
          "・Problems from the basics through to applied level, building up step by step",
          '・Each problem carries a "hint" note explaining why that method is the one to use',
          "・Three-level structure: chapter list → contents → problem / solution",
          "・Progress bar and check marks show how far you have got at a glance",
          '・A "needs review" mode, filterable by sub-question or by problem set',
          "・Formulas rendered with native LaTeX — no images — following font size and dark mode",
          "・Phone and tablet layouts; no server, no account, no in-app purchases, one-time purchase",
          "・5 languages: JA / EN / ZH-CN / ZH-HANT / KO",
        ],
      },
      gaimenKirikae: {
        title: "Gaimen Kirikae - Foreign Driver's License Conversion",
        description: [
          "An iOS app for foreign residents converting an overseas driver's license into a Japanese one (gaimen kirikae) — what to do and what to bring at each step, from the eligibility check to the new license.",
          "・My procedure: steps in order — eligibility → documents → booking → application day & knowledge test → driving test — with a document checklist for your nationality (Tokyo for now)",
          "・Knowledge test: 1,800+ true/false questions based on the official Rules of the Road, practised chapter by chapter",
          "・Mock exams in the real format: 50 questions, 30 minutes, 45 correct to pass",
          "・Every question shows the rulebook's original text, so a translation can be checked against the Japanese",
          "・Driving test: course maps and step-by-step routes for the Samezu and Fuchu test centers, common deductions, and the Japanese instructions examiners use",
          "・UI in 16 languages; questions in 8 languages",
          "・No sign-up, no ads, data stays on the device; free download with a one-time Pro purchase",
        ],
      },
      tokyoChinese: {
        title: "Tokyo Delicious Chinese Cuisine Complete Guide",
        description: [
          "A guide to delicious Chinese restaurants in Tokyo for Chinese people living in Japan and Japanese people who love authentic Chinese food.",
          "Built with Next.js and Tailwind CSS, featuring a responsive design.",
          "・4 languages: JA / ZH-CN / ZH-TW / EN",
        ],
      },
      nitchuGakuin: {
        title: "Nitchu Gakuin Digital Collections",
        description: [
          'The "Nitchu Gakuin Digital Collections" project aims to provide a sustainable and low-cost platform for issuing, claiming, and airdropping digital collectibles for the school and its alumni.',
          "Built on Ethereum Layer 2 network Optimism (with extremely low gas fees), it implements an upgradable contract system based on the ERC-1155 standard.",
          "・Supports creation of multiple digital collectible collections",
          "・Each collection can correspond to multiple quantities (1155 standard, NFT, SFT)",
          "・Supports SVG images stored directly on-chain without external links",
          "・Supports whitelist, airdrop, and free claims",
          "・Upgradable (UUPS pattern)",
        ],
      },
      volcano: {
        title: "Volcano NFT",
        description: [
          "Issued unique volcano-themed NFTs via a smart contract called VolcanoNFT.",
          "Users can mint NFTs with randomly generated color schemes by paying in ETH.",
          "Each NFT's image and metadata are stored fully on-chain, ensuring permanent accessibility through Base64 encoding.",
        ],
      },
      apollo: {
        title: "Apollo Protocol",
        description: [
          "An advanced DeFi protocol built on the Metis chain. While it is a fork of Titano, it implements the following unique features:",
          "・Dynamic rebase mechanism (auto-compounding): User wallet balances grow automatically",
          "・Dynamic liquidity pool: 4% of all transactions are automatically injected into DEX liquidity",
          "Security systems:",
          "・Anti-bot measures (high-frequency trading limits)",
          "・Whale limits (slippage control for large trades)",
          "・Anti-dumping mechanism (automatic pause during sharp drops)",
        ],
      },
      hashtag: {
        title: "HashTag",
        description: [
          "This is a block explorer extension system that targets transaction hashes (txHash) on the Ethereum Mainnet and the Goerli testnet.",
          "It implements the following features:",
          "・Functionality for users with connected wallets to post explanatory comments on transactions",
          "・Functionality for community members to upvote useful comments",
          "・Automatic retrieval of basic transaction information (timestamp/from/to/data, etc.)",
          "・On-chain management of the rating system using a smart contract",
        ],
      },
      cryptoTrends: {
        title: "CryptoTrends Indicators",
        description: [
          "CryptoTrends Indicators is a powerful cryptocurrency analysis tool.",
          "It connects to real-time K-line data from major exchanges to perform multi-dimensional technical indicator (e.g., RSI, MACD, Bollinger Bands) calculation and in-depth analysis.",
          "The core of the project is its use of various pre-defined trading strategies to intelligently analyze market movements and predict trends for cryptocurrencies.",
          "It aims to provide traders with data-driven decision support, helping them identify market opportunities.",
        ],
      },
    },
  },
  imageAlts: {
    claudeCode101: "Claude Academy - Claude Code 101 Course Completion Badge",
    aiCapabilities:
      "Claude Academy - AI Capabilities and Limitations Course Completion Badge",
    alchemyUCertificate: "Alchemy University EVM Chain Certification",
    alchemyUNft: "Alchemy University EVM Chain Certification NFT",
    encode: "Encode Graduate Certificate NFT",
    ethereum10Years: "Ten Years Of Ethereum NFT",
    uecAiTutor: "AI Tutor - a study AI for Algorithms and Data Structures",
    nyushi: "Graduate Entrance Exam Prep - AI study platform",
    firstra: "Firstra - learning and task management app",
    integralPractice: "Integral Practice - integral calculus drill app",
    gaimenKirikae: "Gaimen Kirikae - driver's license conversion app",
    tokyoChinese: "Tokyo Delicious Chinese Cuisine Complete Guide",
    nitchuGakuin: "Nitchu Gakuin Digital Collections",
    volcano: "Volcano NFT - on-chain generative SVG",
    apollo: "Apollo Protocol",
    hashtag: "HashTag - block explorer extension",
    cryptoTrends: "CryptoTrends Indicators",
  },
  metaLabels: {
    issuer: "Issuer",
    issuedAt: "Issued",
    owner: "Owner",
    contract: "Contract Address",
    network: "Blockchain Network",
  },
  actions: {
    viewNft: "View NFT Details",
    verifyTransaction: "Verify Transaction",
    viewProject: "View Project",
    viewWebsite: "View Website",
    viewIntroVideo: "View Introduction Video",
  },
  contact: {
    heading: "Contact",
    labels: {
      email: "Email",
      linkedin: "LinkedIn",
      github: "GitHub",
      discord: "Discord",
    },
  },
  footer: {
    copyright: "© {year} {name}",
  },
  formats: {
    metaEntry: "{label}: {value}",
  },
  ui: {
    languageSwitcher: "Language",
    close: "Close",
    showMore: "Show more",
    showLess: "Show less",
  },
} satisfies Dictionary;
