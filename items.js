const ilsContexts = [
  {
    id: "new-course",
    number: "情境一",
    title: "进入一门陌生课程",
    description:
      "新学期，你开始学习一门内容复杂、与以往知识有联系但并不熟悉的课程。请根据自己在多数课程中的自然学习方式作答。",
    questions: [
      {
        id: "ils-4",
        originalItem: 4,
        prompt: "学习一段时间后，哪种情况更像你？",
        options: [
          { value: "sequential", text: "我通常先弄清具体内容和细节，但对课程的整体结构可能仍有些模糊。" },
          { value: "global", text: "我通常先把握课程的整体结构，但对其中一些细节可能仍有些模糊。" },
        ],
      },
      {
        id: "ils-8",
        originalItem: 8,
        prompt: "面对由许多部分组成的知识体系时，哪种理解过程更像你？",
        options: [
          { value: "sequential", text: "理解各个部分之后，我才逐渐理解整个知识体系。" },
          { value: "global", text: "先理解整个知识体系之后，我才看清各部分之间的关系。" },
        ],
      },
      {
        id: "ils-20",
        originalItem: 20,
        prompt: "课程刚开始时，哪种教师讲解方式对你更重要？",
        options: [
          { value: "sequential", text: "按照清晰的先后顺序，一步一步展开课程内容。" },
          { value: "global", text: "先给出课程的整体图景，并说明它与其他学科或知识的联系。" },
        ],
      },
      {
        id: "ils-24",
        originalItem: 24,
        prompt: "随着课程推进，你的理解过程通常更接近哪一种？",
        options: [
          { value: "sequential", text: "理解以比较稳定的速度逐步增长；只要持续学习，我通常会一点点掌握。" },
          { value: "global", text: "理解常常断续发生；我可能困惑一段时间，然后某一刻突然全部贯通。" },
        ],
      },
    ],
  },
  {
    id: "problem-project",
    number: "情境二",
    title: "解决问题并完成课程任务",
    description:
      "课程进入作业和项目阶段，你需要处理陌生问题、整理大量材料并与同学讨论方案。请选择更符合你通常做法的一项。",
    questions: [
      {
        id: "ils-12",
        originalItem: 12,
        prompt: "解决一道陌生的计算题或专业问题时，你通常怎样接近答案？",
        options: [
          { value: "sequential", text: "从已知条件开始，一步一步推到答案。" },
          { value: "global", text: "常常先看出答案或大致方向，之后再回头梳理得到它的具体步骤。" },
        ],
      },
      {
        id: "ils-28",
        originalItem: 28,
        prompt: "面对一批需要整理和理解的信息时，你更可能怎样处理？",
        options: [
          { value: "sequential", text: "先关注具体细节，有时会暂时忽略整体图景。" },
          { value: "global", text: "先尝试理解整体图景，再进入具体细节。" },
        ],
      },
      {
        id: "ils-32",
        originalItem: 32,
        prompt: "撰写课程论文时，哪种过程更像你？",
        options: [
          { value: "sequential", text: "从文章开头开始思考或写作，再依照顺序向后推进。" },
          { value: "global", text: "先分别思考或写出文章的不同部分，之后再安排它们的顺序。" },
        ],
      },
      {
        id: "ils-44",
        originalItem: 44,
        prompt: "小组共同解决问题时，你更可能首先想到什么？",
        options: [
          { value: "sequential", text: "解决这个问题需要依次完成哪些步骤。" },
          { value: "global", text: "这个方案在不同领域可能带来哪些结果或应用。" },
        ],
      },
    ],
  },
  {
    id: "reading-links",
    number: "情境三",
    title: "阅读材料并建立知识联系",
    description:
      "课程要求你分析材料、深入学习一个新主题，并借助教师提供的课程提纲组织理解。请按自己更常出现的倾向作答。",
    questions: [
      {
        id: "ils-16",
        originalItem: 16,
        prompt: "分析一篇案例或叙事性材料时，哪种过程更像你？",
        options: [
          { value: "sequential", text: "先梳理其中发生的事件，再把它们联系起来归纳主题。" },
          { value: "global", text: "读完后往往先把握主题，再回到材料中寻找能够说明主题的事件。" },
        ],
      },
      {
        id: "ils-36",
        originalItem: 36,
        prompt: "深入学习一个新主题时，你更愿意怎样进行？",
        options: [
          { value: "sequential", text: "持续聚焦这个主题，尽可能把它本身学得深入、完整。" },
          { value: "global", text: "一边学习这个主题，一边寻找它与其他相关主题的联系。" },
        ],
      },
      {
        id: "ils-40",
        originalItem: 40,
        prompt: "有些教师会在讲课前提供本节课的内容提纲。这样的提纲对你通常有多大帮助？",
        options: [
          { value: "sequential", text: "对我有一些帮助。" },
          { value: "global", text: "对我有很大帮助。" },
        ],
      },
    ],
  },
];

