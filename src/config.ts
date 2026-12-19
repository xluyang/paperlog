/**
 * Paperlog 站点配置 —— 用户唯一需要修改的站点信息文件。
 * 站点名、描述、作者、社交链接等都在这里集中管理。
 */
export const siteConfig = {
  /** 站点标题（首页 + 浏览器标签 + RSS） */
  title: 'Paperlog',
  /** 站点副标题 / 一句话描述 */
  description: '一个中文优先的纸质研报风静态博客',
  /** 作者名 */
  author: 'Your Name',
  /** 顶部导航品牌后缀（如 @作者） */
  brandSuffix: '@作者',
  /** 页脚标语（可选，留空则不显示） */
  footerSlogan: '',
  /** 社交链接（可选，渲染在页脚与关于页） */
  social: {
    github: 'https://github.com/your-name',
  },
  /** 「关于」页内容（作者名片式），集中在此配置，无需改页面代码 */
  about: {
    /** 头像图片路径（放 public/ 下，如 '/avatar.png'；留空则不显示头像） */
    avatar: '',
    /** 一句话签名（显示在名字下方） */
    tagline: '做一个长期主义的写作者',
    /** 自我介绍正文（支持多段，每段一个字符串；也支持换行） */
    intro: [
      '你好，我是 Your Name。这里记录我在技术与生活中的长期思考——关于代码、关于产品，也关于那些值得被沉淀下来的东西。',
      '我喜欢把复杂的事情讲清楚，喜欢用文字对抗遗忘。这个博客是我的数字花园，也是我写给未来的自己的信。',
    ],
    /** 技能 / 关注领域标签（渲染成墨蓝胶囊） */
    skills: ['前端工程', 'Rust', '嵌入式', 'AI 应用'],
    /** 时间线（按时间倒序展示，可选留空数组则不显示） */
    timeline: [
      { date: '2026', title: '开始维护这个博客', desc: '把散落的笔记收拢成一座数字花园。' },
      { date: '2025', title: '独立开发者', desc: '专注小而美的工具与效率产品。' },
      { date: '2024', title: '入行软件工程', desc: '从写第一行生产代码开始。' },
    ],
  },
} as const;

/** 站点 URL，从 astro.config.mjs 的 site 继承 */
export const siteUrl = 'https://example.pages.dev';
