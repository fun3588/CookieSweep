const TRANSLATIONS = {
  en: {
    install: "Install on Chrome", viewSource: "View on GitHub",
    badge: "Chrome Extension · Manifest V3",
    heroTitle: "Sweep Domain Cookies in One Click",
    heroSub: "Type a domain, instantly clear all its cookies.\nPerfect for debugging, privacy, and fixing login issues.",
    heroMeta: "Free · No data collected",
    featuresTitle: "Everything you need",
    f1title: "Instant Clear", f1desc: "Auto-detects the current tab's domain and removes all matching cookies in seconds.",
    f2title: "Precise Match", f2desc: "Only clears cookies truly belonging to the target domain — no collateral damage to other sites.",
    f3title: "Pinned List", f3desc: "Save frequently used domains. One click to clear — great for developer workflows.",
    f4title: "100% Local", f4desc: "Everything runs in your browser. No data is collected, transmitted, or stored externally.",
    f5title: "HttpOnly Support", f5desc: "Removes HttpOnly cookies too — something regular web scripts cannot do.",
    f6title: "Developer Friendly", f6desc: "Supports subdomain matching and full URL input. Handles edge cases cleanly.",
    howTitle: "How to Use",
    step1: "Install the extension and click the 🧹 icon in your toolbar.",
    step2: "The extension auto-fills the current page's domain.",
    step3: "Click \"Clear Current Tab\" or enter any domain manually.",
    step4: "Done — see exactly how many cookies were removed.",
    audienceTitle: "Who is it for?",
    aud1: "Developers debugging login flows, session issues, or cached state.",
    aud2: "Privacy-conscious users who want to clear tracking cookies for specific sites.",
    aud3: "QA testers who need a clean cookie state between test runs.",
    aud4: "Anyone stuck in a broken login loop who just wants a fresh start.",
    faqTitle: "FAQ",
    q1: "Will it affect cookies from other sites?",
    a1: "No. CookieSweep only matches cookies that truly belong to the target domain, including subdomains. Other sites are untouched.",
    q2: "Can it delete HttpOnly cookies?",
    a2: "Yes. Chrome extension APIs can remove HttpOnly cookies — something regular web scripts cannot do.",
    q3: "Can deleted cookies be recovered?",
    a3: "No. Cookie deletion is permanent. The site may ask you to log in again.",
    q4: "Which browsers are supported?",
    a4: "Chrome 88+, and all Chromium-based browsers: Edge, Brave, Arc, etc.",
    q5: "Why does it ask for permission when I first use it?",
    a5: "To avoid requiring broad permissions at install time, CookieSweep requests access to all sites only when you first clear cookies. Grant it once and it won't ask again.",
    ctaTitle: "Ready to sweep?",
    ctaSub: "Free and takes 10 seconds to install.",
  },
  zh: {
    install: "安装到 Chrome", viewSource: "在 GitHub 查看",
    badge: "Chrome 扩展 · Manifest V3",
    heroTitle: "一键清除域名 Cookie",
    heroSub: "输入域名，立即清除所有相关 Cookie。\n调试、隐私保护、解决登录异常，全搞定。",
    heroMeta: "免费 · 不收集任何数据",
    featuresTitle: "你需要的一切",
    f1title: "快速清除", f1desc: "自动识别当前标签页域名，一键删除所有匹配 Cookie，无需手动翻找。",
    f2title: "精准匹配", f2desc: "只清除真实归属该域名的 Cookie，不误删其他站点数据。",
    f3title: "固定列表", f3desc: "保存常用域名，下次点击即清，适合开发者日常调试工作流。",
    f4title: "本地运行", f4desc: "所有操作在浏览器内完成，不收集、不上传任何数据。",
    f5title: "支持 HttpOnly", f5desc: "可删除 HttpOnly Cookie，这是普通网页脚本做不到的。",
    f6title: "开发者友好", f6desc: "支持子域名匹配和完整 URL 输入，边界情况处理干净。",
    howTitle: "使用方式",
    step1: "安装扩展后，点击浏览器工具栏的 🧹 图标。",
    step2: "扩展自动填入当前页面域名。",
    step3: "点击「清除当前页面 Cookie」，或手动输入域名后点击「清除指定域名 Cookie」。",
    step4: "查看清除结果，完成。",
    audienceTitle: "适合哪些人？",
    aud1: "调试登录流程、会话状态或跨环境缓存的开发者。",
    aud2: "希望清除特定网站追踪 Cookie 的隐私用户。",
    aud3: "需要在每次测试前重置 Cookie 状态的 QA 测试人员。",
    aud4: "被登录异常卡住、只想重新开始的普通用户。",
    faqTitle: "常见问题",
    q1: "会清除其他网站的 Cookie 吗？",
    a1: "不会。CookieSweep 只匹配真实归属目标域名的 Cookie（含子域名），其他站点不受影响。",
    q2: "HttpOnly Cookie 能删除吗？",
    a2: "可以。Chrome 扩展的 cookies API 有权限删除 HttpOnly Cookie，这是浏览器扩展相比普通网页脚本的优势。",
    q3: "删除后能恢复吗？",
    a3: "不能。Cookie 删除是永久性操作，删除后网站可能会要求你重新登录。",
    q4: "支持哪些浏览器？",
    a4: "支持 Chrome 88+，以及所有基于 Chromium 的浏览器，如 Edge、Brave、Arc 等。",
    q5: "首次使用时为什么会弹出权限请求？",
    a5: "为了避免安装时就申请过大权限，CookieSweep 在你第一次清除 Cookie 时才请求访问所有网站的权限。授权一次后不会再弹出。",
    ctaTitle: "准备好清扫了吗？",
    ctaSub: "免费，10 秒完成安装。",
  },
};

function applyLang(lang) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key];
  });
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  localStorage.setItem('lang', lang);
}

const select = document.getElementById('langSwitch');

function detectLang() {
  const saved = localStorage.getItem('lang');
  if (saved && TRANSLATIONS[saved]) return saved;
  return (navigator.language || 'en').toLowerCase().startsWith('zh') ? 'zh' : 'en';
}

const initLang = detectLang();
select.value = initLang;
applyLang(initLang);
select.addEventListener('change', () => applyLang(select.value));
