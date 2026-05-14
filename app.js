/* ===== App.js - Main Application Logic (Excel Tutorial) ===== */

(function () {
    'use strict';

    const chapters = [
        chapter1, chapter2, chapter3, chapter4, chapter5,
        chapter6, chapter7, chapter8, chapter9, chapter10,
        chapter11, chapter12, chapter13, chapter14, chapter15,
        chapter16, chapter17, chapter18, chapter19, chapter20
    ];

    // DOM elements
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const menuToggle = document.getElementById('menuToggle');
    const sidebarNav = document.getElementById('sidebarNav');
    const searchInput = document.getElementById('searchInput');
    const searchClear = document.getElementById('searchClear');
    const contentArea = document.getElementById('contentArea');
    const welcomeScreen = document.getElementById('welcomeScreen');
    const welcomeChapters = document.getElementById('welcomeChapters');
    const chapterView = document.getElementById('chapterView');
    const chapterBadge = document.getElementById('chapterBadge');
    const chapterTitle = document.getElementById('chapterTitle');
    const theoryCards = document.getElementById('theoryCards');
    const exerciseCards = document.getElementById('exerciseCards');
    const topbarTitle = document.getElementById('topbarTitle');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const btnMarkComplete = document.getElementById('btnMarkComplete');
    const btnAddTheory = document.getElementById('btnAddTheory');
    const btnAddExercise = document.getElementById('btnAddExercise');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalTitle = document.getElementById('modalTitle');
    const modalForm = document.getElementById('modalForm');
    const modalClose = document.getElementById('modalClose');
    const modalCancel = document.getElementById('modalCancel');
    const exerciseTypeGroup = document.getElementById('exerciseTypeGroup');
    const inputTitle = document.getElementById('inputTitle');
    const inputContent = document.getElementById('inputContent');
    const inputType = document.getElementById('inputType');
    const toast = document.getElementById('toast');
    const lightboxOverlay = document.getElementById('lightboxOverlay');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const quizContainer = document.getElementById('quizContainer');
    const quizResult = document.getElementById('quizResult');
    const quizResultIcon = document.getElementById('quizResultIcon');
    const quizResultScore = document.getElementById('quizResultScore');
    const quizResultText = document.getElementById('quizResultText');
    const btnResetQuiz = document.getElementById('btnResetQuiz');
    const btnPrevChapter = document.getElementById('btnPrevChapter');
    const btnNextChapter = document.getElementById('btnNextChapter');

    // Login DOM elements
    const loginScreen = document.getElementById('loginScreen');
    const loginForm = document.getElementById('loginForm');
    const loginUser = document.getElementById('loginUser');
    const loginPass = document.getElementById('loginPass');
    const loginError = document.getElementById('loginError');
    const loginBtn = document.getElementById('loginBtn');
    const loginParticles = document.getElementById('loginParticles');
    const btnLogout = document.getElementById('btnLogout');

    let currentChapterId = null;
    let modalMode = null;
    let quizState = {}; // { chapterId: { answers: {qIdx: optIdx}, completed: bool } }

    // --- Initialize ---
    function init() {
        if (Auth.isAuthenticated()) {
            showApp();
        } else {
            showLogin();
        }
    }

    // --- Login / Auth ---
    function showLogin() {
        loginScreen.classList.remove('hidden');
        document.body.classList.add('app-hidden');
        createParticles();
        bindLoginEvents();
        setTimeout(() => loginUser.focus(), 300);
    }

    function showApp() {
        loginScreen.classList.add('hidden');
        document.body.classList.remove('app-hidden');
        renderSidebar();
        renderWelcomeChapters();
        updateProgress();
        bindEvents();
        handleHashChange();
    }

    function createParticles() {
        const colors = ['#22c55e', '#10b981', '#4ade80', '#34d399', '#a3e635'];
        for (let i = 0; i < 30; i++) {
            const p = document.createElement('div');
            p.className = 'login-particle';
            p.style.left = Math.random() * 100 + '%';
            p.style.width = p.style.height = (Math.random() * 4 + 2) + 'px';
            p.style.background = colors[Math.floor(Math.random() * colors.length)];
            p.style.animationDuration = (Math.random() * 8 + 6) + 's';
            p.style.animationDelay = (Math.random() * 6) + 's';
            loginParticles.appendChild(p);
        }
    }

    function bindLoginEvents() {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const user = loginUser.value.trim();
            const pass = loginPass.value.trim();
            if (!user || !pass) return;
            loginBtn.classList.add('loading');
            loginError.classList.remove('visible');
            loginError.textContent = '';
            const valid = await Auth.verify(user, pass);
            if (valid) {
                Auth.saveSession();
                loginScreen.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                loginScreen.style.opacity = '0';
                loginScreen.style.transform = 'scale(1.02)';
                setTimeout(() => showApp(), 400);
            } else {
                loginBtn.classList.remove('loading');
                loginError.textContent = '❌ Sai tài khoản hoặc mật khẩu';
                loginError.classList.add('visible');
                loginPass.value = '';
                loginPass.focus();
                loginBtn.style.animation = 'none';
                loginBtn.offsetHeight;
                loginBtn.style.animation = 'shake 0.4s ease';
            }
        });
    }

    // --- Render Sidebar ---
    function renderSidebar() {
        const completed = Editor.getCompletedChapters();
        sidebarNav.innerHTML = chapters.map(ch => {
            const isCompleted = completed.includes(ch.id);
            const classes = ['nav-item'];
            if (isCompleted) classes.push('completed');
            return `
                <a class="${classes.join(' ')}" data-chapter="${ch.id}" href="#chapter-${ch.id}">
                    <span class="nav-number">${ch.id}</span>
                    <span class="nav-label">${ch.title}</span>
                </a>
            `;
        }).join('');
    }

    // --- Render Welcome Chapter Cards ---
    function renderWelcomeChapters() {
        const quizScores = Editor.getQuizScores();
        welcomeChapters.innerHTML = chapters.map(ch => {
            const exerciseCount = ch.exercises ? ch.exercises.length : 0;
            const quizCount = ch.quiz ? ch.quiz.length : 0;
            const scoreInfo = quizScores[ch.id];
            const scoreHtml = scoreInfo
                ? `<div class="welcome-card-quiz">Quiz: ${scoreInfo.score}/${scoreInfo.total} ✓</div>`
                : '';
            return `
                <div class="welcome-card" data-chapter="${ch.id}" onclick="location.hash='#chapter-${ch.id}'">
                    <div class="welcome-card-number">${ch.id}</div>
                    <div class="welcome-card-info">
                        <div class="welcome-card-title">${ch.title}</div>
                        <div class="welcome-card-meta">${ch.theory.length} lý thuyết · ${exerciseCount} bài tập · ${quizCount} quiz</div>
                        ${scoreHtml}
                    </div>
                </div>
            `;
        }).join('');
    }

    // --- Render Chapter Content ---
    function renderChapter(chapterId) {
        const ch = chapters.find(c => c.id === chapterId);
        if (!ch) return;

        currentChapterId = chapterId;
        welcomeScreen.style.display = 'none';
        chapterView.style.display = 'block';
        chapterView.style.animation = 'none';
        chapterView.offsetHeight;
        chapterView.style.animation = 'fadeInUp 0.5s ease';

        chapterBadge.textContent = `Chương ${ch.id}`;
        chapterTitle.textContent = ch.title;
        topbarTitle.textContent = `Chương ${ch.id}: ${ch.title}`;

        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', parseInt(item.dataset.chapter) === chapterId);
        });

        const completed = Editor.getCompletedChapters();
        btnMarkComplete.textContent = completed.includes(chapterId) ? '✅' : '⬜';
        btnMarkComplete.title = completed.includes(chapterId) ? 'Đã học xong' : 'Đánh dấu đã học xong';

        renderTheoryCards(ch);
        renderExerciseCards(ch);
        renderQuiz(ch);
        updateChapterNav(chapterId);
        closeSidebar();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderTheoryCards(ch) {
        const userContent = Editor.getChapterContent(ch.id);
        let html = '';
        ch.theory.forEach(item => { html += createTheoryCard(item, false); });
        userContent.theory.forEach(item => { html += createTheoryCard(item, true); });
        theoryCards.innerHTML = html || '<p style="color:var(--text-muted);font-size:0.85rem;">Chưa có nội dung lý thuyết.</p>';
    }

    function createTheoryCard(item, isUserAdded) {
        const badgeHtml = item.free
            ? '<span class="card-badge badge-free">FREE</span>'
            : isUserAdded
                ? '<span class="card-badge badge-user">Tự bổ sung</span>'
                : '';
        const deleteBtn = isUserAdded
            ? `<button class="card-delete" onclick="App.deleteUserItem(${item.id}, 'theory')" title="Xóa">🗑</button>`
            : '';
        const imageHtml = item.image
            ? `<div class="card-image" onclick="App.openLightbox('${item.image}')">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
                ${item.imageCaption ? `<div class="card-image-caption">${item.imageCaption}</div>` : ''}
               </div>`
            : '';
        return `
            <div class="content-card ${isUserAdded ? 'user-added' : ''}">
                ${deleteBtn}
                <div class="card-header">
                    <span class="card-title">${item.title}</span>
                    ${badgeHtml}
                </div>
                <div class="card-content">${item.content || ''}</div>
                ${imageHtml}
            </div>
        `;
    }

    function renderExerciseCards(ch) {
        const userContent = Editor.getChapterContent(ch.id);
        let html = '';
        if (ch.exercises) {
            ch.exercises.forEach(item => { html += createExerciseCard(item, false); });
        }
        userContent.exercises.forEach(item => { html += createExerciseCard(item, true); });
        exerciseCards.innerHTML = html || '<p style="color:var(--text-muted);font-size:0.85rem;">Chưa có bài tập.</p>';
    }

    function createExerciseCard(item, isUserAdded) {
        const typeMap = {
            practice: { label: 'Thực hành', class: 'badge-practice' },
            quiz: { label: 'Trắc nghiệm', class: 'badge-quiz' },
            real: { label: 'Thực tế', class: 'badge-real' },
            exercise: { label: 'Bài tập', class: 'badge-exercise' },
            exam: { label: 'Kiểm tra', class: 'badge-quiz' }
        };
        const typeInfo = typeMap[item.type] || typeMap.exercise;
        let badges = `<span class="card-badge ${typeInfo.class}">${typeInfo.label}</span>`;
        if (item.free) badges += ' <span class="card-badge badge-free">FREE</span>';
        if (isUserAdded) badges += ' <span class="card-badge badge-user">Tự bổ sung</span>';
        const deleteBtn = isUserAdded
            ? `<button class="card-delete" onclick="App.deleteUserItem(${item.id}, 'exercises')" title="Xóa">🗑</button>`
            : '';
        const imageHtml = item.image
            ? `<div class="card-image" onclick="App.openLightbox('${item.image}')">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
                ${item.imageCaption ? `<div class="card-image-caption">${item.imageCaption}</div>` : ''}
               </div>`
            : '';
        return `
            <div class="content-card ${isUserAdded ? 'user-added' : ''}">
                ${deleteBtn}
                <div class="card-header">
                    <span class="card-title">${item.title}</span>
                    <div>${badges}</div>
                </div>
                <div class="card-content">${item.content || ''}</div>
                ${imageHtml}
            </div>
        `;
    }

    // --- Quiz Engine ---
    function renderQuiz(ch) {
        if (!ch.quiz || ch.quiz.length === 0) {
            document.getElementById('quizSection').style.display = 'none';
            return;
        }
        document.getElementById('quizSection').style.display = 'block';
        const state = quizState[ch.id] || { answers: {}, completed: false };
        const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

        let html = ch.quiz.map((q, qIdx) => {
            const answered = state.answers[qIdx] !== undefined;
            const userAnswer = state.answers[qIdx];

            let optionsHtml = q.options.map((opt, optIdx) => {
                let cls = 'quiz-option';
                if (answered) {
                    if (optIdx === q.correct) cls += ' correct';
                    else if (optIdx === userAnswer && userAnswer !== q.correct) cls += ' wrong';
                    else cls += ' disabled';
                }
                return `<button class="${cls}" onclick="App.handleQuizAnswer(${ch.id}, ${qIdx}, ${optIdx})">
                    <span class="quiz-option-letter">${letters[optIdx]}</span>
                    <span>${opt}</span>
                </button>`;
            }).join('');

            let explanationHtml = '';
            if (answered && q.explanation) {
                explanationHtml = `<div class="quiz-explanation">${q.explanation}</div>`;
            }

            return `<div class="quiz-card ${answered ? 'answered' : ''}">
                <div class="quiz-question-text">
                    <span class="quiz-question-number">${qIdx + 1}</span>
                    <span>${q.question}</span>
                </div>
                <div class="quiz-options">${optionsHtml}</div>
                ${explanationHtml}
            </div>`;
        }).join('');

        quizContainer.innerHTML = html;

        // Show result if all answered
        const totalQ = ch.quiz.length;
        const answeredCount = Object.keys(state.answers).length;
        if (answeredCount === totalQ && totalQ > 0) {
            showQuizResult(ch.id, state.answers, ch.quiz);
        } else {
            quizResult.style.display = 'none';
        }
    }

    function handleQuizAnswer(chId, qIdx, optIdx) {
        if (!quizState[chId]) quizState[chId] = { answers: {}, completed: false };
        if (quizState[chId].answers[qIdx] !== undefined) return; // already answered
        quizState[chId].answers[qIdx] = optIdx;

        const ch = chapters.find(c => c.id === chId);
        renderQuiz(ch);
    }

    function showQuizResult(chId, answers, quiz) {
        let correct = 0;
        quiz.forEach((q, idx) => {
            if (answers[idx] === q.correct) correct++;
        });
        const total = quiz.length;
        const pct = Math.round((correct / total) * 100);

        Editor.saveQuizScore(chId, correct, total);

        quizResultIcon.textContent = pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '📚';
        quizResultScore.textContent = `${correct}/${total} câu đúng (${pct}%)`;
        quizResultText.textContent = pct >= 80 ? 'Xuất sắc! Bạn đã nắm vững kiến thức!' : pct >= 50 ? 'Khá tốt! Hãy ôn lại phần chưa vững.' : 'Cần ôn tập thêm. Hãy đọc lại lý thuyết!';
        quizResult.style.display = 'block';
    }

    function resetQuiz() {
        if (!currentChapterId) return;
        quizState[currentChapterId] = { answers: {}, completed: false };
        const ch = chapters.find(c => c.id === currentChapterId);
        renderQuiz(ch);
        showToast('🔄 Đã reset quiz');
    }

    // --- Chapter Navigation ---
    function updateChapterNav(chapterId) {
        btnPrevChapter.disabled = chapterId <= 1;
        btnNextChapter.disabled = chapterId >= 20;
    }

    // --- Progress ---
    function updateProgress() {
        const completed = Editor.getCompletedChapters();
        const count = completed.length;
        const pct = Math.round((count / 20) * 100);
        progressFill.style.width = pct + '%';
        progressText.textContent = `${count}/20 chương`;
        document.querySelectorAll('.nav-item').forEach(item => {
            const id = parseInt(item.dataset.chapter);
            item.classList.toggle('completed', completed.includes(id));
        });
    }

    // --- Search ---
    function handleSearch() {
        const query = searchInput.value.toLowerCase().trim();
        searchClear.classList.toggle('visible', query.length > 0);
        document.querySelectorAll('.nav-item').forEach(item => {
            const label = item.querySelector('.nav-label').textContent.toLowerCase();
            item.classList.toggle('hidden', query.length > 0 && !label.includes(query));
        });
    }

    // --- Sidebar Toggle ---
    function openSidebar() { sidebar.classList.add('open'); overlay.classList.add('active'); }
    function closeSidebar() { sidebar.classList.remove('open'); overlay.classList.remove('active'); }

    // --- Modal ---
    function openModal(mode) {
        modalMode = mode;
        modalTitle.textContent = mode === 'theory' ? '📖 Thêm Lý Thuyết' : '📝 Thêm Bài Tập';
        exerciseTypeGroup.style.display = mode === 'exercise' ? 'block' : 'none';
        inputTitle.value = '';
        inputContent.value = '';
        inputType.value = 'practice';
        modalOverlay.classList.add('active');
        setTimeout(() => inputTitle.focus(), 100);
    }

    function closeModal() { modalOverlay.classList.remove('active'); modalMode = null; }

    function handleFormSubmit(e) {
        e.preventDefault();
        const title = inputTitle.value.trim();
        const content = inputContent.value.trim();
        if (!title || !content || !currentChapterId) return;
        if (modalMode === 'theory') Editor.addTheory(currentChapterId, title, content);
        else Editor.addExercise(currentChapterId, title, content, inputType.value);
        closeModal();
        renderChapter(currentChapterId);
        showToast(modalMode === 'theory' ? '✅ Đã thêm lý thuyết mới' : '✅ Đã thêm bài tập mới');
    }

    function deleteUserItem(itemId, section) {
        if (!currentChapterId) return;
        Editor.deleteItem(currentChapterId, section, itemId);
        renderChapter(currentChapterId);
        showToast('🗑 Đã xóa nội dung');
    }

    // --- Toast ---
    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2500);
    }

    // --- Hash Routing ---
    function handleHashChange() {
        const hash = location.hash;
        const match = hash.match(/^#chapter-(\d+)$/);
        if (match) {
            const id = parseInt(match[1]);
            if (id >= 1 && id <= 20) renderChapter(id);
        } else {
            currentChapterId = null;
            welcomeScreen.style.display = 'block';
            chapterView.style.display = 'none';
            topbarTitle.textContent = 'Giáo Trình Microsoft Excel';
            document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
        }
    }

    // --- Bind Events ---
    function bindEvents() {
        window.addEventListener('hashchange', handleHashChange);
        menuToggle.addEventListener('click', () => {
            sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
        });
        overlay.addEventListener('click', closeSidebar);
        searchInput.addEventListener('input', handleSearch);
        searchClear.addEventListener('click', () => { searchInput.value = ''; handleSearch(); searchInput.focus(); });

        btnMarkComplete.addEventListener('click', () => {
            if (!currentChapterId) return;
            const completed = Editor.toggleChapterComplete(currentChapterId);
            btnMarkComplete.textContent = completed.includes(currentChapterId) ? '✅' : '⬜';
            btnMarkComplete.title = completed.includes(currentChapterId) ? 'Đã học xong' : 'Đánh dấu đã học xong';
            updateProgress();
            renderSidebar();
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.toggle('active', parseInt(item.dataset.chapter) === currentChapterId);
            });
            showToast(completed.includes(currentChapterId) ? '🎉 Đã hoàn thành chương!' : 'Đã bỏ đánh dấu');
        });

        btnAddTheory.addEventListener('click', () => openModal('theory'));
        btnAddExercise.addEventListener('click', () => openModal('exercise'));
        btnLogout.addEventListener('click', () => Auth.logout());
        btnResetQuiz.addEventListener('click', resetQuiz);

        btnPrevChapter.addEventListener('click', () => {
            if (currentChapterId > 1) location.hash = `#chapter-${currentChapterId - 1}`;
        });
        btnNextChapter.addEventListener('click', () => {
            if (currentChapterId < 20) location.hash = `#chapter-${currentChapterId + 1}`;
        });

        modalClose.addEventListener('click', closeModal);
        modalCancel.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });
        modalForm.addEventListener('submit', handleFormSubmit);

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') { closeModal(); closeLightbox(); }
        });

        lightboxClose.addEventListener('click', closeLightbox);
        lightboxOverlay.addEventListener('click', (e) => { if (e.target === lightboxOverlay) closeLightbox(); });
    }

    // --- Lightbox ---
    function openLightbox(src) { lightboxImg.src = src; lightboxOverlay.classList.add('active'); }
    function closeLightbox() { lightboxOverlay.classList.remove('active'); lightboxImg.src = ''; }

    // Expose globally
    window.App = { deleteUserItem, openLightbox, handleQuizAnswer };

    // Start
    init();
})();
