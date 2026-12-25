/* ==========================================================================
   Labwise — catalogue page
   ========================================================================== */

(function () {
    'use strict';

    /* --------------------------------------------------------------------
       Category → brand color + SVG icon map
       Matches the catalogue PDF's color-coded category system.
       -------------------------------------------------------------------- */
    const CATEGORY_META = {
        'Biology Equipment':           { color: '#4eb262', icon: 'biology' },
        'Chemistry Glassware':         { color: '#5fb3b5', icon: 'flask'   },
        'Chemicals & Reagents':        { color: '#ec8b29', icon: 'reagent' },
        'Indicators & Test Papers':    { color: '#f2b134', icon: 'paper'   },
        'Physics Equipment':           { color: '#1e2a5e', icon: 'physics' },
        'Lab Consumables':             { color: '#7e57a9', icon: 'consumable' },
        'Electronics & Test Equipment':{ color: '#e95824', icon: 'electronics' },
        'Specialised Instruments':     { color: '#c9437d', icon: 'instrument' },
        'Microscopes':                 { color: '#1b7bb2', icon: 'microscope' },
        'Biology & Anatomical Models': { color: '#a4523c', icon: 'anatomy' },
        'Laboratory Kits':             { color: '#2f7d6e', icon: 'kit'     },
        'Clamps, Stands & Supports':   { color: '#5a6675', icon: 'clamp'   },
        '3D Printers & STEAM':         { color: '#4b5fc4', icon: 'printer' }
    };
    const DEFAULT_META = { color: '#1b7bb2', icon: 'flask' };

    const ICONS = {
        biology:      '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="20" r="8"/><path d="M32 28v12"/><rect x="24" y="40" width="16" height="10" rx="2"/><path d="M20 56h24"/></svg>',
        flask:        '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M24 8h16v14l10 28a4 4 0 0 1-4 6H22a4 4 0 0 1-4-6l10-28z"/><line x1="24" y1="8" x2="40" y2="8"/><line x1="22" y1="38" x2="42" y2="38"/></svg>',
        reagent:      '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M26 8h12v16l10 22a4 4 0 0 1-4 6H20a4 4 0 0 1-4-6l10-22z"/><circle cx="32" cy="40" r="3"/><circle cx="26" cy="46" r="2"/><circle cx="38" cy="46" r="2"/></svg>',
        paper:        '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="10" width="36" height="44" rx="2"/><line x1="22" y1="22" x2="42" y2="22"/><line x1="22" y1="30" x2="42" y2="30"/><line x1="22" y1="38" x2="36" y2="38"/></svg>',
        physics:      '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="6"/><ellipse cx="32" cy="32" rx="22" ry="10"/><ellipse cx="32" cy="32" rx="22" ry="10" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="22" ry="10" transform="rotate(120 32 32)"/></svg>',
        consumable:   '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M16 18h32v8H16z"/><path d="M18 26v22h28V26"/><line x1="28" y1="34" x2="36" y2="34"/></svg>',
        electronics:  '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="18" width="36" height="28" rx="2"/><circle cx="24" cy="32" r="3"/><circle cx="40" cy="32" r="3"/><path d="M22 18V10h20v8"/><line x1="10" y1="36" x2="14" y2="36"/><line x1="50" y1="36" x2="54" y2="36"/></svg>',
        instrument:   '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="12" y="14" width="40" height="36" rx="3"/><rect x="20" y="22" width="24" height="14" rx="1"/><circle cx="24" cy="44" r="2"/><circle cx="32" cy="44" r="2"/><circle cx="40" cy="44" r="2"/></svg>',
        microscope:   '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M38 8l8 6-14 20-8-6z"/><path d="M28 28c-8 4-12 12-12 20"/><path d="M32 48h16"/><path d="M18 56h28"/><path d="M24 48v8"/></svg>',
        anatomy:      '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="14" r="7"/><path d="M20 28a12 12 0 0 1 24 0v12H20z"/><path d="M24 40v16M40 40v16"/><path d="M20 30l-6 10M44 30l6 10"/></svg>',
        kit:          '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="22" width="44" height="30" rx="3"/><path d="M24 22v-6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6"/><line x1="10" y1="36" x2="54" y2="36"/><rect x="28" y="32" width="8" height="8" rx="1"/></svg>',
        clamp:        '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M16 56h24"/><path d="M28 56V14"/><path d="M28 24h10"/><path d="M38 18l10 6-10 6"/><circle cx="28" cy="24" r="3"/></svg>',
        printer:      '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="12" y="10" width="40" height="40" rx="2"/><path d="M20 20h24"/><path d="M32 20v8"/><rect x="26" y="34" width="12" height="10" rx="1"/><path d="M18 56h28"/></svg>'
    };

    /* --------------------------------------------------------------------
       Demand log
       Searches, special requests, items added and quotes sent are posted to
       a Google Sheet so we can see what customers look for. Paste the Apps
       Script web-app URL here (see tools/demand-log.gs); empty = logging off.
       -------------------------------------------------------------------- */
    const DEMAND_ENDPOINT = '';

    const PAGE_SIZE = 48;
    const RANGE_DATA_URL = 'data/range-order.js';

    /* --------------------------------------------------------------------
       State
       -------------------------------------------------------------------- */
    const state = {
        items: [],             // every catalogue item (single products + products with sizes)
        baseCategories: [],    // categories of data/products.json (footer)
        categories: [],        // all categories, A → Z
        rangeLoaded: false,
        variants: new Map(),   // size code → { product, row }
        inStock: new Set(window.LABWISE_IN_STOCK || []),
        credits: window.LABWISE_IMAGE_CREDITS || {},   // sku → photo credit (free-licence photos)
        activeCategory: 'all',
        searchTerm: '',
        sort: 'name-asc',
        limit: PAGE_SIZE,
        stockOnly: false,
        showAllRange: false,
        cart: new Map()        // sku → { product, qty }
    };

    const STORAGE_KEY = 'labwise.quote.cart.v1';

    /* --------------------------------------------------------------------
       DOM
       -------------------------------------------------------------------- */
    const $ = sel => document.querySelector(sel);
    const grid           = $('#productGrid');
    const moreBtn        = $('#moreBtn');
    const notice         = $('#searchNotice');
    const categoryList   = $('#categoryList');
    const categorySelect = $('#categorySelect');
    const sortSelect     = $('#sortSelect');
    const searchInput    = $('#searchInput');
    const searchClear    = $('#searchClear');
    const resultMeta     = $('#resultMeta');
    const emptyState     = $('#emptyState');
    const clearFilters   = $('#clearFilters');
    const totalCountEl   = $('#totalCount');
    const catCountEl     = $('#catCount');
    const footerCategoriesEl = $('#footerCategories');

    const listPanel      = $('#your-list');
    const listBody       = $('#listBody');
    const listCountEl    = $('#listCount');
    const listBar        = $('#listBar');
    const listBarCount   = $('#listBarCount');
    const listBackdrop   = $('#listBackdrop');
    const listNote       = $('#listNote');
    const btnSend        = $('#quoteSend');
    const btnClearQuote  = $('#quoteClear');
    const stockOnlyEl    = $('#stockOnly');

    const dialog         = $('#variantDialog');
    const dialogBody     = $('#variantBody');

    /* --------------------------------------------------------------------
       Helpers
       -------------------------------------------------------------------- */
    const meta = name => CATEGORY_META[name] || DEFAULT_META;
    const escapeHtml = s => String(s).replace(/[&<>"']/g, m => ({
        '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    }[m]));
    const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const fmt = n => n.toLocaleString('en-GB');
    const terms = q => norm(q).split(/[\s,]+/).filter(Boolean);
    // "beakers" should still find "beaker"
    const stem = t => (t.length > 3 && t.endsWith('s')) ? t.slice(0, -1) : t;
    const matchesAll = (hay, ts) => ts.every(t => hay.includes(t) || hay.includes(stem(t)));

    const PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';

    const hasStockList = () => state.inStock.size > 0;
    const isInStock = p => state.inStock.has(p.sku) || (!!p.variants && p.variants.some(v => state.inStock.has(v[0])));
    const sizeInStock = (p, row) => state.inStock.has(row[0]) || state.inStock.has(p.sku);

    /* --------------------------------------------------------------------
       Demand logging (fire-and-forget; never blocks the page)
       -------------------------------------------------------------------- */
    const loggedSearches = new Set();
    let demandTimer;
    function logDemand (type, data) {
        if (!DEMAND_ENDPOINT) return;
        const payload = JSON.stringify(Object.assign({ type, page: location.pathname, at: new Date().toISOString() }, data));
        try {
            if (navigator.sendBeacon) navigator.sendBeacon(DEMAND_ENDPOINT, payload);
            else fetch(DEMAND_ENDPOINT, { method: 'POST', mode: 'no-cors', body: payload, keepalive: true });
        } catch (_) { /* ignore */ }
    }
    function scheduleSearchLog (term, results, inStock) {
        clearTimeout(demandTimer);
        const key = norm(term).trim();
        if (key.length < 3 || loggedSearches.has(key) || !state.rangeLoaded) return;
        demandTimer = setTimeout(() => {
            loggedSearches.add(key);
            logDemand('search', { term: term.trim(), results, inStock: hasStockList() ? inStock : '' });
        }, 1500);
    }

    /* --------------------------------------------------------------------
       Cart persistence
       Lines keep a snapshot of name/category/unit so sizes and special
       requests restore before the full range has loaded.
       -------------------------------------------------------------------- */
    function loadCart () {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return;
            const entries = JSON.parse(raw);
            entries.forEach(e => {
                const p = state.items.find(x => x.sku === e.sku && !x.variants);
                if (p) state.cart.set(e.sku, { product: p, qty: e.qty });
                else if (e.name) state.cart.set(e.sku, { product: {
                    sku: e.sku, name: e.name, category: e.category, unit: e.unit || 'each', custom: !!e.custom
                }, qty: e.qty });
            });
        } catch (_) { /* ignore */ }
    }
    function saveCart () {
        const entries = [...state.cart.values()].map(({ product, qty }) => ({
            sku: product.sku, qty, name: product.name, category: product.category,
            unit: product.unit, custom: !!product.custom
        }));
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(entries)); } catch (_) {}
        window.dispatchEvent(new Event('labwise:list'));
    }

    /* --------------------------------------------------------------------
       Init: data/products.js first (works on file://), then the larger
       range with sizes in the background so the page shows quickly.
       -------------------------------------------------------------------- */
    function bootstrap (data) {
        state.baseCategories = data.categories || [];
        state.items = (data.products || []).map(p => Object.assign(p, {
            _hay: norm([p.name, p.sku, p.description, p.spec, p.category, ...(p.tags || [])].join(' ')),
            _title: norm(p.name),
            _named: norm([p.name, ...(p.tags || [])].join(' '))
        }));
        loadCart();
        // catalogue.html?q=beaker&cat=Microscopes — lets other pages link straight to a search
        const params = new URLSearchParams(location.search);
        if (params.get('q')) {
            state.searchTerm = params.get('q');
            searchInput.value = state.searchTerm;
            searchClear.hidden = false;
        }
        if (params.get('cat')) state.activeCategory = params.get('cat');
        refreshCategories();
        renderFooterCategories();
        renderAll();
        renderCart();
        loadRange();
    }

    function loadRange () {
        const ready = () => {
            const data = window.LABWISE_ORDER_RANGE;
            if (!data || state.rangeLoaded) return;
            data.categories.forEach(c => { CATEGORY_META[c.name] = { color: c.color, icon: 'flask' }; });
            data.products.forEach(p => {
                p._title = norm([p.name, p.brand].join(' '));
                p._named = norm(p.name);
                p._hay = norm([p.name, p.sku, p.brand, p.category, p.sub, p.description, p.features.join(' '),
                    p.specs.map(r => r.join(' ')).join(' '), p.columns.join(' '),
                    p.variants.map(v => v.join(' ')).join(' ')].join(' '));
                p.variants.forEach(row => state.variants.set(row[0], { product: p, row }));
                state.items.push(p);
            });
            state.rangeLoaded = true;
            refreshCategories();
            renderCredits();
            renderAll();
        };
        if (window.LABWISE_ORDER_RANGE) return ready();
        const s = document.createElement('script');
        s.src = RANGE_DATA_URL;
        s.async = true;
        s.onload = ready;
        document.body.appendChild(s);
    }

    if (window.LABWISE_PRODUCTS) {
        bootstrap(window.LABWISE_PRODUCTS);
    } else {
        fetch('data/products.json')
            .then(r => {
                if (!r.ok) throw new Error('Could not load catalogue (' + r.status + ')');
                return r.json();
            })
            .then(bootstrap)
            .catch(err => {
                grid.innerHTML = `<div class="cat-loading" style="color:#a31515">
                    <strong>Could not load catalogue.</strong><br>
                    ${escapeHtml(err.message)}<br><br>
                    <small>Make sure <code>data/products.js</code> is loaded before <code>catalogue.js</code>, or serve the site over HTTP.</small>
                </div>`;
            });
    }

    function renderCredits () {
        const section = $('#photoCredits');
        if (!section) return;
        const names = new Map(state.items.map(p => [p.sku, p.name]));
        const rows = Object.entries(state.credits).filter(([sku]) => names.has(sku));
        section.hidden = !rows.length;
        $('#photoCreditList').innerHTML = rows
            .sort((a, b) => names.get(a[0]).localeCompare(names.get(b[0])))
            .map(([sku, c]) => `<li><strong>${escapeHtml(names.get(sku))}</strong>: ${escapeHtml(c.replace(/^Photo:\s*/, ''))}</li>`).join('');
    }

    function refreshCategories () {
        state.categories = [...new Set(state.items.map(p => p.category))].sort((a, b) => a.localeCompare(b));
        if (totalCountEl && state.rangeLoaded) totalCountEl.textContent = fmt(state.items.length);
        if (catCountEl) catCountEl.textContent = state.categories.length;
    }

    /* --------------------------------------------------------------------
       Filter + sort
       -------------------------------------------------------------------- */
    function searchMatches () {
        const ts = terms(state.searchTerm);
        const list = ts.length ? state.items.filter(p => matchesAll(p._hay, ts)) : state.items;
        return { ts, list };
    }

    function getVisible () {
        const { ts, list } = searchMatches();
        const cat = state.activeCategory;
        let visible = cat === 'all' ? list.slice() : list.filter(p => p.category === cat);
        if (state.stockOnly && hasStockList()) visible = visible.filter(isInStock);
        const byName = (a, b) => a.name.localeCompare(b.name);
        // titles containing every search word first, then items in stock
        const rank = p => (ts.length && matchesAll(p._title, ts) ? 0 : 2) + (hasStockList() && isInStock(p) ? 0 : 1);
        switch (state.sort) {
            case 'name-desc': visible.sort((a, b) => rank(a) - rank(b) || b.name.localeCompare(a.name)); break;
            case 'category':  visible.sort((a, b) => rank(a) - rank(b) || a.category.localeCompare(b.category) || byName(a, b)); break;
            default:          visible.sort((a, b) => rank(a) - rank(b) || byName(a, b));
        }
        return { ts, matched: list, visible };
    }

    /* In-stock items worth suggesting when a search finds nothing in stock */
    function relatedInStock (ts) {
        const words = ts.filter(t => t.length >= 3 && !/^\d/.test(t)).map(stem);
        if (!words.length) return [];
        return state.items
            .filter(isInStock)
            .map(p => [words.filter(w => p._named.includes(w)).length, p])
            .filter(([s]) => s > 0)
            .sort((a, b) => b[0] - a[0] || a[1].name.localeCompare(b[1].name))
            .slice(0, 4)
            .map(([, p]) => p);
    }

    /* --------------------------------------------------------------------
       Render
       -------------------------------------------------------------------- */
    function renderAll () {
        const v = getVisible();
        renderCategories(v.matched);
        renderProducts(v);
    }

    function renderCategories (matched) {
        const counts = new Map();
        matched.forEach(p => counts.set(p.category, (counts.get(p.category) || 0) + 1));
        const base = new Set(state.baseCategories);
        const school = state.baseCategories.filter(c => state.categories.includes(c));
        // laboratory range: biggest first, top 8 unless "show all"
        const lab = state.categories.filter(c => !base.has(c))
            .sort((a, b) => (counts.get(b) || 0) - (counts.get(a) || 0) || a.localeCompare(b));
        const active = state.activeCategory;
        const labShown = state.showAllRange || lab.indexOf(active) >= 8 ? lab : lab.slice(0, 8);

        const row = (key, label, n) => `<li><button class="lwc-cat${active === key ? ' active' : ''}${n ? '' : ' is-empty'}" data-cat="${escapeHtml(key)}">
                <span>${escapeHtml(label)}</span><span class="lwc-cat-n">${fmt(n)}</span></button></li>`;
        let html = `<h2 class="lwc-side-title">School science</h2><ul class="lwc-cats">
            ${row('all', 'All items', matched.length)}
            ${school.map(c => row(c, c, counts.get(c) || 0)).join('')}</ul>`;
        if (lab.length) {
            html += `<h2 class="lwc-side-title lwc-side-title--2">Laboratory range</h2><ul class="lwc-cats">
                ${labShown.map(c => row(c, c, counts.get(c) || 0)).join('')}</ul>`;
            if (lab.length > 8) html += `<button class="lwc-showall" data-showall>${labShown.length < lab.length ? `Show all ${lab.length} →` : 'Show fewer'}</button>`;
        } else if (!state.rangeLoaded) {
            html += `<h2 class="lwc-side-title lwc-side-title--2">Laboratory range</h2><p class="lwc-side-loading">Loading…</p>`;
        }
        categoryList.innerHTML = html;

        const opts = [['all', 'All items', matched.length]].concat(school.concat(lab).map(c => [c, c, counts.get(c) || 0]));
        categorySelect.innerHTML = opts.map(([key, label, n]) =>
            `<option value="${escapeHtml(key)}"${active === key ? ' selected' : ''}>${escapeHtml(label)} (${fmt(n)})</option>`
        ).join('');
    }

    /* Bring the top of the results into view, just below the sticky bars,
       but only when the visitor has scrolled past it. */
    function scrollToResults () {
        const top = $('.lwc-main').getBoundingClientRect().top + window.pageYOffset - 16;
        if (window.pageYOffset > top) window.scrollTo({ top, behavior: 'smooth' });
    }

    function setCategory (cat) {
        state.activeCategory = cat;
        state.limit = PAGE_SIZE;
        renderAll();
    }
    categoryList.addEventListener('click', e => {
        if (e.target.closest('[data-showall]')) { state.showAllRange = !state.showAllRange; renderAll(); return; }
        const b = e.target.closest('[data-cat]');
        if (!b) return;
        setCategory(b.dataset.cat);
        scrollToResults();
    });
    categorySelect.addEventListener('change', e => setCategory(e.target.value));

    function renderProducts ({ ts, visible }) {
        const term = state.searchTerm.trim();
        const searching = ts.length > 0;

        const bits = [`<strong>${fmt(visible.length)}</strong> item${visible.length === 1 ? '' : 's'}`];
        bits.push(state.activeCategory !== 'all' ? `in <strong>${escapeHtml(state.activeCategory)}</strong>` : (searching ? '' : 'in all categories'));
        if (state.stockOnly && hasStockList()) bits.push('in stock');
        if (searching) bits.push(`matching <strong>“${escapeHtml(term)}”</strong>`);
        if (!state.rangeLoaded) bits.push('<span class="cat-meta-loading">loading the full range…</span>');
        resultMeta.innerHTML = bits.filter(Boolean).join(' ');

        renderNotice(searching, ts, term, visible);
        if (searching) scheduleSearchLog(term, visible.length, visible.filter(isInStock).length);

        grid.innerHTML = visible.slice(0, state.limit).map(cardHTML).join('');
        grid.hidden = !visible.length;
        moreBtn.hidden = visible.length <= state.limit;
        moreBtn.textContent = `Show more items (${fmt(visible.length - state.limit)} more)`;
        emptyState.hidden = visible.length > 0 || searching || !state.rangeLoaded;

        wireImages(grid);
        wireImages(notice);
    }

    /* Alert when a search finds nothing in stock (only once a stock list
       exists), or nothing at all. */
    function renderNotice (searching, ts, term, visible) {
        const noneInStock = hasStockList() && visible.length > 0 && !visible.some(isInStock);
        const nothing = visible.length === 0 && state.rangeLoaded;
        if (!searching || !(noneInStock || nothing)) {
            notice.hidden = true;
            notice.innerHTML = '';
            return;
        }
        const related = hasStockList() ? relatedInStock(ts) : [];
        let html;
        if (noneInStock) {
            html = `
                <div class="cat-notice-head">
                    <span class="cat-notice-icon" aria-hidden="true">!</span>
                    <div>
                        <h3>“${escapeHtml(term)}” isn't in stock right now</h3>
                        <p>We can order it in for you: add it to your quote and we'll confirm price and lead time.${related.length ? ' Need something sooner? Here is what we have on the shelf today:' : ''}</p>
                    </div>
                </div>`;
        } else {
            html = `
                <div class="cat-notice-head">
                    <span class="cat-notice-icon" aria-hidden="true">?</span>
                    <div>
                        <h3>We couldn't find “${escapeHtml(term)}”</h3>
                        <p>It's not in our catalogue under that name, but we can still source it. Add it to your quote as a special request and we'll come back with availability and pricing.${related.length ? ' Related items we have in stock:' : ''}</p>
                    </div>
                </div>`;
        }
        if (related.length) {
            html += `<div class="cat-notice-label"><span class="avail-dot avail-dot--stock"></span>In stock now</div>
                     <div class="lwc-grid lwc-grid--related">${related.map(cardHTML).join('')}</div>`;
        }
        html += `<div class="cat-notice-actions"><button class="btn-ghost cat-notice-request" data-request="${escapeHtml(term)}">Add “${escapeHtml(term)}” to my quote as a special request</button></div>`;
        notice.innerHTML = html;
        notice.hidden = false;
    }

    function wireImages (root) {
        root.querySelectorAll('img.product-img-real:not([data-wired])').forEach(img => {
            img.dataset.wired = '1';
            img.addEventListener('error', () => {
                const card = img.closest('.product-image');
                if (!card) return;
                img.remove();
                const cat = card.dataset.icon;
                card.insertAdjacentHTML('beforeend',
                    `<div class="product-placeholder">${ICONS[cat] || ICONS.flask}</div>`);
            });
        });
    }

    function imageHTML (p, m) {
        const credit = state.credits[p.sku];
        return p.imageUrl
            ? `<img class="product-img-real" src=".${escapeHtml(p.imageUrl)}" alt=""${credit ? ` title="${escapeHtml(credit)}"` : ''} loading="lazy">`
            : `<div class="product-placeholder">${ICONS[m.icon] || ICONS.flask}</div>`;
    }

    function specLine (p) {
        const UNIT_RE = /\s(ml|l|µl|μl|mm|cm|m|g|kg|mg)$/i;
        if (!p.variants) return p.spec || '';
        const n = p.variants.length;
        if (n < 2) return p.sub ? p.sub.split('/').pop() : '';
        const bits = [];
        const unit = (p.columns[0] || '').match(UNIT_RE);
        if (unit) {
            const nums = p.variants.map(v => parseFloat(String(v[1]).replace(',', '.'))).filter(x => !isNaN(x));
            if (nums.length) {
                const lo = Math.min(...nums), hi = Math.max(...nums);
                bits.push(`${fmt(lo)}${hi > lo ? '–' + fmt(hi) : ''} ${unit[1]}`);
            }
        }
        bits.push(`${n} sizes`);
        return bits.join(' · ');
    }
    function listQty (p) {
        return p.variants
            ? p.variants.reduce((a, v) => a + (state.cart.has(v[0]) ? state.cart.get(v[0]).qty : 0), 0)
            : (state.cart.has(p.sku) ? state.cart.get(p.sku).qty : 0);
    }

    function cardHTML (p) {
        const m = meta(p.category);
        const sized = !!p.variants;
        const n = sized ? p.variants.length : 0;
        const qty = listQty(p);
        const stock = hasStockList() && isInStock(p);
        const open = sized ? ` data-open="${escapeHtml(p.sku)}"` : '';
        const name = escapeHtml(p.name);

        let action;
        if (!sized && qty) action = `<div class="lwc-step" data-step="${escapeHtml(p.sku)}">
                <button type="button" data-dec aria-label="One less">−</button><span>${qty} in your list</span><button type="button" data-inc aria-label="One more">+</button></div>`;
        else if (!sized) action = `<button class="lwc-add" data-sku="${escapeHtml(p.sku)}" aria-label="Add ${name} to your list">Add to list</button>`;
        else if (n === 1 && qty) action = `<div class="lwc-step" data-step="${escapeHtml(p.variants[0][0])}">
                <button type="button" data-dec aria-label="One less">−</button><span>${qty} in your list</span><button type="button" data-inc aria-label="One more">+</button></div>`;
        else if (n === 1) action = `<button class="lwc-add" data-variant="${escapeHtml(p.variants[0][0])}">Add to list</button>`;
        else if (n > 1) action = `<button class="lwc-add${qty ? ' lwc-add--in' : ''}"${open}>${qty ? `${qty} in your list · change` : 'Choose size'}</button>`;
        else action = `<button class="lwc-add"${open}>Details</button>`;

        const spec = specLine(p);
        return `
            <article class="lwc-card${qty ? ' in-list' : ''}" data-sku="${escapeHtml(p.sku)}">
                <div class="lwc-card-img product-image" data-icon="${m.icon}"${open}>
                    ${imageHTML(p, m)}
                    ${stock ? '<span class="lwc-badge">In stock</span>' : ''}
                </div>
                <div class="lwc-card-body">
                    <div class="lwc-card-top"><span>${escapeHtml(p.category)}</span><span class="lwc-sku">${escapeHtml(p.sku)}</span></div>
                    <h3 class="lwc-card-name">${sized ? `<button class="product-name-btn"${open}>${name}</button>` : name}</h3>
                    ${p.brand ? `<p class="lwc-brand">${escapeHtml(p.brand)}</p>` : ''}
                    ${spec ? `<p class="lwc-spec">${escapeHtml(spec)}</p>` : ''}
                    <p class="lwc-price">Price on request${!sized && p.unit && p.unit !== 'each' ? ' · per ' + escapeHtml(p.unit) : ''}</p>
                    ${action}
                </div>
            </article>
        `;
    }

    /* --------------------------------------------------------------------
       Product dialog (details + size picker) for items with sizes
       -------------------------------------------------------------------- */
    function variantLabel (p, row) {
        return p.columns.map((c, j) => [c, row[j + 1]])
            .filter(([c, v]) => v && c !== 'PK')
            .map(([c, v]) => `${c} ${v}`).join(', ');
    }
    function variantUnit (p, row) {
        const k = p.columns.indexOf('PK');
        const pk = k >= 0 ? row[k + 1] : '';
        return pk && pk !== '1' ? `pack of ${pk}` : 'each';
    }

    function openProduct (sku) {
        const p = state.items.find(x => x.sku === sku && x.variants);
        if (!p) return;
        dialog.style.setProperty('--cat', meta(p.category).color);
        $('#variantEyebrow').textContent = `${p.category}${p.sub ? ' · ' + p.sub : ''} · ${p.sku}`;
        $('#variantTitle').textContent = p.name;
        renderDialogBody(p);
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else dialog.setAttribute('open', '');
        dialogBody.scrollTop = 0;
    }

    function renderDialogBody (p) {
        const m = meta(p.category);
        const cols = p.columns.length ? p.columns : (p.variants.some(v => v.length > 1) ? ['Description'] : []);
        const head = cols.map(c => `<th>${escapeHtml(c === 'PK' ? 'Pack qty' : c)}</th>`).join('');
        const showStock = hasStockList();
        const rows = p.variants.map(row => {
            const added = state.cart.has(row[0]);
            return `<tr>
                ${cols.map((c, j) => `<td>${escapeHtml(row[j + 1] || '')}</td>`).join('')}
                <td class="variant-code">${escapeHtml(row[0])}${showStock && sizeInStock(p, row) ? ' <span class="avail-pill avail-pill--stock">In stock</span>' : ''}</td>
                <td class="variant-act"><button class="product-add${added ? ' added' : ''}" data-variant="${escapeHtml(row[0])}">${added ? 'Added' : 'Add'}</button></td>
            </tr>`;
        }).join('');
        dialogBody.innerHTML = `
            <div class="variant-top">
                <div>
                    <div class="variant-img product-image" data-icon="${m.icon}">${imageHTML(p, m)}</div>
                    ${state.credits[p.sku] ? `<p class="variant-credit">${escapeHtml(state.credits[p.sku])}</p>` : ''}
                </div>
                <div class="variant-info">
                    <p class="variant-avail">Price on request, confirmed on your quotation.</p>
                    ${p.brand ? `<p><strong>Brand:</strong> ${escapeHtml(p.brand)}</p>` : ''}
                    ${p.description ? `<p>${escapeHtml(p.description)}</p>` : ''}
                    ${p.features.length ? `<ul class="variant-features">${p.features.map(f => `<li>${escapeHtml(f)}</li>`).join('')}</ul>` : ''}
                    ${p.specs.length ? `<table class="variant-specs">${p.specs.map(r => `<tr><td>${escapeHtml(r[0])}</td><td>${escapeHtml(r[1])}</td></tr>`).join('')}</table>` : ''}
                </div>
            </div>
            ${p.variants.length ? `
            <h4 class="variant-sub">${p.variants.length > 1 ? `Choose a size / type (${p.variants.length})` : 'Order code'}</h4>
            <div class="variant-table-wrap">
                <table class="variant-table">
                    <thead><tr>${head}<th>Code</th><th></th></tr></thead>
                    <tbody>${rows}</tbody>
                </table>
            </div>` : `<p class="variant-note">Ask us for the options available for this item.</p>`}
        `;
        wireImages(dialogBody);
    }

    function closeDialog () {
        if (typeof dialog.close === 'function') dialog.close();
        else dialog.removeAttribute('open');
    }
    $('#variantClose').addEventListener('click', closeDialog);
    dialog.addEventListener('click', e => {
        if (e.target === dialog) { closeDialog(); return; }
        const b = e.target.closest('[data-variant]');
        if (b) addToCart(b.dataset.variant, { inDialog: true });
    });

    /* Card clicks (delegated so re-renders don't need re-wiring) */
    function onGridClick (e) {
        const step = e.target.closest('[data-step]');
        if (step) {
            const sku = step.dataset.step;
            const entry = state.cart.get(sku);
            if (e.target.closest('[data-inc]')) return addToCart(sku);
            if (e.target.closest('[data-dec]') && entry) return entry.qty > 1 ? setQty(sku, entry.qty - 1) : removeFromCart(sku);
            return;
        }
        const add = e.target.closest('button[data-sku]');
        if (add) return addToCart(add.dataset.sku);
        const v = e.target.closest('[data-variant]');
        if (v) return addToCart(v.dataset.variant);
        const open = e.target.closest('[data-open]');
        if (open) return openProduct(open.dataset.open);
        const req = e.target.closest('[data-request]');
        if (req) return addSpecialRequest(req.dataset.request);
    }
    grid.addEventListener('click', onGridClick);
    notice.addEventListener('click', onGridClick);
    moreBtn.addEventListener('click', () => { state.limit += PAGE_SIZE; renderAll(); });

    /* --------------------------------------------------------------------
       Cart actions
       -------------------------------------------------------------------- */
    function lookup (sku) {
        const single = state.items.find(p => p.sku === sku && !p.variants);
        if (single) return single;
        const v = state.variants.get(sku);
        if (!v) return null;
        const label = variantLabel(v.product, v.row);
        return {
            sku,
            name: label ? `${v.product.name} (${label})` : v.product.name,
            category: v.product.category,
            unit: variantUnit(v.product, v.row)
        };
    }
    function addToCart (sku, opts) {
        const existing = state.cart.get(sku);
        if (existing) {
            existing.qty += 1;
        } else {
            const product = lookup(sku);
            if (!product) return;
            state.cart.set(sku, { product, qty: 1 });
            logDemand('add', { sku, name: product.name });
        }
        saveCart();
        renderAll();
        renderCart();
        if (opts && opts.inDialog) {
            const v = state.variants.get(sku);
            if (v) renderDialogBody(v.product);
        }
        pulseList();
    }
    function addSpecialRequest (term) {
        const sku = 'REQUEST:' + norm(term).replace(/\s+/g, '-').slice(0, 40);
        if (!state.cart.has(sku)) {
            state.cart.set(sku, { product: { sku, name: `Special request: ${term}`, category: 'Special request', unit: 'each', custom: true }, qty: 1 });
            logDemand('request', { term });
        }
        saveCart();
        renderCart();
        pulseList();
    }
    function setQty (sku, qty) {
        const entry = state.cart.get(sku);
        if (!entry) return;
        const n = Math.max(1, Math.floor(qty) || 1);
        entry.qty = n;
        saveCart();
        renderAll();
        renderCart();
    }
    function removeFromCart (sku) {
        state.cart.delete(sku);
        saveCart();
        renderAll();
        renderCart();
    }
    function clearCart () {
        state.cart.clear();
        saveCart();
        renderAll();
        renderCart();
    }

    /* --------------------------------------------------------------------
       Render — footer category list
       -------------------------------------------------------------------- */
    function renderFooterCategories () {
        if (!footerCategoriesEl) return;
        footerCategoriesEl.innerHTML = state.baseCategories.map(name =>
            `<li><a href="#" data-cat="${escapeHtml(name)}">${escapeHtml(name)}</a></li>`
        ).join('');
        footerCategoriesEl.querySelectorAll('a[data-cat]').forEach(a => {
            a.addEventListener('click', e => {
                e.preventDefault();
                setCategory(a.dataset.cat);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });
    }

    /* --------------------------------------------------------------------
       Render — your list (beside the products; a sheet on phones)
       -------------------------------------------------------------------- */
    function itemsLabel (n) { return n === 1 ? '1 item' : `${fmt(n)} items`; }
    function lineImage (sku) {
        const p = state.items.find(x => x.sku === sku && !x.variants) || (state.variants.get(sku) || {}).product;
        return p && p.imageUrl ? `<img src=".${escapeHtml(p.imageUrl)}" alt="" loading="lazy" onerror="this.remove()">` : '';
    }
    function renderCart () {
        const items = [...state.cart.values()];
        const n = items.length;   // lines, same number as the menu's "Your list" count
        listCountEl.textContent = itemsLabel(n);
        listBarCount.textContent = itemsLabel(n);
        listBar.hidden = n === 0;
        btnClearQuote.hidden = n === 0;

        if (!n) {
            listBody.innerHTML = `<div class="lwc-list-empty">
                <p><strong>Your list is empty.</strong></p>
                <p>Add items from the catalogue and send them to us as one quote request. Nothing to pay online.</p></div>`;
            return;
        }
        listBody.innerHTML = items.map(({ product, qty }) => `
            <div class="lwc-line" data-sku="${escapeHtml(product.sku)}">
                <div class="lwc-line-img">${product.custom ? '' : lineImage(product.sku)}</div>
                <div class="lwc-line-text">
                    <div class="lwc-line-name">${escapeHtml(product.name)}</div>
                    <div class="lwc-line-sku">${product.custom ? 'Special request' : escapeHtml(product.sku)}${product.unit && product.unit !== 'each' ? ' · ' + escapeHtml(product.unit) : ''}</div>
                    <button type="button" class="lwc-line-remove" data-act="remove">Remove</button>
                </div>
                <label class="lwc-line-qty"><span class="visually-hidden">Quantity</span>×<input type="number" min="1" value="${qty}" data-act="qty"></label>
            </div>`).join('');
    }
    listBody.addEventListener('click', e => {
        const b = e.target.closest('[data-act="remove"]');
        if (b) removeFromCart(b.closest('[data-sku]').dataset.sku);
    });
    listBody.addEventListener('change', e => {
        if (e.target.dataset.act === 'qty') setQty(e.target.closest('[data-sku]').dataset.sku, +e.target.value);
    });

    function pulseList () {
        listPanel.classList.remove('pulse');
        void listPanel.offsetWidth;
        listPanel.classList.add('pulse');
        if (getComputedStyle(listBar).display !== 'none') {
            listBar.classList.remove('pulse');
            void listBar.offsetWidth;
            listBar.classList.add('pulse');
        }
    }

    /* Phones and tablets: the list opens as a sheet from the bottom bar */
    const isSheet = () => getComputedStyle(listPanel).position === 'fixed';
    function openList () {
        closeDialog();
        if (!isSheet()) {
            listPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
        }
        listPanel.classList.add('open');
        listBackdrop.hidden = false;
        document.body.style.overflow = 'hidden';
    }
    function closeList () {
        listPanel.classList.remove('open');
        listBackdrop.hidden = true;
        document.body.style.overflow = '';
    }
    window.LabwiseOpenList = openList;   // used by the menu's "Your list" button (script.js)
    listBar.addEventListener('click', openList);
    $('#listClose').addEventListener('click', closeList);
    listBackdrop.addEventListener('click', closeList);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeList(); });
    if (location.hash === '#your-list') setTimeout(openList, 300);

    btnClearQuote.addEventListener('click', () => {
        if (state.cart.size === 0) return;
        if (confirm('Remove all items from your list?')) clearCart();
    });

    /* --------------------------------------------------------------------
       Send quote — open mailto with structured body
       -------------------------------------------------------------------- */
    function quoteText () {
        const items = [...state.cart.values()];
        const note = listNote.value.trim();
        const lines = items.map(({ product, qty }) => product.custom
            ? `• ${product.name}\n  Qty: ${qty}  ·  not in the catalogue, please source`
            : `• ${product.name}\n  Code: ${product.sku}  ·  Qty: ${qty} × ${product.unit || 'each'}`);
        if (note) lines.push(`• Not in the catalogue: ${note}`);
        return { items, note, lines };
    }

    btnSend.addEventListener('click', () => {
        const { items, note, lines } = quoteText();
        if (!items.length && !note) { listNote.focus(); return; }
        logDemand('quote', { items: items.map(({ product, qty }) => `${product.sku} x${qty}`).join(', '), note });

        const body = `Hello Labwise,

Please send me a quotation for the following items:

${lines.join('\n\n')}

Please confirm pricing, availability and lead time.

Delivery to: [please fill in]
Required by: [optional]
Institution / Name: [please fill in]
Phone: [please fill in]

— Sent from labwise-namibia.com/catalogue.html`;

        const subject = `Quote request — ${itemsLabel(items.length)} from the catalogue`;
        window.location.href = `mailto:sales@labwise-namibia.com?cc=labwisetradingcc@gmail.com&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });

    $('#quoteWhatsApp').addEventListener('click', e => {
        e.preventDefault();
        const { items, note, lines } = quoteText();
        const text = items.length || note
            ? `Hello Labwise, please send me a quotation for:\n\n${lines.join('\n')}`
            : 'Hello Labwise, I would like a quotation.';
        window.open(`https://wa.me/264814401522?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    });

    /* Popular searches + in-stock filter */
    document.querySelectorAll('[data-pop-q],[data-pop-cat]').forEach(b => b.addEventListener('click', () => {
        if (b.dataset.popCat) {
            searchInput.value = '';
            state.searchTerm = '';
            searchClear.hidden = true;
            state.activeCategory = b.dataset.popCat;
        } else {
            searchInput.value = b.dataset.popQ;
            state.searchTerm = b.dataset.popQ;
            searchClear.hidden = false;
            state.activeCategory = 'all';
        }
        state.limit = PAGE_SIZE;
        renderAll();
        scrollToResults();
    }));
    if (hasStockList()) $('#stockToggle').hidden = false;
    if (window.matchMedia('(max-width: 560px)').matches) searchInput.placeholder = 'Search, e.g. beaker 250';
    stockOnlyEl.addEventListener('change', () => { state.stockOnly = stockOnlyEl.checked; state.limit = PAGE_SIZE; renderAll(); });

    /* --------------------------------------------------------------------
       Search + sort wire
       -------------------------------------------------------------------- */
    let searchTimer;
    searchInput.addEventListener('input', e => {
        state.searchTerm = e.target.value;
        searchClear.hidden = !state.searchTerm;
        state.limit = PAGE_SIZE;
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => { renderAll(); scrollToResults(); }, 150);
    });
    function runSearch () {
        state.searchTerm = searchInput.value;
        state.limit = PAGE_SIZE;
        clearTimeout(searchTimer);
        renderAll();
        scrollToResults();
    }
    searchInput.addEventListener('keydown', e => { if (e.key === 'Enter') runSearch(); });
    $('#searchBtn').addEventListener('click', runSearch);
    searchClear.addEventListener('click', () => {
        searchInput.value = '';
        state.searchTerm = '';
        searchClear.hidden = true;
        state.limit = PAGE_SIZE;
        renderAll();
        searchInput.focus();
    });
    sortSelect.addEventListener('change', e => {
        state.sort = e.target.value;
        renderAll();
    });
    clearFilters.addEventListener('click', () => {
        state.searchTerm = '';
        state.activeCategory = 'all';
        searchInput.value = '';
        searchClear.hidden = true;
        state.limit = PAGE_SIZE;
        renderAll();
    });

})();
