(() => {
  const DATA = window.ROTA_DATA;
  const STORAGE_KEY = 'rotaEstagioState_v1';

  const defaultState = {
    activeTrack: 'frontend',
    selectedSkillId: null,
    filter: 'all',
    completedSkills: {}, // { skillId: true }
    customSkills: {},    // { trackId: [skillObj] }
    checklist: {},       // { chkId: true }
    weeklyHours: '10',
    quizProfile: null
  };

  let state = loadState();
  let currentQuizStep = 1;

  // DOM References
  const els = {
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileNav: document.getElementById('mobileNav'),
    btnStartQuizHeader: document.getElementById('btnStartQuizHeader'),
    headerReadiness: document.getElementById('headerReadiness'),
    heroTrackName: document.getElementById('heroTrackName'),
    heroRingFill: document.getElementById('heroRingFill'),
    heroRingPercent: document.getElementById('heroRingPercent'),
    heroSummaryText: document.getElementById('heroSummaryText'),

    // Quiz
    diagnosticForm: document.getElementById('diagnosticForm'),
    quizPrevBtn: document.getElementById('quizPrevBtn'),
    quizNextBtn: document.getElementById('quizNextBtn'),
    quizSubmitBtn: document.getElementById('quizSubmitBtn'),
    quizResultBanner: document.getElementById('quizResultBanner'),
    resultHeadline: document.getElementById('resultHeadline'),
    resultSubtext: document.getElementById('resultSubtext'),
    resultMetrics: document.getElementById('resultMetrics'),

    // Track & Skills
    trackTabs: document.getElementById('trackTabs'),
    trackCategoryLabel: document.getElementById('trackCategoryLabel'),
    activeTrackTitle: document.getElementById('activeTrackTitle'),
    activeTrackDesc: document.getElementById('activeTrackDesc'),
    trackProgressPercent: document.getElementById('trackProgressPercent'),
    trackProgressBar: document.getElementById('trackProgressBar'),
    trackCompletedCount: document.getElementById('trackCompletedCount'),
    trackEssentialStatus: document.getElementById('trackEssentialStatus'),
    trackGoldenTip: document.getElementById('trackGoldenTip'),
    skillsContainer: document.getElementById('skillsContainer'),
    resetProgressBtn: document.getElementById('resetProgressBtn'),
    customSkillForm: document.getElementById('customSkillForm'),
    customSkillTitle: document.getElementById('customSkillTitle'),
    customSkillPriority: document.getElementById('customSkillPriority'),

    // Inspector
    inspectorPriority: document.getElementById('inspectorPriority'),
    inspectorTitle: document.getElementById('inspectorTitle'),
    inspectorWhy: document.getElementById('inspectorWhy'),
    inspectorTopics: document.getElementById('inspectorTopics'),
    inspectorProject: document.getElementById('inspectorProject'),
    inspectorFirstStep: document.getElementById('inspectorFirstStep'),
    inspectorTime: document.getElementById('inspectorTime'),
    inspectorToggleBtn: document.getElementById('inspectorToggleBtn'),

    // Analyzer
    jobDescriptionInput: document.getElementById('jobDescriptionInput'),
    analyzeJobBtn: document.getElementById('analyzeJobBtn'),
    clearJobBtn: document.getElementById('clearJobBtn'),
    analyzerEmpty: document.getElementById('analyzerEmpty'),
    analyzerResults: document.getElementById('analyzerResults'),
    matchVerdictTitle: document.getElementById('matchVerdictTitle'),
    matchScoreBadge: document.getElementById('matchScoreBadge'),
    matchAdvice: document.getElementById('matchAdvice'),
    matchedSkillsTags: document.getElementById('matchedSkillsTags'),
    missingCoreTags: document.getElementById('missingCoreTags'),
    bonusSkillsTags: document.getElementById('bonusSkillsTags'),

    // Planner & Checklist
    plannerHoursSelect: document.getElementById('plannerHoursSelect'),
    weeklyPlanGrid: document.getElementById('weeklyPlanGrid'),
    copyPlanBtn: document.getElementById('copyPlanBtn'),
    applicationChecklist: document.getElementById('applicationChecklist'),
    checklistCounter: document.getElementById('checklistCounter'),
    toast: document.getElementById('toast')
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return { ...defaultState, ...parsed };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      els.toast.hidden = true;
    }, 3200);
  }

  function normalizeText(text) {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function getTrackSkills(trackId) {
    const base = DATA.tracks[trackId]?.skills || [];
    const custom = state.customSkills[trackId] || [];
    return [...base, ...custom];
  }

  function computeTrackStats(trackId) {
    const skills = getTrackSkills(trackId);
    const total = skills.length;
    const completed = skills.filter(s => state.completedSkills[s.id]).length;
    const essentials = skills.filter(s => s.priority === 'essencial');
    const essentialsDone = essentials.filter(s => state.completedSkills[s.id]).length;

    // Weighted readiness: essentials count 2x, differentials count 1x
    const maxWeight = skills.reduce((acc, s) => acc + (s.priority === 'essencial' ? 2 : 1), 0);
    const doneWeight = skills.reduce(
      (acc, s) => acc + (state.completedSkills[s.id] ? (s.priority === 'essencial' ? 2 : 1) : 0),
      0
    );
    const percent = maxWeight > 0 ? Math.round((doneWeight / maxWeight) * 100) : 0;

    return { skills, total, completed, essentialsTotal: essentials.length, essentialsDone, percent };
  }

  // Mobile Menu & Header CTA
  function initNavigation() {
    els.mobileMenuBtn.addEventListener('click', () => {
      const isOpen = !els.mobileNav.hidden;
      els.mobileNav.hidden = isOpen;
      els.mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    els.mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        els.mobileNav.hidden = true;
        els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    els.btnStartQuizHeader.addEventListener('click', () => {
      document.getElementById('diagnostico').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Diagnostic Quiz
  function updateQuizUI() {
    document.querySelectorAll('.quiz-panel').forEach(panel => {
      panel.classList.toggle('active', Number(panel.dataset.panel) === currentQuizStep);
    });

    document.querySelectorAll('.quiz-step-pill').forEach(pill => {
      const step = Number(pill.dataset.step);
      pill.classList.toggle('active', step === currentQuizStep);
      pill.classList.toggle('completed', step < currentQuizStep);
    });

    els.quizPrevBtn.disabled = currentQuizStep === 1;
    els.quizNextBtn.hidden = currentQuizStep === 4;
    els.quizSubmitBtn.hidden = currentQuizStep !== 4;
  }

  function initQuiz() {
    updateQuizUI();

    els.quizNextBtn.addEventListener('click', () => {
      if (currentQuizStep < 4) {
        currentQuizStep += 1;
        updateQuizUI();
      }
    });

    els.quizPrevBtn.addEventListener('click', () => {
      if (currentQuizStep > 1) {
        currentQuizStep -= 1;
        updateQuizUI();
      }
    });

    els.diagnosticForm.addEventListener('submit', event => {
      event.preventDefault();
      const formData = new FormData(els.diagnosticForm);
      const area = formData.get('area');
      const level = formData.get('level');
      const hours = Number(formData.get('hours'));
      const timeline = Number(formData.get('timeline'));

      state.activeTrack = area;
      state.weeklyHours = String(hours);
      state.selectedSkillId = null;
      state.quizProfile = { area, level, hours, timeline };

      // If user already built projects, pre-highlight first essential or keep their checks intact
      saveState();

      const track = DATA.tracks[area];
      const skills = getTrackSkills(area);
      const essentialHours = skills
        .filter(s => s.priority === 'essencial')
        .reduce((sum, s) => sum + s.hours, 0);
      const totalCapacity = Math.round((hours * timeline) / 7);
      const firstPending = skills.find(s => !state.completedSkills[s.id]) || skills[0];

      els.resultHeadline.textContent = `Rota definida: ${track.title}`;
      els.resultSubtext.textContent =
        level === 'zero'
          ? `Comece hoje por "${firstPending.title}". Ignorando extras avançados, você consegue cobrir toda a base essencial com foco.`
          : `Como você já tem alguma base, foque nos mini-projetos práticos das habilidades essenciais para destravar entrevistas.`;

      els.resultMetrics.innerHTML = `
        <span class="result-metric-chip">Carga da base essencial: ~${essentialHours}h</span>
        <span class="result-metric-chip">Seu ritmo em ${timeline} dias: ~${totalCapacity}h disponíveis</span>
        <span class="result-metric-chip">Comece por: ${firstPending.title}</span>
      `;
      els.quizResultBanner.hidden = false;

      els.plannerHoursSelect.value = String(hours);
      renderAll();
      showToast('Plano personalizado gerado e salvo!');
      document.getElementById('trilha').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Track Tabs & Roadmap
  function renderTrackTabs() {
    els.trackTabs.innerHTML = Object.values(DATA.tracks)
      .map(
        track => `
        <button
          type="button"
          role="tab"
          aria-selected="${track.id === state.activeTrack}"
          class="track-tab ${track.id === state.activeTrack ? 'active' : ''}"
          data-track="${track.id}"
        >${track.label}</button>`
      )
      .join('');

    els.trackTabs.querySelectorAll('.track-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeTrack = btn.dataset.track;
        state.selectedSkillId = null;
        saveState();
        renderAll();
      });
    });
  }

  function renderDashboardAndHero() {
    const track = DATA.tracks[state.activeTrack];
    const stats = computeTrackStats(state.activeTrack);

    // Header & Hero sync
    els.headerReadiness.textContent = `${stats.percent}%`;
    els.heroTrackName.textContent = track.title;
    els.heroRingPercent.textContent = `${stats.percent}%`;

    const circumference = 238.76;
    const offset = circumference - (stats.percent / 100) * circumference;
    els.heroRingFill.style.strokeDashoffset = String(offset);

    if (stats.percent === 0) {
      els.heroSummaryText.textContent = 'Marque as habilidades que você já domina ou siga o primeiro passo da trilha.';
    } else if (stats.essentialsDone < stats.essentialsTotal) {
      els.heroSummaryText.textContent = `Você concluiu ${stats.essentialsDone} de ${stats.essentialsTotal} competências essenciais. Continue nelas!`;
    } else {
      els.heroSummaryText.textContent = 'Base essencial concluída! Você já tem perfil competitivo para aplicar às vagas.';
    }

    // Track Dashboard
    els.trackCategoryLabel.textContent = track.category;
    els.activeTrackTitle.textContent = track.title;
    els.activeTrackDesc.textContent = track.desc;
    els.trackProgressPercent.textContent = `${stats.percent}%`;
    els.trackProgressBar.style.width = `${stats.percent}%`;
    els.trackCompletedCount.textContent = `${stats.completed} de ${stats.total} habilidades concluídas`;
    els.trackGoldenTip.textContent = track.goldenTip;

    if (stats.essentialsDone === stats.essentialsTotal && stats.essentialsTotal > 0) {
      els.trackEssentialStatus.textContent = 'Base essencial 100% pronta para aplicar ✓';
    } else {
      els.trackEssentialStatus.textContent = `Essenciais: ${stats.essentialsDone}/${stats.essentialsTotal} concluídas`;
    }
  }

  function renderSkillsList() {
    const skills = getTrackSkills(state.activeTrack);
    if (!state.selectedSkillId || !skills.some(s => s.id === state.selectedSkillId)) {
      state.selectedSkillId = skills[0]?.id || null;
    }

    const filtered = skills.filter(skill => {
      if (state.filter === 'essencial') return skill.priority === 'essencial';
      if (state.filter === 'diferencial') return skill.priority === 'diferencial';
      if (state.filter === 'pendente') return !state.completedSkills[skill.id];
      return true;
    });

    if (filtered.length === 0) {
      els.skillsContainer.innerHTML = `
        <div class="skill-card">
          <div>
            <p class="skill-title">Nenhuma habilidade neste filtro</p>
            <p class="skill-short">Parabéns ou troque o filtro acima para visualizar todas as competências.</p>
          </div>
        </div>`;
    } else {
      els.skillsContainer.innerHTML = filtered
        .map(skill => {
          const isDone = Boolean(state.completedSkills[skill.id]);
          const isSelected = skill.id === state.selectedSkillId;
          return `
            <div class="skill-card ${isDone ? 'done' : ''} ${isSelected ? 'selected' : ''}" data-skill-id="${skill.id}">
              <div class="skill-left">
                <input
                  type="checkbox"
                  class="skill-checkbox"
                  aria-label="Marcar ${skill.title} como aprendida"
                  ${isDone ? 'checked' : ''}
                />
                <div>
                  <div class="skill-title">${escapeHtml(skill.title)}</div>
                  <p class="skill-short">${escapeHtml(skill.short)}</p>
                </div>
              </div>
              <div class="skill-meta">
                <span class="tag-priority ${skill.priority === 'essencial' ? 'tag-essencial' : 'tag-diferencial'}">
                  ${skill.priority === 'essencial' ? 'Essencial' : 'Diferencial'}
                </span>
                <span class="skill-hours">~${skill.hours}h</span>
              </div>
            </div>`;
        })
        .join('');
    }

    els.skillsContainer.querySelectorAll('.skill-card[data-skill-id]').forEach(card => {
      const id = card.dataset.skillId;
      const checkbox = card.querySelector('.skill-checkbox');

      checkbox.addEventListener('click', e => {
        e.stopPropagation();
        toggleSkillCompletion(id);
      });

      card.addEventListener('click', () => {
        state.selectedSkillId = id;
        saveState();
        renderSkillsList();
        renderInspector();
      });
    });

    renderInspector();
  }

  function renderInspector() {
    const skills = getTrackSkills(state.activeTrack);
    const skill = skills.find(s => s.id === state.selectedSkillId) || skills[0];
    if (!skill) return;

    const isDone = Boolean(state.completedSkills[skill.id]);
    els.inspectorPriority.textContent = skill.priority === 'essencial' ? 'Essencial (Cai na maioria das vagas)' : 'Diferencial Competitivo';
    els.inspectorPriority.className = `inspector-badge ${skill.priority === 'essencial' ? 'tag-essencial' : 'tag-diferencial'}`;
    els.inspectorTitle.textContent = skill.title;
    els.inspectorWhy.textContent = skill.why;
    els.inspectorTopics.innerHTML = skill.topics.map(t => `<li>${escapeHtml(t)}</li>`).join('');
    els.inspectorProject.textContent = skill.project;
    els.inspectorFirstStep.textContent = skill.firstStep || 'Pesquise um tutorial prático de 20 minutos e reproduza um exemplo sem copiar e colar.';
    els.inspectorTime.textContent = `Cerca de ${skill.hours} horas (teoria + prática)`;

    els.inspectorToggleBtn.textContent = isDone ? 'Desmarcar como Aprendido' : 'Marcar como Aprendido ✓';
    els.inspectorToggleBtn.className = isDone ? 'btn btn-outline-cyan btn-full' : 'btn btn-primary btn-full';
  }

  function toggleSkillCompletion(skillId) {
    if (state.completedSkills[skillId]) {
      delete state.completedSkills[skillId];
    } else {
      state.completedSkills[skillId] = true;
      showToast('Progresso atualizado! Sua prontidão subiu.');
    }
    saveState();
    renderAll();
  }

  function initRoadmapControls() {
    document.querySelectorAll('.filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.filter = btn.dataset.filter;
        document.querySelectorAll('.filter-pill').forEach(b => b.classList.toggle('active', b === btn));
        saveState();
        renderSkillsList();
      });
    });

    els.inspectorToggleBtn.addEventListener('click', () => {
      if (state.selectedSkillId) {
        toggleSkillCompletion(state.selectedSkillId);
      }
    });

    els.resetProgressBtn.addEventListener('click', () => {
      const skills = getTrackSkills(state.activeTrack);
      skills.forEach(s => delete state.completedSkills[s.id]);
      saveState();
      renderAll();
      showToast('Progresso da trilha atual resetado.');
    });

    els.customSkillForm.addEventListener('submit', e => {
      e.preventDefault();
      const title = els.customSkillTitle.value.trim();
      if (!title) return;

      addCustomSkillToTrack(state.activeTrack, title, els.customSkillPriority.value);
      els.customSkillTitle.value = '';
      showToast(`"${title}" adicionada à sua trilha!`);
    });
  }

  function addCustomSkillToTrack(trackId, title, priority) {
    if (!state.customSkills[trackId]) state.customSkills[trackId] = [];
    const exists = getTrackSkills(trackId).some(s => normalizeText(s.title) === normalizeText(title));
    if (exists) {
      showToast('Essa habilidade já está na sua trilha.');
      return;
    }

    const newSkill = {
      id: `custom-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      title,
      priority,
      hours: 8,
      short: 'Habilidade adicionada por você com base em vagas reais.',
      why: 'Requisito identificado diretamente em descrições de vagas do seu interesse.',
      topics: [
        `Conceitos fundamentais de ${title}`,
        `Principais casos de uso em nível de estágio`,
        `Aplicação prática em um exemplo pequeno`
      ],
      project: `Adicione um pequeno exemplo usando ${title} ao seu portfólio ou repositório.`,
      firstStep: `Separe 30 minutos hoje para ler a introdução oficial ou assistir a um guia rápido sobre ${title}.`,
      keywords: [normalizeText(title)]
    };

    state.customSkills[trackId].push(newSkill);
    state.selectedSkillId = newSkill.id;
    saveState();
    renderAll();
  }

  // Job Analyzer ("Raio-X da Vaga")
  function isSkillCompletedInAnyTrack(label, terms) {
    const allCompletedSkills = Object.values(DATA.tracks)
      .flatMap(t => getTrackSkills(t.id))
      .filter(s => state.completedSkills[s.id]);

    return allCompletedSkills.some(skill => {
      const titleNorm = normalizeText(skill.title);
      if (titleNorm.includes(normalizeText(label))) return true;
      const skillKeys = (skill.keywords || []).map(normalizeText);
      return terms.some(term => skillKeys.includes(normalizeText(term)) || titleNorm.includes(normalizeText(term)));
    });
  }

  function analyzeJobDescription(rawText) {
    const normalized = normalizeText(rawText);
    if (!normalized.trim()) {
      showToast('Cole o texto de uma vaga ou escolha um exemplo.');
      return;
    }

    const detected = DATA.keywordDictionary.filter(entry =>
      entry.terms.some(term => {
        const cleanTerm = normalizeText(term);
        const regex = new RegExp(`(^|[^a-z0-9])${escapeRegExp(cleanTerm)}([^a-z0-9]|$)`, 'i');
        return regex.test(normalized);
      })
    );

    els.analyzerEmpty.hidden = true;
    els.analyzerResults.hidden = false;

    if (detected.length === 0) {
      els.matchScoreBadge.textContent = '--';
      els.matchVerdictTitle.textContent = 'Poucos termos técnicos reconhecidos';
      els.matchAdvice.textContent = 'Cole a parte de "Requisitos" ou "Qualificações" da vaga para identificarmos ferramentas e competências exatas.';
      els.matchedSkillsTags.innerHTML = '<span class="req-tag bonus">Nenhum termo técnico detectado</span>';
      els.missingCoreTags.innerHTML = '';
      els.bonusSkillsTags.innerHTML = '';
      return;
    }

    const matched = [];
    const missingCore = [];
    const missingBonus = [];

    detected.forEach(item => {
      if (isSkillCompletedInAnyTrack(item.label, item.terms)) {
        matched.push(item);
      } else if (item.core) {
        missingCore.push(item);
      } else {
        missingBonus.push(item);
      }
    });

    // Weight core items more heavily in match calculation
    const totalWeight = detected.reduce((sum, i) => sum + (i.core ? 2 : 1), 0);
    const matchedWeight = matched.reduce((sum, i) => sum + (i.core ? 2 : 1), 0);
    const score = Math.round((matchedWeight / totalWeight) * 100);

    els.matchScoreBadge.textContent = `${score}%`;

    if (score >= 70) {
      els.matchVerdictTitle.textContent = 'Pode aplicar hoje mesmo!';
      els.matchAdvice.textContent = 'Você já atende à maior parte do que realmente importa nessa vaga. Estude os diferenciais aos poucos enquanto já participa do processo.';
    } else if (score >= 40) {
      els.matchVerdictTitle.textContent = 'Você está perto — foque nas lacunas abaixo';
      els.matchAdvice.textContent = 'Não desanime com a lista da vaga: foque primeiro nos itens essenciais em dourado antes de enviar ou já aplique estudando eles nesta semana.';
    } else {
      els.matchVerdictTitle.textContent = 'Use esta vaga como guia de estudo';
      els.matchAdvice.textContent = 'Esta vaga pede competências que você ainda não marcou na sua trilha. Adicione os requisitos prioritários abaixo com 1 clique.';
    }

    els.matchedSkillsTags.innerHTML = matched.length
      ? matched.map(m => `<span class="req-tag matched">✓ ${escapeHtml(m.label)}</span>`).join('')
      : '<span class="req-tag bonus">Marque habilidades na sua trilha acima para comparar</span>';

    els.missingCoreTags.innerHTML = missingCore.length
      ? missingCore
          .map(
            m => `
            <span class="req-tag missing">
              ${escapeHtml(m.label)}
              <button type="button" data-add-skill="${escapeHtml(m.label)}" data-priority="essencial">+ Trilha</button>
            </span>`
          )
          .join('')
      : '<span class="req-tag matched">Nenhuma lacuna essencial encontrada!</span>';

    els.bonusSkillsTags.innerHTML = missingBonus.length
      ? missingBonus
          .map(
            m => `
            <span class="req-tag bonus">
              ${escapeHtml(m.label)}
              <button type="button" data-add-skill="${escapeHtml(m.label)}" data-priority="diferencial">+ Trilha</button>
            </span>`
          )
          .join('')
      : '<span class="req-tag bonus">Sem extras pendentes</span>';

    els.analyzerResults.querySelectorAll('button[data-add-skill]').forEach(btn => {
      btn.addEventListener('click', () => {
        addCustomSkillToTrack(state.activeTrack, btn.dataset.addSkill, btn.dataset.priority);
      });
    });
  }

  function initAnalyzer() {
    document.querySelectorAll('.chip-btn[data-sample]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sample = DATA.jobSamples[btn.dataset.sample];
        els.jobDescriptionInput.value = sample;
        analyzeJobDescription(sample);
      });
    });

    els.analyzeJobBtn.addEventListener('click', () => {
      analyzeJobDescription(els.jobDescriptionInput.value);
    });

    els.clearJobBtn.addEventListener('click', () => {
      els.jobDescriptionInput.value = '';
      els.analyzerEmpty.hidden = false;
      els.analyzerResults.hidden = true;
    });
  }

  // Weekly Planner
  function renderWeeklyPlanner() {
    const hours = Number(state.weeklyHours || 10);
    els.plannerHoursSelect.value = String(hours);

    const skills = getTrackSkills(state.activeTrack);
    const nextSkill = skills.find(s => !state.completedSkills[s.id]) || skills[0];
    const secondSkill = skills.find(s => !state.completedSkills[s.id] && s.id !== nextSkill?.id) || nextSkill;

    const perDay = hours === 5 ? ['1h', '1h', '1h', '1h', '1h', 'Livre'] : hours === 10 ? ['2h', '1.5h', '2h', '1.5h', '1.5h', '1.5h'] : ['3h', '2.5h', '3h', '2.5h', '2.5h', '2.5h'];

    const plan = [
      {
        day: 'Segunda-feira',
        hours: perDay[0],
        focus: '30% Teoria Direta',
        task: `Estudar os tópicos principais de "${nextSkill.title}" fazendo anotações curtas.`
      },
      {
        day: 'Terça-feira',
        hours: perDay[1],
        focus: '50% Prática Guiada',
        task: `Executar o primeiro passo prático: ${nextSkill.firstStep}`
      },
      {
        day: 'Quarta-feira',
        hours: perDay[2],
        focus: '50% Construção',
        task: `Avançar no mini-projeto: ${nextSkill.project}`
      },
      {
        day: 'Quinta-feira',
        hours: perDay[3],
        focus: '30% Teoria + Reforço',
        task: `Revisar erros e iniciar fundamentos de "${secondSkill.title}".`
      },
      {
        day: 'Sexta-feira',
        hours: perDay[4],
        focus: '50% Finalização & Publicação',
        task: `Finalizar o exercício da semana, organizar arquivos e publicar link de prova.`
      },
      {
        day: 'Sábado',
        hours: perDay[5],
        focus: '20% Carreira & Vagas',
        task: `Usar o Raio-X em 2 vagas reais, atualizar LinkedIn/currículo e aplicar se tiver >= 60%.`
      }
    ];

    els.weeklyPlanGrid.innerHTML = plan
      .map(
        item => `
        <article class="day-card">
          <div class="day-top">
            <span class="day-name">${item.day}</span>
            <span class="day-hours">${item.hours}</span>
          </div>
          <div class="day-focus">${item.focus}</div>
          <p class="day-task">${escapeHtml(item.task)}</p>
        </article>`
      )
      .join('');
  }

  function renderChecklist() {
    const items = DATA.applicationChecklist;
    const doneCount = items.filter(i => state.checklist[i.id]).length;
    els.checklistCounter.textContent = `${doneCount}/${items.length} concluídos`;

    els.applicationChecklist.innerHTML = items
      .map(
        item => `
        <label class="ready-item">
          <input type="checkbox" data-chk-id="${item.id}" ${state.checklist[item.id] ? 'checked' : ''} />
          <span>${escapeHtml(item.text)}</span>
        </label>`
      )
      .join('');

    els.applicationChecklist.querySelectorAll('input[data-chk-id]').forEach(input => {
      input.addEventListener('change', () => {
        const id = input.dataset.chkId;
        if (input.checked) state.checklist[id] = true;
        else delete state.checklist[id];
        saveState();
        renderChecklist();
      });
    });
  }

  function initPlannerControls() {
    els.plannerHoursSelect.addEventListener('change', () => {
      state.weeklyHours = els.plannerHoursSelect.value;
      saveState();
      renderWeeklyPlanner();
    });

    els.copyPlanBtn.addEventListener('click', async () => {
      const track = DATA.tracks[state.activeTrack];
      const cards = Array.from(els.weeklyPlanGrid.querySelectorAll('.day-card')).map(card => {
        const day = card.querySelector('.day-name').textContent;
        const hrs = card.querySelector('.day-hours').textContent;
        const focus = card.querySelector('.day-focus').textContent;
        const task = card.querySelector('.day-task').textContent;
        return `- ${day} (${hrs}) [${focus}]: ${task}`;
      });
      const text = `Plano Semanal RotaEstágio — ${track.title}\n${cards.join('\n')}`;

      try {
        await navigator.clipboard.writeText(text);
        showToast('Plano semanal copiado para a área de transferência!');
      } catch {
        showToast('Não foi possível copiar automaticamente. Selecione o texto manualmente.');
      }
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function renderAll() {
    renderTrackTabs();
    renderDashboardAndHero();
    renderSkillsList();
    renderWeeklyPlanner();
    renderChecklist();
  }

  // Boot
  initNavigation();
  initQuiz();
  initRoadmapControls();
  initAnalyzer();
  initPlannerControls();
  renderAll();
})();