const visualVerbalContexts = [
  {
    id: "course-input",
    number: "情境一",
    title: "在课堂中接收新信息",
    description:
      "教师正在讲授一组陌生的课程内容，并提供教材、板书和数据资料。请根据你在多数课程中更自然的接收方式作答。",
    questions: [
      {
        id: "ils-vv-7",
        originalItem: 7,
        prompt: "接触一组新信息时，你通常更希望它以哪种方式呈现？",
        options: [
          { value: "visual", text: "使用图片、示意图、图表或地图呈现。" },
          { value: "verbal", text: "使用书面说明或口头讲解呈现。" },
        ],
      },
      {
        id: "ils-vv-11",
        originalItem: 11,
        prompt: "阅读一本同时包含大量图片、图表和文字的教材时，你更可能怎样做？",
        options: [
          { value: "visual", text: "仔细查看其中的图片和图表。" },
          { value: "verbal", text: "把注意力主要放在书面文字上。" },
        ],
      },
      {
        id: "ils-vv-15",
        originalItem: 15,
        prompt: "课堂讲解中，你通常更喜欢哪种教师呈现方式？",
        options: [
          { value: "visual", text: "教师在板书或课件中使用较多图形和示意图。" },
          { value: "verbal", text: "教师花较多时间用语言进行解释。" },
        ],
      },
      {
        id: "ils-vv-31",
        originalItem: 31,
        prompt: "别人向你展示一组数据时，你通常更喜欢哪种表达？",
        options: [
          { value: "visual", text: "用图表或曲线展示数据。" },
          { value: "verbal", text: "用文字概括和说明结果。" },
        ],
      },
    ],
  },
  {
    id: "memory-recall",
    number: "情境二",
    title: "在课后回忆与复习",
    description:
      "课程结束后，你开始回顾当天经历、课堂内容以及与同学的交流。请选择更符合你通常记忆和回想方式的一项。",
    questions: [
      {
        id: "ils-vv-3",
        originalItem: 3,
        prompt: "回想昨天发生的事情时，你脑中更可能首先出现什么？",
        options: [
          { value: "visual", text: "相关的画面或场景。" },
          { value: "verbal", text: "相关的词语或语言内容。" },
        ],
      },
      {
        id: "ils-vv-19",
        originalItem: 19,
        prompt: "一般来说，哪类信息更容易被你记住？",
        options: [
          { value: "visual", text: "我看到的内容。" },
          { value: "verbal", text: "我听到的内容。" },
        ],
      },
      {
        id: "ils-vv-27",
        originalItem: 27,
        prompt: "课堂上看到一张图示，同时听到教师讲解后，你更可能记住什么？",
        options: [
          { value: "visual", text: "图示本身的样子。" },
          { value: "verbal", text: "教师围绕图示说过的话。" },
        ],
      },
      {
        id: "ils-vv-35",
        originalItem: 35,
        prompt: "在校园活动中第一次认识一些同学后，你更可能记住什么？",
        options: [
          { value: "visual", text: "他们的外貌和样子。" },
          { value: "verbal", text: "他们介绍自己时说过的内容。" },
        ],
      },
    ],
  },
  {
    id: "daily-representation",
    number: "情境三",
    title: "在校园生活中表征信息",
    description:
      "离开课堂后，你需要寻找地点、安排休闲活动并回想熟悉的校园场所。请按自己更常出现的倾向作答。",
    questions: [
      {
        id: "ils-vv-23",
        originalItem: 23,
        prompt: "前往一个不熟悉的校园地点时，你更希望获得什么？",
        options: [
          { value: "visual", text: "一张标明路线的地图。" },
          { value: "verbal", text: "一份用文字写出的路线说明。" },
        ],
      },
      {
        id: "ils-vv-39",
        originalItem: 39,
        prompt: "在课余时间放松时，你通常更愿意选择什么？",
        options: [
          { value: "visual", text: "观看影视节目。" },
          { value: "verbal", text: "阅读一本书。" },
        ],
      },
      {
        id: "ils-vv-43",
        originalItem: 43,
        prompt: "回想自己去过的校园场所时，哪种情况更像你？",
        options: [
          { value: "visual", text: "我很容易在脑中形成比较准确、清晰的场景。" },
          { value: "verbal", text: "我不太容易形成场景，脑中的视觉细节也比较少。" },
        ],
      },
    ],
  },
];
const contexts=[...ilsContexts,...visualVerbalContexts]
const items=contexts.flatMap(c=>c.questions)
function profile(answers){
 const count=v=>Object.values(answers).filter(x=>x===v).length
 const sg=count('sequential')-count('global'),vv=count('visual')-count('verbal')
 return {sg,vv,style:(sg>0?'序列':'整体')+(vv>0?'视觉':'言语')}
}
if(typeof module!=='undefined')module.exports={items,profile}
