(() => {
  // 1. Bilingual dictionary (semantic keys only — never positional keys)
  const I18N = {
    en: {
      pageTitle: 'Difan Tan — Computer System & Architecture | HUST',
      cvHref: 'assets/pdf/cv.pdf?v=20261217',
      skip: 'Skip to main content',
      brandName: 'Difan Tan',
      topbarCv: 'CV',
      navProfile: 'PROFILE',
      navPubs: 'PUBLICATIONS',
      navArtifacts: 'ARTIFACTS',
      navBeyond: 'BEYOND',
      folioProfile: '01 / PROFILE',
      folioOrigin: 'IDSM LAB · HUST · WUHAN',
      profileName: 'Difan Tan',
      profileSubName: '谭頔凡',
      profileRole: 'Ph.D. Candidate · Computer System & Architecture',
      bioSummary:
        'I am a Ph.D. candidate in the IDSM Lab at Huazhong University of Science and Technology, advised by Prof. Hua Wang and Prof. Ke Zhou. My research bridges <strong>ML for Systems</strong> (temporal load modeling and cloud block storage scheduling) and <strong>Systems for AI</strong> (serving and data-pipeline optimization for AI workloads).',
      downloadCv: 'Download CV',
      recentLabel: 'RECENT',
      recentTidal:
        '<strong>TIDAL</strong> · <a href="https://arxiv.org/abs/2605.18066" target="_blank" rel="noopener" class="inline-text-link">arXiv</a>',
      recentChinastorage: "Invited Talk · <strong>ChinaStorage '25</strong>",
      recentTelaAsplos:
        '<strong>TELA</strong> · <a href="https://doi.org/10.1145/3669940.3707252" target="_blank" rel="noopener" class="inline-text-link">ASPLOS \'25</a>',
      statusText: 'Expected June 2027 · Open to R&D & collaboration',
      secPubs: '02 / SELECTED PUBLICATIONS & PATENT',
      linkAcm: 'ACM DOI',
      linkTraces: 'Traces',
      toggleDetails: 'BibTeX',
      copyCitation: 'Copy citation',
      copiedLabel: 'Copied',
      telaVenue:
        'Proceedings of the 30th ACM International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS \'25).',
      telaSummary:
        'Formulates cloud virtual disk placement as a temporal load balancing problem; forecasts disk peak-and-valley load profiles at placement time to co-locate complementary workloads and alleviate storage hotspots on production Tencent Cloud CBS traces.',
      tidalVenue: 'arXiv preprint arXiv:2605.18066, May 2026.',
      tidalSummary:
        'Addresses cold-start virtual disk placement by extracting application semantics from unstructured provisioning metadata via offline-to-online LLM distillation, turning semantic context into phase-aware placement signals for lightweight CPU-only control planes.',
      spandcVenue: 'Proceedings of the VLDB Endowment (PVLDB), Vol. 20 / VLDB 2027 (Accepted).',
      spandcSummary:
        'Discovers span-local threshold denial constraints over time series data via a compact rule-centric representation for exact local recovery and semantic boundary selection across varying temporal regimes.',
      patentSeal: 'CN Patent',
      patentTitle:
        'Method and System for Constructing Missing Rate Curves in Heterogeneous Granularity Storage Systems',
      patentMeta:
        'Xiaojun Guo, Hua Wang, Ke Zhou, Yaodong Han, <strong>Difan Tan</strong> · <span class="venue-inline">ZL202210789994.4 (Granted) · Implemented in <em>FLOWS</em> (EuroSys \'24)</span>',
      patentStatus: 'Granted',
      secArtifacts: '03 / ARTIFACTS, TALKS & HONORS',
      labelArtifacts: 'ARTIFACTS & TALKS',
      pillDataset: 'Dataset',
      traceTitle: 'Tencent Cloud Block Storage IO Traces',
      traceMeta: 'Production provisioning metadata & I/O traces released with TELA.',
      pillDemo: 'Demo',
      demoTitle: 'Tencent "Kaiwu" Multi-Agent RL Strategy',
      demoMeta: 'Multi-agent RL policy & reward shaping demo for MOBA gameplay.',
      talkChinaStorageTitle: 'CCF ChinaStorage 2025 · Invited Talk',
      talkChinaStorageMeta: 'Load Balancing in Cloud Block Storage Systems (TELA) · Wuhan',
      talkAsplosTitle: "ASPLOS '25 · Conference Presentation",
      talkAsplosMeta: 'TELA: Temporal Load-Aware Virtual Disk Placement · Rotterdam',
      labelHonors: 'SELECTED HONORS',
      honorScholarshipTitle: 'Ph.D. Academic Scholarship',
      honorScholarshipMeta: 'Huazhong University of Science and Technology',
      honorKaiwuTitle: '4th Place, 3rd Tencent "Kaiwu" RL Competition',
      honorKaiwuMeta: 'Multi-Agent Reinforcement Learning Track',
      honorInternetPlusTitle: 'Gold Medal, "Internet+" Innovation Competition',
      honorInternetPlusMeta: "China International College Students' Innovation Competition",
      secBeyond: '04 / BEYOND RESEARCH',
      beyondLead:
        'Outside research, I unwind with sports, film, photography, music, and building small software tools.',
      facetSportK: 'Athletics',
      facetSportV: 'Football & badminton',
      facetCultureK: 'Visuals & Sound',
      facetCultureV: 'Film, photography & music',
      facetBuildK: 'Side Projects',
      facetBuildV: 'Building small software tools',
      footerCopy: '© 2026 Difan Tan · IDSM Lab, Huazhong University of Science and Technology',
      toastEmail: 'Email copied to clipboard',
      toastBib: 'BibTeX citation copied',
      toastFallback: 'Press Ctrl+C to copy',
    },
    zh: {
      pageTitle: '谭頔凡 (Difan Tan) — 计算机系统结构 | 华中科技大学',
      cvHref: 'assets/pdf/cv-zh.pdf?v=20261217',
      skip: '跳至正文内容',
      brandName: '谭頔凡',
      topbarCv: '简历',
      navProfile: '简介',
      navPubs: '论文与专利',
      navArtifacts: '开源与荣誉',
      navBeyond: '研究之外',
      folioProfile: '01 / 个人简介',
      folioOrigin: '华中科技大学 · IDSM 实验室 · 武汉',
      profileName: '谭頔凡',
      profileSubName: 'Difan Tan',
      profileRole: '在读博士 · 计算机系统结构',
      bioSummary:
        '华中科技大学智能数据存储与管理实验室（IDSM Lab）在读博士，师从王桦教授与周可教授。研究涵盖 <strong>ML for Systems</strong>（云块存储时序负载建模与智能调度）与 <strong>Systems for AI</strong>（面向大模型服务与训练数据流水线的系统优化）。',
      downloadCv: '下载中文简历',
      recentLabel: '近期动态',
      recentTidal:
        '<strong>TIDAL</strong> 预印本上线 <a href="https://arxiv.org/abs/2605.18066" target="_blank" rel="noopener" class="inline-text-link">arXiv</a>',
      recentChinastorage: "特邀报告 · <strong>ChinaStorage '25</strong>",
      recentTelaAsplos:
        '<strong>TELA</strong> 宣讲于 <a href="https://doi.org/10.1145/3669940.3707252" target="_blank" rel="noopener" class="inline-text-link">ASPLOS \'25</a>',
      statusText: '预计 2027.06 毕业 · 欢迎学术合作与研发交流',
      secPubs: '02 / 代表性论文与专利',
      linkAcm: 'ACM 论文',
      linkTraces: '开源 Trace',
      toggleDetails: '摘要 / 引用',
      copyCitation: '复制引用',
      copiedLabel: '已复制',
      telaVenue:
        'Proceedings of the 30th ACM International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS \'25，CCF-A)。',
      telaSummary:
        '将云块存储中的虚拟磁盘放置建模为时序负载均衡问题；在放置阶段预测云盘负载峰谷特征并进行互补放置，基于腾讯云 CBS 生产级 Trace 验证其对底层存储热点的缓解效果。',
      tidalVenue: 'arXiv 预印本 arXiv:2605.18066，2026 年 5 月。',
      tidalSummary:
        '面向云盘冷启动放置场景，利用离线到在线的大模型语义蒸馏从非结构化配置元数据中抽取业务语义，将其转化为相位感知放置信号，适配纯 CPU 轻量化控制面推理。',
      spandcVenue: 'Proceedings of the VLDB Endowment (PVLDB), Vol. 20 / VLDB 2027（已录用，CCF-A）。',
      spandcSummary:
        '面向时间序列数据提出局部阈值否定约束（span-local tDC）发现方法，通过紧凑的规则中心表示支持任意区间精确恢复，并结合语义边界选择刻画不同时序阶段的局部约束。',
      patentSeal: '授权专利',
      patentTitle: '一种异构粒度存储系统中的缺失率曲线构建方法和系统',
      patentMeta:
        '郭潇俊，王桦，周可，韩耀东，<strong>谭頔凡</strong> · <span class="venue-inline">中国发明专利 ZL202210789994.4（已授权）· 核心技术落地于 <em>FLOWS</em>（EuroSys \'24）</span>',
      patentStatus: '已授权',
      secArtifacts: '03 / 开源成果、报告与荣誉',
      labelArtifacts: '开源与学术报告',
      pillDataset: '数据集',
      traceTitle: '腾讯云块存储生产级 I/O Trace 数据集',
      traceMeta: '随 TELA 论文合作开源的生产配置元数据与虚拟盘 I/O 负载轨迹。',
      pillDemo: '演示',
      demoTitle: '腾讯“开悟”多智能体强化学习策略演示',
      demoMeta: '面向 MOBA 场景的多智能体强化学习策略与奖励函数设计演示。',
      talkChinaStorageTitle: 'CCF ChinaStorage 2025 · 特邀报告',
      talkChinaStorageMeta: '云块存储系统负载均衡研究（TELA）· 武汉',
      talkAsplosTitle: "ASPLOS '25 · 学术会议口头报告",
      talkAsplosMeta: 'TELA: Temporal Load-Aware Virtual Disk Placement · 荷兰鹿特丹',
      labelHonors: '主要荣誉',
      honorScholarshipTitle: '华中科技大学博士学业奖学金',
      honorScholarshipMeta: '华中科技大学 · 连续获评',
      honorKaiwuTitle: '第三届腾讯“开悟”强化学习大赛 · 第四名',
      honorKaiwuMeta: '多智能体强化学习赛道',
      honorInternetPlusTitle: '“互联网+”大学生创新创业大赛 · 金奖',
      honorInternetPlusMeta: '中国国际大学生创新创业大赛',
      secBeyond: '04 / 研究之外',
      beyondLead: '科研与代码之外，平时喜欢打球、看电影、听歌摄影，也偶尔写点实用小工具。',
      facetSportK: '运动',
      facetSportV: '足球与羽毛球',
      facetCultureK: '视听',
      facetCultureV: '电影、摄影与音乐',
      facetBuildK: '业余开发',
      facetBuildV: '写点实用的小工具',
      footerCopy: '© 2026 谭頔凡 · 华中科技大学智能数据存储与管理实验室（IDSM Lab）',
      toastEmail: '邮箱已复制到剪贴板',
      toastBib: 'BibTeX 引用已复制',
      toastFallback: '请按 Ctrl+C 复制',
    },
  };

  let currentLang = 'en';

  // 2. Scroll progress filament & bottom-aware archival tab spy
  const progressBar = document.querySelector('.scroll-progress');
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const tabMap = new Map(
    Array.from(document.querySelectorAll('.archival-tab')).map((tab) => [
      tab.getAttribute('data-section'),
      tab,
    ])
  );

  let activeSectionId = 'profile';
  const setActiveTab = (id) => {
    if (!id || id === activeSectionId) return;
    activeSectionId = id;
    tabMap.forEach((tab, key) => {
      const isMatch = key === id;
      tab.classList.toggle('is-active', isMatch);
      if (isMatch) {
        tab.setAttribute('aria-current', 'location');
      } else {
        tab.removeAttribute('aria-current');
      }
    });
  };

  const syncScrollState = () => {
    const scrollY = window.scrollY;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) {
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, scrollY / scrollable)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    }

    if (sections.length === 0) return;

    // Guarantee last section highlights cleanly at page bottom on tall monitors
    if (scrollable > 0 && scrollY >= scrollable - 24) {
      setActiveTab(sections[sections.length - 1].id);
      return;
    }

    const offset = 150;
    let current = sections[0].id;
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= offset) {
        current = sec.id;
      }
    }
    setActiveTab(current);
  };

  let scrollTicking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(() => {
          syncScrollState();
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    },
    { passive: true }
  );

  // 3. Minimal archival toast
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

  // 4. Bilingual switcher (URL ?lang= > localStorage > 'en')
  const langButtons = document.querySelectorAll('.lang-btn');
  const applyLang = (lang, persist = true, syncUrl = false) => {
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
        // Ignore restricted storage contexts
      }
    }

    if (syncUrl && window.history && window.history.replaceState) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('lang', currentLang);
        window.history.replaceState(null, '', url.toString());
      } catch {
        // Ignore file:// URL history constraints
      }
    }
  };

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang');
      if (targetLang && targetLang !== currentLang) {
        applyLang(targetLang, true, true);
      }
    });
  });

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
  applyLang(initialLang, false, false);
  syncScrollState();

  // 5. Progressive-disclosure technical & BibTeX drawers
  const drawerToggles = document.querySelectorAll('.drawer-toggle');
  drawerToggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      const drawer = targetId ? document.getElementById(targetId) : null;
      if (!drawer) return;

      const row = btn.closest('.pub-item');
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isOpen));
      drawer.setAttribute('aria-hidden', String(isOpen));
      drawer.inert = isOpen;
      drawer.classList.toggle('is-open', !isOpen);
      if (row) row.classList.toggle('is-expanded', !isOpen);
    });
  });

  // 6. Copy email & BibTeX with localized feedback + checkmark state
  const copyButtons = document.querySelectorAll('[data-copy], [data-copy-target]');
  copyButtons.forEach((btn) => {
    const isMicroBtn = btn.classList.contains('copy-micro-btn');
    const isIconBtn = btn.classList.contains('icon-copy-btn');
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
        } else if (isIconBtn) {
          btn.classList.add('is-copied');
          if (resetTimer) window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => {
            btn.classList.remove('is-copied');
          }, 1800);
        }
      } catch {
        showToast(dict.toastFallback);
      }
    });
  });
})();
