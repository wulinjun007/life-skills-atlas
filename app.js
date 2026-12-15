(() => {
  'use strict';
  const {categories, domains, risks, diy, sources, skills, projects, icons} = CATALOG;
  const $ = id => document.getElementById(id);
  const q = $('query');
  const pane = $('skills');
  const dialog = $('detail');
  const byCategory = new Map(categories.map(entry => [entry.id, entry]));
  const bySkill = new Map(skills.map(entry => [entry.id, entry]));
  const pageSize = 8;
  const state = {query:'', domain:'', risk:'', diy:'', category:'', mode:'normal', page:1, resource:'sources', region:''};
  const safe = text => String(text).replace(/[&<>"']/g, char =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const icon = name => icons[name] || '';
  const norm = text => text.normalize('NFKC').toLowerCase().replace(/[\s\p{P}]+/gu, '');
  const index = skills.map(skill => {
    const category = byCategory.get(skill.category);
    return {skill, title:norm(skill.title), text:norm([
      skill.title, category.name, domains[category.domain][0], skill.terms, ...skill.normal, ...skill.shortcut,
      risks[skill.risk], diy[skill.diy], ...skill.sources.map(id => sources[id][0]),
    ].join(' '))};
  });
  const external = (url, label, className = '') =>
    '<a class="' + className + '" href="' + safe(url) + '" target="_blank" rel="noopener noreferrer">' +
    '<span>' + safe(label) + '</span>' + icon('external-link') + '</a>';
  const option = (id, label) => '<option value="' + safe(id) + '">' + safe(label) + '</option>';
  const fillOptions = (id, all, values) => { $(id).innerHTML = option('', all) + values.map(pair => option(...pair)).join(''); };
  const riskBadge = skill => '<span class="risk ' + skill.risk + '"><i></i>' + risks[skill.risk] + '</span>';
  const meta = skill => '<span>' + icon('clock') + safe(skill.time) + '</span><span>' + safe(diy[skill.diy]) + '</span>';
  const steps = skill => skill[state.mode];
  const moveToSkills = () => pane.scrollIntoView({block:'start'});
  let lastTrigger = null;

  function renderDirectory() {
    $('category-count').textContent = categories.length + ' 类';
    $('directory-groups').innerHTML = Object.entries(domains).map(([id, [label, symbol]]) => {
      const items = categories.filter(item => item.domain === id);
      return '<details' + (id === 'home' ? ' open' : '') + '><summary><span class="domain-icon ' + id + '">' + icon(symbol) +
        '</span><strong>' + safe(label) + '</strong><span class="domain-count">' + items.length + '</span>' +
        icon('chevron-down') + '</summary><div class="categories">' + items.map(item =>
        '<button type="button" aria-pressed="false" data-category="' + item.id + '">' + safe(item.name) + '</button>').join('') + '</div></details>';
    }).join('');
  }

  function renderResults() {
    const terms = state.query.trim().split(/\s+/).map(norm).filter(Boolean);
    const matches = index.filter(({skill, text}) =>
      (!state.domain || byCategory.get(skill.category).domain === state.domain) &&
      (!state.category || skill.category === state.category) &&
      (!state.risk || skill.risk === state.risk) && (!state.diy || skill.diy === state.diy) &&
      terms.every(term => text.includes(term)));
    if (terms.length) {
      const score = ({title}) => terms.reduce((sum, term) => sum + Number(title.includes(term)), 0);
      matches.sort((a,b) => score(b) - score(a));
    }
    const start = (state.page - 1) * pageSize;
    const category = byCategory.get(state.category);
    $('skills-title').textContent = category?.name || '探索生活技能';
    $('result-count').textContent = matches.length + ' 条技能' + (terms.length ? ' · 搜索结果' : '');
    $('reset').hidden = !(state.query || state.domain || state.category || state.risk || state.diy);
    $('clear-search').hidden = !q.value;
    $('safety-note').hidden = state.mode !== 'shortcut';
    const active = $('active-category');
    active.hidden = !category;
    active.innerHTML = category ? '<button class="category-tag" type="button" data-clear-category>' + safe(category.name) +
      icon('x') + '<span class="sr-only">清除分类</span></button>' : '';
    document.querySelectorAll('[data-category]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === state.category)));
    document.querySelectorAll('[data-mode]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === state.mode)));
    $('cards').innerHTML = matches.length ? matches.slice(start,start + pageSize).map(({skill}) => {
      const c = byCategory.get(skill.category);
      const [name, url] = sources[skill.sources[0]];
      return '<article class="card"><div class="card-top"><span class="domain-icon ' + c.domain + '">' + icon(domains[c.domain][1]) +
        '</span><span>' + safe(c.name) + '</span>' + riskBadge(skill) + '</div>' +
        '<h3><button class="card-title" type="button" data-skill="' + skill.id + '">' + safe(skill.title) + icon('chevron-right') + '</button></h3>' +
        '<p>' + safe(steps(skill)[0]) + '</p><div class="meta">' + meta(skill) + '</div><div class="card-foot">' +
        external(url,name,'out') + '</div></article>';
    }).join('') : '<div class="empty">' + icon('search') +
      '<h3>没有匹配的技能</h3><p>换一个关键词，或清除筛选条件。</p><button class="text-button" type="button" data-clear-all>清除筛选</button></div>';
    const totalPages = Math.ceil(matches.length / pageSize);
    $('pages').innerHTML = totalPages > 1 ?
      '<button class="icon-button" type="button" data-page="' + (state.page - 1) + '" aria-label="上一页" title="上一页"' +
      (state.page === 1 ? ' disabled' : '') + '>' + icon('chevron-left') + '</button><span>第 ' + state.page + ' / ' + totalPages +
      ' 页</span><button class="icon-button" type="button" data-page="' + (state.page + 1) + '" aria-label="下一页" title="下一页"' +
      (state.page >= totalPages ? ' disabled' : '') + '>' + icon('chevron-right') + '</button>' : '';
  }

  function changed() {
    state.page = 1;
    renderResults();
  }

  function clearAll() {
    Object.assign(state, {query:'', domain:'', risk:'', diy:'', category:''});
    [q, $('domain'), $('risk'), $('diy')].forEach(control => { control.value = ''; });
    changed();
  }

  function renderResources() {
    const sites = state.resource === 'sources';
    $('region-wrap').hidden = !sites;
    document.querySelectorAll('[data-resource]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.resource === state.resource)));
    const rows = sites
      ? Object.values(sources).filter(([, , region]) => !state.region || state.region === region).map(([label,url,region,kind]) => [label,url,region,kind])
      : projects.map(([label,repo,tag,summary]) => [label,'https://github.com/' + repo,tag,summary]);
    $('resource-list').innerHTML = rows.map(([label,url,tag,summary]) =>
      '<div class="resource-row">' + external(url,label,'out') + '<span>' + safe(tag) + '</span><small>' + safe(summary) + '</small></div>').join('');
  }

  function renderDetail(skill) {
    const c = byCategory.get(skill.category);
    $('detail-content').innerHTML = '<div class="detail-meta">' + riskBadge(skill) + '<span>' + safe(c.name) + '</span>' +
      '<div class="meta">' + meta(skill) + '</div></div><h2 id="detail-title">' + safe(skill.title) + '</h2>' +
      (skill.caution ? '<div class="caution">' + icon('shield-alert') + '<span>' + safe(skill.caution) + '</span></div>' : '') +
      '<div class="mode" role="group" aria-label="详情解法模式"><button type="button" data-detail-mode="normal" aria-pressed="' +
      (state.mode === 'normal') + '">' + icon('list-checks') + '正常解法</button><button type="button" data-detail-mode="shortcut" aria-pressed="' +
      (state.mode === 'shortcut') + '">' + icon('zap') + '邪修解法</button></div>' +
      '<ol class="steps">' + steps(skill).map(step => '<li>' + safe(step) + '</li>').join('') + '</ol><h3>查询网站</h3><ul class="detail-links">' +
      skill.sources.map(id => {
        const [label,url,region,kind] = sources[id];
        return '<li>' + external(url,label,'out') + '<small>' + safe(region + ' · ' + kind) + '</small></li>';
      }).join('') + '</ul><div class="terms"><strong>相关关键词</strong><p>' + safe(skill.terms) + '</p></div>';
    dialog.dataset.skill = skill.id;
  }

  function openDetail(id, trigger) {
    const skill = bySkill.get(id);
    if (!skill) return;
    lastTrigger = trigger;
    renderDetail(skill);
    dialog.showModal();
    $('close-detail').focus();
  }

  document.querySelectorAll('[data-icon]').forEach(node => { node.innerHTML = icon(node.dataset.icon); });
  fillOptions('domain','全部领域',Object.entries(domains).map(([id,[name]]) => [id,name]));
  fillOptions('risk','全部风险',Object.entries(risks));
  fillOptions('diy','全部方式',Object.entries(diy));
  fillOptions('region','全部地区',[...new Set(Object.values(sources).map(item => item[2]))].map(region => [region, region]));
  renderDirectory();
  renderResults();
  renderResources();

  q.addEventListener('input', () => {
    state.query = q.value;
    state.category = '';
    changed();
  });
  $('search-form').addEventListener('submit', event => {
    event.preventDefault();
    moveToSkills();
  });
  $('clear-search').addEventListener('click', () => {
    state.query = q.value = '';
    changed();
    q.focus();
  });
  $('top-search').addEventListener('click', () => q.focus());
  $('reset').addEventListener('click', clearAll);
  ['domain','risk','diy'].forEach(key => $(key).addEventListener('change', () => {
    state[key] = $(key).value;
    if (key === 'domain') state.category = '';
    changed();
  }));
  $('region').addEventListener('change', () => {
    state.region = $('region').value;
    renderResources();
  });
  $('close-detail').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    if (lastTrigger?.isConnected) lastTrigger.focus();
    else if (dialog.dataset.skill) document.querySelector('[data-skill="' + dialog.dataset.skill + '"]')?.focus();
  });

  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const {category, skill, mode, query, page, detailMode, resource} = button.dataset;
    if (category) {
      clearAll();
      state.category = category;
      changed();
      moveToSkills();
    } else if (skill) {
      openDetail(skill,button);
    } else if (detailMode) {
      state.mode = detailMode;
      renderResults();
      renderDetail(bySkill.get(dialog.dataset.skill));
      dialog.querySelector('[data-detail-mode="' + detailMode + '"]').focus();
    } else if (mode) {
      state.mode = mode;
      renderResults();
    } else if (query) {
      clearAll();
      state.query = q.value = query;
      changed();
      moveToSkills();
    } else if (page && !button.disabled) {
      state.page = Number(page);
      renderResults();
      $('skills-title').setAttribute('tabindex','-1');
      $('skills-title').focus({preventScroll:true});
      moveToSkills();
    } else if (resource) {
      state.resource = resource;
      renderResources();
    } else if ('clearAll' in button.dataset) {
      clearAll();
      q.focus();
    } else if ('clearCategory' in button.dataset) {
      state.category = '';
      changed();
      $('domain').focus();
    }
  });
})();

