/* ALL THE TEXT ON THE SITE IS IN THIS FILE.
   Change the words between the quotes, save, and refresh the page.
   Keep the quotes and the commas. Use \n for a line break.

   Each text has an English (en) and a Chinese (zh) version.
   Words that are the same in both can be written once: title: "Coral"

   To add an image: put the file in the "images" folder and write
   image: "images/my-file.jpg". Use video: "images/my-file.mp4" for an animation.
   Use web-size images, about 2400 pixels wide. Anyone can copy the files on a
   public site, so keep your print-quality originals out of this folder.
   For a large image, you can add a lighter copy, about 1600 pixels wide, as
   imageSmall: "images/my-file-small.jpg". The rows and grids then load faster.
   An empty image ("") shows a gray 17 x 11 placeholder.
   An image of another shape is scaled to fit whole inside the 17 x 11 frame. */

const CONTENT = {
  // The first name is bold and the last name is thin
  firstName: "Chenxuan",
  lastName: "Tao",

  // Your logo, later: put the file in "images" and write logo: "images/logo.svg".
  // It then takes the left of the top bar, and your name moves to the center.
  logo: "",

  jobTitle: { en: "Biomedical\ncommunicator.", zh: "生物医学\n传播者。" },

  tagline: {
    en: "Communicate\ncomplex scientific concepts,\nIn approachable ways",
    zh: "以易懂的方式\n传达复杂的\n科学概念",
  },

  // The contact form needs a form service (such as Formspree) to deliver
  // messages to your inbox. Paste the address it gives you here. While this is
  // empty, the form tells visitors that nothing was sent.
  formUrl: "https://formspree.io/f/mzegobbo",

  // Bottom right icons
  linkedin: "https://www.linkedin.com/in/chenxuan-tao/",
  instagram: "https://www.instagram.com/chenx_art",

  // Seconds each piece stays before the row moves on
  pieceSeconds: 2.5,

  // The pieces, in order. "id" is the page address: lowercase letters, numbers
  // and hyphens, different for each piece, and not work, about or contact.
  // Each line in "process" is one step: a label and its images, two per row.
  // Copy the line to add another step. An empty "about" or "process" ([]) hides
  // that part of the page until you fill it in.
  projects: [
    {
      id: "thrill-and-fear",
      title: {"en": "Neuro Self-\u2060Portrait: Thrill and Fear Nexus", "zh": "神经自画像：兴奋与恐惧的交汇"},
      description: {"en": "A poster explaining the neuroanatomy behind why people feel thrill and fear at the same time", "zh": "解释人们为何同时感到兴奋与恐惧的神经解剖学海报"},
      type: {"en": "Illustration", "zh": "插画"},
      courseCode: "MSc 2012",
      instructor: "Shelley Wall, Mel Armstrong",
      audience: {"en": "Athletes, Sports Lovers", "zh": "运动员、体育爱好者"},
      medium: "Adobe Photoshop, Adobe Illustrator, Adobe InDesign",
      date: "2026",
      about: {"en": "", "zh": ""},
      image: "images/thrill-and-fear.jpg",
      imageSmall: "images/thrill-and-fear-small.jpg",
      video: "",
      process: [],
    },
    {
      id: "cold-water-corals",
      title: {"en": "Cold Water Corals", "zh": "冷水珊瑚"},
      description: {"en": "A trifold infographic designed for a magazine, showing cold-water corals in an underwater scene", "zh": "为杂志设计的三折页信息图，在海底场景中呈现冷水珊瑚"},
      type: {"en": "Illustration", "zh": "插画"},
      courseCode: "MSc 2023",
      instructor: "Jodie Jenkinson",
      audience: {"en": "Lay Audience", "zh": "普通大众"},
      medium: "Artstudio Pro, Adobe Photoshop, Adobe Illustrator",
      date: "2025",
      about: {"en": "", "zh": ""},
      image: "images/cold-water-corals.jpg",
      imageSmall: "images/cold-water-corals-small.jpg",
      video: "",
      process: [],
    },
    {
      id: "liver-blood-flow",
      title: {"en": "Hepatic Vein and Liver Blood Flow", "zh": "肝静脉与肝脏血流"},
      description: {"en": "A textbook illustration showing the anatomy of liver blood flow in a realistic style", "zh": "以写实风格呈现肝脏血流解剖的教科书插画"},
      type: {"en": "Illustration", "zh": "插画"},
      courseCode: "MSc 2001",
      instructor: "Michael Corrin",
      audience: {"en": "Undergraduate Biology Students", "zh": "生物学本科生"},
      medium: "Artstudio Pro, 3D Slicer, Cinema 4D, Adobe Photoshop, Adobe Illustrator",
      date: "2025",
      about: {"en": "", "zh": ""},
      image: "images/liver-blood-flow.jpg",
      imageSmall: "images/liver-blood-flow-small.jpg",
      video: "",
      process: [],
    },
    {
      id: "auditory-tube",
      title: {"en": "Regional Anatomy of the Auditory Tube", "zh": "咽鼓管局部解剖"},
      description: {"en": "A textbook illustration showing the regional anatomy of the auditory tube", "zh": "呈现咽鼓管局部解剖的教科书插画"},
      type: {"en": "Illustration", "zh": "插画"},
      courseCode: "MSc 1001",
      instructor: "John Tran, Dave Mazierski",
      audience: {"en": "Undergraduate Biology Students, Medical Students", "zh": "生物学本科生、医学生"},
      medium: "Artstudio Pro, 3D Slicer, Autodesk Maya, Adobe Photoshop, Adobe Illustrator",
      date: "2025",
      about: {"en": "", "zh": ""},
      image: "images/auditory-tube.jpg",
      imageSmall: "images/auditory-tube-small.jpg",
      video: "",
      process: [],
    },
    {
      id: "mend-the-dance",
      title: {"en": "Editorial Cover: Mend the Dance", "zh": "专题封面：修复舞步"},
      description: {"en": "An editorial cover showing the first gene therapy for Huntington's disease", "zh": "呈现首个亨廷顿病基因治疗的杂志专题封面"},
      type: {"en": "Illustration", "zh": "插画"},
      courseCode: "MSc 2003",
      instructor: "Marc Dryer",
      audience: {"en": "Magazines and Journals", "zh": "杂志与期刊"},
      medium: "Autodesk Maya, Adobe Photoshop, Adobe Illustrator",
      date: "2025",
      about: {"en": "", "zh": ""},
      image: "images/mend-the-dance.jpg",
      imageSmall: "images/mend-the-dance-small.jpg",
      focus: "center 65%",
      video: "",
      process: [],
    },
    {
      id: "visuomotor-coordination",
      title: { en: "Visuomotor Coordination in Sports", zh: "运动中的视觉运动协调" },
      description: {
        en: "A print patient education piece about eye–hand coordination in sports, designed for a neuroscience book",
        zh: "一份关于运动中手眼协调的印刷版患者教育作品，用于一本神经科学书籍",
      },
      type: { en: "Illustration", zh: "插画" },
      courseCode: "MSc 2012",
      instructor: "Shelley Wall, Mel Armstrong",
      audience: { en: "Athletes, Sports Lovers", zh: "运动员、体育爱好者" },
      medium: "Adobe Photoshop, Adobe Illustrator, Adobe InDesign",
      date: "2026",
      about: { en: "", zh: "" },
      image: "images/visuomotor-coordination.jpg",
      imageSmall: "images/visuomotor-coordination-small.jpg",
      video: "",
      process: [],
    },
    {
      id: "long-term-complications",
      title: {"en": "Medical-\u2060Legal: Long-\u2060Term Complications", "zh": "医学法律：长期并发症"},
      description: {"en": "A medical-legal exhibit used as demonstrative evidence in a motor vehicle accident case", "zh": "用作机动车事故案件示意证据的医学法律展板"},
      type: {"en": "Illustration", "zh": "插画"},
      courseCode: "MSc 2002",
      instructor: "Stephen Mader",
      audience: {"en": "Jury and Court", "zh": "陪审团与法庭"},
      medium: "Artstudio Pro, Adobe Photoshop, Adobe Illustrator",
      date: "2026",
      about: {"en": "This is a sequential group project. See the other parts by Sarah Kung, Kevin Trinh and Vanessa Recine.", "zh": "本作品为系列式小组项目，其他部分由 Sarah Kung、Kevin Trinh 和 Vanessa Recine 完成。"},
      image: "images/long-term-complications.jpg",
      imageSmall: "images/long-term-complications-small.jpg",
      video: "",
      process: [],
    },
    {
      id: "channelrhodopsin-2",
      title: {"en": "Optogenetics: Channelrhodopsin-2", "zh": "光遗传学：通道视紫红质-2"},
      description: {"en": "A poster about optogenetics and channelrhodopsin-2 (ChR2)", "zh": "关于光遗传学与通道视紫红质-2 (ChR2) 的海报"},
      type: {"en": "3D Modeling", "zh": "3D 建模"},
      courseCode: "MSc 2020",
      instructor: "Derek Ng",
      audience: {"en": "Science Lovers", "zh": "科学爱好者"},
      medium: "Artstudio Pro, ChimeraX, VMD, Autodesk Maya, Adobe Photoshop, Adobe Illustrator",
      date: "2026",
      about: {"en": "", "zh": ""},
      image: "images/channelrhodopsin-2.jpg",
      imageSmall: "images/channelrhodopsin-2-small.jpg",
      video: "",
      process: [],
    },
  ],

  // Work shows every piece in a grid. About and Contact are simple stand-ins for now.
  pages: {
    work: { title: { en: "Work", zh: "作品" } },
    about: {
      title: { en: "About", zh: "关于" },
      kicker: { en: "About me", zh: "关于我" },
      name: { en: "Chenxuan Tao", zh: "Chenxuan Tao" },
      photo: "images/portrait.jpg",
      education: [
        { degree: { en: "BSc in Sport Rehabilitation,", zh: "运动康复理学学士，" }, school: { en: "Beijing Sport University, China", zh: "北京体育大学" } },
        { degree: { en: "MSc in Biomedical Communications,", zh: "生物医学传播理学硕士，" }, school: { en: "University of Toronto, Canada (expected 2027)", zh: "加拿大多伦多大学（预计 2027 年毕业）" } },
      ],
      intro: {
        en: "Hi, my name is Chenxuan. I’m a medical illustrator with a clinical background as a physiotherapist specializing in sports medicine. I’m passionate about communicating complex scientific concepts through multimedia.\n\nI’m particularly interested in creating patient education materials and developing interactive digital health tools for clinical settings.",
        zh: "你好，我是 Chenxuan，一名医学插画师，曾是专注运动医学的物理治疗师。我热衷于用多媒体方式传达复杂的科学概念。\n\n我尤其关注患者教育材料，以及面向临床场景的互动式数字健康工具。",
      },
      spare: {
        en: "In my spare time, I’m usually at the gym or trying a new sport.\nI love cooking and enjoy all kinds of food (except insects).\nI also love travelling and exploring the world.",
        zh: "工作之外，我常在健身房，或尝试新的运动。\n我喜欢做饭，也爱各种美食（昆虫除外）。\n我还喜欢旅行，探索世界。",
      },
    },
    contact: {
      title: { en: "Contact", zh: "联系" },
      kicker: { en: "Contact", zh: "联系" },
      headline: { en: "Turning Your\nIdeas into\nVisuals.", zh: "把你的想法\n变成画面。" },
      services: [
        { en: "Biomedical Illustration", zh: "生物医学插画" },
        { en: "Information & Data Visualization", zh: "信息与数据可视化" },
        { en: "Science Communication", zh: "科学传播" },
        { en: "3D Modelling", zh: "三维建模" },
        { en: "Medical Animation (2D & 3D)", zh: "医学动画（二维与三维）" },
        { en: "Interactive Media", zh: "互动媒体" },
      ],
    },
  },

  // Menu and small labels
  words: {
    home: { en: "Home", zh: "首页" },
    portfolio: { en: "portfolio", zh: "作品集" },
    courseCode: { en: "Course Code:", zh: "课程编号：" },
    instructor: { en: "Instructor:", zh: "导师：" },
    audience: { en: "Target Audience:", zh: "目标受众：" },
    medium: { en: "Medium:", zh: "媒介：" },
    date: { en: "Date:", zh: "日期：" },
    about: { en: "Project Description:", zh: "项目介绍：" },
    process: { en: "Process:", zh: "创作过程：" },
    previous: { en: "Previous: ", zh: "上一个：" },
    next: { en: "Next: ", zh: "下一个：" },
    fullSize: { en: "View full size", zh: "查看大图" },
    close: { en: "Close", zh: "关闭" },
    touch: { en: "Get connected for more information.", zh: "保持联系，了解更多。" },
    yourEmail: { en: "Email.com", zh: "邮箱" },
    yourMessage: { en: "Message.", zh: "留言" },
    firstName: { en: "First Name.", zh: "名" },
    lastName: { en: "Last Name.", zh: "姓" },
    subject: { en: "Subject. (Required)", zh: "主题（必填）" },
    emailRequired: { en: "Email. (Required)", zh: "邮箱（必填）" },
    messageRequired: { en: "Message. (Required)", zh: "留言（必填）" },
    send: { en: "Send", zh: "发送" },
    sending: { en: "Sending…", zh: "发送中…" },
    sent: { en: "Thank you, your message was sent.", zh: "谢谢，你的留言已发送。" },
    notSent: { en: "Your message was not sent. Please try again later.", zh: "留言未能发送，请稍后再试。" },
    notConnected: { en: "This form isn't connected yet, so your message was not sent.", zh: "此表单尚未接通，留言没有发送。" },
    // Read aloud by screen readers only
    previousPiece: { en: "Previous piece", zh: "上一件作品" },
    nextPiece: { en: "Next piece", zh: "下一件作品" },
    menu: { en: "Menu", zh: "菜单" },
    pause: { en: "Pause movement", zh: "暂停滚动" },
    play: { en: "Play movement", zh: "继续滚动" },
    backToTop: { en: "Back to top", zh: "回到顶部" },
    language: { en: "切换到中文", zh: "Switch to English" },
  },
};
