import type { LocaleContent } from "./types";

const zh: LocaleContent = {
  lang: "zh",
  nativeName: "简体中文",
  dir: "ltr",
  ogLocale: "zh_CN",
  ui: {
    skipToContent: "跳到正文",
    navGuide: "备考指南",
    navGlossary: "术语表",
    languageLabel: "语言",
    otherPageLabel: "中文版页面",
    footerDisclaimer:
      "独立的学习辅助工具，与特许语言学家学会（Chartered Institute of Linguists，CIOL）无隶属关系，也未获其认可。",
    englishSite: "英文网站",
    glossaryTableNote:
      "考试和法庭上使用的是英文术语，所以请按英文原样记住它，中文只是帮你理解。",
    colEnglish: "英文",
    colTerm: "中文",
    colNote: "用法说明",
    ctaButton: "在 App Store 下载",
    updated: "更新于",
  },
  guide: {
    title: "DPSI 法律口译考试（英国）指南：考试结构、法庭术语与备考方法",
    description:
      "英国 DPSI（公共服务口译文凭，6 级）法律方向考试说明：五个单元的形式、Magistrates' Court 与 Crown Court 的区别、警署场景、每日练习安排和报名前要查的事项。",
    h1: "DPSI 法律口译考试指南（英国，普通话）",
    standfirst:
      "写给在英国准备 CIOL 6 级公共服务口译文凭（DPSI）法律方向考试的中文考生。内容按考试会遇到的顺序排列，英文术语一律保留。",
    sections: [
      {
        id: "scene",
        heading: "角色扮演一开始就听到 remand 或 bail：这份指南能给你什么",
        paragraphs: [
          "视频通话接通，考官扮演警察或律师，开口第一句里就有 “remand” 或 “bail”。没有准备时间，你得马上译出来。",
          "难处在于，这些英文术语指的是英国的具体制度，和你脑子里最接近的中文词常常不是一回事。你想到的中文词多半来自中国的刑事程序，范围和后果都有差别。于是你停顿一下，或者随手挑了个差不多的说法，而这正是丢分的地方。",
          "这份指南按顺序讲：考试本身是什么样，五个单元各考什么，英国两级刑事法院的区别，警署里会发生什么，考官报告里常见的失分点，一份每天 30 到 40 分钟的练习安排，以及报名前要查的事项。",
          "核心术语单独放在术语表页，每条都附中文解释和用法说明。先读完这一页，再去术语表逐条过一遍。",
        ],
      },
      {
        id: "what-it-is",
        heading: "DPSI 是什么，怎么考，要在几年内考完",
        paragraphs: [
          "DPSI 全称 Level 6 Diploma in Public Service Interpreting，由 CIOL Qualifications 颁发。CIOL Qualifications 是特许语言学家学会（Chartered Institute of Linguists，CIOL）的考试颁证机构。文凭有两个方向，法律（Law）和健康（Health），报名时二选一。本指南讲法律方向。",
          "考试全部在线进行：你在家里，通过 CIOL 的 Virtual Centre 参加，全程开着摄像头，要核对身份证件，整个过程会被录像。",
          "文凭共五个单元，必须全部通过，顺序不限，要在三年内完成。第一次通过某个单元的那一年算第一年。每个通过的单元会评为 Pass、Merit 或 Distinction。",
          "2026 年 11 月这一场，法律方向的语言名单里有普通话（简体）。但 CIOL 保留不为某个语言开考的权利，所以每年报名前都要去官网确认。通过率和及格分数没有公开数据，网上流传的数字都不要当真。",
        ],
      },
      {
        id: "five-units",
        heading: "五个单元各考什么",
        paragraphs: ["五个单元里，01 到 03 是口试，04 和 05 是笔试。"],
        list: [
          "Unit 01 交替传译和同声传译。口试，在 Microsoft Teams 上与真人对话方进行。A 部分是交替传译角色扮演，约 20 分钟，一方说英语，一方说中文，由考官分别扮演。B 部分是同声传译，约 10 分钟，两段录音，一段译入英语，一段译出英语，不能放慢或重放，不要求耳语。角色扮演的主题通常在考前两到三周才公布，考试当天没有准备时间。",
          "Unit 02 英语视译（Sight translation into English）。口试，录音。",
          "Unit 03 从英语视译成中文。在公布的样卷里，先用 5 分钟阅读文本，不能做笔记，然后最多用 5 分钟口头译出，全程录音，样卷文本是一份证人陈述（witness statement）。这是样卷的做法，正式考试的形式可能不同，以 CIOL 公布的为准。",
          "Unit 04 笔译成英语。5 级难度，半正式文本。",
          "Unit 05 从英语笔译成中文。5 级难度。样卷给的时间是 1 小时 10 分钟，文本是一份法官的量刑陈词（sentencing remarks）。",
        ],
        after:
          "笔试可以带纸质词典、词汇表和你自己打印的个人词汇本。不允许使用电子词典、能存储信息或联网的设备，也不能带培训老师给的课程笔记。拼写检查和翻译工具必须关闭。每个单元都按三项打分：准确和完整；表达和应对能力（Unit 01 里包括语言切换、语气、保持中立、只在必要时才打断）；词汇、语法和发音。规范没有写这三项怎么合成单元成绩，所以不要自己推算。",
      },
      {
        id: "courts",
        heading: "两级法院：Magistrates' Court 和 Crown Court 的区别",
        paragraphs: [
          "英国（这里指英格兰和威尔士）所有刑事案件都从 Magistrates' Court 开始，大多数案件也在这里结束。通常由三名 magistrates 审理，他们是志愿者，不是法律专业人士，旁边有一名法庭法律顾问（legal adviser）。也可能由一名 district judge 单独审理。没有陪审团。这里审理 summary offence（轻微罪行），也审理被留在这里的 either-way offence。案件严重时可以送到 Crown Court。",
          "Crown Court 由法官和十二人陪审团组成，审理 indictable offence（严重罪行），也审理被送上来或被告选择陪审团审判的 either-way offence。严重案件的量刑也在这里，Magistrates' Court 的上诉同样由它受理。",
          "三类罪行对应的法院不同：summary offence 只在 Magistrates' Court；either-way offence 两边都可能；indictable offence 在 Crown Court。",
          "不要为这两个法院编中文名。中国的法院体系有自己的名称，和它们并不对应，直接套用会让听的人以为是同一套制度。解释它是什么，英文名留着。同样，remand、bail、adjournment 都不要用最接近的日常词硬译，bail 更不是 parole。bail 是案件审结前不关押，parole 是服刑期间提前释放，两者发生在案件的不同阶段。",
          "考试中遇到想不出译法的术语怎么办：要么准确地换一种说法解释出来，要么保留公认的英文术语并加一句简短说明。不要自己造词。",
        ],
      },
      {
        id: "police-station",
        heading: "警署里发生什么：逮捕、羁押警长、警告和 appropriate adult",
        paragraphs: [
          "人被逮捕后会被带到警署，由 custody sergeant（羁押警长）负责登记，并告知他有权请律师。duty solicitor（值班律师）是免费的。之后警察会在警告（caution）之下进行问询，也就是 interview under caution。",
          "这句警告来自 1984 年的 Police and Criminal Evidence Act（简称 PACE）。英格兰和威尔士的标准措辞是：“You do not have to say anything. But it may harm your defence if you do not mention when questioned something which you later rely on in court. Anything you do say may be given in evidence.” 三句话各有作用。第一句说你可以不回答。第二句说，如果你现在被问到时不提某件事，日后又在法庭上依靠它，这可能对你的辩护不利。第三句说，你说的任何话都可能被当作证据。口译时必须完整译出，不能简化，也不能改写成更好懂的话。",
          "对未满 18 岁的人和弱势成年人，询问时要有 appropriate adult 在场。他不是律师，也不是译员，职责是帮助这个人。回答 “no comment” 是合法的回应，译员照实译出，不评价，也不建议。",
          "你在其中的角色是：每一句都译，用第一人称，不提供建议；听不清或需要澄清时要出声示意，并且用两种语言说明你为什么打断。考试的角色扮演可能设在警署，也可能是律师会见当事人。2026 年 11 月的例子有一场关于纵火的警方问询，和一场值班律师会见一名被捕女性。这只是说明考题怎么设，不代表你的考题会是这些。",
        ],
      },
      {
        id: "where-marks-go",
        heading: "分数通常丢在哪里",
        paragraphs: [
          "CIOL 公布过 2026 年 6 月笔试单元（多种语言）的考官报告，目前没有公开的口试考官报告，所以这里说的是笔试。报告里反复出现的问题有：法律专业知识薄弱（波斯语法律方向的报告称之为 “principal weakness”，也就是主要弱点）；术语按字面翻，没有用公认的法律对应说法；把相近的术语混在一起，比如 bail 和 parole，或 Crown Court 相关的用语；照搬英文结构造出不自然的中文；漏掉限定词、日期、人名；语体前后不一致；不会译时过度意译；最后没有通读检查。普通话的报告还提到误读了法律概念和程序。",
          "报告给的建议也一致：用法律词典、双语词汇表和平行法律文本，多做往年试卷。",
          "举一个例子。“release” 或 “放了” 这个日常词，在英国至少藏着三种情况：released on bail，在条件下被放出来等待案件；released under investigation，被放出来但案件仍在调查，没有保释条件；刑期服完后获释。三者对应不同的后果，中文里都可以说成 “被放了”，但你不能这么译。中国程序里的取保候审和英国的 bail 在适用条件和后果上也不一样，不要直接画等号。",
        ],
      },
      {
        id: "daily-routine",
        heading: "每天 30 到 40 分钟怎么练",
        paragraphs: [],
        list: [
          "10 分钟：用闪卡学 8 到 10 个法律术语。同一批术语在 1 天后、3 天后、7 天后各再看一次，这就是间隔重复。",
          "10 分钟：选一篇真实的英国短文，比如法庭开庭名单、judiciary.uk 上的一段量刑陈词，或样卷里的证人陈述。计时，大声读出来，并口头视译成中文。",
          "10 分钟：拿一段录好的对话，或者自己编的对话，分小段做交替传译，并录下自己的声音。回听时专门找数字、日期、人名和限定词有没有漏掉。",
          "5 分钟：把 3 个新术语写进你自己的纸质词汇本，用你自己的话写清楚它在英国到底指什么。笔试时可以带这本词汇本。",
        ],
        after:
          "每周另外做两次完整的计时练习。很多人计划在考前约三个月开始。读完这一页之后，这周只选一件事：先把术语表过一遍，或者先录一段自己的交替传译。",
      },
      {
        id: "dates-and-fees",
        heading: "报名前要查的日期、费用和通过之后的路",
        paragraphs: [
          "法律方向每年开考两次，6 月和 11 月。2027 年 6 月场次的报名在 2027 年 1 月开放，语言名单也会在那时公布。每个语言组合有最低考生人数要求，所以要早报名。具体截止日期我不替 CIOL 写，请直接看官网。",
          "CIOL 在 2026 年 12 月显示的费用是：Unit 01 为 300 英镑，Unit 02 到 05 每个 250 英镑，五个单元全报或任意四个单元合报为 995 英镑。2027 年的价格请以 CIOL 为准。",
          "通过之后，你可以申请 NRPSI 注册，并通过 Ministry of Justice 的框架接法庭的口译工作。这里只是说通过让你有资格申请，另外还需要一定的口译经验小时数，具体要求以 NRPSI 和 Ministry of Justice 公布的为准。",
          "官方信息见 CIOL Qualifications 的 DPSI 页面（ciol.org.uk）。",
        ],
      },
    ],
    ctaTitle: "把术语练熟，把口译练顺",
    ctaBody:
      "DPSI Law 是一款 iPhone 免费应用，有法律术语间隔重复闪卡、AI 生成的卡组和场景、40 多段法庭和警署对话（逐句播放，可以暂停，也可以录下自己的口译），还有连续打卡和考试倒计时。应用本身是英文的，它是练习工具，不保证通过考试。",
    glossaryLink: "查看法庭与警署术语表",
  },
  glossary: {
    title: "英国法庭与警署术语中英对照：DPSI 法律口译核心 57 条",
    description:
      "57 条 DPSI 法律方向常用的英国法庭和警署术语，附中文解释和用法说明，包括 bail、remand、caution、Magistrates' Court 与 Crown Court 等。",
    h1: "英国法庭与警署术语表（中英对照）",
    standfirst:
      "57 条 DPSI 法律方向最常遇到的英国术语。英国特有的制度只给解释，英文术语保留。",
    howToUse: [
      "每条有英文原词、中文对应说法和一句用法说明。中文说法只是帮你理解，没有现成对应词的，我写的是解释，而不是编出来的译名。",
      "中国的刑事程序和英国不同，像 “治安” “刑事法庭” “检察院” 这类中文名称不要直接套到英国机构上。遇到一个词你拿不准，就按考官报告的建议：准确地解释出来，或保留英文术语并加一句简短说明。",
    ],
    entries: [
      {
        id: "bail",
        term: "保释（案件审结前不被关押，但要遵守规定）",
        note: "在英国，警方或法院决定被告人在下次开庭前是否可以不关押，不要和 parole（假释）混淆。",
      },
      {
        id: "unconditional-bail",
        term: "无条件保释",
        note: "被释放，只需要按时回到警署或法院，没有其他限制。",
      },
      {
        id: "conditional-bail",
        term: "附条件保释",
        note: "释放的同时附有条件，比如住在指定地址、定期报到、不得联系某人，译出时要把每一项条件完整说出来。",
      },
      {
        id: "remand-in-custody",
        term: "还押（押候，案件审结前继续羁押）",
        note: "法院不给保释，被告人在下次开庭前留在羁押场所，不是已经被判刑。",
      },
      {
        id: "adjournment",
        term: "休庭，延期审理",
        note: "案件暂停到之后某个日期再审，法庭上常说 “adjourned to” 加日期，日期要译准。",
      },
      {
        id: "indictment",
        term: "公诉书（Crown Court 审理时的正式起诉文书）",
        note: "列出被告人要在 Crown Court 面对的指控，与警署的指控书不是同一份文件。",
      },
      {
        id: "summons",
        term: "出庭传票",
        note: "通知某人在指定日期到法院，不一定先被逮捕，也不一定是刑事案件。",
      },
      {
        id: "charge-sheet",
        term: "指控书（警方在警署出具的指控记录）",
        note: "警署在正式指控某人时填写，写明罪名和之后的出庭安排，口译时常要视译给被指控的人。",
      },
      {
        id: "magistrates-court",
        term: "英国所有刑事案件的起点法院，由志愿的 magistrates 或 district judge 审理，没有陪审团（Magistrates' Court）",
        note: "没有合适的中文专名，请保留英文，再用一句话说明它是什么，不要套用中国法院的名称。",
      },
      {
        id: "crown-court",
        term: "审理严重刑事案件的法院，有法官和十二人陪审团（Crown Court）",
        note: "没有合适的中文专名，保留英文，不要和中国的刑事审判庭当成同一回事。",
      },
      {
        id: "cps",
        term: "英格兰和威尔士负责决定是否起诉、并在法庭上代表控方的公共机构（Crown Prosecution Service，CPS）",
        note: "它独立于警方，与中国的检察院在职能和地位上并不相同，请保留英文缩写 CPS。",
      },
      {
        id: "duty-solicitor",
        term: "值班律师（在警署或法庭免费提供法律意见的律师）",
        note: "被逮捕的人可以免费要求值班律师，口译时要完整译出告知这项权利的话。",
      },
      {
        id: "mitigation",
        term: "求情陈述，从轻情节陈述",
        note: "量刑前，辩方说明有哪些情况应当从轻处理，不是为罪行辩解。",
      },
      {
        id: "aggravating-factors",
        term: "加重情节",
        note: "让罪行更严重、量刑更重的情况，与 mitigation 的从轻情节相对。",
      },
      {
        id: "guilty-plea",
        term: "认罪答辩",
        note: "被告人在法庭上承认指控，认罪的时间会影响量刑，译员只照实传译，不作解释。",
      },
      {
        id: "not-guilty-plea",
        term: "不认罪答辩（否认指控）",
        note: "被告人否认指控，案件进入审理，不等于法庭认定他无罪。",
      },
      {
        id: "caution-pace",
        term: "警告（依据 PACE 的缄默警告）",
        note: "此处 caution 指问询前的权利警告，不是警察对轻微违法给的 “警告处理”，要完整照译。",
      },
      {
        id: "breach-of-bail",
        term: "违反保释条件",
        note: "没有遵守保释条件或没有按时到庭，可能被再次逮捕，也可能是单独的罪行。",
      },
      {
        id: "suspended-sentence",
        term: "缓期执行的监禁刑（俗称缓刑）",
        note: "法院判了监禁，但在一段期间内暂不执行，期间再犯可能要执行；中文 “缓刑” 与英国的 probation 不是一回事。",
      },
      {
        id: "community-order",
        term: "社区令（在社区内执行的刑罚，不入狱）",
        note: "法院可附加无偿劳动、宵禁、戒毒治疗等要求，没有单一的通行中文译名，必要时保留英文。",
      },
      {
        id: "custodial-sentence",
        term: "监禁刑",
        note: "被判入狱，包括立即执行的监禁，区别于 suspended sentence。",
      },
      {
        id: "hearsay",
        term: "传闻证据",
        note: "证人转述从别人那里听来的话，而不是亲身经历，法庭对能否采纳有专门规则。",
      },
      {
        id: "cross-examination",
        term: "交叉询问（对方律师对证人的盘问）",
        note: "口译时要保留问题的语气和诱导性，不能为了顺口把它软化。",
      },
      {
        id: "witness-statement",
        term: "证人陈述书（证人签署的书面陈述）",
        note: "考试的视译样卷用的就是这类文本，数字、日期和人名一个都不能漏。",
      },
      {
        id: "victim-personal-statement",
        term: "受害人个人陈述（受害人说明案件对自己生活的影响）",
        note: "量刑时由受害人提供，写的是犯罪带来的影响，不是对案情的证词。",
      },
      {
        id: "restraint-order",
        term: "限制令（常指冻结涉案财产的资产限制令）",
        note: "要看上下文，它也可能指保护受害人的 restraining order（禁止令），两者不同，拿不准就保留英文。",
      },
      {
        id: "binding-over",
        term: "责令守法具结（法院要求当事人保证守法）",
        note: "法院要求某人保证在一定期间内不扰乱治安，违反时要交出一笔钱，没有现成的中文对应词。",
      },
      {
        id: "probation",
        term: "缓刑监督（probation 服务，由专门人员监督在社区服刑的人）",
        note: "它指监督服务，不是 suspended sentence，请不要把中文的 “缓刑” 一词直接对上去。",
      },
      {
        id: "disclosure",
        term: "证据披露（控方向辩方交出相关材料）",
        note: "控方有义务把对案件有影响的材料告知辩方，在律师会见中常被提到。",
      },
      {
        id: "legal-aid",
        term: "法律援助（政府出资的律师费用）",
        note: "是否可得要经过收入审查，译员只需如实转述，不替当事人判断资格。",
      },
      {
        id: "either-way-offence",
        term: "可在 Magistrates' Court 或 Crown Court 审理的罪行（either-way offence）",
        note: "没有常用的中文说法，被告人可以选择陪审团审判，请保留英文并用一句话解释。",
      },
      {
        id: "summary-offence",
        term: "简易罪行（较轻的罪行，只在 Magistrates' Court 审理）",
        note: "在英国与 indictable offence、either-way offence 一起构成三类罪行，不要和 “简易程序” 混用。",
      },
      {
        id: "indictable-offence",
        term: "可公诉罪行（严重罪行，在 Crown Court 审理）",
        note: "开头阶段也可能先在 Magistrates' Court 出庭，然后再送上去。",
      },
      {
        id: "acquittal",
        term: "宣告无罪，无罪开释",
        note: "法庭或陪审团认定指控没有成立，案件结束。",
      },
      {
        id: "conviction",
        term: "定罪（被认定有罪）",
        note: "可以是被告人认罪，也可以是审理后被裁定有罪，与之后的 sentence（判刑）是两个步骤。",
      },
      {
        id: "appeal",
        term: "上诉",
        note: "不服定罪或量刑时向上级法院提出，Magistrates' Court 的上诉由 Crown Court 受理。",
      },
      {
        id: "warrant",
        term: "手令（如逮捕令 arrest warrant）",
        note: "由法院签发，授权警察逮捕某人或进入某处，常见情形是被告人没有按时出庭。",
      },
      {
        id: "arrest",
        term: "逮捕",
        note: "警察逮捕时会说明原因并给出警告，译员要把这些话完整译出。",
      },
      {
        id: "custody-sergeant",
        term: "羁押警长（警署里负责被羁押者登记和权利的警长）",
        note: "他负责告知被捕者的权利，包括请律师和找口译，是警署口译时最先接触的人。",
      },
      {
        id: "appropriate-adult",
        term: "合适成年人（陪同未成年人或弱势成年人接受问询的人）",
        note: "他不是律师，也不是译员，他说的话和当事人说的话一样，都要译出来。",
      },
      {
        id: "interpreters-oath",
        term: "口译员誓词（庭审前宣誓如实传译）",
        note: "在法庭上译员先宣誓，承诺忠实、完整地传译，不添加也不遗漏。",
      },
      {
        id: "defendant",
        term: "被告人",
        note: "刑事案件中被指控的人，法庭口译里最常见的称呼之一，译员始终保持中立。",
      },
      {
        id: "prosecution",
        term: "控方（提出指控的一方）",
        note: "在英国通常由 CPS 的律师或其委托的 barrister 在法庭上陈述。",
      },
      {
        id: "defence",
        term: "辩方（被告人一方）",
        note: "包括被告人和他的律师，法庭上常说 “the defence”。",
      },
      {
        id: "solicitor",
        term: "事务律师（solicitor，直接接触当事人、处理案件准备的律师）",
        note: "英国律师分两类，solicitor 一般不在高级法院出庭辩论，中文 “律师” 一词不能区分，建议保留英文。",
      },
      {
        id: "barrister",
        term: "出庭律师（barrister，在法庭上辩论的律师）",
        note: "通常由 solicitor 聘请，在 Crown Court 等法院出庭，与 solicitor 要分开译。",
      },
      {
        id: "judge",
        term: "法官",
        note: "在 Crown Court 称 judge，称呼时用 “Your Honour”，口译里要保留称呼的敬意。",
      },
      {
        id: "jury",
        term: "陪审团（Crown Court 里由十二名普通人组成）",
        note: "Magistrates' Court 没有陪审团，陪审团只裁决有罪或无罪，量刑由法官决定。",
      },
      {
        id: "verdict",
        term: "裁决（陪审团或法庭对有罪或无罪的决定）",
        note: "宣读时要译准 “guilty” 和 “not guilty”，不能漏掉或译反。",
      },
      {
        id: "sentence",
        term: "判刑，量刑结果",
        note: "法官在定罪后决定的处罚，量刑陈词里的数字和期限一个都不能错。",
      },
      {
        id: "fine",
        term: "罚款",
        note: "常见的刑罚之一，金额和缴纳期限要精确译出。",
      },
      {
        id: "examination-in-chief",
        term: "主询问（传唤证人的一方首先对证人的提问）",
        note: "之后才是对方的 cross-examination，中文里没有固定的短说法，可保留英文。",
      },
      {
        id: "right-to-silence",
        term: "沉默权（有权不回答问题）",
        note: "英国的沉默权在警告里有限制说明，译员不能只译第一句，要把全部警告译完。",
      },
      {
        id: "charge",
        term: "指控（正式指某人犯有某项罪行）",
        note: "也可作动词，警察 “charge” 某人之后，案件才进入法院程序，与 arrest（逮捕）是两个阶段。",
      },
      {
        id: "parole",
        term: "假释（服刑一段时间后提前获释）",
        note: "它发生在服刑期间，和案件审结前的 bail（保释）完全不同，这是考官报告点名的混淆。",
      },
      {
        id: "pre-sentence-report",
        term: "量刑前报告（法院判刑前由缓刑监督人员写的报告）",
        note: "说明被告人的背景和再犯风险，供法官量刑参考，译员会在律师会见里遇到。",
      },
      {
        id: "legal-adviser",
        term: "法庭法律顾问（在 Magistrates' Court 为 magistrates 提供法律意见的人）",
        note: "他不是辩方也不是控方，不要译成 “律师”，保留英文并简单说明他的角色。",
      },
    ],
    ctaTitle: "用间隔重复闪卡和法庭对话练习这些术语。iPhone 免费。",
    ctaBody:
      "DPSI Law 应用里有这些术语的闪卡和 40 多段法庭、警署对话，应用本身是英文的。",
    guideLink: "阅读 DPSI 法律口译备考指南",
  },
};

export default zh;
