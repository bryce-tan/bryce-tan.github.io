(() => {
  // 1. Bilingual dictionary (EN / 中文)
  const I18N = {
    en: {
      pageTitle: 'Difan Tan — Computer System & Architecture | HUST',
      cvHref: 'assets/pdf/cv.pdf?v=20261217',
      skip: 'Skip to main content',
      brandName: 'Difan Tan',
      navAbout: 'About',
      navPubs: 'Publications',
      navActivities: 'Artifacts & Honors',
      navBeyond: 'Beyond',
      topbarCv: 'CV',
      profileName: 'Difan Tan',
      profileSubName: '谭頔凡',
      profileRole: 'Ph.D. Candidate',
      profileField: 'Computer System & Architecture',
      profileLab: 'Intelligent Data Storage & Management (IDSM) Lab',
      profileUni: 'Huazhong University of Science and Technology · Wuhan · Exp. June 2027',
      downloadCv: 'Download CV',
      statusText: 'Open to research collaboration & 2027 R&D roles',
      secAbout: '01 / ABOUT',
      bioLead:
        'I am a Ph.D. candidate in Computer System and Architecture in the IDSM Lab at Huazhong University of Science and Technology (HUST), advised by Prof. Hua Wang and Prof. Ke Zhou.',
      bioText:
        'My research bridges <strong>ML for Systems</strong> and <strong>Systems for AI</strong>. On the ML for Systems side, I study cloud resource management—modeling temporal load dynamics and extracting workload semantics to design practical, scalable scheduling policies for production cloud block storage. On the Systems for AI side, I explore data-pipeline and serving optimizations for end-to-end efficiency.',
      tag1: 'Cloud Block Storage',
      tag2: 'Temporal Scheduling',
      tag3: 'ML for Systems',
      tag4: 'Systems for AI',
      recentLabel: 'Recent',
      recentSpandc: "<strong>SpanDC</strong> accepted to <strong>VLDB '27</strong> (PVLDB)",
      recentTidal:
        'Preprint <strong>TIDAL</strong> on <a href="https://arxiv.org/abs/2605.18066" target="_blank" rel="noopener" class="sweep-link">arXiv</a>',
      recentChinastorage: "Invited talk · <strong>CCF ChinaStorage '25</strong>",
      secPubs: '02 / SELECTED PUBLICATIONS & PATENT',
      spandcVenue: 'Proceedings of the VLDB Endowment (PVLDB), Vol. 20 / VLDB 2027 (Accepted).',
      telaSummary:
        'Formulates cloud virtual disk placement as a temporal load balancing problem; forecasts disk peak-and-valley load profiles at placement time to co-locate complementary workloads and alleviate storage hotspots on production Tencent Cloud CBS traces.',
      tidalSummary:
        'Addresses cold-start virtual disk placement by extracting application semantics from unstructured provisioning metadata via offline-to-online LLM distillation, turning semantic context into phase-aware placement signals for lightweight CPU-only control planes.',
      linkAcm: 'ACM DOI',
      linkTraces: 'Tencent CBS Traces',
      copyCitation: 'Copy citation',
      copiedLabel: 'Copied',
      patentSeal: 'CN Patent',
      patentTitle:
        'Method and System for Constructing Missing Rate Curves in Heterogeneous Granularity Storage Systems',
      patentMeta:
        'Xiaojun Guo, Hua Wang, Ke Zhou, Yaodong Han, <strong>Difan Tan</strong> · <span class="venue-inline">ZL202210789994.4 (Granted) · Implemented in <em>FLOWS</em> (EuroSys \'24)</span>',
      secActivities: '03 / ARTIFACTS, TALKS & HONORS',
      labelArtifacts: 'Artifacts & Talks',
      pillDataset: 'Dataset',
      traceTitle: 'Tencent Cloud Block Storage IO Traces',
      traceMeta: 'Production provisioning metadata & I/O traces released with TELA.',
      pillDemo: 'Demo',
      demoTitle: 'Tencent "Kaiwu" Multi-Agent RL Strategy',
      demoMeta: 'Multi-agent RL policy & reward shaping demo for MOBA gameplay.',
      talk1Title: 'CCF ChinaStorage 2025 · Invited Talk',
      talk1Meta: 'Load Balancing in Cloud Block Storage Systems (TELA) · Wuhan',
      talk2Title: "ASPLOS '25 · Conference Presentation",
      talk2Meta: 'TELA: Temporal Load-Aware Virtual Disk Placement · Rotterdam',
      labelHonors: 'Selected Honors',
      honor1Title: 'Ph.D. Academic Scholarship',
      honor1Meta: 'Huazhong University of Science and Technology',
      honor2Title: '4th Place, 3rd Tencent "Kaiwu" RL Competition',
      honor2Meta: 'Multi-Agent Reinforcement Learning Track',
      honor3Title: 'Gold Medal, "Internet+" Innovation Competition',
      honor3Meta: "China International College Students' Innovation Competition",
      secBeyond: '04 / BEYOND RESEARCH',
      beyondLead:
        'Away from systems and traces, keeping life balanced with sport, visual culture, and small side builds.',
      facet1K: 'Athletics',
      facet1V: 'Football & badminton',
      facet2K: 'Visuals & Sound',
      facet2V: 'Film, photography & music',
      facet3K: 'Side Projects',
      facet3V: 'Building small software tools',
      footerCopy: '© 2026 Difan Tan · IDSM Lab, Huazhong University of Science and Technology',
      toastEmail: 'Email copied to clipboard',
      toastBib: 'BibTeX copied',
      toastFallback: 'Press Ctrl+C to copy',
    },
    zh: {
      pageTitle: '谭頔凡 (Difan Tan) — 计算机系统结构 | 华中科技大学',
      cvHref: 'assets/pdf/cv-zh.pdf?v=20261217',
      skip: '跳至正文内容',
      brandName: '谭頔凡',
      navAbout: '简介',
      navPubs: '论文与专利',
      navActivities: '开源与荣誉',
      navBeyond: '研究之外',
      topbarCv: '简历',
      profileName: '谭頔凡',
      profileSubName: 'Difan Tan',
      profileRole: '博士候选人',
      profileField: '计算机系统结构',
      profileLab: '智能数据存储与管理实验室（IDSM Lab）',
      profileUni: '华中科技大学 · 武汉 · 预计 2027 年 6 月毕业',
      downloadCv: '下载中文简历',
      statusText: '欢迎学术合作与 2027 届系统 / AI Infra 研发交流',
      secAbout: '01 / 个人简介',
      bioLead:
        '华中科技大学（HUST）智能数据存储与管理实验室（IDSM Lab）计算机系统结构博士候选人，师从王桦教授与周可教授。',
      bioText:
        '我的研究聚焦于 <strong>ML for Systems</strong> 与 <strong>Systems for AI</strong> 两个方向。在 ML for Systems 方向，重点关注云资源管理与调度，通过建模时序负载动态、挖掘非结构化语义信息，为生产级云块存储系统设计实用且可扩展的放置与负载均衡策略；在 Systems for AI 方向，探索面向训练数据流水线与推理服务的端到端系统优化。',
      tag1: '云块存储',
      tag2: '时序资源调度',
      tag3: 'ML for Systems',
      tag4: 'Systems for AI',
      recentLabel: '近期动态',
      recentSpandc: "合作论文 <strong>SpanDC</strong> 被 <strong>VLDB '27</strong>（PVLDB）录用",
      recentTidal:
        '预印本 <strong>TIDAL</strong> 发布于 <a href="https://arxiv.org/abs/2605.18066" target="_blank" rel="noopener" class="sweep-link">arXiv</a>',
      recentChinastorage: '受邀于 <strong>CCF ChinaStorage \'25</strong> 作报告',
      secPubs: '02 / 代表性论文与专利',
      spandcVenue: 'Proceedings of the VLDB Endowment (PVLDB), Vol. 20 / VLDB 2027（已录用，CCF-A）。',
      telaSummary:
        '将云块存储中的虚拟磁盘放置建模为时序负载均衡问题；在放置阶段预测云盘负载峰谷特征并进行互补放置，基于腾讯云 CBS 生产级 Trace 验证其对底层存储热点的缓解效果。',
      tidalSummary:
        '面向云盘冷启动放置场景，利用离线到在线的大模型语义蒸馏从非结构化配置元数据中抽取业务语义，将其转化为相位感知放置信号，适配纯 CPU 轻量化控制面推理。',
      linkAcm: 'ACM 论文',
      linkTraces: '腾讯云 CBS Trace',
      copyCitation: '复制引用',
      copiedLabel: '已复制',
      patentSeal: '授权专利',
      patentTitle: '一种异构粒度存储系统中的缺失率曲线构建方法和系统',
      patentMeta:
        '郭潇俊，王桦，周可，韩耀东，<strong>谭頔凡</strong> · <span class="venue-inline">中国发明专利 ZL202210789994.4（已授权）· 核心技术落地于 <em>FLOWS</em>（EuroSys \'24）</span>',
      secActivities: '03 / 开源成果、报告与荣誉',
      labelArtifacts: '开源与学术报告',
      pillDataset: '数据集',
      traceTitle: '腾讯云块存储生产级 I/O Trace 数据集',
      traceMeta: '随 TELA 论文合作开源的生产配置元数据与虚拟盘 I/O 负载轨迹。',
      pillDemo: '演示',
      demoTitle: '腾讯“开悟”多智能体强化学习策略演示',
      demoMeta: '面向 MOBA 场景的多智能体强化学习策略与奖励函数设计演示。',
      talk1Title: 'CCF ChinaStorage 2025 · 特邀报告',
      talk1Meta: '云块存储系统负载均衡研究（TELA）· 武汉',
      talk2Title: "ASPLOS '25 · 学术会议口头报告",
      talk2Meta: 'TELA: Temporal Load-Aware Virtual Disk Placement · 荷兰鹿特丹',
      labelHonors: '主要荣誉',
      honor1Title: '华中科技大学博士学业奖学金',
      honor1Meta: '博士期间连续获得',
      honor2Title: '第三届腾讯“开悟”强化学习大赛 · 第四名',
      honor2Meta: '多智能体强化学习赛道',
      honor3Title: '中国国际“互联网+”大学生创新创业大赛 · 金奖',
      honor3Meta: '创新创业竞赛奖项',
      secBeyond: '04 / 研究之外',
      beyondLead: '科研与系统代码之外，以运动、视听爱好和业余小工具开发保持生活节奏。',
      facet1K: '运动',
      facet1V: '足球与羽毛球',
      facet2K: '视听',
      facet2V: '电影、摄影与音乐',
      facet3K: '折腾',
      facet3V: '业余开发实用小工具',
      footerCopy: '© 2026 谭頔凡 · 华中科技大学智能数据存储与管理实验室（IDSM Lab）',
      toastEmail: '邮箱已复制到剪贴板',
      toastBib: 'BibTeX 引用已复制',
      toastFallback: '请按 Ctrl+C 复制',
    },
  };

  let currentLang = 'en';

  // 2. Top architectural scroll progress filament (transform-only, rAF-throttled)
  const progressBar = document.querySelector('.scroll-progress');
  if (progressBar) {
    let ticking = false;
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateProgress);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateProgress();
  }

  // 3. Minimal feedback toast helper
  const toastEl = document.querySelector('.copy-toast');
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl || !msg) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 1900);
  };

  // 4. Sticky horizontal subnav with sliding Klein-cobalt indicator
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const track = document.querySelector('.subnav-track');
  const indicator = document.querySelector('.subnav-indicator');
  const navLinks = new Map(
    Array.from(document.querySelectorAll('.nav-anchor')).map((a) => [
      a.getAttribute('href')?.slice(1),
      a,
    ])
  );

  const moveIndicator = (activeLink) => {
    if (!track || !indicator || !activeLink) return;
    const trackRect = track.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    if (linkRect.width === 0) return;

    const offsetLeft = linkRect.left - trackRect.left + track.scrollLeft;
    indicator.style.transform = `translateX(${offsetLeft}px)`;
    indicator.style.width = `${linkRect.width}px`;
    indicator.style.opacity = '1';
  };

  const setActive = (id) => {
    let activeLink = null;
    navLinks.forEach((link, key) => {
      const match = key === id;
      link.classList.toggle('is-active', match);
      if (match) activeLink = link;
    });
    if (activeLink) moveIndicator(activeLink);
  };

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: '-14% 0px -62% 0px',
        threshold: 0,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // 5. Apply language & sync indicator / CV href / document lang
  const langButtons = document.querySelectorAll('.lang-btn');
  const applyLang = (lang, persist = true) => {
    const dict = I18N[lang] || I18N.en;
    currentLang = lang === 'zh' ? 'zh' : 'en';

    document.documentElement.lang = currentLang === 'zh' ? 'zh-Hans' : 'en';
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (key && dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-cv-link]').forEach((a) => {
      a.setAttribute('href', dict.cvHref);
    });

    langButtons.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (persist) {
      try {
        window.localStorage.setItem('site-lang', currentLang);
      } catch {
        // Ignore storage errors in restricted environments
      }
    }

    const activeNav = document.querySelector('.nav-anchor.is-active');
    if (activeNav) {
      window.requestAnimationFrame(() => moveIndicator(activeNav));
    }
  };

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang');
      if (targetLang && targetLang !== currentLang) {
        applyLang(targetLang, true);
      }
    });
  });

  // Resolve initial language (?lang=zh|en > localStorage > default 'en')
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  let storedLang = null;
  try {
    storedLang = window.localStorage.getItem('site-lang');
  } catch {
    storedLang = null;
  }
  const initialLang =
    urlLang === 'zh' || urlLang === 'en'
      ? urlLang
      : storedLang === 'zh' || storedLang === 'en'
        ? storedLang
        : 'en';
  applyLang(initialLang, false);

  // 6. Inline BibTeX drawers with smooth CSS Grid reveal & inert focus hygiene
  const bibToggles = document.querySelectorAll('.bib-toggle');
  bibToggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      const drawer = targetId ? document.getElementById(targetId) : null;
      if (!drawer) return;

      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isOpen));
      drawer.setAttribute('aria-hidden', String(isOpen));
      drawer.inert = isOpen;
      drawer.classList.toggle('is-open', !isOpen);
    });
  });

  // 7. Copy email & BibTeX controls (localized feedback)
  const copyButtons = document.querySelectorAll('[data-copy], [data-copy-target]');
  copyButtons.forEach((btn) => {
    const isMicroBtn = btn.classList.contains('copy-micro-btn');
    let resetTimer = null;

    btn.addEventListener('click', async () => {
      let text = btn.getAttribute('data-copy');
      if (!text) {
        const targetId = btn.getAttribute('data-copy-target');
        const el = targetId ? document.getElementById(targetId) : null;
        text = el ? el.textContent.trim() : '';
      }
      if (!text) return;

      const dict = I18N[currentLang] || I18N.en;
      const toastKey = btn.getAttribute('data-toast-key');
      try {
        await navigator.clipboard.writeText(text);
        showToast((toastKey && dict[toastKey]) || dict.copiedLabel);
        if (isMicroBtn) {
          btn.textContent = dict.copiedLabel;
          btn.classList.add('is-copied');
          if (resetTimer) window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => {
            btn.textContent = (I18N[currentLang] || I18N.en).copyCitation;
            btn.classList.remove('is-copied');
          }, 1800);
        }
      } catch {
        showToast(dict.toastFallback);
      }
    });
  });

  window.addEventListener(
    'resize',
    () => {
      const current = document.querySelector('.nav-anchor.is-active');
      if (current) moveIndicator(current);
    },
    { passive: true }
  );
})();
