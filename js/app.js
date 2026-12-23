'use strict';

/* ── Navegação home ↔ quiz ───────────────────────────────────── */
function abrirSimulado(certKey) {
    cfg        = CONFIGS[certKey];
    quizMode   = localStorage.getItem(cfg.storageKey + '_mode') || 'teste';
    activeLang = localStorage.getItem(cfg.storageKey + '_lang') || 'pt';
    activeFile = localStorage.getItem(cfg.storageKey + '_active_file') || cfg.simulados[0].file;
    window._loadedQuestions = null;

    // Aplica variáveis CSS do tema
    const r = document.documentElement.style;
    r.setProperty('--t-primary', cfg.primary);
    r.setProperty('--t-dark',    cfg.dark);
    r.setProperty('--t-darker',  cfg.darker);
    r.setProperty('--t-accent',  cfg.accent);
    r.setProperty('--t-hover',   cfg.hover);
    r.setProperty('--t-sel',     cfg.sel);

    // Aplica elementos visuais
    const vq = document.getElementById('view-quiz');
    vq.className = cfg.bgClass;
    document.getElementById('quiz-logo').innerHTML       = cfg.logoHTML;
    document.getElementById('quiz-subtitle').textContent = cfg.subtitle;
    document.getElementById('btn-finalizar').style.cssText = cfg.finalizarStyle;
    document.getElementById('btn-next').style.cssText      = cfg.nextStyle;
    document.getElementById('sidebar-icon').style.cssText  = cfg.sidebarIconColor;

    // Restaura spinner no carousel (pode ter sido substituído pelos slides)
    document.getElementById('carousel-inner').innerHTML =
        `<div class="text-center py-5">
             <i class="fas fa-circle-notch fa-spin fa-3x mb-3" style="${cfg.spinnerColor}"></i>
             <h5>Carregando perguntas...</h5>
         </div>`;

    document.getElementById('view-home').style.display = 'none';
    vq.style.display = 'block';
    window.scrollTo(0, 0);

    atualizarBotaoIdioma();
    buildMenu();
    carregarScriptSimulado();
}

function voltarHome() {
    if (carousel) { try { carousel.dispose(); } catch(e){} carousel = null; }
    questions = []; answers = []; provaPending = []; currentIndex = 0;
    document.getElementById('carousel-inner').innerHTML = '';
    document.getElementById('view-quiz').style.display = 'none';
    document.getElementById('view-home').style.display = 'flex';
    window.scrollTo(0, 0);
}

/* ── Idioma ──────────────────────────────────────────────────── */
function arquivoParaIdioma(file, lang) {
    if (lang === 'en') {
        const sim = cfg.simulados.find(s => s.file === file || s.fileEN === file);
        return sim ? sim.fileEN : file;
    }
    const sim = cfg.simulados.find(s => s.file === file || s.fileEN === file);
    return sim ? sim.file : file;
}

function simTemVersaoEN() {
    const sim = cfg.simulados.find(s => s.file === activeFile || s.fileEN === activeFile);
    return !!(sim && sim.fileEN);
}

function atualizarBotaoIdioma() {
    const btn   = document.getElementById('btn-idioma');
    const label = document.getElementById('btn-idioma-label');
    if (!btn || !label) return;

    const temEN = simTemVersaoEN();
    btn.style.display = temEN ? '' : 'none';

    if (activeLang === 'en') {
        label.textContent = 'PT';
        btn.title = 'Mudar para Português';
        btn.classList.add('btn-idioma-ativo');
    } else {
        label.textContent = 'EN';
        btn.title = 'Switch to English';
        btn.classList.remove('btn-idioma-ativo');
    }
}

function toggleIdioma() {
    const novoLang = activeLang === 'pt' ? 'en' : 'pt';
    const novoFile = arquivoParaIdioma(activeFile, novoLang);

    Swal.fire({
        title: novoLang === 'en' ? 'Switch to English?' : 'Mudar para Português?',
        text:  novoLang === 'en'
            ? 'Your current progress will be lost.'
            : 'O progresso atual será perdido.',
        icon: 'question',
        showCancelButton:  true,
        confirmButtonText: novoLang === 'en' ? 'Switch' : 'Mudar',
        cancelButtonText:  novoLang === 'en' ? 'Cancel' : 'Cancelar',
        confirmButtonColor: cfg.primary,
        cancelButtonColor:  '#6c757d',
    }).then(r => {
        if (!r.isConfirmed) return;

        activeLang = novoLang;
        localStorage.setItem(cfg.storageKey + '_lang', activeLang);

        limparProgressoLocal();
        questions = []; answers = []; provaPending = []; currentIndex = 0;
        if (carousel) { try { carousel.dispose(); } catch(e){} carousel = null; }

        activeFile = novoFile;
        localStorage.setItem(cfg.storageKey + '_active_file', activeFile);

        document.getElementById('carousel-inner').innerHTML =
            `<div class="text-center py-5">
               <i class="fas fa-circle-notch fa-spin fa-3x mb-3" style="${cfg.spinnerColor}"></i>
               <h5>${activeLang === 'en' ? 'Loading questions...' : 'Carregando perguntas...'}</h5>
             </div>`;

        atualizarBotaoIdioma();
        buildMenu();
        carregarScriptSimulado();
    });
}

/* ── Sidebar ─────────────────────────────────────────────────── */
function toggleSidebar() {
    document.getElementById('sidebarMenu').classList.toggle('active');
    document.getElementById('sidebarOverlay').classList.toggle('active');
}

function buildMenu() {
    const container = document.getElementById('sidebarItemsContainer');
    container.innerHTML = '';
    cfg.simulados.forEach(({ label, file, fileEN }) => {
        const targetFile = activeLang === 'en' && fileEN ? fileEN : file;
        const a = document.createElement('a');
        a.href = '#';
        a.className = 'sidebar-item' + (targetFile === activeFile ? ' active' : '');
        a.innerHTML = `<i class="fas fa-file-alt"></i> ${label}`;
        a.onclick = (e) => { e.preventDefault(); trocarSimulado(targetFile); toggleSidebar(); };
        container.appendChild(a);
    });
}

function trocarSimulado(file) {
    if (file === activeFile) return;
    localStorage.setItem(cfg.storageKey + '_active_file', file);
    limparProgressoLocal();
    activeFile = file;
    questions = []; answers = []; provaPending = []; currentIndex = 0;
    if (carousel) { try { carousel.dispose(); } catch(e){} carousel = null; }
    document.getElementById('carousel-inner').innerHTML =
        `<div class="text-center py-5">
           <i class="fas fa-circle-notch fa-spin fa-3x mb-3" style="${cfg.spinnerColor}"></i>
           <h5>${activeLang === 'en' ? 'Loading questions...' : 'Carregando perguntas...'}</h5>
         </div>`;
    atualizarBotaoIdioma();
    buildMenu();
    carregarScriptSimulado();
}
