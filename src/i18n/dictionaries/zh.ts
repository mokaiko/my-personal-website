import type { Dictionary } from "../types";

export const zh = {
  meta: {
    title: "Mo Kaiko｜AI 导入与开发工程师（FDE）",
    description:
      "常驻东京的 AI 导入与开发工程师（FDE）、区块链工程师 Mo Kaiko 的作品集，介绍 AI 技能、证书与项目。",
  },
  profile: {
    name: "Mo Kaiko",
    location: "日本东京新宿区",
    position: "AI 导入与开发工程师",
    positionBadge: { abbr: "FDE", full: "Forward Deployed Engineer" },
    positionSub: "区块链与 Web3 工程师",
    bio: [
      "专注于 LLM 应用与自主 Agent 开发的 AI 应用工程师。以 FDE（Forward Deployed Engineer）的方式深入企业现场，从需求梳理、PoC 到正式上线，一站式推进 AI 的导入与开发。",
      "同时也是区块链工程师，专注于 Web3、NFT 与智能合约开发。",
    ],
  },
  skills: {
    heading: "技能",
    groups: {
      llm: "LLM 应用开发",
      tools: "AI 开发工具",
      ml: "机器学习基础",
      web3: "区块链 / Web3 开发",
    },
  },
  certificates: {
    heading: "AI 证书 / NFT 证书",
    groups: {
      ai: "AI 证书",
      nft: "NFT 证书",
    },
    items: {
      claudeCode101: {
        title: "Claude Code 101 认证",
        description: [
          "Claude Academy 课程完成认证。",
          "该课程系统学习 Claude Code 的核心用法：",
          "✓ 在终端中以自然语言驱动完整开发流程",
          "✓ 代码库理解、编写、重构与调试",
          "✓ 上下文管理与项目级指令配置",
          "✓ 工具调用与自定义工作流扩展",
        ],
      },
      aiCapabilities: {
        title: "AI 能力与局限 认证",
        description: [
          "Claude Academy 课程完成认证。",
          "该课程系统梳理 AI 的能力边界与使用准则：",
          "✓ 大语言模型的能力范围与典型局限",
          "✓ 幻觉、知识时效性与适用边界的识别",
          "✓ 降低风险的验证习惯与使用方法",
          "✓ 在实际工作流中负责任地使用 AI",
        ],
      },
      alchemyU: {
        title: "Alchemy University EVM Chain 认证",
        description: [
          "此 NFT 证明持有者已成功完成 Alchemy University EVM Chain 开发者认证，展示了以下方面的熟练掌握：",
          "✓ EVM 架构与基础",
          "✓ 使用 Solidity 进行智能合约开发",
          "✓ DApp 开发与部署",
          "✓ 区块链安全最佳实践",
          "✓ 与以太坊及 Layer 2 解决方案的交互",
        ],
      },
      encode: {
        title: "Encode 毕业证书",
        description: [
          "🎓 ETHDenver × Encode Club Solidity 训练营第一期毕业认证",
          "成功完成2022年10月首期 intensive Solidity 开发训练营，证明持有者已掌握：",
          "✓ 智能合约开发与部署",
          "✓ Solidity高级编程技巧",
          "✓ DeFi协议原理与实现",
          "✓ 区块链安全与最佳实践",
          "✓ 去中心化应用架构设计",
        ],
      },
      ethereum10Years: {
        title: "以太坊十周年纪念",
        description: [
          "十年铸就传奇，代码改变世界。",
          "此NFT见证持有者与以太坊共同成长的旅程，是对区块链先驱者的崇高致敬，象征着对去中心化未来的不懈追求。",
        ],
      },
    },
  },
  projects: {
    heading: "项目展示",
    groups: {
      edu: "教育 / 效率",
      life: "生活 / 工具",
      web3: "区块链 / Web3",
    },
    items: {
      uecAiTutor: {
        title: "AI 辅导 - 算法与数据结构",
        description: [
          "为电气通信大学「算法与数据结构及编程实习」课程开发的学习用 AI 辅导，理念是「不是答案，而是思路」。学生随时可以就课程内容提问，AI 按学生的水平从提示开始，一步步陪着一起思考。",
          "・分步提示：不直接给出答案，按提示 → 思路 → 讲解的顺序引导学生自己解出来，可随时点「再给点提示」「详细讲解」",
          "・贴合本课程：按照教学大纲的内容和课上使用的 C 语言写法讲解，并结合学生在学习笔记中的进度回答",
          "・配套学习网站：每回课的学习笔记、知识地图、复习游戏，学习进度随学校账号同步",
          "・界面和回答支持 3 种语言：日 / 中 / 英，专业术语附日文",
          "・重视隐私：提问和回答的正文不保存在服务器上，对话记录只留在学生自己的浏览器里",
          "・仅限电气通信大学学生使用，需用学校的 Google 账号登录",
        ],
      },
      nyushi: {
        title: "大学院入试对策",
        description: [
          "面向日本大学院（修士）考生的 AI 学习平台，以历年真题为基础，从零基础开始备考。",
          "・真题解析：深入分析 13 年历年真题，把握出题规律",
          "・学习路线图：依据先修关系与考点领域规划高效学习路径",
          "・逐年刷题：按年份逐题练习、记录笔记，一题一题攻克",
          "・考点预测：依据历年出题趋势预测下一年度考点",
          "・高频模拟题：围绕高频考点编排的实战模拟练习",
          "・AI 讲解：每个考点均提供 24 小时 AI 个性化讲解",
          "・支持 5 种语言：日 / 简中 / 繁中 / 韩 / 英",
        ],
      },
      firstra: {
        title: "Firstra - 学习与任务管理工具",
        description: [
          "一款集学习管理与任务管理于一体的自学应用。注册参考书、设定目标、记录每日进度，用交互式图表追踪学习轨迹。",
          "・注册参考书，设定目标（页数/题数/单元数）与学习周期",
          "・每日记录进度，通过交互式图表对比计划与实际学习曲线",
          "・内置番茄钟计时器，可自定义提示音，提升专注力",
          "・自定义任务管理，支持重复排程与颜色标签",
          "・支持 10 种语言：日 / 英 / 简中 / 繁中 / 韩 / 印 / 法 / 印尼 / 越 / 西",
          "・Pro 功能：自定义主题、封面图片、图表背景、高级提示音、自定义头像等",
          "・提供 Web 应用及原生 iOS App",
        ],
      },
      integralPractice: {
        title: "积分实战练习",
        description: [
          "积分演练习题集 App（iOS / Android），题目由私塾讲师编写。",
          "・收录从基础到应用水平的题目，可循序渐进地提升",
          "・每题标注《発想》，讲清「为什么要用这个方法」",
          "・三级结构：章一览 → 内容一览 → 题目 / 解答",
          "・进度条与对勾标记，完成度一目了然",
          "・「需复习」模式，可按小题或题组筛选",
          "・公式用原生 LaTeX 渲染，不依赖图片，自动适配字号与深色模式",
          "・手机 / 平板自适应；无服务器、无账号、无内购，一次买断",
          "・支持 5 种语言：日 / 英 / 简中 / 繁中 / 韩",
        ],
      },
      gaimenKirikae: {
        title: "外免切替 - 外国驾照换日本驾照",
        description: [
          "帮助在日外国人把外国驾照切换为日本驾照（外免切替）的 iOS App。从资格确认到领取驾照，按顺序告诉你每一步要做什么、带什么。",
          "・我的手续：按资格确认 → 材料准备 → 预约 → 提交材料・知识确认 → 技能确认的顺序显示步骤，并按国籍列出所需材料（目前支持东京都）",
          "・知识确认（笔试）：基于《交通の方法に関する教則》的 1,800 多道判断题，按章节练习",
          "・模拟考试与正式考试同规格：50 题・30 分钟・45 题以上合格",
          "・每道题都附教则原文作为依据，看译文也能对照日语原文",
          "・技能确认（路考）：鲛洲・府中考场的路线图与逐步行驶说明、常见扣分点、考官常用日语指令",
          "・界面支持 16 种语言，题目支持 8 种语言",
          "・无需注册登录、无广告，数据只保存在设备上；免费下载，Pro 为一次性买断",
        ],
      },
      tokyoChinese: {
        title: "东京美味中国料理大全",
        description: [
          "面向在日华人及热爱正宗中餐的日本人，提供东京美味中餐厅指南。",
          "使用 Next.js 和 Tailwind CSS 构建，采用响应式设计。",
          "・支持 4 种语言：日 / 简中 / 繁中 / 英",
        ],
      },
      nitchuGakuin: {
        title: "日中学院数字藏品集合",
        description: [
          "“日中学院数字藏品”项目旨在为学校及校友提供一个可持续、低成本的数字藏品发行、领取与空投平台。",
          "基于以太坊二层网络的 Optimism（极低的Gas费），实现 ERC-1155 标准的可升级合约系统。",
          "・支持创建多种数字藏品（Collection）",
          "・每个藏品可以对应多个数量（1155标准、NFT、SFT）",
          "・支持 SVG 图片直接存储上链，无需外部链接",
          "・支持白名单、空投、免费领取",
          "・可升级（UUPS 模式）",
        ],
      },
      volcano: {
        title: "火山 NFT",
        description: [
          "通过 VolcanoNFT 智能合约发行独特的火山主题 NFT。",
          "用户可以通过支付 ETH 来铸造具有随机生成色彩方案的 NFT。",
          "每个 NFT 的图像和元数据均完全存储在链上，通过 Base64 编码确保永久访问。",
        ],
      },
      apollo: {
        title: "Apollo Protocol",
        description: [
          "构建在 Metis 链上的高级 DeFi 协议。虽然是 Titano 的分叉版本，但实现了以下独特功能：",
          "・动态再基准机制（自动复利机制）：用户钱包余额自动增长",
          "・动态流动性池：4% 的所有交易自动注入 DEX 流动性",
          "安全系统：",
          "・反机器人措施（高频交易限制）",
          "・鲸鱼限制（大额交易滑点控制）",
          "・反倾销机制（急跌时自动暂停）",
        ],
      },
      hashtag: {
        title: "HashTag",
        description: [
          "这是一个面向以太坊主网和 Goerli 测试网的交易哈希（txHash）的区块浏览器扩展系统。",
          "它实现了以下功能：",
          "・连接钱包的用户可以对交易发布解释性评论的功能",
          "・社区成员可以对有用评论进行点赞的功能",
          "・自动获取基本交易信息（时间戳/发送方/接收方/数据等）",
          "・使用智能合约对评分系统进行链上管理",
        ],
      },
      cryptoTrends: {
        title: "CryptoTrends 指标",
        description: [
          "CryptoTrends 指标是一个强大的加密货币分析工具。",
          "它连接到主要交易所的实时 K 线数据，进行多维度技术指标（如 RSI、MACD、布林带）计算和深入分析。",
          "该项目的核心是利用各种预定义的交易策略，智能分析市场动向并预测加密货币的趋势。",
          "它旨在为交易者提供数据驱动的决策支持，洞察市场先机。",
        ],
      },
    },
  },
  imageAlts: {
    claudeCode101: "Claude Academy - Claude Code 101 课程完成徽章",
    aiCapabilities: "Claude Academy - AI 能力与局限 课程完成徽章",
    alchemyUCertificate: "Alchemy University EVM Chain 认证证书",
    alchemyUNft: "Alchemy University EVM Chain 认证 NFT",
    encode: "Encode 毕业证书 NFT",
    ethereum10Years: "以太坊十周年纪念 NFT",
    uecAiTutor: "AI 辅导 - 算法与数据结构课程的学习用 AI",
    nyushi: "大学院入试对策 - AI 学习平台",
    firstra: "Firstra - 学习与任务管理应用",
    integralPractice: "积分实战练习 - 积分演练 App",
    gaimenKirikae: "外免切替 - 外国驾照换日本驾照 App",
    tokyoChinese: "东京美味中国料理大全",
    nitchuGakuin: "日中学院数字藏品集合",
    volcano: "火山 NFT - 链上生成的 SVG",
    apollo: "Apollo Protocol",
    hashtag: "HashTag - 区块浏览器扩展",
    cryptoTrends: "CryptoTrends 指标",
  },
  metaLabels: {
    issuer: "颁发机构",
    issuedAt: "颁发时间",
    owner: "持有者",
    contract: "合约地址",
    network: "区块链网络",
  },
  actions: {
    viewNft: "查看 NFT 详情",
    verifyTransaction: "验证交易",
    viewProject: "查看项目",
    viewWebsite: "查看网站",
    viewIntroVideo: "查看介绍视频",
  },
  contact: {
    heading: "联系方式",
    labels: {
      email: "邮箱",
      linkedin: "LinkedIn",
      github: "GitHub",
      discord: "Discord",
    },
  },
  footer: {
    copyright: "© {year} {name}",
  },
  formats: {
    metaEntry: "{label}：{value}",
  },
  ui: {
    languageSwitcher: "语言",
    close: "关闭",
    showMore: "展开全文",
    showLess: "收起",
  },
} satisfies Dictionary;
