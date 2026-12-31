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
  firstName: "Jenson",
  // Shown small above the big name on the main page
  givenName: "Chenxuan",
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
      medium: "Artstudio Pro, Adobe Photoshop, Adobe Illustrator, Autodesk Maya",
      date: "2026",
      about: {"en": "Using my own surfing as reference, this self-portrait shows how the amygdala routes the same wave toward thrill or fear, a divergence in valence assignment.", "zh": "本作品以我自己的冲浪经历为参照，以自画像呈现杏仁核如何把同一道浪导向兴奋或恐惧，即情绪效价赋值的分岔点。"},
      image: "images/thrill-and-fear.jpg",
      imageSmall: "images/thrill-and-fear-small.jpg",
      video: "",
      process: [{"label": {"en": "Posture", "zh": "姿态"}, "images": ["images/thrill-and-fear-posture-1.jpg", "images/thrill-and-fear-posture-2.jpg", "images/thrill-and-fear-posture-3.jpg"], "text": {"en": "Photos of me surfing, plus a posed shot at my desk, served as references for balance, arm reach, torso rotation, and the figure’s focused gaze.", "zh": "我冲浪的照片和一张在书桌前摆拍的照片，为人物的平衡、手臂伸展、躯干旋转和专注的眼神提供了参考。"}}, {"label": {"en": "Maquette", "zh": "模型小样"}, "images": ["images/thrill-and-fear-maquette-1.jpg", "images/thrill-and-fear-maquette-2.jpg", "images/thrill-and-fear-maquette-3.jpg"], "text": {"en": "Three-dimensional brain and skull models set proportions and viewing angle, helping me place the cutaway and deep structures convincingly inside the head before drawing.", "zh": "大脑与颅骨的三维模型确定了比例和视角，让我在动笔前就能把剖面和深部结构可信地放进头部。"}}, {"label": {"en": "Thumbnail", "zh": "缩略草图"}, "images": ["images/thrill-and-fear-thumbnail-1.jpg", "images/thrill-and-fear-thumbnail-2.jpg"], "text": {"en": "Quick thumbnails explored composition and movement, testing how the turning figure, exposed brain, and sweeping water lines could guide the eye toward neural structures.", "zh": "快速缩略草图用来探索构图和动势，测试转身的人物、露出的大脑和水流线条如何把视线引向神经结构。"}}, {"label": {"en": "Sketch", "zh": "线稿"}, "images": ["images/thrill-and-fear-sketch-1.jpg", "images/thrill-and-fear-sketch-2.jpg", "images/thrill-and-fear-sketch-3.jpg"], "text": {"en": "Refined sketches developed anatomy and layout, adding the basal ganglia and amygdala diagram, title, and placeholder text to organize a clear reading path.", "zh": "细化草图推进解剖与版式，加入基底神经节与杏仁核示意图、标题和占位文字，组织出清晰的阅读顺序。"}}, {"label": {"en": "Render", "zh": "渲染"}, "images": ["images/thrill-and-fear-render-1.jpg", "images/thrill-and-fear-render-2.jpg", "images/thrill-and-fear-render-3.jpg"], "text": {"en": "Bold outlines, halftone texture, and a saturated blue, pink, and yellow palette give the final anatomy an energetic, comic-inspired feel that suits surfing.", "zh": "粗轮廓线、网点纹理和高饱和的蓝、粉、黄配色，让最终的解剖图带有适合冲浪主题的漫画式动感。"}}],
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
      title: {"en": "First Genetic Therapy for Huntington’s Disease", "zh": "首个亨廷顿病基因治疗"},
      description: {"en": "An editorial cover showing the first gene therapy for Huntington's disease", "zh": "呈现首个亨廷顿病基因治疗的杂志专题封面"},
      type: {"en": "3D Modeling", "zh": "3D 建模"},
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
      about: {
        en: "This two-page patient education spread explains visuomotor coordination to athletes through a baseball swing. It maps the neuroanatomy behind the movement, from the visual cortex and posterior parietal cortex to the motor cortex, spinal cord and arm nerves. A closer view of the intraparietal sulcus shows how the eye-movement and reaching areas work together, as the eyes guide the hand and the hand anchors the gaze. The spread also covers what a concussion can disrupt and simple exercises that may help.",
        zh: "这一患者教育跨页以棒球挥棒为例，向运动员讲解视觉运动协调。作品呈现动作背后的神经解剖：从视觉皮层、后顶叶皮层到运动皮层、脊髓和手臂神经。顶内沟的局部放大图展示眼动区与伸手区如何协作：眼睛引导手，手又帮助锚定视线。内容还包括脑震荡可能影响什么，以及哪些简单训练可能有帮助。",
      },
      image: "images/visuomotor-coordination.jpg",
      imageSmall: "images/visuomotor-coordination-small.jpg",
      video: "",
      process: [
        {
          label: { en: "Style Sheet", zh: "风格指南" },
          text: {
            en: "The style guide and page template set the grid, typography, colour palette, icons and illustration style, keeping this spread consistent with the rest of the book.",
            zh: "风格指南与页面模板确定了网格、字体、色板、图标和插画风格，使这一跨页与全书保持一致。",
          },
          images: [
          "images/visuomotor-coordination-style-1.jpg",
          "images/visuomotor-coordination-style-2.jpg",
          "images/visuomotor-coordination-style-3.jpg",
          ],
        },
        {
          label: { en: "Work Process", zh: "制作过程" },
          text: {
            en: "From layout to thumbnail, sketch and rendering, the spread takes shape as the batter, brain pathways and exercise icons are refined and the text is tightened.",
            zh: "从版面布局、缩略草图、线稿到上色渲染，跨页逐步成形：击球手、脑部通路和训练图标不断细化，文字也更加精炼。",
          },
          images: [
          "images/visuomotor-coordination-work-2.jpg",
          "images/visuomotor-coordination-work-1.jpg",
          "images/visuomotor-coordination-work-3.jpg",
          "images/visuomotor-coordination-work-4.jpg",
          ],
        },
      ],
    },
    {
      id: "pirate-macaw",
      title: { en: "Free Sculpt: Pirate Macaw", zh: "自由雕刻：海盗金刚鹦鹉" },
      description: { en: "Sparrow the Pirate", zh: "海盗 Sparrow" },
      type: { en: "3D Modeling", zh: "3D 建模" },
      courseCode: "MSc 2003",
      instructor: "Nicholas Woolridge",
      audience: { en: "Lay Audience", zh: "普通大众" },
      medium: "Cinema 4D, ZBrush",
      date: "2025",
      about: { en: "", zh: "" },
      image: "images/pirate-macaw.jpg",
      imageSmall: "images/pirate-macaw-small.jpg",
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
      id: "sci-card-psilocybin",
      title: {"en": "Fungi Wonders? Psilocybin-Assisted Therapy", "zh": "真菌奇观？裸盖菇素辅助治疗"},
      description: {"en": "A Sci-Card introducing magic mushrooms and psilocybin-assisted therapy", "zh": "一张介绍迷幻蘑菇与裸盖菇素辅助治疗的科普卡片"},
      type: {"en": "Illustration", "zh": "插画"},
      courseCode: "",
      instructor: "",
      audience: {"en": "Lay Audience", "zh": "普通大众"},
      medium: "Artstudio Pro, Adobe Illustrator",
      date: "2025",
      about: {"en": "An individual Sci-Card project. Psilocybin mushrooms have a long ritual history and are now studied for depression and post-traumatic stress disorder; open questions remain.", "zh": "个人 Sci-Card 项目。裸盖菇素蘑菇在仪式中的使用历史悠久，如今正被研究用于抑郁症和创伤后应激障碍，仍有许多问题尚无定论。"},
      image: "images/sci-card-psilocybin.jpg",
      imageSmall: "images/sci-card-psilocybin-small.jpg",
      // Home and Work show this cover instead of the card itself
      cover: "images/sci-card-psilocybin-cover.jpg",
      coverSmall: "images/sci-card-psilocybin-cover-small.jpg",
      focus: "center 24%",
      video: "",
      process: [],
    },
    {
      id: "orbital-blowout",
      title: {"en": "Orbital Blowout Trauma in Martial Arts", "zh": "武术运动中的眼眶爆裂性损伤"},
      description: {"en": "An editorial piece showing the mechanism of an eye injury in a martial arts event", "zh": "呈现一场武术赛事中眼部创伤受伤机制的编辑插画"},
      type: {"en": "Illustration", "zh": "插画"},
      courseCode: "MSc 2002",
      instructor: "Stephen Mader",
      audience: {"en": "Lay Audience, Jury and the Court", "zh": "普通受众、陪审团与法庭"},
      medium: "Artstudio Pro, Adobe Illustrator",
      date: "2026",
      about: {"en": "This exhibit explains how an elbow strike in a Muay Thai bout ruptured the globe and fractured the orbital floor and medial wall. A group project with Laura Wu, Angela Yuan, and Sabrina Viloria Medina; my role was the illustration.", "zh": "本展示图解释泰拳比赛中的一记肘击如何造成眼球破裂，以及眶底和内侧壁骨折。本作品为小组项目，组员为 Laura Wu、Angela Yuan 和 Sabrina Viloria Medina；我负责插画绘制。"},
      image: "images/orbital-blowout.jpg",
      imageSmall: "images/orbital-blowout-small.jpg",
      focus: "30% center",
      video: "",
      process: [],
    },
    {
      id: "tennis-injuries",
      title: { en: "Game. Set. Hurt.", zh: "Game. Set. Hurt." },
      description: { en: "An interactive data visualization of tennis injuries at the four Grand Slams", zh: "四大满贯网球损伤的交互式数据可视化" },
      type: { en: "Interactivity", zh: "交互" },
      courseCode: "MSc 2023",
      instructor: "Jodie Jenkinson",
      audience: { en: "Tennis Players, Coaches, Athletic Trainers / Physiotherapists", zh: "网球运动员、教练、运动防护师 / 物理治疗师" },
      medium: "Figma, Adobe Illustrator, RAWGraphs, Claude Code",
      date: "2026",
      about: {
        en: "Each Grand Slam is played on its own court. Game. Set. Hurt. sets the character of each surface (bounce, friction, pace, rally duration and ace rate) beside published injury data for women and men, by body region and injury type. Readers can switch between tournaments to see where injuries concentrate, as a starting point for training and prevention.",
        zh: "四大满贯各有自己的球场。Game. Set. Hurt. 将每种场地的特性（弹跳、摩擦、球速、回合时长与发球直接得分率）与已发表的男女运动员损伤数据并置，按身体部位和损伤类型呈现。读者可以切换赛事，查看损伤集中在哪里，作为训练与预防的起点。",
      },
      link: "https://chenxuan-tao.github.io/Tennis-Injuries/",
      embed: "/Tennis-Injuries/", // runs inside this page on computers; phones get the picture
      image: "images/tennis-injuries-aus.jpg",
      imageSmall: "images/tennis-injuries-aus-small.jpg",
      video: "",
      process: [{"label": {"en": "Starting point", "zh": "起点"}, "images": ["images/tennis-injuries-previous.jpg"], "text": {"en": "The original poster was cluttered and hard to read. Decoration competed with four dense chord diagrams, and the data were not visualised clearly enough to compare tournaments.", "zh": "原版海报不清晰、杂乱，易读性不足。装饰与四张密集的弦图相互争抢，数据可视化不够到位，难以比较各赛事。"}}, {"label": {"en": "Ideation", "zh": "构思"}, "images": ["images/tennis-injuries-ideation-1.jpg", "images/tennis-injuries-ideation-2.jpg"], "text": {"en": "Wireframes borrowed the tennis court as a layout grid, placing the story and tournament details on one side and the injury data inside the court.", "zh": "线框稿以网球场作为版式网格，一侧放叙述与赛事信息，损伤数据则放进球场之中。"}}, {"label": {"en": "Color", "zh": "色彩"}, "images": ["images/tennis-injuries-color-1.jpg", "images/tennis-injuries-color-2.jpg", "images/tennis-injuries-color-3.jpg", "images/tennis-injuries-color-4.jpg"], "text": {"en": "Clay tests compared how the diagram reads on white and on a saturated field. The final system gives each Grand Slam a theme pair over two shared neutrals.", "zh": "以红土色做测试，比较图表在白底与高饱和底色上的可读性。最终每个大满贯各有一组主题色，并共用两个中性色。"}}, {"label": {"en": "Draft", "zh": "草稿"}, "images": ["images/tennis-injuries-draft-1.jpg", "images/tennis-injuries-draft-2.jpg"], "text": {"en": "Early drafts tested the tournament page and the home menu, combining a condensed title, a surface radar chart and an alluvial diagram of injuries by body region.", "zh": "早期草稿测试赛事页与首页菜单，组合了窄体标题、场地特性雷达图和按身体部位划分损伤的冲积图。"}}, {"label": {"en": "Typography", "zh": "字体"}, "images": ["images/tennis-injuries-type-grid.jpg"], "text": {"en": "Nine type options were compared on the same layout for legibility and sporting character. The final design uses the Saira family, with condensed italics for the title.", "zh": "在同一版式上比较九组字体方案的易读性与运动感。最终采用 Saira 字体家族，标题使用窄体斜体。"}}, {"label": {"en": "Interaction", "zh": "交互"}, "images": ["images/tennis-injuries-interaction-1.jpg", "images/tennis-injuries-interaction-2.jpg", "images/tennis-injuries-interaction-3.jpg", "images/tennis-injuries-interaction-4.jpg"], "text": {"en": "Hovering isolates one body region, injury type, season or court property, dimming the rest so readers can focus on a single comparison at a time.", "zh": "悬停时单独突出某一身体部位、损伤类型、年份或场地特性，其余内容淡化，让读者一次专注于一项比较。"}}, {"label": {"en": "Final", "zh": "成品"}, "images": ["images/tennis-injuries-final-1.jpg", "images/tennis-injuries-final-grid.jpg"], "text": {"en": "The home page compares all four tournaments. Each tournament page then takes on its own colours, from Australian blue and clay red to grass green and navy.", "zh": "首页比较四大满贯；进入各赛事页面后换上各自的配色：澳网的浅蓝、法网的红土色、温网的草绿和美网的深蓝。"}}],
    },
    /* Placeholder template. Copy the block below, outside this comment, and fill it in.
       It shows on Home and Work, a click says "Construction in Progress", and it has no page.
    {
      id: "my-new-work",
      soon: true,
      title: { en: "Title", zh: "标题" },
      description: { en: "One short line", zh: "一句话简介" },
      type: { en: "Animation", zh: "动画" },
      image: "images/my-new-work.jpg",              (2400px wide)
      imageSmall: "images/my-new-work-small.jpg",   (1600px wide)
      video: "",
    },
    */
    {
      // In progress: shown on Home and Work, with no page of its own yet
      id: "robotic-prostatectomy",
      soon: true,
      title: { en: "Robotic-Assisted Radical Prostatectomy", zh: "机器人辅助根治性前列腺切除术" },
      description: { en: "A surgical illustration series", zh: "一组手术插画" },
      type: { en: "Illustration", zh: "插画" },
      image: "images/robotic-prostatectomy.jpg",
      imageSmall: "images/robotic-prostatectomy-small.jpg",
      video: "",
    },
    {
      // In progress: shown on Home and Work, with no page of its own yet
      id: "mrp-ai-visualization",
      soon: true,
      title: { en: "Transparency, Trust and Ethics of AI in Medical Visualization", zh: "医学可视化中人工智能的透明度、信任与伦理" },
      description: { en: "Master’s Research Project", zh: "硕士研究项目" },
      type: { en: "Research", zh: "研究" },
      image: "images/mrp-ai-visualization.jpg",
      imageSmall: "images/mrp-ai-visualization-small.jpg",
      video: "",
    },
    {
      // In progress: shown on Home and Work, with no page of its own yet
      id: "catfe",
      soon: true,
      title: { en: "Catfé", zh: "Catfé" },
      description: { en: "An animation about caffeine", zh: "一部关于咖啡因的动画" },
      type: { en: "Animation", zh: "动画" },
      image: "images/catfe.jpg",
      imageSmall: "images/catfe-small.jpg",
      video: "",
    },
  ],

  // Work shows every piece in a grid. About and Contact are simple stand-ins for now.
  pages: {
    work: { title: { en: "Work", zh: "作品" } },
    about: {
      title: { en: "About", zh: "关于" },
      kicker: { en: "About me", zh: "关于我" },
      name: { en: "Jenson Tao", zh: "Jenson Tao" },
      photo: "images/portrait.jpg",
      education: [
        { degree: { en: "BSc in Sport Rehabilitation,", zh: "运动康复理学学士，" }, school: { en: "Beijing Sport University, China", zh: "北京体育大学" } },
        { degree: { en: "MSc in Biomedical Communications,", zh: "生物医学传播理学硕士，" }, school: { en: "University of Toronto, Canada (expected 2027)", zh: "加拿大多伦多大学（预计 2027 年毕业）" } },
      ],
      intro: {
        en: "Hi, my name is Chenxuan (Jenson). I’m a medical illustrator with a clinical background as a physiotherapist specializing in sports medicine. I’m passionate about communicating complex scientific concepts through multimedia.\n\nI’m particularly interested in creating patient education materials and developing interactive digital health tools for clinical settings.",
        zh: "你好，我是 Chenxuan（Jenson），一名医学插画师，曾是专注运动医学的物理治疗师。我热衷于用多媒体方式传达复杂的科学概念。\n\n我尤其关注患者教育材料，以及面向临床场景的互动式数字健康工具。",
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
    visit: { en: "Visit the interactive site ↗", zh: "访问交互网页 ↗" },
    close: { en: "Close", zh: "关闭" },
    touch: { en: "Get connected for more information.", zh: "保持联系，了解更多。" },
    yourSubject: { en: "Subject.", zh: "主题" },
    yourEmail: { en: "Email.", zh: "邮箱" },
    yourMessage: { en: "Message.", zh: "留言" },
    all: { en: "All", zh: "全部" },
    animation: { en: "Animation", zh: "动画" },
    interactivity: { en: "Interactivity", zh: "交互" },
    research: { en: "Research", zh: "研究" },
    inProgress: { en: "Construction in Progress", zh: "建设中" },
    comingSoon: { en: "Coming soon.", zh: "敬请期待。" },
    filter: { en: "Filter by category", zh: "按类别筛选" },
    mailBefore: { en: "Email me directly at ", zh: "可直接发邮件至 " },
    mailAfter: { en: " or fill in the form below.", zh: "，或填写下方表单。" },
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
