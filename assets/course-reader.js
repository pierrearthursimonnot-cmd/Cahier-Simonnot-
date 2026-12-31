/**
 * assets/course-reader.js
 * Moteur de lecture unifié V2 — 11 Parcours / 97 Chapitres
 * Vanilla JS ES2022 • Respect strict de l'anonymat • Optimisé tactile iOS
 */
(() => {
  'use strict';


  const STORAGE_KEY = 'portail_acad_progress_v2';
  const LEGACY_STORAGE_KEYS = ['portail_progress_v1', 'droit_1stmg_progression'];


  class CourseReaderEngine {
    constructor() {
      this.courseSlug = this.resolveCourseSlug();
      this.container = this.resolveRootContainer();
      this.store = this.loadStorage();
      this.courseData = null;
      this.currentChapterIndex = 0;
      this.isProjectionMode = false;


      this.init();
    }


    resolveCourseSlug() {
      return (
        document.documentElement.dataset.course ||
        document.body.dataset.course ||
        'cours-general'
      );
    }


    resolveRootContainer() {
      return (
        document.getElementById('course-app') ||
        document.getElementById('reader-root') ||
        document.getElementById('droit-app') ||
        document.getElementById('app')
      );
    }


    loadStorage() {
      let data = { version: 2, courses: {} };
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          data = JSON.parse(raw);
        } else {
          // Migration non destructive des anciennes clés
          LEGACY_STORAGE_KEYS.forEach(key => {
            const oldRaw = localStorage.getItem(key);
            if (oldRaw) {
              try {
                const parsed = JSON.parse(oldRaw);
                data.courses[this.courseSlug] = Object.assign(
                  data.courses[this.courseSlug] || {},
                  parsed
                );
              } catch (_) {}
            }
          });
          this.saveStorage(data);
        }
      } catch (e) {
        console.warn('[CourseReader] Accès LocalStorage restreint :', e);
      }
      if (!data.courses) data.courses = {};
      if (!data.courses[this.courseSlug]) {
        data.courses[this.courseSlug] = {
          chaptersCompleted: [],
          quizScores: {},
          bestScore: 0,
          lastVisitedChapter: null,
          updatedAt: Date.now()
        };
      }
      return data;
    }


    saveStorage(customData) {
      const payload = customData || this.store;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      } catch (e) {
        console.warn('[CourseReader] Échec écriture LocalStorage :', e);
      }
    }


    broadcastProgress() {
      const event = new CustomEvent('portail:progress-updated', {
        detail: {
          courseSlug: this.courseSlug,
          courseProgress: this.store.courses[this.courseSlug]
        }
      });
      window.dispatchEvent(event);
    }


    normalizeCoursePayload() {
      const raw = window.COURSE_DATA || window.DROIT_DATA || window.CHAPTERS;
      if (!raw) return null;


      let normalized = {
        title: raw.title || document.title || 'Parcours de Révision',
        subtitle: raw.subtitle || '',
        theme: raw.theme || '',
        chapters: []
      };


      const chaptersSource = Array.isArray(raw) ? raw : (raw.chapters || []);


      normalized.chapters = chaptersSource.map((ch, idx) => {
        const chId = ch.id || `ch${String(idx + 1).padStart(2, '0')}`;
        const externalQuiz = (window.QUIZ_BANK && window.QUIZ_BANK[this.courseSlug])
          ? window.QUIZ_BANK[this.courseSlug][chId]
          : null;


        return {
          id: chId,
          number: ch.number || (idx + 1),
          title: ch.title || `Chapitre ${idx + 1}`,
          theme: ch.theme || ch.subtitle || '',
          duration: ch.duration || '45 min',
          objectives: Array.isArray(ch.objectives) ? ch.objectives : [],
          contentHtml: ch.contentHtml || ch.content || ch.html || '',
          media: {
            youtubeId: (ch.media && ch.media.youtubeId) || ch.youtubeId || null,
            videoUrl: (ch.media && ch.media.videoUrl) || ch.videoUrl || null,
            audioUrl: (ch.media && ch.media.audioUrl) || ch.audioUrl || null,
            audioDuration: (ch.media && ch.media.audioDuration) || ch.audioDuration || ''
          },
          quiz: Array.isArray(ch.quiz) && ch.quiz.length > 0 ? ch.quiz : (externalQuiz || [])
        };
      });


      return normalized;
    }


    init() {
      this.courseData = this.normalizeCoursePayload();


      // Mode progressif si aucun conteneur dédié n'est présent
      if (!this.container) {
        this.enhanceExistingStaticDom();
        return;
      }


      if (!this.courseData || this.courseData.chapters.length === 0) {
        return;
      }


      // Restauration du dernier chapitre visité
      const lastVisited = this.store.courses[this.courseSlug].lastVisitedChapter;
      if (lastVisited) {
        const foundIdx = this.courseData.chapters.findIndex(c => c.id === lastVisited);
        if (foundIdx !== -1) this.currentChapterIndex = foundIdx;
      }


      this.render();
      this.bindEvents();
    }


    enhanceExistingStaticDom() {
      // Enrichit la page statique sans altérer sa structure existante
      const trackerBtn = document.querySelector('[data-action="mark-complete"]');
      if (trackerBtn) {
        trackerBtn.addEventListener('click', () => {
          this.toggleChapterCompletion('static-view');
        });
      }
    }


    render() {
      const chapter = this.courseData.chapters[this.currentChapterIndex];
      const courseState = this.store.courses[this.courseSlug];
      const isCompleted = courseState.chaptersCompleted.includes(chapter.id);
      const totalChapters = this.courseData.chapters.length;
      const progressPercent = Math.round((courseState.chaptersCompleted.length / totalChapters) * 100);


      this.container.innerHTML = `
        <div class="course-reader ${this.isProjectionMode ? 'course-reader--projection' : ''}">
          <header class="chapter-header">
            <div class="chapter-header__bar">
              <span class="chapter-header__theme">${this.escape(chapter.theme || this.courseData.title)}</span>
              <div class="chapter-header__actions">
                <button type="button" class="btn-tool" id="btn-toggle-tbi" aria-label="Mode TBI / Projection">
                  <span class="btn-tool__icon">⛶</span>
                  <span class="btn-tool__text">TBI</span>
                </button>
                <button type="button" class="btn-tool" id="btn-open-drawer" aria-label="Sommaire des chapitres">
                  <span class="btn-tool__icon">☰</span>
                  <span class="btn-tool__text">Chapitres</span>
                </button>
              </div>
            </div>


            <div class="chapter-header__progress-bar" role="progressbar" aria-valuenow="${progressPercent}" aria-valuemin="0" aria-valuemax="100">
              <div class="chapter-header__progress-fill" style="width: ${progressPercent}%;"></div>
            </div>


            <h1 class="chapter-header__title">Chapitre ${chapter.number} — ${this.escape(chapter.title)}</h1>
            
            <div class="chapter-header__meta">
              <span class="meta-tag">⏱ ${this.escape(chapter.duration)}</span>
              <button type="button" class="btn-complete ${isCompleted ? 'is-completed' : ''}" id="btn-complete-chapter">
                ${isCompleted ? '✓ Chapitre maîtrisé' : 'Marquer comme maîtrisé'}
              </button>
            </div>
          </header>


          <aside class="chapter-drawer" id="chapter-drawer" aria-hidden="true">
            <div class="chapter-drawer__backdrop" id="drawer-backdrop"></div>
            <div class="chapter-drawer__content">
              <div class="chapter-drawer__head">
                <h2>Programme du cours</h2>
                <button type="button" class="btn-close-drawer" id="btn-close-drawer" aria-label="Fermer">✕</button>
              </div>
              <ul class="chapter-drawer__list">
                ${this.courseData.chapters.map((ch, idx) => {
                  const done = courseState.chaptersCompleted.includes(ch.id);
                  const active = idx === this.currentChapterIndex;
                  return `
                    <li class="drawer-item ${active ? 'is-active' : ''} ${done ? 'is-done' : ''}" data-index="${idx}">
                      <button type="button" class="drawer-item__btn">
                        <span class="drawer-item__num">${ch.number}</span>
                        <span class="drawer-item__title">${this.escape(ch.title)}</span>
                        ${done ? '<span class="drawer-item__status">✓</span>' : ''}
                      </button>
                    </li>
                  `;
                }).join('')}
              </ul>
            </div>
          </aside>


          <main class="chapter-body">
            ${chapter.objectives.length > 0 ? `
              <section class="chapter-objectives">
                <h2 class="objectives-title">Objectifs pédagogiques</h2>
                <ul>
                  ${chapter.objectives.map(obj => `<li>${this.escape(obj)}</li>`).join('')}
                </ul>
              </section>
            ` : ''}


            ${this.renderMediaBlock(chapter)}


            <section class="chapter-content">
              ${chapter.contentHtml}
            </section>


            ${this.renderQuizBlock(chapter)}
          </main>


          <footer class="chapter-nav">
            <button type="button" class="btn-nav" id="btn-prev" ${this.currentChapterIndex === 0 ? 'disabled' : ''}>
              ← Chapitre précédent
            </button>
            <button type="button" class="btn-nav" id="btn-next" ${this.currentChapterIndex === totalChapters - 1 ? 'disabled' : ''}>
              Chapitre suivant →
            </button>
          </footer>
        </div>
      `;
    }


    renderMediaBlock(chapter) {
      const hasVideo = !!(chapter.media && (chapter.media.youtubeId || chapter.media.videoUrl));
      const hasAudio = !!(chapter.media && chapter.media.audioUrl);


      if (!hasVideo && !hasAudio) return '';


      return `
        <section class="chapter-medias">
          ${hasAudio ? `
            <div class="media-audio-card">
              <div class="media-audio-card__label">
                <span>🎧 Capsule Audio de révision</span>
                <span class="media-audio-card__duration">${chapter.media.audioDuration || ''}</span>
              </div>
              <audio id="chapter-audio-player" src="${chapter.media.audioUrl}" preload="none"></audio>
              <div class="media-audio-card__controls">
                <button type="button" class="btn-audio-play" id="btn-audio-toggle">Lecture</button>
                <div class="audio-speed-selector">
                  <button type="button" class="btn-speed is-active" data-speed="1">1x</button>
                  <button type="button" class="btn-speed" data-speed="1.25">1.25x</button>
                  <button type="button" class="btn-speed" data-speed="1.5">1.5x</button>
                </div>
              </div>
            </div>
          ` : ''}


          ${hasVideo ? `
            <div class="media-video-card">
              <div class="media-video-placeholder" id="video-placeholder" data-ytid="${chapter.media.youtubeId || ''}">
                <button type="button" class="btn-play-video" aria-label="Lancer la vidéo">
                  ▶ Regarder la capsule vidéo
                </button>
              </div>
            </div>
          ` : ''}
        </section>
      `;
    }


    renderQuizBlock(chapter) {
      if (!chapter.quiz || chapter.quiz.length === 0) return '';


      const lastScore = this.store.courses[this.courseSlug].quizScores[chapter.id];


      return `
        <section class="chapter-quiz" id="quiz-section">
          <div class="chapter-quiz__header">
            <h2>Évaluation formative du chapitre</h2>
            ${typeof lastScore === 'number' ? `
              <div class="quiz-last-score">Dernier score : <strong>${lastScore}/10</strong></div>
            ` : ''}
          </div>


          <form id="quiz-form" class="quiz-form">
            ${chapter.quiz.map((q, qIdx) => `
              <div class="quiz-item" data-qidx="${qIdx}">
                <p class="quiz-item__question"><strong>Question ${qIdx + 1} :</strong> ${this.escape(q.question)}</p>
                <div class="quiz-item__options">
                  ${q.options.map((opt, optIdx) => `
                    <label class="quiz-option">
                      <input type="radio" name="question_${qIdx}" value="${optIdx}" required>
                      <span class="quiz-option__label">${this.escape(opt)}</span>
                    </label>
                  `).join('')}
                </div>
                <div class="quiz-item__feedback is-hidden" id="feedback_${qIdx}"></div>
              </div>
            `).join('')}


            <div class="quiz-actions">
              <button type="submit" class="btn-submit-quiz">Valider mes réponses</button>
              <div class="quiz-result-banner is-hidden" id="quiz-result"></div>
            </div>
          </form>
        </section>
      `;
    }


    bindEvents() {
      const drawer = document.getElementById('chapter-drawer');
      const btnOpenDrawer = document.getElementById('btn-open-drawer');
      const btnCloseDrawer = document.getElementById('btn-close-drawer');
      const drawerBackdrop = document.getElementById('drawer-backdrop');


      const toggleDrawer = (open) => {
        if (!drawer) return;
        drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
        drawer.classList.toggle('is-open', open);
      };


      btnOpenDrawer?.addEventListener('click', () => toggleDrawer(true));
      btnCloseDrawer?.addEventListener('click', () => toggleDrawer(false));
      drawerBackdrop?.addEventListener('click', () => toggleDrawer(false));


      // Navigation tiroir
      this.container.querySelectorAll('.drawer-item__btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const item = e.target.closest('.drawer-item');
          if (item) {
            const idx = parseInt(item.dataset.index, 10);
            this.goToChapter(idx);
            toggleDrawer(false);
          }
        });
      });


      // Boutons navigation bas de page
      document.getElementById('btn-prev')?.addEventListener('click', () => {
        if (this.currentChapterIndex > 0) this.goToChapter(this.currentChapterIndex - 1);
      });
      document.getElementById('btn-next')?.addEventListener('click', () => {
        if (this.currentChapterIndex < this.courseData.chapters.length - 1) {
          this.goToChapter(this.currentChapterIndex + 1);
        }
      });


      // Mode TBI
      document.getElementById('btn-toggle-tbi')?.addEventListener('click', () => {
        this.isProjectionMode = !this.isProjectionMode;
        this.container.querySelector('.course-reader')?.classList.toggle('course-reader--projection', this.isProjectionMode);
      });


      // Bouton complétion
      document.getElementById('btn-complete-chapter')?.addEventListener('click', () => {
        const currentId = this.courseData.chapters[this.currentChapterIndex].id;
        this.toggleChapterCompletion(currentId);
      });


      // Gestionnaire Audio
      const audio = document.getElementById('chapter-audio-player');
      const btnPlayAudio = document.getElementById('btn-audio-toggle');
      if (audio && btnPlayAudio) {
        btnPlayAudio.addEventListener('click', () => {
          if (audio.paused) {
            audio.play();
            btnPlayAudio.textContent = 'Pause';
          } else {
            audio.pause();
            btnPlayAudio.textContent = 'Lecture';
          }
        });
        audio.addEventListener('ended', () => {
          btnPlayAudio.textContent = 'Lecture';
        });


        this.container.querySelectorAll('.btn-speed').forEach(btn => {
          btn.addEventListener('click', () => {
            const speed = parseFloat(btn.dataset.speed);
            audio.playbackRate = speed;
            this.container.querySelectorAll('.btn-speed').forEach(b => b.classList.remove('is-active'));
            btn.classList.add('is-active');
          });
        });
      }


      // Gestionnaire Vidéo Lazy Load YouTube
      const videoPlaceholder = document.getElementById('video-placeholder');
      if (videoPlaceholder) {
        videoPlaceholder.addEventListener('click', () => {
          const ytid = videoPlaceholder.dataset.ytid;
          if (ytid) {
            videoPlaceholder.innerHTML = `
              <iframe 
                src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(ytid)}?autoplay=1&rel=0" 
                title="Vidéo du chapitre" 
                frameborder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
              </iframe>
            `;
          }
        });
      }


      // Gestionnaire Quiz
      const quizForm = document.getElementById('quiz-form');
      if (quizForm) {
        quizForm.addEventListener('submit', (e) => {
          e.preventDefault();
          this.evaluateQuiz(quizForm);
        });
      }
    }


    goToChapter(index) {
      if (index < 0 || index >= this.courseData.chapters.length) return;
      this.currentChapterIndex = index;
      const chapter = this.courseData.chapters[index];
      
      const courseState = this.store.courses[this.courseSlug];
      courseState.lastVisitedChapter = chapter.id;
      courseState.updatedAt = Date.now();
      this.saveStorage();
      this.broadcastProgress();


      this.render();
      this.bindEvents();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }


    toggleChapterCompletion(chapterId) {
      const courseState = this.store.courses[this.courseSlug];
      const idx = courseState.chaptersCompleted.indexOf(chapterId);


      if (idx > -1) {
        courseState.chaptersCompleted.splice(idx, 1);
      } else {
        courseState.chaptersCompleted.push(chapterId);
      }


      courseState.updatedAt = Date.now();
      this.saveStorage();
      this.broadcastProgress();
      this.render();
      this.bindEvents();
    }


    evaluateQuiz(formElement) {
      const chapter = this.courseData.chapters[this.currentChapterIndex];
      const totalQuestions = chapter.quiz.length;
      if (totalQuestions === 0) return;


      let score = 0;


      chapter.quiz.forEach((q, idx) => {
        const feedbackEl = document.getElementById(`feedback_${idx}`);
        const selected = formElement.querySelector(`input[name="question_${idx}"]:checked`);
        const answerIndex = selected ? parseInt(selected.value, 10) : -1;
        const isCorrect = answerIndex === q.correctIndex;


        if (isCorrect) score += 1;


        if (feedbackEl) {
          feedbackEl.className = `quiz-item__feedback ${isCorrect ? 'is-correct' : 'is-wrong'}`;
          feedbackEl.innerHTML = `
            <strong>${isCorrect ? '✓ Correct' : '✗ Erreur'}</strong> — ${this.escape(q.explanation || '')}
          `;
          feedbackEl.classList.remove('is-hidden');
        }
      });


      const finalScoreOutOf10 = Math.round((score / totalQuestions) * 10);
      const courseState = this.store.courses[this.courseSlug];
      courseState.quizScores[chapter.id] = finalScoreOutOf10;
      courseState.bestScore = Math.max(courseState.bestScore || 0, finalScoreOutOf10);
      courseState.updatedAt = Date.now();


      this.saveStorage();
      this.broadcastProgress();


      const resultBanner = document.getElementById('quiz-result');
      if (resultBanner) {
        resultBanner.className = 'quiz-result-banner';
        resultBanner.innerHTML = `Résultat : <strong>${finalScoreOutOf10}/10</strong> (${score}/${totalQuestions} réponses exactes)`;
        resultBanner.classList.remove('is-hidden');
      }
    }


    escape(str) {
      if (typeof str !== 'string') return '';
      return str.replace(/[&<>"']/g, match => {
        const entities = {
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;'
        };
        return entities[match];
      });
    }
  }


  // Démarrage sécurisé dès disponibilité du DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => new CourseReaderEngine());
  } else {
    new CourseReaderEngine();
  }
})();
