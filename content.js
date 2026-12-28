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
  formUrl: "",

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
      id: "visuomotor-coordination",
      title: { en: "Visuomotor Coordination in Sports", zh: "运动中的视觉运动协调" },
      description: {
        en: "A patient education piece for print about eye-hand coordination in sports, designated for a neuroscience book",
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
      id: "project-2",
      title: { en: "Title two", zh: "标题二" },
      description: {
        en: "A short line about this animation.",
        zh: "用一句话介绍这段动画。",
      },
      type: { en: "Animation", zh: "动画" },
      courseCode: { en: "Course code", zh: "课程编号" },
      instructor: { en: "Instructor name", zh: "导师姓名" },
      audience: { en: "General Lay Audience", zh: "普通大众" },
      medium: "Adobe Photoshop",
      date: "2027",
      about: {
        en: "Write the full project description here. It can run over several lines.",
        zh: "在这里填写完整的项目介绍，可以写多行。",
      },
      image: "", video: "",
      process: [
        { label: { en: "Scientific Research", zh: "科学研究" }, images: ["", ""] },
      ],
    },
    {
      id: "project-3",
      title: { en: "Title three", zh: "标题三" },
      description: {
        en: "A short line about this illustration.",
        zh: "用一句话介绍这幅插画。",
      },
      type: { en: "Illustration", zh: "插画" },
      courseCode: { en: "Course code", zh: "课程编号" },
      instructor: { en: "Instructor name", zh: "导师姓名" },
      audience: { en: "General Lay Audience", zh: "普通大众" },
      medium: "Adobe Photoshop",
      date: "2027",
      about: {
        en: "Write the full project description here. It can run over several lines.",
        zh: "在这里填写完整的项目介绍，可以写多行。",
      },
      image: "", video: "",
      process: [
        { label: { en: "Scientific Research", zh: "科学研究" }, images: ["", ""] },
      ],
    },
    {
      id: "project-4",
      title: { en: "Title four", zh: "标题四" },
      description: {
        en: "A short line about this interactive 3D model.",
        zh: "用一句话介绍这个可交互的三维模型。",
      },
      type: { en: "3D model", zh: "三维模型" },
      courseCode: { en: "Course code", zh: "课程编号" },
      instructor: { en: "Instructor name", zh: "导师姓名" },
      audience: { en: "General Lay Audience", zh: "普通大众" },
      medium: "Adobe Photoshop",
      date: "2027",
      about: {
        en: "Write the full project description here. It can run over several lines.",
        zh: "在这里填写完整的项目介绍，可以写多行。",
      },
      image: "", video: "",
      process: [
        { label: { en: "Scientific Research", zh: "科学研究" }, images: ["", ""] },
      ],
    },
    {
      id: "project-5",
      title: { en: "Title five", zh: "标题五" },
      description: {
        en: "A short line about this illustration.",
        zh: "用一句话介绍这幅插画。",
      },
      type: { en: "Illustration", zh: "插画" },
      courseCode: { en: "Course code", zh: "课程编号" },
      instructor: { en: "Instructor name", zh: "导师姓名" },
      audience: { en: "General Lay Audience", zh: "普通大众" },
      medium: "Adobe Photoshop",
      date: "2027",
      about: {
        en: "Write the full project description here. It can run over several lines.",
        zh: "在这里填写完整的项目介绍，可以写多行。",
      },
      image: "", video: "",
      process: [
        { label: { en: "Scientific Research", zh: "科学研究" }, images: ["", ""] },
      ],
    },
    {
      id: "project-6",
      title: { en: "Title six", zh: "标题六" },
      description: {
        en: "A short line about this animation.",
        zh: "用一句话介绍这段动画。",
      },
      type: { en: "Animation", zh: "动画" },
      courseCode: { en: "Course code", zh: "课程编号" },
      instructor: { en: "Instructor name", zh: "导师姓名" },
      audience: { en: "General Lay Audience", zh: "普通大众" },
      medium: "Adobe Photoshop",
      date: "2027",
      about: {
        en: "Write the full project description here. It can run over several lines.",
        zh: "在这里填写完整的项目介绍，可以写多行。",
      },
      image: "", video: "",
      process: [
        { label: { en: "Scientific Research", zh: "科学研究" }, images: ["", ""] },
      ],
    },
    {
      id: "project-7",
      title: { en: "Title seven", zh: "标题七" },
      description: {
        en: "A short line about this 3D model.",
        zh: "用一句话介绍这个三维模型。",
      },
      type: { en: "3D model", zh: "三维模型" },
      courseCode: { en: "Course code", zh: "课程编号" },
      instructor: { en: "Instructor name", zh: "导师姓名" },
      audience: { en: "General Lay Audience", zh: "普通大众" },
      medium: "Adobe Photoshop",
      date: "2027",
      about: {
        en: "Write the full project description here. It can run over several lines.",
        zh: "在这里填写完整的项目介绍，可以写多行。",
      },
      image: "", video: "",
      process: [
        { label: { en: "Scientific Research", zh: "科学研究" }, images: ["", ""] },
      ],
    },
    {
      id: "project-8",
      title: { en: "Title eight", zh: "标题八" },
      description: {
        en: "A short line about this 3D model.",
        zh: "用一句话介绍这个三维模型。",
      },
      type: { en: "3D model", zh: "三维模型" },
      courseCode: { en: "Course code", zh: "课程编号" },
      instructor: { en: "Instructor name", zh: "导师姓名" },
      audience: { en: "General Lay Audience", zh: "普通大众" },
      medium: "Adobe Photoshop",
      date: "2027",
      about: {
        en: "Write the full project description here. It can run over several lines.",
        zh: "在这里填写完整的项目介绍，可以写多行。",
      },
      image: "", video: "",
      process: [
        { label: { en: "Scientific Research", zh: "科学研究" }, images: ["", ""] },
      ],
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
