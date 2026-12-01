/* A topic is the teaching unit for one practice case. Chapters collect related topics. */
(() => {
  'use strict';
  const chapters = window.BureauLessons;
  const notes = window.CLASSROOM_NOTES;
  const tracks = {python: 'Python Academy', analysis: 'Data Analysis Lab', ml: 'Data Science & ML'};
  const levels = ['beginner', 'intermediate', 'advanced'];
  const progressKey = 'python-bureau-topics-v1';
  const baseExport = chapters.exportProgress;
  const baseImport = chapters.importProgress;
  const baseReset = chapters.resetProgress;
  const byId = id => document.getElementById(id);
  const topicURL = id => '#topic/' + id;
  const chapterURL = id => '#lesson/' + id;
  const text = s => esc(s).replace(/`([^`\n]+)`/g, '<code>$1</code>');
  const paragraphs = s => s.split(/\n\s*\n/).map(p => '<p>' + text(p) + '</p>').join('');

  function validRecords(records) {
    return Object.fromEntries(Object.entries(records || {}).filter(([id, date]) =>
      Object.hasOwn(notes, id) && typeof date === 'string' && Number.isFinite(Date.parse(date))));
  }
  function records() {
    try { return validRecords(JSON.parse(localStorage.getItem(progressKey) || '{}')); }
    catch { return {}; }
  }
  function saveRecords(additions) {
    try { localStorage.setItem(progressKey, JSON.stringify({...records(), ...validRecords(additions)})); return true; }
    catch { toast('Your browser could not save topic progress.'); return false; }
  }
  chapters.exportProgress = () => ({...baseExport(), topics: records()});
  chapters.importProgress = value => {
    const saved = baseImport(value);
    return value?.topics ? saveRecords(value.topics) && saved : saved;
  };
  chapters.resetProgress = () => { baseReset(); try { localStorage.removeItem(progressKey); } catch {} };
  chapters.progressSummary = () => Object.keys(records()).length + ' / ' + CASES.length + ' topic lessons studied · ' +
    Object.keys(baseExport().completed).length + ' / ' + chapters.lessons.length + ' animated chapters completed';

  function related(caseId) {
    const note = notes[caseId];
    return note ? '<a class="lesson-case-link" href="' + topicURL(caseId) + '"><span aria-hidden="true">' +
      icon('book') + '</span><div><strong>' + esc(note.heading) + '</strong><small>Read the topic lesson</small></div></a>' : '';
  }

  function library(params) {
    if (Object.hasOwn(window.ClassroomIntros, params.get('start'))) {
      introduction(params.get('start')); return;
    }
    const division = Object.hasOwn(tracks, params.get('division')) ? params.get('division') : 'all';
    const level = levels.includes(params.get('level')) ? params.get('level') : 'all';
    const view = params.get('view') === 'chapters' ? 'chapters' : 'topics';
    const options = (values, selected) => values.map(([key, label]) =>
      '<option value="' + key + '"' + (selected === key ? ' selected' : '') + '>' + esc(label) + '</option>').join('');
    const saved = records();
    const studiedChapters = baseExport().completed;
    let page = Math.max(1, parseInt(params.get('page'), 10) || 1);
    shell(`<header class="classroom-library-head"><div><h1>Lesson library</h1>
      <p>Choose a topic, work through an example, then try the problem yourself.</p></div>
      <div class="library-totals"><strong>${CASES.length}</strong> topic lessons<br><strong>${chapters.lessons.length}</strong> animated chapters</div></header>
      <details class="track-introductions"><summary>New to a track? Start with the basics</summary><div>${Object.entries(window.ClassroomIntros).map(([key,intro]) =>
        `<a href="#lessons?start=${key}"><small>${tracks[key]}</small><strong>${esc(intro.title)}</strong></a>`).join('')}</div></details>
      <nav class="classroom-views" aria-label="Lesson format">
        <a id="view-topics" href="#lessons" ${view === 'topics' ? 'aria-current="page"' : ''}>Topic lessons</a>
        <a id="view-chapters" href="#lessons?view=chapters" ${view === 'chapters' ? 'aria-current="page"' : ''}>Animated chapters</a>
      </nav>
      <div class="classroom-filters"><label>Learning track<select id="class-track">
      ${options([['all','All tracks'], ...Object.entries(tracks)],division)}</select></label>
      <label>Difficulty<select id="class-level">${options([['all','All levels'], ...levels.map(l => [l,titleCase(l)])], level)}</select></label>
      <label>Find a topic<input type="search" id="class-search" value="${esc(params.get('q') || '')}" placeholder="Search a concept, library or problem"></label></div>
      <div class="classroom-list-head"><h2 id="class-results-heading" tabindex="-1">${view === 'topics' ? 'Topic lessons' : 'Animated chapters'}</h2>
      <span id="class-count" role="status"></span></div><div id="class-list" class="classroom-list"></div>
      <nav id="class-pager" class="classroom-pager" aria-label="Lesson pages"></nav>`, 'Lesson library');
    const items = view === 'topics' ? CASES.map(c => {
      const n = notes[c.id];
      return {id:c.id, division:c.division, level:c.level, heading:n.heading, sub:c.topic,
        words:[n.heading,c.topic,c.title,c.id,...c.tags,n.explain,c.brief,c.solution,chapters.byCase.get(c.id)?.title], done:saved[c.id], url:topicURL(c.id)};
    }) : chapters.lessons.map(l => ({
      id:l.id, division:l.division, level:l.level, heading:l.title, sub:l.practiceIds.length + ' linked topics',
      words:[l.title,l.summary,...l.objectives,...l.practiceIds.map(id => notes[id].heading)],
      done:studiedChapters[l.id], url:chapterURL(l.id)
    }));
    const lookup = s => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    for (const row of items) {
      row.subject = lookup(row.heading);
      row.search = lookup([tracks[row.division],row.division === 'ml' ? 'machine learning' : '',...row.words].join(' '));
    }
    function results() {
      const track = byId('class-track').value, difficulty = byId('class-level').value, query = byId('class-search').value;
      const terms = lookup(query).split(/\s+/).filter(Boolean);
      const rows = items.filter(row => (track === 'all' || row.division === track) &&
        (difficulty === 'all' || row.level === difficulty) && terms.every(term => row.search.includes(term)));
      if (terms.length) {
        const phrase = terms.join(' ');
        const score = row => (row.subject.includes(phrase) ? 10 : 0) + terms.filter(term => row.subject.includes(term)).length;
        rows.sort((a,b) => score(b)-score(a));
      }
      const size = 15, pages = Math.max(1, Math.ceil(rows.length / size));
      page = Math.min(page, pages);
      const href = (format, targetPage) => {
        const next = new URLSearchParams();
        if (format === 'chapters') next.set('view', format);
        if (track !== 'all') next.set('division', track);
        if (difficulty !== 'all') next.set('level', difficulty);
        if (query) next.set('q', query);
        if (targetPage > 1) next.set('page', targetPage);
        return '#lessons' + (next.size ? '?' + next : '');
      };
      history.replaceState(null, '', href(view, page));
      byId('view-topics').href = href('topics', 1);
      byId('view-chapters').href = href('chapters', 1);
      byId('class-count').textContent = rows.length + (view === 'topics' ? ' topics' : ' chapters');
      byId('class-list').innerHTML = rows.slice((page-1)*size,page*size).map(row =>
        `<a class="classroom-row" href="${row.url}"><div><span class="classroom-meta">${tracks[row.division]} · ${esc(row.sub)}</span>
        <h3>${esc(row.heading)}</h3></div><div class="classroom-row-end">${row.done ? '<span class="studied">Studied</span>' : ''}
        <span class="difficulty ${row.level}">${titleCase(row.level)}</span>${icon('chevron')}</div></a>`).join('') ||
        '<div class="empty"><h3>No matching lessons</h3><p>Try another search or change the filters.</p></div>';
      byId('class-pager').innerHTML = pages <= 1 ? '' :
        `<button class="button secondary" data-page="prev" ${page === 1 ? 'disabled' : ''}>Previous</button>
          <label>Page <select id="class-page" aria-label="Page number">${options(Array.from({length:pages},(_,i)=>[String(i+1),String(i+1)]),String(page))}</select> of ${pages}</label>
          <button class="button secondary" data-page="next" ${page === pages ? 'disabled' : ''}>Next</button>`;
    }
    function turn(to) {
      page=to; results();
      byId('class-results-heading').focus({preventScroll:true});
      document.querySelector('.classroom-list-head').scrollIntoView({block:'start'});
    }
    byId('class-pager').onclick = event => {
      const dir=event.target.closest('[data-page]')?.dataset.page;
      if (dir) turn(page + (dir === 'prev' ? -1 : 1));
    };
    byId('class-pager').onchange = e => turn(Number(e.target.value));
    for (const [id, type] of [['class-track','change'],['class-level','change'],['class-search','input']])
      byId(id).addEventListener(type, () => { page=1; results(); });
    results();
  }

  function introduction(key) {
    const intro = window.ClassroomIntros[key];
    shell(`<nav class="classroom-crumb"><a href="#lessons">Lesson library</a></nav>
      <header class="classroom-title"><span class="classroom-meta">${tracks[key]} · Getting started</span><h1>${esc(intro.title)}</h1></header>
      <article class="classroom-reading track-primer"><p class="opening-question">${esc(intro.question)}</p>
      ${intro.sections.map(([heading,body,code]) => `<section><h2>${esc(heading)}</h2><p>${esc(body)}</p>
        ${code ? `<pre><code>${esc(code)}</code></pre>` : ''}</section>`).join('')}
      <section class="classroom-check"><h2>Check your understanding</h2><p>${esc(intro.check)}</p>
      <details><summary>Show the reasoning</summary><p>${esc(intro.answer)}</p></details></section>
      <div class="classroom-actions"><a class="button" href="${topicURL(intro.caseId)}">First topic · ${esc(notes[intro.caseId].heading)}</a>
      <a href="#lessons?division=${key}&level=beginner">Browse beginner topics</a></div></article>`,intro.title);
    document.title=intro.title+' — Python Bureau';
  }

  function topic(id) {
    const c = CASES.find(item => item.id === id), n = notes[id];
    if (!c || !n) { shell('<h1>Topic not found</h1><a class="button" href="#lessons">Browse lessons</a>', 'Lesson library'); return; }
    const chapter = chapters.byCase.get(id), track = CASES.filter(item => item.division === c.division);
    const next = track[track.indexOf(c)+1];
    const seen = !!records()[id];
    const chapterTopics = chapter.practiceIds.filter(other => other !== id);
    const seabornMethod = c.topic === 'Seaborn' && c.solution.match(/\bsns\.(histplot|kdeplot|regplot|clustermap)\b/)?.[1];
    const reference = seabornMethod ? `<p><a class="small-link" href="https://seaborn.pydata.org/generated/seaborn.${seabornMethod}.html" target="_blank" rel="noopener">Seaborn reference for ${seabornMethod}</a></p>` : '';
    shell(`<nav class="classroom-crumb" aria-label="Lesson navigation"><a href="#lessons">Lesson library</a><span>/</span>
      <a href="#lessons?division=${c.division}&level=${c.level}">${tracks[c.division]}</a></nav>
      <header class="classroom-title"><div><span class="difficulty ${c.level}">${titleCase(c.level)}</span> <span class="classroom-meta">${esc(c.topic)}</span></div>
      <h1>${esc(n.heading)}</h1></header>
      <div class="classroom-layout"><article class="classroom-reading">
        <section class="classroom-explanation"><h2>The idea</h2>${paragraphs(n.explain)}${window.ClassroomTerms(n,c.division)}</section>
        <section class="classroom-board"><h2>Worked example</h2>${paragraphs(n.worked)}</section>
        <div class="lab-host" id="topic-experiment"></div>
        <details class="classroom-film" id="topic-animation"><summary>${icon('play')} <span>Watch a related example<br><strong>${esc(chapter.title)}</strong></span></summary><div id="topic-player"></div></details>
        <section class="classroom-check"><h2>Check your understanding</h2>${paragraphs(n.check)}
        <details><summary>Show the reasoning</summary>${paragraphs(n.answer)}</details></section>
        <section class="classroom-practice"><h2>Apply it in code</h2><h3>${esc(c.title)}</h3><p>${esc(c.description)}</p>
        <details class="topic-code"><summary>Read the worked code</summary><pre><code>${esc(c.solution)}</code></pre>${c.setup ? '<details><summary>Data and imports for this problem</summary><pre><code>'+esc(c.setup)+'</code></pre></details>' : ''}${reference}</details>
        <a class="button" href="#case/${c.id}">Open practice problem</a></section>
        <div class="classroom-actions"><button id="topic-studied" class="button secondary" ${seen?'disabled':''}>${seen?'Marked as studied':'Mark as studied'}</button>
        ${next ? `<a href="${topicURL(next.id)}">Next topic · ${esc(notes[next.id].heading)}</a>` : '<a href="#lessons">Return to lesson library</a>'}</div>
      </article><aside class="classroom-aside"><section><h2>Chapter</h2><h3>${esc(chapter.title)}</h3><p>${esc(chapter.summary)}</p>
      <a class="button secondary" href="${chapterURL(chapter.id)}">Open full chapter</a></section>
      ${chapterTopics.length ? `<section><h2>Also in this chapter</h2><ul>${chapterTopics.map(ref =>
        `<li><a href="${topicURL(ref)}">${esc(notes[ref].heading)}</a></li>`).join('')}</ul></section>` : ''}</aside></div>`, n.heading);
    document.title = n.heading + ' — Python Bureau';
    window.ClassroomLabs.mount(id, byId('topic-experiment'));
    const film = byId('topic-animation'), player = byId('topic-player');
    film.ontoggle = () => {
      if (!film.isConnected) return;
      if (film.open) chapters.mountWalkthrough(chapter, player);
      else { chapters.stop(); player.replaceChildren(); }
    };
    byId('topic-studied').onclick = () => {
      if (saveRecords({[id]: new Date().toISOString()})) {
        byId('topic-studied').textContent = 'Marked as studied'; byId('topic-studied').disabled = true;
        toast('Topic marked as studied.');
      }
    };
  }
  chapters.banner = division => `<section class="learn-banner"><div class="learn-banner-icon">${icon('book')}</div>
    <div><h2>Learn the topics</h2><p>${division ? CASES.filter(c => c.division === division).length : CASES.length} topic lessons with worked examples and practice problems.</p></div>
    <a class="button" href="#lessons${division ? '?division='+division : ''}">Browse lessons</a></section>`;
  chapters.related = related;
  chapters.library = library;
  chapters.topic = topic;
  chapters.topicLinks = lesson => '<section class="chapter-topics"><h2>Topics in this chapter</h2><ul>' +
    lesson.practiceIds.map(id => '<li><a href="' + topicURL(id) + '">' + esc(notes[id].heading) + '</a></li>').join('') + '</ul></section>';
})();
