/* OnTrip — JavaScript chung, trang chủ, danh sách tour và chi tiết tour. */

const ONTRIP_DESTINATIONS = [
    { id: 1, name: 'Hà Nội', region: 'north', aliases: ['ha noi', 'hanoi'] },
    { id: 2, name: 'Hà Giang', region: 'north', aliases: ['ha giang', 'hagiang'] },
    { id: 3, name: 'Sa Pa', region: 'north', aliases: ['sa pa', 'sapa'] },
    { id: 4, name: 'Hạ Long', region: 'north', aliases: ['ha long', 'halong'] },
    { id: 5, name: 'Ninh Bình', region: 'north', aliases: ['ninh binh', 'ninhbinh'] },
    { id: 6, name: 'Cao Bằng', region: 'north', aliases: ['cao bang', 'caobang'] },
    { id: 7, name: 'Mộc Châu', region: 'north', aliases: ['moc chau', 'mocchau'] },
    { id: 8, name: 'Yên Bái', region: 'north', aliases: ['yen bai', 'yenbai'] },
    { id: 9, name: 'Đà Nẵng', region: 'central', aliases: ['da nang', 'danang'] },
    { id: 10, name: 'Huế', region: 'central', aliases: ['hue'] },
    { id: 11, name: 'Hội An', region: 'central', aliases: ['hoi an', 'hoian'] },
    { id: 12, name: 'Phan Thiết', region: 'central', aliases: ['phan thiet', 'phanthiet', 'mui ne', 'muine'] },
    { id: 13, name: 'Quy Nhơn', region: 'central', aliases: ['quy nhon', 'quynhon'] },
    { id: 14, name: 'Phú Yên', region: 'central', aliases: ['phu yen', 'phuyen'] },
    { id: 15, name: 'Nha Trang', region: 'central', aliases: ['nha trang', 'nhatrang'] },
    { id: 16, name: 'Đà Lạt', region: 'central', aliases: ['da lat', 'dalat'] },
    { id: 17, name: 'Phú Quốc', region: 'south', aliases: ['phu quoc', 'phuquoc'] },
    { id: 18, name: 'Côn Đảo', region: 'south', aliases: ['con dao', 'condao'] },
    { id: 19, name: 'Cần Thơ', region: 'south', aliases: ['can tho', 'cantho'] },
    { id: 20, name: 'An Giang', region: 'south', aliases: ['an giang', 'angiang'] },
    { id: 21, name: 'Đồng Nai', region: 'south', aliases: ['dong nai', 'dongnai'] },
    { id: 22, name: 'Kiên Giang', region: 'south', aliases: ['kien giang', 'kiengiang'] },
    { id: 23, name: 'Cà Mau', region: 'south', aliases: ['ca mau', 'camau'] },
    { id: 24, name: 'Tây Ninh', region: 'south', aliases: ['tay ninh', 'tayninh'] },
    { id: 25, name: 'Nhật Bản', region: 'asia', aliases: ['nhat ban', 'japan', 'nhat'] },
    { id: 26, name: 'Hàn Quốc', region: 'asia', aliases: ['han quoc', 'korea', 'han'] },
    { id: 27, name: 'Thái Lan', region: 'asia', aliases: ['thai lan', 'thailand', 'thai'] },
    { id: 28, name: 'Singapore', region: 'asia', aliases: ['singapore', 'sing'] },
    { id: 29, name: 'Malaysia', region: 'asia', aliases: ['malaysia', 'malay'] },
    { id: 30, name: 'Đài Loan', region: 'asia', aliases: ['dai loan', 'taiwan'] },
    { id: 31, name: 'Trung Quốc', region: 'asia', aliases: ['trung quoc', 'china'] },
    { id: 32, name: 'Indonesia', region: 'asia', aliases: ['indonesia', 'bali'] },
    { id: 33, name: 'Anh', region: 'europe', aliases: ['anh', 'nuoc anh', 'uk'] },
    { id: 34, name: 'Thụy Sĩ', region: 'europe', aliases: ['thuy si', 'thuy sy', 'switzerland'] },
    { id: 35, name: 'Ý', region: 'europe', aliases: ['y', 'nuoc y', 'italia', 'italy'] },
    { id: 36, name: 'Đức', region: 'europe', aliases: ['duc', 'nuoc duc', 'germany'] },
    { id: 37, name: 'Thổ Nhĩ Kỳ', region: 'europe', aliases: ['tho nhi ky', 'turkey'] },
    { id: 38, name: 'Hà Lan', region: 'europe', aliases: ['ha lan', 'netherlands'] },
    { id: 39, name: 'Pháp', region: 'europe', aliases: ['phap', 'nuoc phap', 'france'] },
    { id: 40, name: 'Nga', region: 'europe', aliases: ['nga', 'nuoc nga', 'russia'] },
    { id: 41, name: 'Mỹ', region: 'americas-oceania', aliases: ['my', 'hoa ky', 'usa'] },
    { id: 42, name: 'Úc', region: 'americas-oceania', aliases: ['uc', 'australia'] },
    { id: 43, name: 'Canada', region: 'americas-oceania', aliases: ['canada'] },
    { id: 44, name: 'Brazil', region: 'americas-oceania', aliases: ['brazil'] }
];

const ONTRIP_REGIONS = [
    { key: 'north', name: 'Miền Bắc', aliases: ['mien bac', 'bac'] },
    { key: 'central', name: 'Miền Trung', aliases: ['mien trung', 'trung'] },
    { key: 'south', name: 'Miền Nam', aliases: ['mien nam', 'nam'] },
    { key: 'asia', name: 'Châu Á', aliases: ['chau a'] },
    { key: 'europe', name: 'Châu Âu', aliases: ['chau au'] },
    { key: 'americas-oceania', name: 'Châu Mỹ – Châu Úc', aliases: ['chau my', 'chau uc', 'chau my chau uc'] }
];

function normalizeVietnameseSearch(text) {
    return String(text || '').toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[đĐ]/g, 'd')
        .replace(/[^a-z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

/**
 * Phân tích câu lệnh tìm kiếm ngôn ngữ tự nhiên thành JSON chuẩn và URLSearchParams.
 */
function parseNaturalTourSearch(query) {
    let norm = ' ' + normalizeVietnameseSearch(query) + ' ';
    const params = new URLSearchParams();
    const json = {
        diem_den: null,
        diem_khoi_hanh: null,
        ngan_sach_max: null,
        so_ngay: null,
        thang: null,
        mua_vu: null,
        ma_nhu_cau: []
    };

    // 1. Số ngày (so_ngay)
    const daysMatch = norm.match(/\s(\d{1,2})\s*(?:ngay|ng)(?:\s*(\d{1,2})\s*(?:dem|d))?\s/)
        || norm.match(/\s(\d{1,2})[nN](?:(\d{1,2})[dD])?\s/);
    if (daysMatch) {
        const d = parseInt(daysMatch[1], 10);
        json.so_ngay = d;
        params.set('days', String(d));
        norm = norm.replace(daysMatch[0], ' ');
    }

    // 2. Số người (adults & children)
    const adultsMatch = norm.match(/\s(?:nhom\s+)?(\d{1,2})\s*(?:nguoi|khach|ve|thanh vien)(?:\s+lon)?\s/);
    if (adultsMatch) {
        const adults = Math.max(1, parseInt(adultsMatch[1], 10));
        params.set('adults', String(adults));
        norm = norm.replace(adultsMatch[0], ' ');
    }
    const childrenMatch = norm.match(/\s(\d{1,2})\s*(?:tre em|em be|tre nho)\s/);
    if (childrenMatch) {
        const children = parseInt(childrenMatch[1], 10);
        params.set('children', String(children));
        norm = norm.replace(childrenMatch[0], ' ');
    } else if (adultsMatch) {
        params.set('children', '0');
    }

    // 3. Ngân sách tối đa (ngan_sach_max)
    const budgetMatch = norm.match(/\s(?:duoi|toi da|ngan sach|tam|khoang|gia duoi|<|<=)\s*(\d+(?:[.,]\d+)?)\s*(trieu|tr|m|cu|k|nghin|ngan|dong|vnd|d)?\s/)
        || norm.match(/\s(\d+(?:[.,]\d+)?)\s*(trieu|tr|m|cu)\s/);
    if (budgetMatch) {
        let amount = parseFloat(budgetMatch[1].replace(',', '.'));
        const unit = budgetMatch[2];
        if (['trieu', 'tr', 'm'].includes(unit)) amount *= 1000000;
        else if (unit === 'cu') amount *= 1000000000;
        else if (['k', 'nghin', 'ngan'].includes(unit)) amount *= 1000;
        else if (!unit && amount < 1000) amount *= 1000000;
        const finalBudget = Math.round(amount);
        json.ngan_sach_max = finalBudget;
        params.set('budget', String(finalBudget));
        norm = norm.replace(budgetMatch[0], ' ');
    }

    // 4. Điểm khởi hành (diem_khoi_hanh)
    const originMatch = norm.match(/\s(?:khoi hanh|xuat phat|di tu|tu)\s+(ha noi|tp\s*ho\s*chi\s*minh|tphcm|tp\s*hcm|sai\s*gon|da\s*nang|can\s*tho)\s/)
        || norm.match(/\s(ha noi|tp\s*ho\s*chi\s*minh|tphcm|sai gon)\s/);
    if (originMatch) {
        const o = originMatch[1].trim();
        let detectedOrigin = null;
        if (['ha noi'].includes(o)) detectedOrigin = 'Hà Nội';
        else if (['tp ho chi minh', 'tphcm', 'tp hcm', 'sai gon'].includes(o)) detectedOrigin = 'TP. Hồ Chí Minh';
        else if (['da nang'].includes(o)) detectedOrigin = 'Đà Nẵng';
        else if (['can tho'].includes(o)) detectedOrigin = 'Cần Thơ';
        if (detectedOrigin) {
            json.diem_khoi_hanh = detectedOrigin;
            params.set('origin', detectedOrigin);
            norm = norm.replace(originMatch[0], ' ');
        }
    }

    // 5. Tháng khởi hành (thang: 1-12)
    const monthMatch = norm.match(/\s(?:thang|t)\s*(\d{1,2})\s/);
    if (monthMatch) {
        const m = parseInt(monthMatch[1], 10);
        if (m >= 1 && m <= 12) {
            json.thang = m;
            params.set('month', String(m));
            norm = norm.replace(monthMatch[0], ' ');
        }
    }

    // 6. Mùa vụ (mua_vu: xuan | ha | thu | dong)
    if (/\s(?:mua\s+xuan|xuan|tet)\s/.test(norm)) {
        json.mua_vu = 'xuan';
        params.set('season', 'xuan');
        norm = norm.replace(/\s(?:mua\s+xuan|xuan|tet)\s/, ' ');
    } else if (/\s(?:mua\s+he|mua\s+ha|he|ha)\s/.test(norm)) {
        json.mua_vu = 'ha';
        params.set('season', 'ha');
        norm = norm.replace(/\s(?:mua\s+he|mua\s+ha|he|ha)\s/, ' ');
    } else if (/\s(?:mua\s+thu|thu)\s/.test(norm)) {
        json.mua_vu = 'thu';
        params.set('season', 'thu');
        norm = norm.replace(/\s(?:mua\s+thu|thu)\s/, ' ');
    } else if (/\s(?:mua\s+dong|dong)\s/.test(norm)) {
        json.mua_vu = 'dong';
        params.set('season', 'dong');
        norm = norm.replace(/\s(?:mua\s+dong|dong)\s/, ' ');
    }

    // 7. Nhu cầu (ma_nhu_cau)
    const needRules = [
        { code: 'relaxation', regex: /\s(bien|bai bien|bo bien|tam bien|ngam bien|resort|nghi duong|spa|thu gian|xa stress|nghi ngoi)\s/g },
        { code: 'nature', regex: /\s(thien nhien|ngam canh|phong canh|nui rung|nui|thac|vinh|hang dong|song nuoc|sinh thai|san may|rung)\s/g },
        { code: 'culture', regex: /\s(van hoa|lich su|den|chua|mieu|lang tam|pho co|di tich|di san|tam linh|le hoi|bao tang)\s/g },
        { code: 'food', regex: /\s(am thuc|mon ngon|an uong|dac san|food tour|an vat|buffet|thuong thuc)\s/g },
        { code: 'entertainment', regex: /\s(vui choi|giai tri|cong vien|theme park|bar|pub|vinwonders|sunworld|pho di bo|cho dem|mua sam|shopping)\s/g },
        { code: 'adventure', regex: /\s(van dong|leo nui|trekking|mao hiem|tham hiem|phuot|lan bien|lan ngam san ho|cheo sup|kayak|cam trai|camping)\s/g }
    ];
    for (const rule of needRules) {
        if (rule.regex.test(norm)) {
            if (!json.ma_nhu_cau.includes(rule.code)) {
                json.ma_nhu_cau.push(rule.code);
                params.append('needs[]', rule.code);
            }
            norm = norm.replace(rule.regex, ' ');
        }
    }

    // 8. Điểm đến & Khu vực (diem_den)
    const foundDestinations = [];
    for (const dest of ONTRIP_DESTINATIONS) {
        for (const alias of dest.aliases) {
            const aliasRegex = new RegExp(`\\s${alias}\\s`, 'g');
            if (aliasRegex.test(norm)) {
                foundDestinations.push(dest.name);
                params.set('destination', String(dest.id));
                if (!params.has('region')) params.set('region', dest.region);
                norm = norm.replace(aliasRegex, ' ');
                break;
            }
        }
    }
    for (const reg of ONTRIP_REGIONS) {
        for (const alias of reg.aliases) {
            const aliasRegex = new RegExp(`\\s${alias}\\s`, 'g');
            if (aliasRegex.test(norm)) {
                foundDestinations.push(reg.name);
                if (!params.has('region')) params.set('region', reg.key);
                norm = norm.replace(aliasRegex, ' ');
                break;
            }
        }
    }
    if (foundDestinations.length > 0) {
        json.diem_den = [...new Set(foundDestinations)];
    }

    // 9. Lọc bỏ các từ dừng (stop-words) tiếng Việt
    const stopWords = [
        'di', 'cho', 'tour', 'tim', 'du lich', 'chuyen di', 'khoang', 'tam',
        'muon', 'can', 'duoi', 'tren', 'gia', 'nguoi', 'khach', 'ngay', 'dem',
        've', 'voi', 'o', 'tai', 'nao', 'gi', 'het', 'toi', 'den', 'trong', 'ngoai',
        'kham pha', 'trai nghiem', 'cho toi', 'muon di'
    ];
    for (const sw of stopWords) {
        norm = norm.replace(new RegExp(`\\s${sw}\\s`, 'g'), ' ');
    }
    const cleanKeyword = norm.replace(/\s+/g, ' ').trim();
    if (cleanKeyword) {
        params.set('q', cleanKeyword);
    }

    params._json = json;
    return params;
}

function createTourSearchUrl(query, form = null) {
    const rawQuery = String(query || '').trim();
    const parsed = parseNaturalTourSearch(rawQuery);
    const params = new URLSearchParams();
    params.set('page', 'tours');
    params.set('type', 'all');

    if (rawQuery) {
        params.set('raw_q', rawQuery);
    }

    for (const [name, value] of parsed) {
        if (name !== '_json') params.set(name, value);
    }

    const parsedNeeds = parsed.getAll('needs[]');
    if (parsedNeeds.length > 0) {
        params.delete('needs[]');
        for (const need of parsedNeeds) params.append('needs[]', need);
    }

    const hasNaturalIntent = parsed.has('days') || parsed.has('budget') || parsed.has('adults') ||
        parsedNeeds.length > 0 || parsed.has('destination') || parsed.has('region') ||
        parsed.has('origin') || parsed.has('month') || parsed.has('season');

    if (form && !hasNaturalIntent) {
        for (const [name, value] of new FormData(form)) {
            if (value && !params.has(name) && name !== 'q') {
                params.append(name, value);
            }
        }
    }

    if (!parsed.has('q')) params.delete('q');
    return new URL(`index.php?${params.toString()}`, window.location.href);
}

/* ===== LIVE AUTOCOMPLETE TÌM KIẾM THEO TÊN TOUR & ĐIỂM ĐẾN ===== */
function setupSearchAutocomplete(input) {
    if (!input || input.dataset.hasAutocomplete === '1') return;
    input.dataset.hasAutocomplete = '1';

    const wrapper = input.closest('.catalog-search-field-wrap')
        || input.closest('.nav-search-panel')
        || input.closest('.search-field')
        || input.parentElement;

    if (getComputedStyle(wrapper).position === 'static') {
        wrapper.style.position = 'relative';
    }

    const dropdown = document.createElement('div');
    dropdown.className = 'ontrip-autocomplete-dropdown';
    dropdown.setAttribute('role', 'listbox');
    dropdown.hidden = true;
    wrapper.appendChild(dropdown);

    let debounceTimer = null;
    let activeIndex = -1;

    function hideDropdown() {
        dropdown.hidden = true;
        dropdown.innerHTML = '';
        activeIndex = -1;
    }

    function escapeHtml(str) {
        return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function highlightMatch(text, query) {
        if (!query) return escapeHtml(text);
        const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`(${safeQuery})`, 'gi');
        return escapeHtml(text).replace(regex, '<span class="autocomplete-highlight">$1</span>');
    }

    function updateActiveItem(items) {
        items.forEach((item, idx) => {
            if (idx === activeIndex) {
                item.classList.add('is-active');
                item.scrollIntoView({ block: 'nearest' });
            } else {
                item.classList.remove('is-active');
            }
        });
    }

    async function fetchSuggestions(query) {
        try {
            const res = await fetch(`index.php?page=tours&action=autocomplete&q=${encodeURIComponent(query)}`);
            if (!res.ok) return;
            const data = await res.json();
            if (input.value.trim() !== query) return;

            dropdown.innerHTML = '';
            activeIndex = -1;

            const tours = data.tours || [];

            if (tours.length === 0) {
                dropdown.innerHTML = `<div class="autocomplete-empty">Không tìm thấy tour phù hợp với "<strong>${escapeHtml(query)}</strong>"</div>`;
                dropdown.hidden = false;
                return;
            }

            // Gợi ý tour cho bạn
            const sectionTitle = document.createElement('div');
            sectionTitle.className = 'autocomplete-section-title';
            sectionTitle.innerHTML = `<span>✨</span> Gợi ý tour cho bạn`;
            dropdown.appendChild(sectionTitle);

            tours.forEach(t => {
                const item = document.createElement('div');
                item.className = 'autocomplete-item autocomplete-item-tour';
                item.setAttribute('role', 'option');
                item.dataset.url = `index.php?page=tour-detail&type=${t.type}&id=${t.id}`;
                item.innerHTML = `
                    <img src="${t.image}" class="autocomplete-tour-thumb" alt="${escapeHtml(t.name)}" loading="lazy">
                    <div class="autocomplete-tour-text">
                        <span class="autocomplete-tour-title">${highlightMatch(t.name, query)}</span>
                        <div class="autocomplete-tour-sub">
                            <span class="autocomplete-tour-dur">⏱️ ${escapeHtml(t.duration)}</span>
                            <span class="autocomplete-tour-price">Giá từ <strong>${escapeHtml(t.price_format)}</strong></span>
                        </div>
                    </div>
                `;
                dropdown.appendChild(item);
            });

            // Footer xem tất cả
            const footer = document.createElement('div');
            footer.className = 'autocomplete-footer';
            footer.dataset.url = `index.php?page=tours&type=all&q=${encodeURIComponent(query)}`;
            footer.innerHTML = `<span>Xem tất cả kết quả cho "<strong>${escapeHtml(query)}</strong>" &rarr;</span>`;
            dropdown.appendChild(footer);

            dropdown.hidden = false;
        } catch (e) {
            console.error('Lỗi khi tải dữ liệu autocomplete:', e);
        }
    }

    input.addEventListener('input', () => {
        const val = input.value.trim();
        clearTimeout(debounceTimer);
        if (val.length < 1) {
            hideDropdown();
            return;
        }
        debounceTimer = setTimeout(() => {
            fetchSuggestions(val);
        }, 180);
    });

    input.addEventListener('focus', () => {
        const val = input.value.trim();
        if (val.length >= 1 && dropdown.children.length > 0) {
            dropdown.hidden = false;
        }
    });

    input.addEventListener('keydown', (e) => {
        if (dropdown.hidden) return;
        const items = dropdown.querySelectorAll('.autocomplete-item, .autocomplete-footer');
        if (!items.length) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            activeIndex = (activeIndex + 1) % items.length;
            updateActiveItem(items);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            activeIndex = (activeIndex - 1 + items.length) % items.length;
            updateActiveItem(items);
        } else if (e.key === 'Enter') {
            if (activeIndex >= 0 && items[activeIndex]) {
                e.preventDefault();
                window.location.assign(items[activeIndex].dataset.url);
            }
        } else if (e.key === 'Escape') {
            hideDropdown();
        }
    });

    dropdown.addEventListener('mousedown', (e) => {
        e.preventDefault();
        const item = e.target.closest('.autocomplete-item, .autocomplete-footer');
        if (item && item.dataset.url && e.button === 0) {
            window.location.assign(item.dataset.url);
        }
    });

    dropdown.addEventListener('click', (e) => {
        const item = e.target.closest('.autocomplete-item, .autocomplete-footer');
        if (item && item.dataset.url) {
            window.location.assign(item.dataset.url);
        }
    });

    document.addEventListener('click', (e) => {
        if (!wrapper.contains(e.target)) {
            hideDropdown();
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    setupSearchAutocomplete(document.querySelector('#navbar-search-input'));
    setupSearchAutocomplete(document.querySelector('.tour-search input[name="q"]'));
    setupSearchAutocomplete(document.querySelector('#catalog-keyword'));
});

/* ===== NAVBAR DÙNG CHUNG ===== */

/* NAVBAR DÙNG CHUNG cho trang chủ và trang danh sách tour. */
document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('.site-header')) return;
    // 2. MENU: chuột, bàn phím và chạm trên điện thoại.
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navigation = document.querySelector('.main-navigation');
    const searchToggle = document.querySelector('.nav-search-toggle');
    const searchPanel = document.querySelector('.nav-search-panel');
    const searchInput = document.querySelector('#navbar-search-input');
    // Ô tìm kiếm navbar: mở và đưa con trỏ vào ô nhập.
    function closeSearch(restoreFocus = false) {
        searchPanel.hidden = true;
        searchToggle.setAttribute('aria-expanded', 'false');
        searchToggle.setAttribute('aria-label', 'Mở ô tìm tour');
        if (restoreFocus) searchToggle.focus();
    }

    searchToggle.addEventListener('click', () => {
        if (!searchPanel.hidden) {
            closeSearch(true);
            return;
        }
        closeNavigation();
        searchPanel.hidden = false;
        searchToggle.setAttribute('aria-expanded', 'true');
        searchToggle.setAttribute('aria-label', 'Đóng ô tìm tour');
        searchInput.focus();
    });

    searchPanel.addEventListener('submit', (event) => {
        event.preventDefault();
        window.location.assign(createTourSearchUrl(searchInput.value).href);
    });
    document.querySelector('.nav-search').addEventListener('focusout', (event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeSearch();
    });

    function closeMenus() {
        document.querySelectorAll('.dropdown').forEach((dropdown) => {
            dropdown.classList.remove('is-open');
            dropdown.querySelector('.dropdown-toggle').setAttribute('aria-expanded', 'false');
        });
    }

    document.querySelectorAll('.dropdown').forEach((dropdown) => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        toggle.addEventListener('click', () => {
            closeSearch();
            const open = !dropdown.classList.contains('is-open');
            closeMenus();
            dropdown.classList.toggle('is-open', open);
            toggle.setAttribute('aria-expanded', String(open));
        });
        dropdown.addEventListener('mouseenter', () => toggle.setAttribute('aria-expanded', 'true'));
        dropdown.addEventListener('mouseleave', () => toggle.setAttribute('aria-expanded', String(dropdown.classList.contains('is-open'))));
        dropdown.addEventListener('focusin', () => toggle.setAttribute('aria-expanded', 'true'));
        dropdown.addEventListener('focusout', (event) => {
            if (!dropdown.contains(event.relatedTarget)) {
                dropdown.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });
    });

    mobileToggle.addEventListener('click', () => {
        closeSearch();
        const open = navigation.classList.toggle('is-open');
        mobileToggle.setAttribute('aria-expanded', String(open));
        mobileToggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    });

    function closeNavigation() {
        navigation.classList.remove('is-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.setAttribute('aria-label', 'Mở menu');
        closeMenus();
    }

    navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNavigation));
    document.addEventListener('click', (event) => {
        if (!event.target.closest('.nav-search')) closeSearch();
        if (!event.target.closest('.dropdown')) closeMenus();
        if (!event.target.closest('.navbar')) closeNavigation();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            if (!searchPanel.hidden) {
                event.preventDefault();
                closeSearch(true);
                return;
            }
            const activeToggle = document.activeElement.closest('.dropdown')?.querySelector('.dropdown-toggle');
            closeNavigation();
            if (activeToggle) activeToggle.focus();
        }
    });

});

/* ===== TRANG CHỦ ===== */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.tour-search');
    if (!form) return;
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        window.location.assign(createTourSearchUrl(form.elements.q.value, form).href);
    });
});

/* Hiệu ứng trang chủ; gửi tìm kiếm được xử lý riêng ở trên. */
document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('.hero')) return;
    // 1. BANNER: đổi sau 7 giây; thao tác tay sẽ đặt lại thời gian chờ.
    const hero = document.querySelector('.hero');
    const slides = [...document.querySelectorAll('.hero-slide')];
    const dots = [...document.querySelectorAll('.hero-dot')];
    const pauseButton = document.querySelector('.hero-pause');
    const counter = document.querySelector('.hero-counter');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const SLIDE_INTERVAL = 7000; // 7.000 mili giây = 7 giây.
    let currentSlide = 0;
    let timer = null;
    let paused = reducedMotion.matches;
    let hovering = false;
    let focused = false;

    function showSlide(index) {
        currentSlide = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => {
            const active = i === currentSlide;
            slide.classList.toggle('is-active', active);
            slide.setAttribute('aria-hidden', String(!active));
            slide.inert = !active;
            dots[i].classList.toggle('is-active', active);
            dots[i].setAttribute('aria-current', String(active));
        });
        if (counter) {
            counter.textContent = `${String(currentSlide + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
        }
    }

    function restartTimer() {
        clearInterval(timer);
        if (!paused && !hovering && !focused && !document.hidden) {
            timer = setInterval(() => showSlide(currentSlide + 1), SLIDE_INTERVAL);
        }
    }

    function updatePauseButton() {
        if (!pauseButton) return;
        pauseButton.setAttribute('aria-pressed', String(paused));
        pauseButton.setAttribute('aria-label', paused ? 'Tiếp tục chuyển banner' : 'Tạm dừng chuyển banner');
        pauseButton.textContent = paused ? '▷' : 'Ⅱ';
    }

    document.querySelector('.hero-prev').addEventListener('click', () => {
        showSlide(currentSlide - 1);
        restartTimer();
    });
    document.querySelector('.hero-next').addEventListener('click', () => {
        showSlide(currentSlide + 1);
        restartTimer();
    });
    dots.forEach((dot, index) => dot.addEventListener('click', () => {
        showSlide(index);
        restartTimer();
    }));
    pauseButton?.addEventListener('click', () => {
        paused = !paused;
        updatePauseButton();
        restartTimer();
    });
    hero.addEventListener('mouseenter', () => { hovering = true; restartTimer(); });
    hero.addEventListener('mouseleave', () => { hovering = false; restartTimer(); });
    hero.addEventListener('focusin', () => { focused = true; restartTimer(); });
    hero.addEventListener('focusout', (event) => { focused = hero.contains(event.relatedTarget); restartTimer(); });
    document.addEventListener('visibilitychange', restartTimer);
    reducedMotion.addEventListener('change', (event) => {
        paused = event.matches;
        updatePauseButton();
        restartTimer();
    });
    showSlide(0);
    updatePauseButton();
    restartTimer();

    // 3. ĐIỂM ĐẾN: chuyển hai nhóm đã được Controller lấy từ database.
    const tabs = [...document.querySelectorAll('.destination-tab')];

    function selectRegion(region) {
        tabs.forEach((tab) => {
            const active = tab.dataset.region === region;
            tab.classList.toggle('is-active', active);
            tab.setAttribute('aria-selected', String(active));
            tab.tabIndex = active ? 0 : -1;
        });
        document.querySelectorAll('[data-region-panel]').forEach((panel) => {
            panel.hidden = panel.dataset.regionPanel !== region;
        });
    }

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => selectRegion(tab.dataset.region));
        tab.addEventListener('keydown', (event) => {
            if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
                event.preventDefault();
                let nextIndex = (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
                if (event.key === 'Home') nextIndex = 0;
                if (event.key === 'End') nextIndex = tabs.length - 1;
                selectRegion(tabs[nextIndex].dataset.region);
                tabs[nextIndex].focus();
            }
        });
    });
    document.querySelectorAll('[data-destination-link]').forEach((link) => {
        link.addEventListener('click', () => selectRegion(link.dataset.destinationLink));
    });
    if (window.location.hash === '#diem-den-quoc-te') selectRegion('international');

    // 4. NHU CẦU: chọn nhiều giá trị, chỉ cập nhật phần chữ trên giao diện.
    const needsPicker = document.querySelector('.search-needs');
    const needsCheckboxes = [...needsPicker.querySelectorAll('input[type="checkbox"]')];
    const needsValue = needsPicker.querySelector('.needs-value');

    function updateNeedsSummary() {
        const selected = needsCheckboxes.filter((checkbox) => checkbox.checked);
        if (selected.length === 0) {
            needsValue.textContent = 'Tất cả nhu cầu';
        } else if (selected.length === 1) {
            needsValue.textContent = selected[0].closest('label').querySelector('span').textContent;
        } else {
            needsValue.textContent = `Đã chọn ${selected.length} nhu cầu`;
        }
    }

    needsCheckboxes.forEach((checkbox) => checkbox.addEventListener('change', updateNeedsSummary));
    document.addEventListener('click', (event) => {
        if (!needsPicker.contains(event.target)) needsPicker.open = false;
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && needsPicker.open) {
            event.preventDefault();
            needsPicker.open = false;
            needsPicker.querySelector('summary').focus();
        }
    });
    needsPicker.addEventListener('focusout', (event) => {
        if (!needsPicker.contains(event.relatedTarget)) needsPicker.open = false;
    });
    updateNeedsSummary();

    // Form GET gửi điều kiện tìm kiếm sang danh sách tour, hỗ trợ cả phím Enter.
});

/* ===== DANH SÁCH TOUR ===== */

/* Lọc/sắp xếp và phân trang trên dữ liệu database do Controller render. */
document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('#catalog-grid')) return;
    const PAGE_SIZE = 12;
    const root = document.querySelector('[data-catalog-type]');
    const form = document.querySelector('#catalog-filters');
    const grid = document.querySelector('#catalog-grid');
    const cards = [...grid.querySelectorAll('.catalog-card')];
    const schedulesByCard = new Map(cards.map(card => [card, JSON.parse(card.dataset.schedules)]));
    const keywordInput = document.querySelector('#catalog-keyword');
    const sortInput = document.querySelector('#catalog-sort');
    const pagination = document.querySelector('#catalog-pagination');
    const needsPicker = document.querySelector('.catalog-needs');
    const needsInputs = [...needsPicker.querySelectorAll('input[type="checkbox"]')];
    let currentPage = 1;

    // Bỏ dấu để có thể tìm “Da Nang” khi tên tour là “Đà Nẵng”.
    const normalize = (value) => value.toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim();

    function readCriteria() {
        const adults = Math.max(1, parseInt(form.elements.adults?.value, 10) || 1);
        const children = Math.max(0, parseInt(form.elements.children?.value, 10) || 0);
        const budget = Number(form.elements.budget?.value || 0);
        const month = Number(form.elements.month?.value || 0);
        const season = String(form.elements.season?.value || '').trim();
        const hasCustomGroup = budget > 0 || adults > 1 || children > 0;
        let activeKeyword = keywordInput.value.trim();
        // Nếu ô tìm kiếm chứa câu tự nhiên, bóc tách để chỉ lấy phần từ khóa chưa nhận diện (nếu có)
        const parsedNatural = parseNaturalTourSearch(activeKeyword);
        const naturalRemaining = parsedNatural.get('q') || '';
        if (keywordInput.dataset.displayQuery && activeKeyword === keywordInput.dataset.displayQuery.trim()) {
            activeKeyword = keywordInput.dataset.realKeyword !== undefined ? keywordInput.dataset.realKeyword : naturalRemaining;
        } else {
            activeKeyword = naturalRemaining;
        }
        return {
            region: form.elements.region.value,
            destination: Number(form.elements.destination.value),
            days: Number(form.elements.days?.value || 0),
            budget: budget,
            month: month,
            season: season,
            adults: adults,
            children: children,
            groupSearch: hasCustomGroup || Boolean(form.elements.adults && !form.elements.adults.disabled),
            guests: adults + children,
            keyword: normalize(activeKeyword),
            origin: form.elements.origin.value,
            date: form.elements.date.value,
            price: form.elements.price.value,
            needs: needsInputs.filter((input) => input.checked).map((input) => input.value),
        };
    }

    let criteria = readCriteria();

    function matches(card) {
        const data = card.dataset;
        if (criteria.region && data.region !== criteria.region) return false;
        if (criteria.destination && Number(data.destinationId) !== criteria.destination) return false;
        if (criteria.days && Number(data.days) !== criteria.days) return false;
        if (criteria.season && data.season && data.season !== criteria.season) return false;
        if (criteria.keyword && !normalize(`${data.name} ${data.destination}`).includes(criteria.keyword)) return false;

        const rate = criteria.guests >= 10 ? 10 : (criteria.guests >= 5 ? 5 : 0);
        const cardSchedules = schedulesByCard.get(card) || [];
        cardSchedules.forEach(schedule => {
            const subtotal = criteria.adults * Number(schedule.adult_price || 0) + criteria.children * Number(schedule.child_price || 0);
            schedule.group_total = subtotal - Math.round(subtotal * rate / 100);
        });

        // Ngày, nơi khởi hành và mức giá phải cùng thuộc một lịch phù hợp.
        const schedules = cardSchedules.filter(schedule => {
            if (criteria.groupSearch && criteria.guests > Number(schedule.capacity)) return false;
            if (criteria.origin && schedule.origin !== criteria.origin) return false;
            if (criteria.date && schedule.date !== criteria.date) return false;
            if (criteria.month && (new Date(schedule.date).getMonth() + 1) !== criteria.month) return false;
            const comparePrice = criteria.groupSearch && typeof schedule.group_total === 'number' ? schedule.group_total : schedule.adult_price;
            if (criteria.budget > 0 && comparePrice > criteria.budget) return false;
            if (criteria.price) {
                const [minimum, maximum] = criteria.price.split('-');
                if (schedule.adult_price < Number(minimum) || (maximum && schedule.adult_price >= Number(maximum))) return false;
            }
            return true;
        });
        if ((criteria.destination || criteria.groupSearch || criteria.origin || criteria.date || criteria.price || criteria.budget > 0 || criteria.month > 0) && schedules.length === 0) return false;
        // Chọn nhiều nhu cầu: tour phù hợp ít nhất một mục được chọn.
        if (criteria.needs.length && !criteria.needs.some((need) => data.needs.split(',').includes(need))) return false;

        const bestSchedule = schedules.length ? schedules[0] : null;
        data.sortPrice = bestSchedule ? String(bestSchedule.adult_price) : '';
        const discountPercent = Number(data.discount || 0);
        const priceElement = card.querySelector('[data-card-price]');
        const priceWrap = card.querySelector('.catalog-card-bottom > div');
        let oldPriceEl = card.querySelector('.promo-old-price');
        let priceLabel = card.querySelector('.card-price-label');

        if (priceElement && data.sortPrice !== '') {
            const currentPrice = Number(bestSchedule.adult_price);
            const amount = document.createElement('strong');
            amount.textContent = new Intl.NumberFormat('vi-VN').format(currentPrice);
            const currency = document.createElement('span');
            currency.textContent = ' ₫';
            priceElement.replaceChildren(amount, currency);

            if (discountPercent > 0) {
                const oldPrice = Math.round(currentPrice / (1 - (discountPercent / 100)));
                priceElement.classList.add('promo-sale-price');
                if (priceLabel) {
                    priceLabel.remove();
                }
                if (!oldPriceEl && priceWrap) {
                    oldPriceEl = document.createElement('span');
                    oldPriceEl.className = 'promo-old-price';
                    priceWrap.insertBefore(oldPriceEl, priceElement);
                }
                if (oldPriceEl) {
                    oldPriceEl.innerHTML = `<del>${new Intl.NumberFormat('vi-VN').format(oldPrice)} ₫</del>`;
                }
            } else {
                priceElement.classList.remove('promo-sale-price');
                if (oldPriceEl) {
                    oldPriceEl.remove();
                }
                if (!priceLabel && priceWrap) {
                    priceLabel = document.createElement('span');
                    priceLabel.className = 'card-price-label';
                    priceLabel.textContent = 'Giá từ / người lớn';
                    priceWrap.insertBefore(priceLabel, priceElement);
                } else if (priceLabel) {
                    priceLabel.textContent = 'Giá từ / người lớn';
                }
            }
        } else if (priceElement) {
            priceElement.textContent = 'Đang cập nhật';
        }
        const origins = [...new Set(schedules.map(schedule => schedule.origin))];
        card.querySelector('[data-card-origin]').textContent = origins.length ? `Khởi hành từ ${origins.join(', ')}` : 'Chưa có lịch khởi hành';

        const scheduleDates = [...new Set(schedules.map(s => s.date))];
        const scheduleContainer = card.querySelector('[data-card-schedules]');
        if (scheduleContainer) {
            if (scheduleDates.length > 0) {
                const firstDate = scheduleDates[0];
                const [y, m, d] = firstDate.split('-');
                const formattedFirst = `${d}/${m}/${y}`;
                let badgesHtml = '';
                if (scheduleDates.length > 1) {
                    const others = scheduleDates.slice(1, 3);
                    const pills = others.map(od => {
                        const [, om, odD] = od.split('-');
                        return `<span class="date-pill">${odD}/${om}</span>`;
                    }).join(' ');
                    const more = scheduleDates.length > 3 ? `<span class="date-pill-more">+${scheduleDates.length - 3}</span>` : '';
                    badgesHtml = `<span class="schedule-badges">${pills} ${more}</span>`;
                }
                scheduleContainer.innerHTML = `<span class="schedule-intro">Khởi hành gần nhất:</span> <strong>${formattedFirst}</strong> ${badgesHtml}`;
            } else {
                scheduleContainer.innerHTML = '<span class="schedule-empty">Đang cập nhật lịch</span>';
            }
        }
        return true;
    }

    function buildPageButton(label, page, disabled = false, current = false) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = label;
        button.dataset.page = String(page);
        button.disabled = disabled;
        button.setAttribute('aria-label', label === '‹' ? 'Trang trước' : label === '›' ? 'Trang tiếp theo' : `Trang ${page}`);
        if (current) button.setAttribute('aria-current', 'page');
        return button;
    }

    function renderFallbackRecommendations(criteria) {
        const fallbackSection = document.querySelector('#catalog-fallback');
        const fallbackMessage = document.querySelector('#catalog-fallback-message');
        const fallbackGrid = document.querySelector('#catalog-fallback-grid');
        if (!fallbackSection || !fallbackGrid || !fallbackMessage) return;

        let candidateCards = cards.slice();
        if (criteria.destination) {
            const sameDest = candidateCards.filter(c => Number(c.dataset.destinationId) === criteria.destination);
            if (sameDest.length) candidateCards = sameDest;
        } else if (criteria.region) {
            const sameReg = candidateCards.filter(c => c.dataset.region === criteria.region);
            if (sameReg.length) candidateCards = sameReg;
        }

        let message = 'Chưa có tour phù hợp chính xác mọi tiêu chí đã chọn, OnTrip gợi ý cho bạn 3 tour nổi bật được nhiều khách yêu thích nhất:';
        let fallbackCards = [];

        if (criteria.budget > 0) {
            const prices = candidateCards.map(c => Number(c.dataset.price || 0)).filter(p => p > 0);
            const minPrice = prices.length ? Math.min(...prices) : 0;
            const formattedBudget = new Intl.NumberFormat('vi-VN').format(criteria.budget) + ' ₫';
            const formattedMin = minPrice > 0 ? new Intl.NumberFormat('vi-VN').format(minPrice) + ' ₫' : 'mức giá tốt nhất';
            message = `Không có tour dưới ${formattedBudget}, nhưng OnTrip gợi ý cho bạn 3 tour tương tự chỉ từ ${formattedMin}:`;

            candidateCards.sort((a, b) => Number(a.dataset.price || 999999999) - Number(b.dataset.price || 999999999));
            fallbackCards = candidateCards.slice(0, 3);
        } else if (criteria.date) {
            const [y, m, d] = criteria.date.split('-');
            const formattedDate = `${d}/${m}/${y}`;
            message = `Chưa có lịch khởi hành vào ngày ${formattedDate}, OnTrip gợi ý cho bạn các tour có lịch khởi hành gần nhất:`;
            candidateCards.sort((a, b) => Number(b.dataset.booked || 0) - Number(a.dataset.booked || 0));
            fallbackCards = candidateCards.slice(0, 3);
        } else if (criteria.days > 0) {
            message = `Chưa có tour đúng ${criteria.days} ngày, OnTrip gợi ý cho bạn 3 tour có thời lượng tương tự:`;
            candidateCards.sort((a, b) => Math.abs(Number(a.dataset.days || 0) - criteria.days) - Math.abs(Number(b.dataset.days || 0) - criteria.days));
            fallbackCards = candidateCards.slice(0, 3);
        } else {
            message = 'Chưa có tour phù hợp chính xác mọi tiêu chí đã chọn, OnTrip gợi ý cho bạn 3 tour nổi bật được nhiều khách yêu thích nhất:';
            candidateCards.sort((a, b) => Number(b.dataset.booked || 0) - Number(a.dataset.booked || 0));
            fallbackCards = candidateCards.slice(0, 3);
        }

        fallbackMessage.textContent = message;
        fallbackGrid.innerHTML = '';

        fallbackCards.forEach(card => {
            const clone = card.cloneNode(true);
            clone.hidden = false;
            clone.removeAttribute('hidden');
            clone.classList.remove('catalog-card');
            clone.classList.add('home-suggest-card', 'fallback-suggest-card');
            fallbackGrid.appendChild(clone);
        });

        fallbackSection.hidden = fallbackCards.length === 0;
    }

    function renderResults() {
        const baseMatched = cards.filter(matches);
        const sortValue = sortInput ? sortInput.value : 'default';

        // Lọc theo combobox nếu người dùng chọn các bộ lọc đặc thù: theo mùa, giảm giá
        const hasSeasonMatchCards = baseMatched.some(c => Number(c.dataset.seasonMatch || 0) === 1);
        const filtered = baseMatched.filter(card => {
            if (sortValue === 'promo') {
                return Number(card.dataset.discount || 0) > 0;
            }
            if (sortValue === 'seasonal') {
                const isMatch = Number(card.dataset.seasonMatch || 0) === 1;
                const hasSeason = Boolean(card.dataset.season && card.dataset.season !== 'tat_ca');
                return hasSeasonMatchCards ? isMatch : hasSeason;
            }
            return true;
        });

        filtered.sort((a, b) => {
            let difference = 0;
            if (sortValue === 'featured' || sortValue === 'booked') {
                difference = Number(b.dataset.booked || 0) - Number(a.dataset.booked || 0);
                if (difference === 0) {
                    difference = Number(b.dataset.featured || 0) - Number(a.dataset.featured || 0);
                }
            } else if (sortValue === 'smart') {
                const aMatch = Number(a.dataset.seasonMatch || 0) * 2 + (a.dataset.season && a.dataset.season !== 'tat_ca' ? 1 : 0);
                const bMatch = Number(b.dataset.seasonMatch || 0) * 2 + (b.dataset.season && b.dataset.season !== 'tat_ca' ? 1 : 0);
                difference = bMatch - aMatch;
                if (difference === 0) {
                    difference = Number(b.dataset.booked || 0) - Number(a.dataset.booked || 0);
                }
            } else if (sortValue === 'promo') {
                difference = Number(b.dataset.discount || 0) - Number(a.dataset.discount || 0);
                if (difference === 0) {
                    difference = Number(b.dataset.booked || 0) - Number(a.dataset.booked || 0);
                }
            } else if (sortValue.startsWith('price-')) {
                if (a.dataset.sortPrice === '' && b.dataset.sortPrice !== '') return 1;
                if (b.dataset.sortPrice === '' && a.dataset.sortPrice !== '') return -1;
                difference = sortValue === 'price-asc'
                    ? Number(a.dataset.sortPrice) - Number(b.dataset.sortPrice)
                    : Number(b.dataset.sortPrice) - Number(a.dataset.sortPrice);
            } else if (sortValue === 'duration') {
                difference = Number(a.dataset.days) - Number(b.dataset.days);
            }
            return difference || (Number(b.dataset.booked || 0) - Number(a.dataset.booked || 0)) || (Number(a.dataset.order) - Number(b.dataset.order));
        });
        const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
        currentPage = Math.max(1, Math.min(currentPage, pageCount));
        const start = (currentPage - 1) * PAGE_SIZE;
        const shown = filtered.slice(start, start + PAGE_SIZE);
        cards.forEach((card) => { card.hidden = true; });
        const fragment = document.createDocumentFragment();
        shown.forEach((card) => { card.hidden = false; fragment.append(card); });
        grid.append(fragment);
        grid.hidden = filtered.length === 0;
        document.querySelector('#catalog-empty').hidden = filtered.length !== 0;
        if (filtered.length === 0) {
            renderFallbackRecommendations(criteria);
        }

        const count = document.createElement('strong');
        count.textContent = String(filtered.length);
        document.querySelector('#catalog-result-description').replaceChildren(count, ` tour được tìm thấy · Trang ${currentPage}/${pageCount}`);

        pagination.replaceChildren();
        pagination.hidden = filtered.length === 0;
        pagination.append(buildPageButton('‹', currentPage - 1, currentPage === 1));
        for (let page = 1; page <= pageCount; page++) pagination.append(buildPageButton(String(page), page, false, page === currentPage));
        pagination.append(buildPageButton('›', currentPage + 1, currentPage === pageCount));
        const summary = [];
        const destination = cards.find(card => Number(card.dataset.destinationId) === criteria.destination);
        if (destination) {
            summary.push(destination.dataset.destination);
        } else if (criteria.region) {
            const regOption = form.elements.region.selectedOptions[0];
            if (regOption && regOption.value) summary.push(regOption.textContent.trim());
        }
        if (criteria.origin) {
            summary.push('Từ ' + criteria.origin);
        }
        if (criteria.days > 0) {
            summary.push(criteria.days + ' ngày');
        }
        if (criteria.budget > 0) {
            const b = criteria.budget;
            let formatted = '';
            if (b >= 1000000) {
                const mil = b / 1000000;
                formatted = (Math.floor(mil) === mil ? mil : mil.toFixed(1).replace('.', ',')) + ' triệu';
            } else if (b >= 1000) {
                formatted = b.toLocaleString('vi-VN') + ' ₫';
            } else {
                formatted = b + ' ₫';
            }
            summary.push('Dưới ' + formatted);
        } else if (criteria.price) {
            const priceOption = form.elements.price.selectedOptions[0];
            if (priceOption && priceOption.value) summary.push(priceOption.textContent.trim());
        }
        if (criteria.adults > 1 || criteria.children > 0) {
            const guestParts = [];
            if (criteria.adults > 0) guestParts.push(criteria.adults + ' người lớn');
            if (criteria.children > 0) guestParts.push(criteria.children + ' trẻ em');
            summary.push(guestParts.join(', '));
        }
        if (criteria.month > 0) {
            summary.push('Khởi hành: Tháng ' + criteria.month);
        }
        if (criteria.season) {
            const seasonLabels = { xuan: 'Mùa Xuân', ha: 'Mùa Hè', thu: 'Mùa Thu', dong: 'Mùa Đông' };
            if (seasonLabels[criteria.season]) summary.push(seasonLabels[criteria.season]);
        }
        if (criteria.needs && criteria.needs.length) {
            criteria.needs.forEach(need => {
                const labelEl = form.querySelector(`input[name="needs[]"][value="${need}"]`)?.parentElement?.querySelector('span');
                if (labelEl) summary.push(labelEl.textContent.trim());
            });
        }
        const summaryElement = document.querySelector('.catalog-search-summary');
        if (summaryElement) {
            summaryElement.textContent = summary.join(' · ');
            summaryElement.hidden = summary.length === 0 || filtered.length === 0;
        }

        const smartBadge = document.querySelector('#smart-search-badge');
        const smartBadgeText = document.querySelector('#smart-badge-text');
        if (smartBadge && smartBadgeText) {
            if (filtered.length === 0) {
                smartBadge.hidden = false;
                smartBadge.classList.add('is-warning');
                smartBadgeText.textContent = '⚠️ Không tìm thấy tour phù hợp. Vui lòng kiểm tra lại.';
            } else {
                smartBadge.classList.remove('is-warning');
                if (summary.length > 0) {
                    smartBadge.hidden = false;
                    smartBadgeText.textContent = summary.join(' · ');
                } else {
                    smartBadge.hidden = true;
                }
            }
        }
    }

    function searchUrl(type = root.dataset.catalogType) {
        const url = new URL(window.location.href);
        const existingRawQ = url.searchParams.get('raw_q') || '';
        url.search = '';
        url.searchParams.set('page', 'tours');
        url.searchParams.set('type', type);
        for (const [name, value] of new FormData(form)) {
            if (value === '' || ((name === 'destination' || name === 'budget') && Number(value) === 0)) continue;
            url.searchParams.append(name, value);
        }
        if (sortInput && sortInput.value && sortInput.value !== 'default') {
            url.searchParams.set('sort', sortInput.value);
        }
        if (keywordInput.value.trim()) {
            url.searchParams.set('raw_q', keywordInput.value.trim());
        } else if (existingRawQ) {
            url.searchParams.set('raw_q', existingRawQ);
        }
        return url;
    }

    function applyFilters(event) {
        event.preventDefault();
        const regionOption = form.elements.region.selectedOptions[0];
        const selectedType = regionOption.dataset.regionType;
        if (selectedType && root.dataset.catalogType !== 'all' && selectedType !== root.dataset.catalogType) {
            form.elements.destination.value = '0';
            window.location.assign(searchUrl(selectedType).href);
            return;
        }
        criteria = readCriteria();
        currentPage = 1;
        needsPicker.open = false;
        renderResults();
        window.history.replaceState(null, '', searchUrl());
    }

    const destSelect = form.elements.destination;
    const defaultDestOption = destSelect && destSelect.tagName === 'SELECT' ? destSelect.options[0] : null;
    const allDestinationOptions = destSelect && destSelect.tagName === 'SELECT' ? Array.from(destSelect.options).slice(1) : [];

    function syncDestinationOptions() {
        if (!destSelect || destSelect.tagName !== 'SELECT' || !defaultDestOption) return;
        const selectedRegion = form.elements.region.value;
        const currentDest = destSelect.value;
        destSelect.replaceChildren(defaultDestOption);
        let stillValid = false;
        allDestinationOptions.forEach(opt => {
            if (!selectedRegion || opt.dataset.region === selectedRegion) {
                destSelect.append(opt);
                if (opt.value === currentDest) stillValid = true;
            }
        });
        destSelect.value = stillValid ? currentDest : '0';
    }
    syncDestinationOptions();

    form.addEventListener('submit', applyFilters);
    form.elements.region.addEventListener('change', event => {
        if (form.elements.destination) form.elements.destination.value = '0';
        syncDestinationOptions();
        applyFilters(event);
    });
    if (destSelect && destSelect.tagName === 'SELECT') {
        destSelect.addEventListener('change', applyFilters);
    }
    if (form.elements.price) {
        form.elements.price.addEventListener('change', () => {
            if (form.elements.budget) form.elements.budget.value = '';
        });
    }
    const highlightBackdrop = keywordInput.parentElement?.querySelector('.search-highlight-backdrop');
    function syncHighlight() {
        if (!highlightBackdrop) return;
        const unrec = keywordInput.dataset.unrecognized;
        const val = keywordInput.value;
        if (!unrec || !val.toLowerCase().includes(unrec.toLowerCase())) {
            highlightBackdrop.innerHTML = '';
            return;
        }
        const escapedVal = val.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const escapedWord = unrec.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        highlightBackdrop.innerHTML = escapedVal.replace(new RegExp(`(${escapedWord})`, 'gi'), '<span class="unrecognized-word">$1</span>');
        highlightBackdrop.scrollLeft = keywordInput.scrollLeft;
    }
    keywordInput.addEventListener('input', syncHighlight);
    keywordInput.addEventListener('scroll', () => {
        if (highlightBackdrop) highlightBackdrop.scrollLeft = keywordInput.scrollLeft;
    });

    document.querySelector('.catalog-quick-search').addEventListener('submit', (event) => {
        event.preventDefault();
        window.location.assign(createTourSearchUrl(keywordInput.value, form).href);
    });
    keywordInput.addEventListener('search', (event) => {
        if (keywordInput.value === '') applyFilters(event);
    });
    sortInput.addEventListener('change', () => {
        currentPage = 1;
        const currentUrl = new URL(window.location.href);
        if (sortInput.value && sortInput.value !== 'default') {
            currentUrl.searchParams.set('sort', sortInput.value);
        } else {
            currentUrl.searchParams.delete('sort');
        }
        window.history.replaceState(null, '', currentUrl.toString());
        renderResults();
    });
    pagination.addEventListener('click', (event) => {
        const button = event.target.closest('button[data-page]');
        if (!button || button.disabled) return;
        currentPage = Number(button.dataset.page);
        renderResults();
        document.querySelector('#catalog-results').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    });

    function updateNeedsText() {
        const checked = needsInputs.filter((input) => input.checked);
        document.querySelector('#catalog-needs-value').textContent = checked.length === 0 ? 'Tất cả nhu cầu' : checked.length === 1 ? checked[0].closest('label').querySelector('span').textContent : `Đã chọn ${checked.length} nhu cầu`;
    }
    needsInputs.forEach((input) => input.addEventListener('change', updateNeedsText));
    document.addEventListener('click', (event) => {
        if (!needsPicker.contains(event.target)) needsPicker.open = false;
    });
    // Không đóng ở focusout: thu gọn ở mousedown sẽ làm nút Áp dụng
    // dịch chuyển trước mouseup, khiến trình duyệt không phát sinh submit.
    // Đóng bằng click bên ngoài, submit hoặc Escape thay thế.
    needsPicker.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            needsPicker.open = false;
            needsPicker.querySelector('summary').focus();
        }
    });

    document.querySelectorAll('[data-catalog-reset]').forEach((button) => button.addEventListener('click', () => {
        form.reset();
        keywordInput.value = '';
        keywordInput.dataset.displayQuery = '';
        keywordInput.dataset.realKeyword = '';
        keywordInput.dataset.unrecognized = '';
        if (highlightBackdrop) highlightBackdrop.innerHTML = '';
        sortInput.value = 'default';
        form.elements.region.value = '';
        syncDestinationOptions();
        form.elements.destination.value = '0';
        form.elements.origin.value = '';
        form.elements.date.value = '';
        if (form.elements.days) form.elements.days.value = '0';
        if (form.elements.month) form.elements.month.value = '0';
        if (form.elements.season) form.elements.season.value = '';
        form.elements.price.value = '';
        needsInputs.forEach(input => { input.checked = false; });
        if (form.elements.adults) form.elements.adults.value = '1';
        if (form.elements.children) form.elements.children.value = '0';
        if (form.elements.budget) form.elements.budget.value = '';
        const smartBadge = document.querySelector('#smart-search-badge');
        if (smartBadge) smartBadge.hidden = true;
        updateCatalogGuestTier();
        currentPage = 1;
        criteria = readCriteria();
        needsPicker.open = false;
        updateNeedsText();
        document.querySelectorAll('[data-tour-type]').forEach((link) => {
            link.classList.toggle('is-selected', link.dataset.tourType === root.dataset.catalogType && link.dataset.tourRegion === '');
        });
        window.history.replaceState(null, '', searchUrl());
        renderResults();
    }));

    function updateCatalogGuestTier() {
        const adults = Math.max(1, parseInt(form.elements.adults?.value, 10) || 1);
        const children = Math.max(0, parseInt(form.elements.children?.value, 10) || 0);
        const total = adults + children;
        const rate = total >= 10 ? 10 : (total >= 5 ? 5 : 0);
        const countEl = form.querySelector('[data-guest-count]');
        const labelEl = form.querySelector('[data-discount-label]');
        if (countEl) countEl.textContent = `${total} khách`;
        if (labelEl) {
            labelEl.textContent = rate > 0 ? `Giảm ${rate}%` : 'Đạt 5 khách giảm 5%';
        }
    }
    if (form.elements.adults) form.elements.adults.addEventListener('input', () => { updateCatalogGuestTier(); renderResults(); });
    if (form.elements.children) form.elements.children.addEventListener('input', () => { updateCatalogGuestTier(); renderResults(); });
    if (form.elements.budget) form.elements.budget.addEventListener('input', () => { renderResults(); });

    updateCatalogGuestTier();
    updateNeedsText();
    renderResults();
});

/* ===== CHI TIẾT TOUR ===== */

// Tạm tính theo giá lịch đi từ database; tích hợp cập nhật API thời tiết khi đổi lịch.
document.addEventListener('DOMContentLoaded', () => {
    const preview = document.querySelector('[data-booking-preview]');
    if (preview) {
        let adultPrice = Number(preview.dataset.adultPrice);
        let childPrice = Number(preview.dataset.childPrice);
        const adultRow = preview.querySelector('[data-quantity="adult"]');
        const childRow = preview.querySelector('[data-quantity="child"]');
        let adults = 1;
        let children = 0;
        let lastSelectedDate = preview.querySelector('input[name="departure"]:checked')?.dataset.date || '';
        const money = value => `${new Intl.NumberFormat('vi-VN').format(value)} ₫`;

        function updateWeatherForecast(startDate, origin) {
            if (!startDate) return;
            const tourId = document.body.dataset.tourId;
            const tourType = document.body.dataset.tourType || '';
            if (!tourId) return;

            const weatherOverview = document.querySelector('[data-weather-overview]');
            if (weatherOverview) {
                const originEl = weatherOverview.querySelector('[data-weather-origin]');
                if (originEl && origin) originEl.textContent = origin;
                const sourceText = weatherOverview.querySelector('[data-weather-source-text]');
                if (sourceText) sourceText.textContent = 'Đang đồng bộ API thời tiết...';
            }

            document.querySelectorAll('[data-weather-card]').forEach(card => card.classList.add('is-loading'));

            fetch(`index.php?page=tour-detail&action=weather&id=${encodeURIComponent(tourId)}&type=${encodeURIComponent(tourType)}&date=${encodeURIComponent(startDate)}`)
                .then(res => res.json())
                .then(data => {
                    if (data && data.success && Array.isArray(data.weather)) {
                        if (weatherOverview) {
                            const startDateEl = weatherOverview.querySelector('[data-weather-start-date]');
                            if (startDateEl && data.departure_formatted) {
                                startDateEl.textContent = data.departure_formatted;
                            }
                            const sourceText = weatherOverview.querySelector('[data-weather-source-text]');
                            if (sourceText) sourceText.textContent = 'API Open-Meteo & Khí tượng du lịch';
                        }

                        data.weather.forEach(w => {
                            const dayNum = w.day;
                            const badge = document.querySelector(`[data-weather-badge="${dayNum}"]`);
                            const card = document.querySelector(`[data-weather-card="${dayNum}"]`);

                            if (badge) {
                                badge.classList.remove('is-hidden');
                                const iconEl = badge.querySelector('[data-weather-icon]');
                                const tempEl = badge.querySelector('[data-weather-temp]');
                                const tagEl = badge.querySelector('[data-weather-tag]');
                                if (iconEl) iconEl.textContent = w.icon;
                                if (tempEl) tempEl.textContent = w.temp_range;
                                if (tagEl) tagEl.textContent = w.badge;
                            }

                            if (card) {
                                card.classList.remove('is-hidden');
                                card.classList.remove('is-loading');

                                const dateEl = card.querySelector('[data-weather-date]');
                                const locEl = card.querySelector('[data-weather-loc]');
                                const rainEl = card.querySelector('[data-weather-rain]');
                                const statusEl = card.querySelector('[data-weather-status]');
                                if (dateEl) dateEl.textContent = w.date_formatted;
                                if (locEl) locEl.textContent = w.location;
                                if (rainEl) rainEl.textContent = `${w.rain}%`;
                                if (statusEl) statusEl.textContent = w.status;

                                card.classList.add('weather-card-updated');
                                setTimeout(() => card.classList.remove('weather-card-updated'), 500);
                            }
                        });

                        if (data.general_advice) {
                            const summaryEl = document.querySelector('[data-general-weather-summary]');
                            const clothingEl = document.querySelector('[data-prep-clothing]');
                            const itemsEl = document.querySelector('[data-prep-items]');
                            if (summaryEl && data.general_advice.weather_summary) {
                                summaryEl.textContent = data.general_advice.weather_summary;
                            }
                            if (clothingEl && data.general_advice.clothing) {
                                clothingEl.textContent = data.general_advice.clothing;
                            }
                            if (itemsEl && data.general_advice.personal_items) {
                                itemsEl.textContent = data.general_advice.personal_items;
                            }
                        }
                    }
                })
                .catch(err => {
                    console.warn('Lỗi đồng bộ thời tiết:', err);
                    document.querySelectorAll('[data-weather-card]').forEach(card => card.classList.remove('is-loading'));
                });
        }

        function renderEstimate() {
            const selected = preview.querySelector('input[name="departure"]:checked');
            const bookLink = preview.querySelector('[data-book-link]');
            const seatNote = preview.querySelector('.detail-seat-note');
            const seatsTextEl = preview.querySelector('[data-schedule-seats-text]');
            const soldOutAlert = preview.querySelector('[data-sold-out-alert]');
            let seatsLeft = 0;

            if (selected) {
                adultPrice = Number(selected.dataset.adultPrice);
                childPrice = Number(selected.dataset.childPrice);
                const originEl = preview.querySelector('[data-schedule-origin]');
                if (originEl) originEl.textContent = selected.dataset.origin || '';
                seatsLeft = Number(selected.dataset.seatsLeft !== undefined ? selected.dataset.seatsLeft : 0);

                // Khống chế số khách không được vượt quá số chỗ của lịch khởi hành
                if (seatsLeft > 0) {
                    if (adults + children > seatsLeft) {
                        adults = Math.max(1, Math.min(adults, seatsLeft));
                        children = Math.max(0, Math.min(children, seatsLeft - adults));
                    }
                } else {
                    adults = 1;
                    children = 0;
                }
                
                if (bookLink && selected.value) {
                    const tourType = document.body.dataset.tourType || 'domestic';
                    const tourId = document.body.dataset.tourId || '';
                    const bookingTargetUrl = `index.php?page=booking&type=${encodeURIComponent(tourType)}&id=${encodeURIComponent(tourId)}&schedule=${encodeURIComponent(selected.value)}&adults=${encodeURIComponent(adults)}&children=${encodeURIComponent(children)}`;
                    bookLink.dataset.targetUrl = bookingTargetUrl;
                    if (!bookLink.classList.contains('is-disabled')) {
                        bookLink.href = bookingTargetUrl;
                        bookLink.setAttribute('href', bookingTargetUrl);
                    }
                    try {
                        sessionStorage.setItem('ontrip_booking_guests', JSON.stringify({
                            tourId: tourId,
                            scheduleId: selected.value,
                            adults: adults,
                            children: children
                        }));
                    } catch (_) {}
                }

                if (selected.dataset.date && selected.dataset.date !== lastSelectedDate) {
                    lastSelectedDate = selected.dataset.date;
                    updateWeatherForecast(selected.dataset.date, selected.dataset.origin);
                }
            }

            adultRow.querySelector('[data-unit-price]').textContent = money(adultPrice);
            childRow.querySelector('[data-unit-price]').textContent = money(childPrice);
            const adultTotal = adults * adultPrice;
            const childTotal = children * childPrice;
            const subtotal = adultTotal + childTotal;
            const guests = adults + children;
            const discountRate = guests >= 10 ? 10 : guests >= 5 ? 5 : 0;
            const discount = Math.round(subtotal * discountRate / 100);

            // Cập nhật trạng thái stepper: không cho tăng vượt quá số chỗ còn lại
            const maxGuestsReached = (adults + children) >= seatsLeft || seatsLeft <= 0;
            adultRow.querySelector('[data-count]').textContent = adults;
            childRow.querySelector('[data-count]').textContent = children;
            adultRow.querySelector('[data-step="-1"]').disabled = adults <= 1 || seatsLeft <= 0;
            childRow.querySelector('[data-step="-1"]').disabled = children <= 0 || seatsLeft <= 0;
            adultRow.querySelector('[data-step="1"]').disabled = maxGuestsReached || adults >= 99;
            childRow.querySelector('[data-step="1"]').disabled = maxGuestsReached || children >= 99;

            const adultIncBtn = adultRow.querySelector('[data-step="1"]');
            const childIncBtn = childRow.querySelector('[data-step="1"]');
            if (maxGuestsReached) {
                const limitMsg = seatsLeft <= 0 ? 'Lịch khởi hành này đã hết chỗ' : `Đã đạt giới hạn tối đa ${seatsLeft} chỗ của lịch này`;
                adultIncBtn.setAttribute('title', limitMsg);
                childIncBtn.setAttribute('title', limitMsg);
            } else {
                adultIncBtn.removeAttribute('title');
                childIncBtn.removeAttribute('title');
            }

            // Cập nhật badge hiển thị giới hạn chỗ ở tiêu đề Số người
            const maxSeatsBadge = preview.querySelector('[data-max-seats-badge]');
            const maxSeatsNum = preview.querySelector('[data-max-seats-num]');
            if (maxSeatsNum) maxSeatsNum.textContent = seatsLeft;
            if (maxSeatsBadge) {
                if (seatsLeft <= 0) {
                    maxSeatsBadge.textContent = 'Đã hết chỗ';
                    maxSeatsBadge.classList.add('is-sold-out');
                    maxSeatsBadge.classList.remove('is-max-reached');
                } else if (adults + children >= seatsLeft) {
                    maxSeatsBadge.innerHTML = `Đã chọn tối đa <strong>${seatsLeft}/${seatsLeft}</strong> chỗ`;
                    maxSeatsBadge.classList.remove('is-sold-out');
                    maxSeatsBadge.classList.add('is-max-reached');
                } else {
                    maxSeatsBadge.innerHTML = `Tối đa <strong data-max-seats-num>${seatsLeft}</strong> chỗ`;
                    maxSeatsBadge.classList.remove('is-sold-out');
                    maxSeatsBadge.classList.remove('is-max-reached');
                }
            }

            preview.querySelector('[data-adult-count]').textContent = adults;
            preview.querySelector('[data-adult-total]').textContent = money(adultTotal);
            preview.querySelector('[data-child-count]').textContent = children;
            preview.querySelector('[data-child-total]').textContent = money(childTotal);
            preview.querySelector('[data-child-line]').hidden = children === 0;
            preview.querySelector('[data-subtotal]').textContent = money(subtotal);
            preview.querySelector('[data-discount-line]').hidden = discountRate === 0;
            preview.querySelector('[data-discount-rate]').textContent = `(${discountRate}%)`;
            preview.querySelector('[data-discount-amount]').textContent = `−${money(discount)}`;
            preview.querySelector('[data-total]').textContent = money(subtotal - discount);

            // Cập nhật trạng thái số chỗ và tô mờ nút Đặt tour ngay nếu hết chỗ hoặc không đủ chỗ
            if (bookLink) {
                if (!selected || seatsLeft < 1) {
                    // HẾT CHỖ: Tô mờ nút đặt tour ngay
                    bookLink.classList.add('is-disabled');
                    bookLink.setAttribute('aria-disabled', 'true');
                    bookLink.setAttribute('tabindex', '-1');
                    bookLink.setAttribute('href', 'javascript:void(0)');
                    bookLink.textContent = 'Lịch này đã hết chỗ';
                    bookLink.title = 'Lịch khởi hành này đã hết chỗ, vui lòng chọn ngày khác';

                    if (seatNote) seatNote.classList.add('is-sold-out');
                    if (seatsTextEl) {
                        seatsTextEl.innerHTML = '<strong class="seat-empty-text">Đã hết chỗ (0 chỗ)</strong> cho lịch đang chọn.';
                    }
                    if (soldOutAlert) {
                        soldOutAlert.hidden = false;
                        soldOutAlert.innerHTML = '⚠️ Lịch khởi hành bạn đang chọn hiện <strong>đã hết chỗ</strong>. Vui lòng chọn ngày khởi hành khác còn nhận khách.';
                    }
                } else if (guests > seatsLeft) {
                    // CÒN CHỖ NHƯNG SỐ KHÁCH CHỌN VƯỢT QUÁ SỐ CHỖ
                    bookLink.classList.add('is-disabled');
                    bookLink.setAttribute('aria-disabled', 'true');
                    bookLink.setAttribute('tabindex', '-1');
                    bookLink.setAttribute('href', 'javascript:void(0)');
                    bookLink.textContent = `Chỉ còn ${seatsLeft} chỗ (Đang chọn ${guests} khách)`;
                    bookLink.title = `Số lượng khách (${guests}) vượt quá số chỗ còn lại (${seatsLeft})`;

                    if (seatNote) seatNote.classList.remove('is-sold-out');
                    if (seatsTextEl) {
                        seatsTextEl.innerHTML = `Còn <span data-schedule-seats>${seatsLeft}</span> chỗ cho lịch đang chọn.`;
                    }
                    if (soldOutAlert) {
                        soldOutAlert.hidden = false;
                        soldOutAlert.innerHTML = `⚠️ Lịch này chỉ còn <strong>${seatsLeft} chỗ trống</strong>. Quý khách vui lòng giảm số lượng khách để tiếp tục đặt tour.`;
                    }
                } else {
                    // CÒN ĐỦ CHỖ: Nút sáng màu cam nổi bật, click bình thường
                    bookLink.classList.remove('is-disabled');
                    bookLink.removeAttribute('aria-disabled');
                    bookLink.removeAttribute('tabindex');
                    const targetUrl = bookLink.dataset.targetUrl || (bookLink.href && !bookLink.href.includes('javascript') ? bookLink.href.replace(/schedule=\d*/, `schedule=${selected.value}`) : `index.php?page=booking&schedule=${selected.value}`);
                    bookLink.setAttribute('href', targetUrl);
                    bookLink.textContent = 'Đặt tour ngay';
                    bookLink.title = 'Tiến hành đặt tour';

                    if (seatNote) seatNote.classList.remove('is-sold-out');
                    if (seatsTextEl) {
                        seatsTextEl.innerHTML = `Còn <span data-schedule-seats>${seatsLeft}</span> chỗ cho lịch đang chọn.`;
                    }
                    if (soldOutAlert) {
                        soldOutAlert.hidden = true;
                    }
                }
            }
        }

        const bookLink = preview.querySelector('[data-book-link]');
        if (bookLink) {
            bookLink.addEventListener('click', (e) => {
                if (bookLink.classList.contains('is-disabled') || bookLink.getAttribute('aria-disabled') === 'true') {
                    e.preventDefault();
                    e.stopPropagation();
                    return false;
                }
                const selected = preview.querySelector('input[name="departure"]:checked');
                if (selected && selected.value) {
                    const tourType = document.body.dataset.tourType || 'domestic';
                    const tourId = document.body.dataset.tourId || '';
                    const bookingTargetUrl = `index.php?page=booking&type=${encodeURIComponent(tourType)}&id=${encodeURIComponent(tourId)}&schedule=${encodeURIComponent(selected.value)}&adults=${encodeURIComponent(adults)}&children=${encodeURIComponent(children)}`;
                    bookLink.href = bookingTargetUrl;
                    bookLink.setAttribute('href', bookingTargetUrl);
                    try {
                        sessionStorage.setItem('ontrip_booking_guests', JSON.stringify({
                            tourId: tourId,
                            scheduleId: selected.value,
                            adults: adults,
                            children: children
                        }));
                    } catch (_) {}
                }
            });
        }

        preview.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => {
            const step = Number(button.dataset.step);
            const isAdult = button.closest('[data-quantity]').dataset.quantity === 'adult';
            const selected = preview.querySelector('input[name="departure"]:checked');
            const seatsLeft = Number(selected?.dataset?.seatsLeft ?? 0);

            if (step > 0) {
                // Không được chọn số người vượt quá số chỗ của tour
                if (seatsLeft <= 0 || (adults + children) >= seatsLeft) {
                    return;
                }
                if (isAdult) {
                    if (adults < 99 && (adults + children) < seatsLeft) adults++;
                } else {
                    if (children < 99 && (adults + children) < seatsLeft) children++;
                }
            } else if (step < 0) {
                if (isAdult) adults = Math.max(1, adults - 1);
                else children = Math.max(0, children - 1);
            }
            renderEstimate();
        }));
        preview.querySelectorAll('input[name="departure"]').forEach(input => input.addEventListener('change', renderEstimate));
        renderEstimate();
    }

    // Chuyển nhóm 3 tour liên quan.
    const cards = [...document.querySelectorAll('[data-related-card]')];
    const previous = document.querySelector('[data-related-prev]');
    const next = document.querySelector('[data-related-next]');
    if (!cards.length || !previous || !next) return;
    let start = 0;
    function show() {
        cards.forEach((card, index) => { card.hidden = ![0, 1, 2].some(offset => (start + offset) % cards.length === index); });
    }
    previous.addEventListener('click', () => { start = (start - 1 + cards.length) % cards.length; show(); });
    next.addEventListener('click', () => { start = (start + 1) % cards.length; show(); });
    show();
});

/* ===== KHUNG QUẢN TRỊ: THU GỌN THANH BÊN ===== */
document.addEventListener('DOMContentLoaded', () => {
    const layout = document.querySelector('[data-admin-layout]');
    const toggle = document.querySelector('[data-admin-toggle]');
    if (!layout || !toggle) return;
    const backdrop = layout.querySelector('[data-admin-accounts-backdrop]');
    const accountMobile = backdrop ? matchMedia('(max-width: 700px)') : null;
    function setSidebarCollapsed(collapsed) {
        layout.classList.toggle('is-sidebar-collapsed', collapsed);
        layout.querySelector('.admin-sidebar').inert = collapsed;
        toggle.setAttribute('aria-expanded', String(!collapsed));
        toggle.setAttribute('aria-label', collapsed ? 'Mở thanh bên' : 'Thu gọn thanh bên');
        if (backdrop) backdrop.hidden = collapsed || !accountMobile.matches;
    }
    toggle.addEventListener('click', () => setSidebarCollapsed(!layout.classList.contains('is-sidebar-collapsed')));
    if (accountMobile) {
        setSidebarCollapsed(accountMobile.matches);
        accountMobile.addEventListener('change', event => setSidebarCollapsed(event.matches));
        backdrop.addEventListener('click', () => { setSidebarCollapsed(true); toggle.focus(); });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && accountMobile.matches && !backdrop.hidden) {
                setSidebarCollapsed(true);
                toggle.focus();
            }
        });
    }
});

/* ===== QUẢN TRỊ: FORM HỒ SƠ VÀ ĐỔI MẬT KHẨU ===== */
document.addEventListener('DOMContentLoaded', () => {
    const input = document.querySelector('[data-managed-avatar-input]');
    if (!input) return;
    const form = input.closest('form');
    const preview = form.querySelector('[data-managed-avatar-preview]');
    const fallback = form.querySelector('[data-managed-avatar-default]');
    const error = form.querySelector('#managed-avatar-error');
    const savedUrl = preview.getAttribute('src') || '';
    let objectUrl = '';
    const reset = () => {
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        objectUrl = '';
        preview.hidden = !savedUrl;
        fallback.toggleAttribute('hidden', !!savedUrl);
        if (savedUrl) preview.src = savedUrl;
        else preview.removeAttribute('src');
    };
    const reject = text => { reset(); input.value = ''; error.textContent = text; error.hidden = false; };
    input.addEventListener('change', () => {
        error.hidden = true;
        reset();
        const file = input.files[0];
        if (!file) return;
        if (!['image/jpeg', 'image/png', 'image/gif', 'image/webp'].includes(file.type)) { reject('Vui lòng chọn ảnh JPG, PNG, GIF hoặc WEBP.'); return; }
        if (file.size > 5 * 1024 * 1024) { reject('Ảnh đại diện không vượt quá 5 MB.'); return; }
        const url = URL.createObjectURL(file);
        objectUrl = url;
        preview.onload = () => { if (objectUrl === url) { preview.hidden = false; fallback.setAttribute('hidden', ''); } };
        preview.onerror = () => { if (objectUrl === url) reject('Không đọc được ảnh này. Vui lòng chọn ảnh khác.'); };
        preview.src = url;
    });
    window.addEventListener('pagehide', reset);
});

document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('[data-admin-password-form], [data-admin-profile-form]');
    if (!form) return;
    const message = form.querySelector('[data-admin-preview-message]');
    // Xem trước cục bộ; ảnh chỉ được gửi khi nhấn Lưu thay đổi.
    const avatarInput = form.querySelector('[data-admin-avatar-input]');
    if (avatarInput) {
        const preview = document.querySelector('[data-admin-avatar-preview]');
        const fallback = document.querySelector('[data-admin-avatar-default]');
        const error = document.getElementById('profile-avatar-error');
        const savedAvatarUrl = preview.getAttribute('src') || '';
        let previewUrl = '';
        function clearPreview() {
            if (previewUrl) URL.revokeObjectURL(previewUrl);
            previewUrl = '';
            preview.hidden = savedAvatarUrl === '';
            fallback.toggleAttribute('hidden', savedAvatarUrl !== '');
            if (savedAvatarUrl) preview.src = savedAvatarUrl;
            else preview.removeAttribute('src');
        }
        function showError(text) {
            clearPreview();
            avatarInput.value = '';
            error.textContent = text;
            error.hidden = false;
        }
        avatarInput.addEventListener('change', () => {
            error.hidden = true;
            const file = avatarInput.files[0];
            clearPreview();
            if (!file) return;
            if (!['image/jpeg', 'image/png', 'image/gif', 'image/webp'].includes(file.type)) {
                showError('Vui lòng chọn ảnh JPG, PNG, GIF hoặc WEBP.');
                return;
            }
            if (file.size > 5 * 1024 * 1024) {
                showError('Ảnh đại diện không vượt quá 5 MB.');
                return;
            }
            const url = URL.createObjectURL(file);
            previewUrl = url;
            preview.onload = () => {
                if (previewUrl !== url) return;
                preview.hidden = false;
                fallback.setAttribute('hidden', '');
            };
            preview.onerror = () => {
                if (previewUrl === url) showError('Không đọc được ảnh này. Vui lòng chọn ảnh khác.');
            };
            preview.src = url;
        });
        window.addEventListener('pagehide', clearPreview);
    }
    form.querySelectorAll('[data-admin-password-toggle]').forEach(button => {
        const input = document.getElementById(button.getAttribute('aria-controls'));
        const label = button.getAttribute('aria-label').replace(/^Hiện /, '');
        button.addEventListener('click', () => {
            const reveal = input.type === 'password';
            input.type = reveal ? 'text' : 'password';
            button.setAttribute('aria-pressed', String(reveal));
            button.setAttribute('aria-label', `${reveal ? 'Ẩn' : 'Hiện'} ${label}`);
        });
    });
    form.addEventListener('input', () => {
        message.hidden = true;
        form.querySelectorAll('input').forEach(input => input.setCustomValidity(''));
    });
    form.addEventListener('submit', event => {
        if (form.hasAttribute('data-admin-profile-form')) {
            const name = form.elements.ho_ten;
            const phone = form.elements.so_dien_thoai;
            if (name.value.trim().length < 2) name.setCustomValidity('Họ và tên cần ít nhất 2 ký tự.');
            if (!/^\+?[0-9]{9,15}$/.test(phone.value.replace(/[\s().-]/g, ''))) phone.setCustomValidity('Số điện thoại cần từ 9 đến 15 chữ số.');
        } else {
            const current = form.elements.mat_khau_hien_tai;
            const next = form.elements.mat_khau_moi;
            const confirm = form.elements.xac_nhan_mat_khau;
            if (next.value.length < 8 || new TextEncoder().encode(next.value).length > 72) next.setCustomValidity('Mật khẩu mới cần ít nhất 8 ký tự và tối đa 72 byte.');
            else if (next.value === current.value) next.setCustomValidity('Mật khẩu mới phải khác mật khẩu hiện tại.');
            if (confirm.value !== next.value) confirm.setCustomValidity('Mật khẩu xác nhận chưa trùng khớp.');
        }
        if (!form.reportValidity()) {
            event.preventDefault();
            return;
        }
    });
});

/* ===== QUẢN TRỊ: QUẢN LÝ TÀI KHOẢN ===== */
document.addEventListener('DOMContentLoaded', () => {
    const root = document.querySelector('.admin-accounts');
    if (!root) return;
    root.querySelectorAll('[data-account-confirm]').forEach(form => {
        form.addEventListener('submit', event => {
            if (!window.confirm(form.dataset.accountConfirm)) event.preventDefault();
        });
    });
    root.querySelectorAll('[data-account-password-toggle]').forEach(button => {
        const input = document.getElementById(button.getAttribute('aria-controls'));
        const label = button.getAttribute('aria-label').replace(/^Hiện /, '');
        button.addEventListener('click', () => {
            const reveal = input.type === 'password';
            input.type = reveal ? 'text' : 'password';
            button.setAttribute('aria-pressed', String(reveal));
            button.setAttribute('aria-label', `${reveal ? 'Ẩn' : 'Hiện'} ${label}`);
        });
    });
});

/* ===== TÀI KHOẢN: KIỂM TRA FORM TRƯỚC KHI GỬI ===== */
// Popover tin nhắn, thông báo và menu tài khoản trên thanh công cụ quản trị.
document.addEventListener('DOMContentLoaded', () => {
    const entries = [];
    document.querySelectorAll('[data-admin-popover], [data-admin-account]').forEach(root => {
        const toggle = root.querySelector('[data-admin-popover-toggle], [data-admin-account-toggle]');
        const panelId = toggle?.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!toggle || !panel) return;
        const setOpen = open => {
            toggle.setAttribute('aria-expanded', String(open));
            panel.hidden = !open;
        };
        entries.push({ root, toggle, panel, setOpen });
    });
    if (!entries.length) return;

    const closeAll = (except = null) => {
        entries.forEach(entry => {
            if (entry !== except) entry.setOpen(false);
        });
    };

    entries.forEach(entry => {
        entry.toggle.addEventListener('click', event => {
            event.stopPropagation();
            const shouldOpen = entry.panel.hidden;
            closeAll(entry);
            entry.setOpen(shouldOpen);
        });
        entry.root.addEventListener('keydown', event => {
            if (event.key === 'Escape' && !entry.panel.hidden) {
                entry.setOpen(false);
                entry.toggle.focus();
            }
        });
        entry.root.addEventListener('focusout', event => {
            if (event.relatedTarget && !entry.root.contains(event.relatedTarget)) {
                entry.setOpen(false);
            }
        });
    });

    document.addEventListener('click', event => {
        if (!entries.some(entry => entry.root.contains(event.target))) {
            closeAll();
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('[data-auth-form]');
    if (!form) return;
    const register = form.dataset.authMode === 'register';
    const fields = [...form.querySelectorAll('input:not([type="hidden"])')];
    const touched = new Set();
    const message = form.querySelector('[data-auth-message]');
    let submitted = false;

    function fieldMessage(input) {
        const value = input.value;
        switch (input.name) {
            case 'ho_ten':
                if (!value.trim()) return 'Vui lòng nhập họ và tên.';
                if (value.trim().length < 2) return 'Họ và tên cần ít nhất 2 ký tự.';
                return '';
            case 'email':
                if (!value.trim()) return 'Vui lòng nhập email.';
                if (input.validity.typeMismatch || /\s/.test(value.trim())) return 'Vui lòng nhập email đúng định dạng.';
                return '';
            case 'so_dien_thoai':
                if (!value.trim()) return 'Vui lòng nhập số điện thoại.';
                if (!/^\+?[0-9]{9,15}$/.test(value.replace(/[\s().-]/g, ''))) return 'Số điện thoại cần có từ 9 đến 15 chữ số.';
                return '';
            case 'mat_khau':
                if (!value) return 'Vui lòng nhập mật khẩu.';
                if (register && value.length < 8) return 'Mật khẩu cần ít nhất 8 ký tự.';
                if (register && new TextEncoder().encode(value).length > 72) return 'Mật khẩu không vượt quá 72 byte.';
                return '';
            case 'xac_nhan_mat_khau':
                if (!value) return 'Vui lòng nhập lại mật khẩu.';
                if (value !== form.elements.mat_khau.value) return 'Mật khẩu xác nhận chưa trùng khớp.';
                return '';
            default:
                return '';
        }
    }

    function validate(input) {
        const error = fieldMessage(input);
        const output = document.getElementById(`${input.id}-error`);
        input.setAttribute('aria-invalid', String(Boolean(error)));
        output.textContent = error;
        output.hidden = error === '';
        return error === '';
    }

    fields.forEach(input => {
        input.addEventListener('blur', () => { touched.add(input); validate(input); });
        input.addEventListener('input', () => {
            message.hidden = true;
            if (submitted || touched.has(input)) validate(input);
            if (input.name === 'mat_khau' && register && touched.has(form.elements.xac_nhan_mat_khau)) {
                validate(form.elements.xac_nhan_mat_khau);
            }
        });
    });

    form.querySelectorAll('[data-password-toggle]').forEach(button => {
        const input = document.getElementById(button.getAttribute('aria-controls'));
        const fieldName = input.name === 'xac_nhan_mat_khau' ? 'xác nhận mật khẩu' : 'mật khẩu';
        button.addEventListener('click', () => {
            const reveal = input.type === 'password';
            input.type = reveal ? 'text' : 'password';
            button.setAttribute('aria-pressed', String(reveal));
            button.setAttribute('aria-label', `${reveal ? 'Ẩn' : 'Hiện'} ${fieldName}`);
        });
    });

    form.addEventListener('submit', event => {
        submitted = true;
        const invalid = fields.filter(input => !validate(input));
        if (invalid.length) {
            event.preventDefault();
            message.hidden = false;
            message.textContent = 'Vui lòng kiểm tra các thông tin được đánh dấu bên dưới.';
            invalid[0].focus();
        }
    });
});

/* ===== ĐẶT TOUR: THÊM NGƯỜI THAM GIA VÀ ĐỒNG BỘ TẠM TÍNH ===== */
// Quản lý danh sách Người tham gia (Dynamic Form + JS) & Tạm tính đơn đặt
document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('[data-booking-form]');
    const money = value => `${new Intl.NumberFormat('vi-VN').format(value)} ₫`;

    // Trang đơn đặt: xác nhận trước khi hủy đơn.
    document.querySelectorAll('[data-confirm]').forEach(element => {
        element.addEventListener('submit', event => {
            if (!window.confirm(element.dataset.confirm)) event.preventDefault();
        });
    });

    if (!form) return;
    const list = form.querySelector('[data-participant-list]');
    const summary = document.querySelector('[data-booking-summary]');
    if (!list) return;

    const seatsLeft = parseInt(form.dataset.seatsLeft || '99', 10);
    const departureDate = form.dataset.departureDate || '';
    const rows = () => [...list.querySelectorAll('[data-participant]')];
    const typeOf = row => (row.dataset.type === 'tre_em' ? 'tre_em' : 'nguoi_lon');

    // Hàm tính tuổi dựa trên ngày sinh và ngày khởi hành
    function calculateAge(birthDateStr, departureDateStr) {
        if (!birthDateStr) return null;
        const birth = new Date(birthDateStr);
        if (isNaN(birth.getTime())) return null;
        const ref = departureDateStr ? new Date(departureDateStr) : new Date();
        let age = ref.getFullYear() - birth.getFullYear();
        const m = ref.getMonth() - birth.getMonth();
        if (m < 0 || (m === 0 && ref.getDate() < birth.getDate())) {
            age--;
        }
        return age;
    }

    // Kiểm tra tính hợp lệ về độ tuổi của hành khách
    function validatePassengerAge(row) {
        const type = typeOf(row);
        const dobInput = row.querySelector('[data-field="ngay_sinh"]');
        if (!dobInput) return;
        const dobVal = dobInput.value;
        const warningEl = row.querySelector('[data-age-warning]');

        if (!dobVal) {
            if (warningEl) {
                warningEl.hidden = true;
                warningEl.textContent = '';
            }
            return;
        }

        const age = calculateAge(dobVal, departureDate);
        if (!warningEl) return;

        if (age === null || age < 0) {
            warningEl.textContent = 'Ngày sinh không thể lớn hơn ngày khởi hành.';
            warningEl.className = 'booking-guest-age-note is-error';
            warningEl.hidden = false;
        } else if (type === 'nguoi_lon' && age < 12) {
            warningEl.textContent = `Tuổi tính được: ${age} tuổi. Người lớn phải từ 12 tuổi trở lên tính đến ngày khởi hành.`;
            warningEl.className = 'booking-guest-age-note is-error';
            warningEl.hidden = false;
        } else if (type === 'tre_em' && age >= 12) {
            warningEl.textContent = `Tuổi tính được: ${age} tuổi. Trẻ em phải dưới 12 tuổi tính đến ngày khởi hành. Vui lòng chọn Người lớn.`;
            warningEl.className = 'booking-guest-age-note is-error';
            warningEl.hidden = false;
        } else {
            warningEl.hidden = true;
            warningEl.textContent = '';
        }
    }

    // Đánh số lại thứ tự, cập nhật name dạng passengers[index][field] và kiểm soát nút Xóa, nút Thêm
    function renumber() {
        const counts = { nguoi_lon: 0, tre_em: 0 };
        const allRows = rows();

        allRows.forEach((row, index) => {
            const type = typeOf(row);
            counts[type] += 1;

            // Nhãn hiển thị: Người lớn 1, Người lớn 2, Trẻ em 1...
            const label = row.querySelector('[data-participant-label]');
            if (label) {
                const labelText = `${type === 'tre_em' ? 'Trẻ em' : 'Người lớn'} ${counts[type]}`;
                label.textContent = labelText;
            }

            // Đồng bộ tên input theo đúng mảng passengers[index][field] trong PHP
            row.querySelectorAll('input, select').forEach(fieldEl => {
                const fieldName = fieldEl.dataset.field;
                if (fieldName) {
                    fieldEl.name = `passengers[${index}][${fieldName}]`;
                }
            });

            // Nút xóa: vô hiệu hóa ở Người lớn 1 vì bắt buộc có ít nhất 1 người lớn
            const removeBtn = row.querySelector('[data-remove-participant]');
            if (removeBtn) {
                const isAdult1 = (type === 'nguoi_lon' && counts.nguoi_lon === 1);
                removeBtn.disabled = isAdult1;
                if (isAdult1) {
                    removeBtn.setAttribute('title', 'Người lớn 1 là bắt buộc, không thể xóa');
                } else {
                    removeBtn.removeAttribute('title');
                }
            }

            // Kiểm tra độ tuổi theo ngày sinh đã nhập
            validatePassengerAge(row);
        });

        // Kiểm soát giới hạn chỗ còn lại của lịch khởi hành
        const totalGuests = counts.nguoi_lon + counts.tre_em;
        const remaining = Math.max(0, seatsLeft - totalGuests);
        const limitReached = totalGuests >= seatsLeft || totalGuests >= 99;

        form.querySelectorAll('[data-add-participant]').forEach(button => {
            button.disabled = limitReached;
            if (limitReached) {
                button.setAttribute('title', `Đã đạt giới hạn tối đa ${seatsLeft} chỗ của chuyến`);
            } else {
                button.removeAttribute('title');
            }
        });

        const seatsRemainingEl = form.querySelector('[data-seats-remaining]');
        if (seatsRemainingEl) {
            seatsRemainingEl.textContent = remaining;
        }

        const seatsWarningEl = form.querySelector('[data-seats-warning]');
        if (seatsWarningEl) {
            seatsWarningEl.hidden = !limitReached;
        }

        return counts;
    }

        // Danh sách mã ưu đãi hợp lệ phía client (đồng bộ với DonDatModel::PROMO_CODES)
        const CLIENT_PROMO_CODES = {
            'ONTRIP10': { type: 'percent', value: 10, label: 'Giảm 10% tổng đơn' },
            'ONTRIP5': { type: 'percent', value: 5, label: 'Giảm 5% tổng đơn' },
            'HE2026': { type: 'fixed', value: 200000, label: 'Giảm 200.000 ₫' },
            'VIPTOUR': { type: 'fixed', value: 500000, label: 'Giảm 500.000 ₫' },
            'KHAMPHA': { type: 'percent', value: 8, label: 'Giảm 8% tri ân khách hàng' }
        };

        const hiddenPromoInput = form.querySelector('#booking-form-promo-input');
        const promoInputField = document.querySelector('#promo-input-field');
        const promoApplyBtn = document.querySelector('[data-apply-promo]');
        const promoMessageEl = document.querySelector('[data-promo-message]');
        let currentPromoCode = ((hiddenPromoInput ? hiddenPromoInput.value : '') || (promoInputField ? promoInputField.value : '')).trim().toUpperCase();

        // Phần 3: Hàm calculateTotal() tính lại giá tiền realtime và cập nhật Box Tạm tính
        function calculateTotal(counts) {
            if (!summary) return;
            const adultPrice = Number(form.dataset.adultPrice || 0);
            const childPrice = Number(form.dataset.childPrice || 0);

            const currentCounts = counts || {
                nguoi_lon: rows().filter(r => typeOf(r) !== 'tre_em').length,
                tre_em: rows().filter(r => typeOf(r) === 'tre_em').length
            };
            const adults = currentCounts.nguoi_lon;
            const children = currentCounts.tre_em;
            const guests = adults + children;

            const adultTotal = adults * adultPrice;
            const childTotal = children * childPrice;
            const subtotal = adultTotal + childTotal;

            // Ưu đãi nhóm: 5–9 khách giảm 5%, từ 10 khách giảm 10%
            const groupRate = guests >= 10 ? 10 : (guests >= 5 ? 5 : 0);
            const groupDiscount = Math.round(subtotal * groupRate / 100);

            // Áp dụng mã giảm giá voucher
            let promoDiscount = 0;
            const promoInfo = CLIENT_PROMO_CODES[currentPromoCode] || null;
            if (promoInfo) {
                if (promoInfo.type === 'percent') {
                    promoDiscount = Math.round(subtotal * promoInfo.value / 100);
                } else {
                    promoDiscount = Math.min(Math.max(0, subtotal - groupDiscount), promoInfo.value);
                }
            }

            const totalDiscount = groupDiscount + promoDiscount;
            const totalPayment = Math.max(0, subtotal - totalDiscount);

            const setText = (selector, value) => {
                const el = summary.querySelector(selector);
                if (el) el.textContent = value;
            };

            // Cập nhật số chỗ còn nhận trên sidebar
            const remainingSeats = Math.max(0, seatsLeft - guests);
            setText('[data-summary-seats-left]', remainingSeats);

            // Cập nhật người lớn & trẻ em
            setText('[data-summary-adult-count]', adults);
            setText('[data-summary-adult-total]', money(adultTotal));
            setText('[data-summary-child-count]', children);
            setText('[data-summary-child-total]', money(childTotal));

            const childLine = summary.querySelector('[data-summary-child-line]');
            if (childLine) childLine.hidden = (children === 0);

            // Cập nhật tổng trước ưu đãi
            setText('[data-summary-subtotal]', money(subtotal));

            // Cập nhật dòng giảm giá nhóm
            const discountLine = summary.querySelector('[data-summary-discount-line]');
            if (discountLine) discountLine.hidden = (groupRate === 0);
            setText('[data-summary-discount-rate]', `${groupRate}%`);
            setText('[data-summary-discount-amount]', `−${money(groupDiscount)}`);

            // Cập nhật dòng mã giảm giá voucher
            const promoLine = summary.querySelector('[data-summary-promo-line]');
            if (promoLine) {
                promoLine.hidden = (promoDiscount <= 0);
                setText('[data-summary-promo-code]', currentPromoCode);
                setText('[data-summary-promo-amount]', `−${money(promoDiscount)}`);
            }

            // Cập nhật Tổng thanh toán nổi bật
            setText('[data-summary-total]', money(totalPayment));

            // Đồng bộ mã giảm giá sang input ẩn trong form
            if (hiddenPromoInput) {
                hiddenPromoInput.value = promoInfo ? currentPromoCode : '';
            }

            // Bắn Custom Event thông báo cho các listener bên ngoài
            form.dispatchEvent(new CustomEvent('booking:summary-updated', {
                bubbles: true,
            detail: { adults, children, guests, subtotal, groupRate, groupDiscount, currentPromoCode, promoDiscount, totalPayment }
            }));
        }

        // Áp dụng mã giảm giá
        function applyPromoCode(codeToApply, showFeedback = true) {
            const cleanCode = (codeToApply || '').trim().toUpperCase();
            if (!cleanCode) {
                currentPromoCode = '';
                if (promoInputField) promoInputField.value = '';
                if (promoMessageEl) {
                    promoMessageEl.hidden = true;
                    promoMessageEl.textContent = '';
                    promoMessageEl.className = 'booking-promo-message';
                }
                calculateTotal();
                return;
            }

            if (promoInputField) promoInputField.value = cleanCode;

            if (CLIENT_PROMO_CODES[cleanCode]) {
                currentPromoCode = cleanCode;
                if (promoMessageEl && showFeedback) {
                    promoMessageEl.hidden = false;
                    promoMessageEl.className = 'booking-promo-message is-success';
                    promoMessageEl.textContent = `✓ Đã áp dụng mã ${cleanCode}: ${CLIENT_PROMO_CODES[cleanCode].label}`;
                }
            } else {
                currentPromoCode = '';
                if (promoMessageEl && showFeedback) {
                    promoMessageEl.hidden = false;
                    promoMessageEl.className = 'booking-promo-message is-error';
                    promoMessageEl.textContent = '✕ Mã ưu đãi không tồn tại hoặc đã hết hạn sử dụng.';
                }
            }
            calculateTotal();
        }

        if (promoApplyBtn && promoInputField) {
            promoApplyBtn.addEventListener('click', () => {
                applyPromoCode(promoInputField.value);
            });

            promoInputField.addEventListener('keydown', event => {
                if (event.key === 'Enter') {
                    event.preventDefault();
                    applyPromoCode(promoInputField.value);
                }
            });
        }

        // Các thẻ gợi ý mã ưu đãi
        document.querySelectorAll('[data-tag-promo]').forEach(tagBtn => {
            tagBtn.addEventListener('click', () => {
                const promoTag = tagBtn.dataset.tagPromo || '';
                if (promoInputField) promoInputField.value = promoTag;
                applyPromoCode(promoTag);
            });
        });

        // Nếu đã có sẵn mã giảm giá từ phiên trước, tự động kiểm tra và áp dụng
        if (currentPromoCode) {
            applyPromoCode(currentPromoCode, false);
        }

        // Bắt sự kiện thêm hành khách (+ Thêm người lớn / + Thêm trẻ em)
        form.querySelectorAll('[data-add-participant]').forEach(button => {
            button.addEventListener('click', () => {
                const currentTotal = rows().length;
                if (currentTotal >= seatsLeft || currentTotal >= 99) {
                    window.alert(`Lịch khởi hành này chỉ còn ${seatsLeft} chỗ trống.`);
                    return;
                }

                const type = button.dataset.addParticipant === 'tre_em' ? 'tre_em' : 'nguoi_lon';
                const template = form.querySelector(`[data-participant-template="${type}"]`);
                if (!template) return;

                list.appendChild(template.content.cloneNode(true));
                const newCounts = renumber();
                calculateTotal(newCounts);

                const added = rows().pop();
                const input = added && added.querySelector('[data-field="ho_ten"]');
                if (input) input.focus();
            });
        });

        // Bắt sự kiện xóa hành khách (vô hiệu hóa ở Người lớn 1)
        list.addEventListener('click', event => {
            const button = event.target.closest('[data-remove-participant]');
            if (!button || button.disabled) return;
            const row = button.closest('[data-participant]');
            if (!row) return;

            // Chặn xóa nếu là Người lớn 1
            const allRows = rows();
            const adultRows = allRows.filter(item => typeOf(item) !== 'tre_em');
            if (typeOf(row) === 'nguoi_lon' && (row === adultRows[0] || adultRows.length <= 1)) {
                return;
            }

            row.remove();
            const newCounts = renumber();
            calculateTotal(newCounts);
        });

        // Bắt sự kiện thay đổi ngày sinh để validate độ tuổi tức thì
        list.addEventListener('change', event => {
            if (event.target.matches('[data-field="ngay_sinh"]')) {
                const row = event.target.closest('[data-participant]');
                if (row) validatePassengerAge(row);
            }
        });

        // Phần 2: Đồng bộ 2 chiều giữa "Họ và tên người liên hệ" và "Người lớn 1" khi tick checkbox
        const syncCheckbox = form.querySelector('[data-sync-passenger]');
        const contactNameInput = form.querySelector('input[name="ho_ten"]');

        function getFirstAdultNameInput() {
            const firstAdultRow = form.querySelector('[data-participant][data-type="nguoi_lon"]');
            return firstAdultRow ? firstAdultRow.querySelector('[data-field="ho_ten"]') : null;
        }

        function syncContactToFirstAdult() {
            if (!syncCheckbox || !syncCheckbox.checked || !contactNameInput) return;
            const adult1Input = getFirstAdultNameInput();
            if (adult1Input && adult1Input.value !== contactNameInput.value) {
                adult1Input.value = contactNameInput.value;
            }
        }

        function syncFirstAdultToContact(e) {
            if (!syncCheckbox || !syncCheckbox.checked || !contactNameInput) return;
            const adult1Input = getFirstAdultNameInput();
            if (adult1Input && e.target === adult1Input && contactNameInput.value !== adult1Input.value) {
                contactNameInput.value = adult1Input.value;
            }
        }

        if (syncCheckbox && contactNameInput) {
            syncCheckbox.addEventListener('change', () => {
                if (syncCheckbox.checked) {
                    const adult1Input = getFirstAdultNameInput();
                    if (contactNameInput.value.trim() !== '') {
                        if (adult1Input) adult1Input.value = contactNameInput.value;
                    } else if (adult1Input && adult1Input.value.trim() !== '') {
                        contactNameInput.value = adult1Input.value;
                    }
                }
            });

            // Khi người dùng gõ vào ô Họ và tên ở Phần 2 -> tự động đồng bộ sang Người lớn 1 ở Phần 1
            contactNameInput.addEventListener('input', syncContactToFirstAdult);

            // Khi người dùng gõ vào ô Họ và tên của Người lớn 1 ở Phần 1 -> tự động đồng bộ ngược lại Phần 2
            list.addEventListener('input', syncFirstAdultToContact);

            // Khởi tạo ban đầu nếu checkbox đã được tích sẵn
            if (syncCheckbox.checked) {
                syncContactToFirstAdult();
            }
        }

        // Validate số điện thoại định dạng 10 số VN (bắt đầu bằng số 0)
        const phoneInput = form.querySelector('input[name="so_dien_thoai"]');
        if (phoneInput) {
            const validatePhone = () => {
                const val = phoneInput.value.trim();
                const vnPhoneRegex = /^0[0-9]{9}$/;
                if (val === '') {
                    phoneInput.setCustomValidity('Vui lòng nhập số điện thoại.');
                } else if (!vnPhoneRegex.test(val)) {
                    phoneInput.setCustomValidity('Số điện thoại phải gồm đúng 10 chữ số và bắt đầu bằng số 0 (ví dụ: 0912345678).');
                } else {
                    phoneInput.setCustomValidity('');
                }
            };
            phoneInput.addEventListener('input', validatePhone);
            phoneInput.addEventListener('blur', validatePhone);
        }

        // Xử lý chuyển đổi giao diện khi chọn phương thức thanh toán
        const paymentRadios = form.querySelectorAll('input[name="phuong_thuc_thanh_toan"]');
        const syncBookingQr = () => {
            const checked = form.querySelector('input[name="phuong_thuc_thanh_toan"]:checked');
            const method = checked ? checked.value : '';
            const qrPanel = form.querySelector('[data-vietqr-panel]');
            if (!qrPanel) return;
            const showQr = method === 'chuyen_khoan' || method === 'the';
            qrPanel.hidden = !showQr;
            qrPanel.querySelectorAll('[data-vietqr-mode]').forEach(card => {
                card.hidden = card.getAttribute('data-vietqr-mode') !== method;
            });
        };
        paymentRadios.forEach(radio => {
            radio.addEventListener('change', () => {
                form.querySelectorAll('.booking-payment-option').forEach(opt => {
                    opt.classList.toggle('is-selected', opt.contains(radio) && radio.checked);
                });
                syncBookingQr();
            });
        });
        form.addEventListener('booking:summary-updated', event => {
            if (!event.detail || typeof event.detail.totalPayment !== 'number') return;
            const vndText = `${Number(event.detail.totalPayment).toLocaleString('vi-VN')} VND`;
            form.querySelectorAll('[data-vietqr-amount]').forEach(el => {
                el.textContent = vndText;
            });
        });
        syncBookingQr();

        // Validate toàn bộ form trước khi submit về máy chủ PHP
        form.addEventListener('submit', event => {
            let firstInvalidField = null;
            let errorMessage = '';

            // 1. Kiểm tra danh sách hành khách
            const allRows = rows();
            let adultsCount = 0;
            let childrenCount = 0;

            for (let i = 0; i < allRows.length; i++) {
                const row = allRows[i];
                const type = typeOf(row);
                const guestNum = i + 1;
                const guestLabel = `${type === 'tre_em' ? 'Trẻ em' : 'Người lớn'} ${guestNum}`;

                const nameInput = row.querySelector('[data-field="ho_ten"]');
                const dobInput = row.querySelector('[data-field="ngay_sinh"]');
                const cccdInput = row.querySelector('[data-field="cccd"]');

                // Kiểm tra họ tên
                const nameVal = nameInput ? nameInput.value.trim() : '';
                if (nameVal.length < 2 || nameVal.length > 120) {
                    firstInvalidField = firstInvalidField || nameInput;
                    errorMessage = errorMessage || `Họ tên ${guestLabel} cần từ 2 đến 120 ký tự.`;
                    break;
                }

                // Kiểm tra ngày sinh
                const dobVal = dobInput ? dobInput.value : '';
                if (!dobVal) {
                    firstInvalidField = firstInvalidField || dobInput;
                    errorMessage = errorMessage || `Vui lòng nhập ngày sinh cho ${guestLabel}.`;
                    break;
                }
                const age = calculateAge(dobVal, departureDate);
                if (age === null || age < 0) {
                    firstInvalidField = firstInvalidField || dobInput;
                    errorMessage = errorMessage || `Ngày sinh của ${guestLabel} không hợp lệ hoặc lớn hơn ngày khởi hành.`;
                    break;
                }
                if (type === 'nguoi_lon' && age < 12) {
                    firstInvalidField = firstInvalidField || dobInput;
                    errorMessage = errorMessage || `${guestLabel} phải từ 12 tuổi trở lên tính đến ngày khởi hành.`;
                    break;
                }
                if (type === 'tre_em' && age >= 12) {
                    firstInvalidField = firstInvalidField || dobInput;
                    errorMessage = errorMessage || `${guestLabel} phải dưới 12 tuổi tính đến ngày khởi hành.`;
                    break;
                }

                // Kiểm tra CCCD đối với người lớn
                if (type === 'nguoi_lon') {
                    adultsCount++;
                    const cccdVal = cccdInput ? cccdInput.value.trim() : '';
                    if (cccdVal.length < 6 || cccdVal.length > 30) {
                        firstInvalidField = firstInvalidField || cccdInput;
                        errorMessage = errorMessage || `Bắt buộc nhập CCCD / Hộ chiếu hợp lệ (6-30 ký tự) cho ${guestLabel}.`;
                        break;
                    }
                } else {
                    childrenCount++;
                }
            }

            // Kiểm tra số lượng người lớn tối thiểu
            if (!firstInvalidField && adultsCount < 1) {
                errorMessage = 'Đơn đặt cần ít nhất một hành khách là người lớn.';
                firstInvalidField = form.querySelector('[data-add-participant="nguoi_lon"]') || form;
            }

            // Kiểm tra tổng số chỗ
            if (!firstInvalidField && (adultsCount + childrenCount > seatsLeft)) {
                errorMessage = `Số lượng khách (${adultsCount + childrenCount}) vượt quá số chỗ còn lại của chuyến (${seatsLeft} chỗ).`;
                firstInvalidField = form;
            }

            // 2. Kiểm tra thông tin người liên hệ
            if (!firstInvalidField) {
                const contactName = contactNameInput ? contactNameInput.value.trim() : '';
                if (contactName.length < 2 || contactName.length > 120) {
                    firstInvalidField = contactNameInput;
                    errorMessage = 'Họ tên người liên hệ cần từ 2 đến 120 ký tự.';
                }
            }

            if (!firstInvalidField) {
                const emailInput = form.querySelector('input[name="email"]');
                const emailVal = emailInput ? emailInput.value.trim() : '';
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(emailVal)) {
                    firstInvalidField = emailInput;
                    errorMessage = 'Vui lòng nhập địa chỉ email người liên hệ đúng định dạng.';
                }
            }

            if (!firstInvalidField && phoneInput) {
                const phoneVal = phoneInput.value.trim();
                const vnPhoneRegex = /^0[0-9]{9}$/;
                if (!vnPhoneRegex.test(phoneVal)) {
                    firstInvalidField = phoneInput;
                    errorMessage = 'Số điện thoại người liên hệ phải gồm đúng 10 chữ số và bắt đầu bằng số 0.';
                }
            }

            // 3. Kiểm tra phương thức thanh toán
            if (!firstInvalidField) {
                const selectedMethod = form.querySelector('input[name="phuong_thuc_thanh_toan"]:checked');
                if (!selectedMethod) {
                    firstInvalidField = form.querySelector('input[name="phuong_thuc_thanh_toan"]');
                    errorMessage = 'Vui lòng chọn một phương thức thanh toán.';
                }
            }

            // 4. Kiểm tra checkbox đồng ý điều khoản
            if (!firstInvalidField) {
                const termsCheckbox = form.querySelector('[data-agree-terms]');
                if (!termsCheckbox || !termsCheckbox.checked) {
                    firstInvalidField = termsCheckbox;
                    errorMessage = 'Bạn cần tích chọn đồng ý với điều khoản dịch vụ & chính sách hủy tour của OnTrip.';
                }
            }

            // Nếu có trường không hợp lệ, chặn submit, cuộn đến phần tử và cảnh báo
            if (firstInvalidField) {
                event.preventDefault();
                if (firstInvalidField.scrollIntoView) {
                    firstInvalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                if (firstInvalidField.focus) {
                    firstInvalidField.focus();
                }
                if (errorMessage) {
                    window.alert(errorMessage);
                }
            }
        });

        // Tự động bung sẵn đủ số lượng Người lớn và Trẻ em lấy từ trang chi tiết tour
        function autoPopulateParticipantsFromSelection() {
            const urlParams = new URLSearchParams(window.location.search);
            let targetAdults = parseInt(urlParams.get('adults'), 10);
            let targetChildren = parseInt(urlParams.get('children'), 10);

            // Fallback: nếu URL bị mất query param, đọc từ sessionStorage do trang chi tiết tour lưu
            if (isNaN(targetAdults) && isNaN(targetChildren)) {
                try {
                    const saved = JSON.parse(sessionStorage.getItem('ontrip_booking_guests') || '{}');
                    if (saved && (saved.adults !== undefined || saved.children !== undefined)) {
                        targetAdults = parseInt(saved.adults, 10);
                        targetChildren = parseInt(saved.children, 10);
                    }
                } catch (_) {}
            }

            if (isNaN(targetAdults) || targetAdults < 1) targetAdults = 1;
            if (isNaN(targetChildren) || targetChildren < 0) targetChildren = 0;

            const maxCapacity = parseInt(form.dataset.seatsLeft || '99', 10);
            if (targetAdults + targetChildren > maxCapacity) {
                targetAdults = Math.max(1, Math.min(targetAdults, maxCapacity));
                targetChildren = Math.max(0, maxCapacity - targetAdults);
            }

            // Đếm số người lớn và trẻ em hiện đang có trong HTML
            let currentAdults = rows().filter(r => typeOf(r) !== 'tre_em').length;
            let currentChildren = rows().filter(r => typeOf(r) === 'tre_em').length;

            // Bổ sung người lớn cho đủ targetAdults
            const adultTemplate = form.querySelector('[data-participant-template="nguoi_lon"]');
            while (currentAdults < targetAdults && adultTemplate && rows().length < maxCapacity) {
                list.appendChild(adultTemplate.content.cloneNode(true));
                currentAdults++;
            }

            // Bổ sung trẻ em cho đủ targetChildren
            const childTemplate = form.querySelector('[data-participant-template="tre_em"]');
            while (currentChildren < targetChildren && childTemplate && rows().length < maxCapacity) {
                list.appendChild(childTemplate.content.cloneNode(true));
                currentChildren++;
            }

            // Dọn dẹp storage sau khi đã nạp
            try {
                sessionStorage.removeItem('ontrip_booking_guests');
            } catch (_) {}
        }

        autoPopulateParticipantsFromSelection();
        const initialCounts = renumber();
        calculateTotal(initialCounts);
    });

// Native details giu chuong thong bao hoat dong khi khong co JavaScript.
document.addEventListener('DOMContentLoaded', () => {
    const notifications = document.querySelector('.customer-notifications');
    if (!notifications) return;
    document.addEventListener('click', event => {
        if (!notifications.contains(event.target)) notifications.open = false;
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && notifications.open) {
            notifications.open = false;
            notifications.querySelector('summary').focus();
        }
    });
});


// Trang Lien he: tuong tac muot ma cho cac the chu de tu van
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('.contact-form');
    if (!contactForm) return;

    const topicPills = contactForm.querySelectorAll('.topic-pill');
    topicPills.forEach(pill => {
        const radio = pill.querySelector('input[type="radio"]');
        if (!radio) return;
        radio.addEventListener('change', () => {
            topicPills.forEach(p => p.classList.remove('is-active'));
            if (radio.checked) pill.classList.add('is-active');
        });
    });
});


// Trang Lien he: slider banner rieng biet (hoan toan doc lap voi trang chu, chuyen slide sau 7s)
document.addEventListener('DOMContentLoaded', () => {
    const slider = document.querySelector('.contact-slider');
    if (!slider) return;

    const slides = [...slider.querySelectorAll('.contact-slider-slide')];
    const dots = [...slider.querySelectorAll('.contact-slider-dot')];
    const prevBtn = slider.querySelector('.contact-slider-prev');
    const nextBtn = slider.querySelector('.contact-slider-next');
    if (!slides.length) return;

    const INTERVAL = 7000;
    let current = 0;
    let timer = null;
    let isHovered = false;

    function goTo(index) {
        current = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => {
            const active = i === current;
            slide.classList.toggle('is-active', active);
            slide.setAttribute('aria-hidden', String(!active));
        });
        dots.forEach((dot, i) => {
            const active = i === current;
            dot.classList.toggle('is-active', active);
            dot.setAttribute('aria-current', String(active));
        });
    }

    function resetTimer() {
        clearInterval(timer);
        if (!isHovered && !document.hidden) {
            timer = setInterval(() => goTo(current + 1), INTERVAL);
        }
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            goTo(current - 1);
            resetTimer();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            goTo(current + 1);
            resetTimer();
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goTo(index);
            resetTimer();
        });
    });

    slider.addEventListener('mouseenter', () => {
        isHovered = true;
        resetTimer();
    });

    slider.addEventListener('mouseleave', () => {
        isHovered = false;
        resetTimer();
    });

    document.addEventListener('visibilitychange', resetTimer);

    goTo(0);
    resetTimer();
});

// Tính năng Đánh giá tour (Review & Rating System)
document.addEventListener('DOMContentLoaded', () => {
    // 1. Phản hồi nhãn đánh giá sao tương tác
    const starPicker = document.querySelector('.rating-stars-input');
    const feedbackText = document.getElementById('rating-text-feedback');
    const starLabels = {
        '5': 'Tuyệt vời',
        '4': 'Rất tốt',
        '3': 'Bình thường',
        '2': 'Tạm được',
        '1': 'Chưa hài lòng'
    };

    if (starPicker && feedbackText) {
        const getCheckedValue = () => {
            const checked = starPicker.querySelector('input[name="so_sao"]:checked');
            return checked ? checked.value : '5';
        };

        starPicker.querySelectorAll('label').forEach(label => {
            label.addEventListener('mouseenter', () => {
                const inputId = label.getAttribute('for');
                const radio = document.getElementById(inputId);
                if (radio && starLabels[radio.value]) {
                    feedbackText.textContent = starLabels[radio.value];
                }
            });
        });

        starPicker.addEventListener('mouseleave', () => {
            const val = getCheckedValue();
            feedbackText.textContent = starLabels[val] || 'Tuyệt vời';
        });

        starPicker.querySelectorAll('input[name="so_sao"]').forEach(radio => {
            radio.addEventListener('change', () => {
                feedbackText.textContent = starLabels[radio.value] || 'Tuyệt vời';
            });
        });
    }

    // 2. Cuộn mượt đến form đánh giá khi click "Viết đánh giá" / "Sửa đánh giá"
    document.querySelectorAll('.review-btn-scroll').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetId = btn.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                const targetEl = document.querySelector(targetId);
                if (targetEl) {
                    e.preventDefault();
                    targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    const textarea = targetEl.querySelector('textarea');
                    if (textarea) setTimeout(() => textarea.focus(), 400);
                }
            }
        });
    });

    // 3. Xác nhận xóa đánh giá
    const deleteBtn = document.getElementById('btn-delete-review');
    const deleteForm = document.getElementById('delete-review-form');
    if (deleteBtn && deleteForm) {
        deleteBtn.addEventListener('click', () => {
            if (confirm('Bạn có chắc chắn muốn xóa đánh giá của mình không?')) {
                deleteForm.submit();
            }
        });
    }

    // 4. Lọc đánh giá theo số sao (client-side)
    const filterPills = document.querySelectorAll('#review-filters .review-pill-btn');
    const reviewItems = document.querySelectorAll('#review-items-wrapper .review-item');
    const emptyNotice = document.getElementById('review-filter-empty');

    function applyStarFilter(filterVal) {
        filterPills.forEach(p => p.classList.toggle('is-active', p.dataset.filter === filterVal));
        let visibleCount = 0;
        reviewItems.forEach(item => {
            const stars = item.dataset.stars;
            const match = (filterVal === 'all' || stars === filterVal);
            item.style.display = match ? '' : 'none';
            if (match) visibleCount++;
        });

        if (emptyNotice) {
            emptyNotice.style.display = (visibleCount === 0 && reviewItems.length > 0) ? 'block' : 'none';
        }
    }

    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            applyStarFilter(pill.dataset.filter || 'all');
        });
    });

    // Cho phép click vào từng thanh tỷ lệ sao để lọc
    document.querySelectorAll('.rating-bar-row[data-star-filter]').forEach(row => {
        row.addEventListener('click', () => {
            const star = row.dataset.starFilter;
            applyStarFilter(star);
            const reviewListSection = document.querySelector('.reviews-list-container');
            if (reviewListSection) {
                reviewListSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});

// Chi tiết đơn đặt: Nút sao chép mã đơn nhanh (Copy to Clipboard)
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-copy-target], [data-copy-text]').forEach(button => {
        button.addEventListener('click', async () => {
            const targetSelector = button.dataset.copyTarget;
            const targetEl = document.querySelector(targetSelector);
            const textToCopy = targetEl ? targetEl.textContent.trim() : (button.dataset.copyText || '');
            if (!textToCopy) return;

            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(textToCopy);
                } else {
                    const tempInput = document.createElement('textarea');
                    tempInput.value = textToCopy;
                    tempInput.style.position = 'fixed';
                    tempInput.style.opacity = '0';
                    document.body.appendChild(tempInput);
                    tempInput.focus();
                    tempInput.select();
                    document.execCommand('copy');
                    document.body.removeChild(tempInput);
                }

                const labelEl = button.querySelector('.copy-label') || button;
                const originalText = labelEl.textContent;
                button.classList.add('is-copied');
                labelEl.textContent = 'Đã chép! ✓';

                setTimeout(() => {
                    button.classList.remove('is-copied');
                    labelEl.textContent = originalText;
                }, 2000);
            } catch (err) {
                console.error('Không thể sao chép:', err);
            }
        });
    });
});

// Chi tiết đơn đặt: Mở và đóng Modal Lịch trình & Chính sách hoàn hủy
document.addEventListener('DOMContentLoaded', () => {
    // Mở modal
    document.querySelectorAll('[data-modal-open]').forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.dataset.modalOpen;
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.add('is-open');
                modal.setAttribute('aria-hidden', 'false');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Đóng modal
    function closeModal(modal) {
        if (!modal) return;
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.order-modal-backdrop').forEach(modal => {
        // Click các nút có attribute data-modal-close
        modal.querySelectorAll('[data-modal-close]').forEach(closeBtn => {
            closeBtn.addEventListener('click', () => closeModal(modal));
        });

        // Click ra ngoài vùng thẻ card để đóng
        modal.addEventListener('click', e => {
            if (e.target === modal) {
                closeModal(modal);
            }
        });
    });

    // Đóng modal bằng phím Escape
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            const openModal = document.querySelector('.order-modal-backdrop.is-open');
            if (openModal) {
                closeModal(openModal);
            }
        }
    });
});


// Chi tiết đơn đặt: Xử lý Radio Cards chọn phương thức thanh toán
document.addEventListener('DOMContentLoaded', () => {
    const radioCards = document.querySelectorAll('.payment-radio-card');
    if (!radioCards.length) return;

    const syncDetailQr = (method) => {
        const qrPanel = document.querySelector('#order-payment-sidebar-form [data-vietqr-panel]');
        if (!qrPanel) return;
        const showQr = method === 'chuyen_khoan' || method === 'the';
        qrPanel.hidden = !showQr;
        qrPanel.querySelectorAll('[data-vietqr-mode]').forEach(card => {
            card.hidden = card.getAttribute('data-vietqr-mode') !== method;
        });
    };

    radioCards.forEach(card => {
        const input = card.querySelector('input[type="radio"][name="phuong_thuc"]');
        if (!input) return;

        input.addEventListener('change', () => {
            radioCards.forEach(c => c.classList.remove('is-selected'));
            if (input.checked) {
                card.classList.add('is-selected');
                syncDetailQr(input.value);
            }
        });

        card.addEventListener('click', () => {
            if (!input.checked) {
                input.checked = true;
                input.dispatchEvent(new Event('change', { bubbles: true }));
            }
        });
    });

    const initialChecked = document.querySelector('.payment-radio-card input[type="radio"][name="phuong_thuc"]:checked');
    if (initialChecked) {
        syncDetailQr(initialChecked.value);
    }
});


// Danh sách đơn đặt của tôi: Tìm kiếm nhanh & Lọc theo Tabs trạng thái
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('order-search-input');
    const searchClearBtn = document.getElementById('order-search-clear');
    const statusTabs = document.querySelectorAll('.order-status-tab');
    const orderCards = document.querySelectorAll('#order-cards-list .order-card');
    const emptyNotice = document.getElementById('order-filter-empty');
    const resetFilterBtn = document.getElementById('btn-reset-order-filter');

    if (!orderCards.length && !searchInput) return;

    function removeVietnameseTones(str) {
        if (!str) return '';
        str = str.toLowerCase();
        str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, 'a');
        str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, 'e');
        str = str.replace(/ì|í|ị|ỉ|ĩ/g, 'i');
        str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, 'o');
        str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, 'u');
        str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, 'y');
        str = str.replace(/đ/g, 'd');
        return str;
    }

    let activeFilter = 'all';
    // Đọc trạng thái từ tab đang active ban đầu (theo URL GET ?status=...)
    const initialActiveTab = document.querySelector('.order-status-tab.is-active');
    if (initialActiveTab && initialActiveTab.dataset.statusFilter) {
        activeFilter = initialActiveTab.dataset.statusFilter;
    }

    function filterOrders() {
        const keyword = searchInput ? removeVietnameseTones(searchInput.value.trim()) : '';
        let visibleCount = 0;

        orderCards.forEach(card => {
            const cardStatus = card.dataset.orderStatus || '';
            const cardSearchText = card.dataset.searchText || removeVietnameseTones(card.textContent);

            const matchStatus = (activeFilter === 'all' || cardStatus === activeFilter);
            const matchKeyword = (!keyword || cardSearchText.includes(keyword));

            if (matchStatus && matchKeyword) {
                card.style.display = '';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        if (emptyNotice) {
            emptyNotice.hidden = visibleCount > 0;
        }

        // Cập nhật URL parameter mà không tải lại trang
        if (window.history && window.history.replaceState) {
            const url = new URL(window.location.href);
            if (activeFilter === 'all') {
                url.searchParams.delete('status');
            } else {
                url.searchParams.set('status', activeFilter);
            }
            window.history.replaceState(null, '', url.toString());
        }
    }

    // Sự kiện click chọn tab
    statusTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            statusTabs.forEach(t => t.classList.remove('is-active'));
            tab.classList.add('is-active');
            activeFilter = tab.dataset.statusFilter || 'all';
            filterOrders();
        });
    });

    // Sự kiện gõ tìm kiếm
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            if (searchClearBtn) {
                searchClearBtn.hidden = searchInput.value.length === 0;
            }
            filterOrders();
        });
    }

    // Nút xóa tìm kiếm
    if (searchClearBtn) {
        searchClearBtn.addEventListener('click', () => {
            if (searchInput) {
                searchInput.value = '';
                searchClearBtn.hidden = true;
                searchInput.focus();
                filterOrders();
            }
        });
    }

    // Nút đặt lại bộ lọc
    if (resetFilterBtn) {
        resetFilterBtn.addEventListener('click', () => {
            if (searchInput) {
                searchInput.value = '';
                if (searchClearBtn) searchClearBtn.hidden = true;
            }
            statusTabs.forEach(t => {
                t.classList.toggle('is-active', (t.dataset.statusFilter || '') === 'all');
            });
            activeFilter = 'all';
            filterOrders();
        });
    }

    // Kích hoạt lọc lần đầu nếu tab ban đầu khác 'all'
    if (activeFilter !== 'all') {
        filterOrders();
    }
});


// Danh sách đơn đặt: Mở modal hủy đơn nhanh
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-cancel-modal-trigger]').forEach(btn => {
        btn.addEventListener('click', () => {
            const orderCode = btn.dataset.orderCode || '';
            const tourName = btn.dataset.tourName || '';
            const modal = document.getElementById('list-cancel-order-modal');
            if (!modal) return;

            const inputCode = document.getElementById('cancel-modal-order-code');
            const codeDisplay = document.getElementById('cancel-modal-code-display');
            const tourDisplay = document.getElementById('cancel-modal-tour-display');

            if (inputCode) inputCode.value = orderCode;
            if (codeDisplay) codeDisplay.textContent = orderCode;
            if (tourDisplay) tourDisplay.textContent = 'Hủy đơn đặt: ' + tourName;

            modal.classList.add('is-open');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    });
});

// Gửi yêu cầu tư vấn bằng fetch; form POST thông thường vẫn dùng được khi tắt JS.
document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('[data-contact-async]');
    if (!form || !window.fetch || !window.FormData || !window.AbortController) return;
    const card = form.closest('.contact-form-card');
    const feedback = card.querySelector('[data-contact-feedback]');
    const button = form.querySelector('.contact-submit-btn');
    const label = button.querySelector('span');
    const originalLabel = label.textContent;
    const spinner = document.createElement('span');
    spinner.className = 'contact-submit-spinner';
    spinner.setAttribute('aria-hidden', 'true');
    spinner.hidden = true;
    button.append(spinner);
    let sending = false;

    function notify(success, message) {
        feedback.classList.remove('is-visible', 'contact-alert-success', 'contact-alert-error');
        feedback.classList.add(success ? 'contact-alert-success' : 'contact-alert-error');
        feedback.querySelector('[data-contact-feedback-title]').textContent = success ? 'Đã gửi tin nhắn!' : 'Chưa gửi được tin nhắn';
        feedback.querySelector('[data-contact-feedback-message]').textContent = message;
        const feedbackAction = feedback.querySelector('[data-contact-feedback-action]');
        if (feedbackAction) feedbackAction.hidden = true;
        feedback.querySelector('[data-contact-feedback-icon]').toggleAttribute('hidden', !success);
        feedback.setAttribute('role', success ? 'status' : 'alert');
        feedback.setAttribute('aria-live', success ? 'polite' : 'assertive');
        feedback.hidden = false;
        requestAnimationFrame(() => feedback.classList.add('is-visible'));
        feedback.focus({ preventScroll: true });
        const rect = feedback.getBoundingClientRect();
        if (rect.top < 90 || rect.bottom > window.innerHeight) {
            feedback.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center' });
        }
    }

    function clearErrors() {
        form.querySelectorAll('.contact-error').forEach(error => error.remove());
        form.querySelectorAll('[aria-invalid], .is-invalid').forEach(input => {
            input.classList.remove('is-invalid');
            input.removeAttribute('aria-invalid');
            input.removeAttribute('aria-describedby');
        });
        card.querySelectorAll('.contact-alert:not([data-contact-feedback])').forEach(alert => alert.remove());
    }

    function showFieldErrors(errors) {
        for (const [name, message] of Object.entries(errors || {})) {
            const input = form.elements.namedItem(name);
            if (!(input instanceof HTMLElement) || !input.closest('.contact-field')) continue;
            input.classList.add('is-invalid');
            input.setAttribute('aria-invalid', 'true');
            const error = document.createElement('p');
            error.id = 'contact-async-error-' + name;
            error.className = 'contact-error';
            error.textContent = message;
            input.setAttribute('aria-describedby', error.id);
            input.closest('.contact-field').append(error);
        }
    }

    form.addEventListener('submit', async event => {
        event.preventDefault();
        if (sending) return;
        sending = true;
        clearErrors();
        feedback.hidden = true;
        const payload = new FormData(form);
        button.disabled = true;
        button.classList.add('is-loading');
        label.textContent = 'Đang gửi tin nhắn…';
        spinner.hidden = false;
        form.setAttribute('aria-busy', 'true');
        const fields = [...form.querySelectorAll('input:not([type="hidden"]), textarea, select')].filter(input => !input.disabled);
        fields.forEach(input => { input.disabled = true; });
        const abort = new AbortController();
        const timer = setTimeout(() => abort.abort(), 25000);
        try {
            const response = await fetch(form.action, {
                method: 'POST', body: payload, credentials: 'same-origin',
                headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
                signal: abort.signal
            });
            if (!response.headers.get('content-type')?.includes('application/json')) throw new Error('Unexpected response');
            const data = await response.json();
            if (response.ok && data.success === true) {
                form.reset();
                form.querySelectorAll('.topic-pill').forEach(pill => pill.classList.toggle('is-active', !!pill.querySelector('input:checked')));
                notify(true, data.message);
            } else {
                showFieldErrors(data.errors);
                notify(false, data.message || 'Vui lòng thử lại sau ít phút.');
            }
            const action = feedback.querySelector('[data-contact-feedback-action]');
            const target = data.success ? data.conversation_url : data.login_url;
            if (action && typeof target === 'string') {
                const url = new URL(target, location.href);
                if (url.origin === location.origin) {
                    action.href = url.href;
                    action.textContent = data.success ? 'Mở cuộc trò chuyện →' : 'Đăng nhập để tiếp tục →';
                    action.hidden = false;
                }
            }
            if (typeof data.form_token === 'string') {
                form.elements.ma_gui.value = data.form_token;
                form.elements.ma_gui.defaultValue = data.form_token;
            }
            if (typeof data.csrf_token === 'string') {
                form.elements.csrf_token.value = data.csrf_token;
                form.elements.csrf_token.defaultValue = data.csrf_token;
            }
        } catch (error) {
            notify(false, 'Chưa nhận được xác nhận từ máy chủ. Nội dung vẫn được giữ lại; bạn có thể kiểm tra kết nối rồi bấm gửi lại.');
        } finally {
            clearTimeout(timer);
            fields.forEach(input => { input.disabled = false; });
            button.disabled = false;
            button.classList.remove('is-loading');
            spinner.hidden = true;
            label.textContent = originalLabel;
            form.removeAttribute('aria-busy');
            sending = false;
        }
    });
});

// Hội thoại tư vấn: gửi nền và lấy tin mới khi đang mở trang, không tải lại trang.
document.addEventListener('DOMContentLoaded', () => {
    const chat = document.querySelector('[data-consultation-chat]');
    if (!chat || !window.fetch || !window.AbortController) return;
    const form = chat.querySelector('[data-chat-form]');
    const messages = chat.querySelector('[data-chat-messages]');
    const scroll = chat.querySelector('[data-chat-scroll]');
    const older = chat.querySelector('[data-chat-older]');
    const refresh = chat.querySelector('[data-chat-refresh]');
    const status = chat.querySelector('[data-chat-status]');
    const textarea = form.elements.noi_dung;
    const button = form.querySelector('button[type="submit"]');
    const role = chat.dataset.chatRole;
    const baseUrl = new URL(chat.dataset.chatUrl, location.href);
    const currentStatusBadge = chat.closest('.admin-chat-conversation')?.querySelector('[data-chat-current-status]');

    function syncWorkflow(workflow) {
        if (!workflow || !currentStatusBadge || !workflow.trang_thai) return;
        const labels = { moi: 'Mới', dang_xu_ly: 'Đang xử lý', da_xu_ly: 'Đã xử lý' };
        if (labels[workflow.trang_thai]) {
            currentStatusBadge.textContent = labels[workflow.trang_thai];
            currentStatusBadge.className = `admin-chat-status status-${workflow.trang_thai}`;
        }
    }

    const known = new Set([...messages.querySelectorAll('[data-message-id]')].map(item => Number(item.dataset.messageId)));
    let sending = false, fetching = false, stopped = false, pollError = false;
    const controllers = new Set();
    refresh.hidden = false;

    async function request(url, options = {}) {
        const controller = new AbortController();
        controllers.add(controller);
        const timeout = setTimeout(() => controller.abort(), 20000);
        try {
            const response = await fetch(url, { ...options, credentials: 'same-origin', signal: controller.signal,
                headers: { Accept: 'application/json', ...(options.headers || {}) } });
            if (!response.headers.get('content-type')?.includes('application/json')) throw new Error('Phiên làm việc có thể đã hết hạn. Vui lòng tải lại trang hoặc đăng nhập lại.');
            const data = await response.json();
            if (!response.ok || data.success !== true) {
                if ([401, 403, 404].includes(response.status)) stopped = true;
                throw new Error(data.message || 'Chưa thể cập nhật cuộc trò chuyện.');
            }
            return data;
        } finally { clearTimeout(timeout); controllers.delete(controller); }
    }

    function addItems(items, prepend = false, forceScroll = false) {
        const nearEnd = scroll.scrollHeight - scroll.scrollTop - scroll.clientHeight < 100;
        const oldHeight = scroll.scrollHeight;
        const fragment = document.createDocumentFragment();
        for (const item of items || []) {
            const id = Number(item.id_tin_nhan);
            if (!Number.isSafeInteger(id) || known.has(id)) continue;
            known.add(id);
            const bubble = document.createElement('article');
            bubble.className = 'chat-bubble';
            if ((role === 'staff') === (item.vai_tro_gui === 'nhan_vien')) bubble.classList.add('is-own');
            bubble.dataset.messageId = id;
            const name = document.createElement('strong');
            name.textContent = item.ten_nguoi_gui + (item.vai_tro_gui === 'nhan_vien' ? ' · OnTrip' : '');
            const text = document.createElement('p'); text.textContent = item.noi_dung;
            const time = document.createElement('time');
            const date = new Date(String(item.tao_luc).replace(' ', 'T'));
            time.textContent = Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' ' + date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
            bubble.append(name, text, time); fragment.append(bubble);
        }
        if (prepend) { messages.prepend(fragment); scroll.scrollTop += scroll.scrollHeight - oldHeight; }
        else { messages.append(fragment); if (nearEnd || forceScroll) scroll.scrollTop = scroll.scrollHeight; }
    }

    function updateBadge(count) {
        if (!Number.isInteger(count)) return;
        const toggle = document.querySelector('.notification-toggle');
        if (!toggle) return;
        toggle.setAttribute('aria-label', `Thông báo, ${count} chưa đọc`);
        let badge = toggle.querySelector('.notification-count');
        if (count > 0) {
            if (!badge) { badge = document.createElement('span'); badge.className = 'notification-count'; badge.setAttribute('aria-hidden', 'true'); toggle.append(badge); }
            badge.textContent = count > 99 ? '99+' : count;
        } else if (badge) badge.remove();
    }

    async function load(previous = false) {
        if (fetching || stopped || (document.hidden && !previous)) return;
        fetching = true;
        const url = new URL(baseUrl);
        url.searchParams.set('messages', '1');
        if (previous) url.searchParams.set('before', known.size ? Math.min(...known) : 0);
        else if (known.size) url.searchParams.set('after', Math.max(...known));
        try {
            const data = await request(url);
            addItems(data.items, previous);
            syncWorkflow(data.workflow);
            if (previous) older.hidden = !data.has_older;
            if (typeof data.csrf_token === 'string' && !sending) form.elements.csrf_token.value = data.csrf_token;
            updateBadge(data.unread_count);
            if (pollError) { status.textContent = ''; pollError = false; }
        } catch (error) {
            status.textContent = error.name === 'AbortError' ? 'Kết nối chậm. Tin nhắn sẽ được cập nhật khi kết nối lại.' : error.message;
            pollError = true;
        } finally { fetching = false; }
    }

    form.addEventListener('submit', async event => {
        event.preventDefault();
        if (sending || !textarea.value.trim()) return;
        if (stopped) { status.textContent = 'Vui lòng tải lại trang hoặc đăng nhập lại để gửi tin.'; return; }
        const payload = new FormData(form);
        sending = true; button.disabled = true; textarea.readOnly = true;
        button.textContent = 'Đang gửi…'; form.setAttribute('aria-busy', 'true');
        status.textContent = ''; pollError = false;
        try {
            const data = await request(baseUrl, { method: 'POST', body: payload });
            addItems(data.items, false, true);
            syncWorkflow(data.workflow);
            textarea.value = '';
            form.elements.message_token.value = data.message_token;
            status.textContent = 'Đã gửi tin nhắn.';
        } catch (error) {
            status.textContent = error.name === 'AbortError' || error instanceof TypeError
                ? 'Chưa nhận được xác nhận. Tin nhắn được giữ lại; bấm gửi lại khi có kết nối.' : error.message;
        } finally {
            sending = false; button.disabled = false; textarea.readOnly = false;
            button.textContent = 'Gửi'; form.removeAttribute('aria-busy');
        }
    });
    textarea.addEventListener('keydown', event => {
        if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) { event.preventDefault(); form.requestSubmit(); }
    });
    older.addEventListener('click', () => load(true));
    refresh.addEventListener('click', () => { if (!stopped) load(); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) load(); });
    scroll.scrollTop = scroll.scrollHeight;
    const timer = setInterval(() => load(), 8000);
    window.addEventListener('pagehide', () => { clearInterval(timer); controllers.forEach(controller => controller.abort()); });
});

// Cửa sổ chat chỉ khởi tạo trên trang Liên hệ, tái sử dụng hội thoại đã phân quyền.
document.addEventListener('DOMContentLoaded', () => {
    const widget = document.querySelector('[data-contact-chat-widget]');
    if (!widget) return;
    const panel = widget.querySelector('[data-contact-chat-frame]');
    const windowEl = widget.querySelector('.contact-chat-window');
    const toggle = widget.querySelector('[data-contact-chat-toggle]');
    const close = () => {
        windowEl.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
    };
    const open = (url) => {
        if (panel) {
            if (url) {
                const destination = new URL(url, location.href);
                if (destination.origin !== location.origin) return;
                destination.searchParams.set('embed', '1');
                panel.src = destination.href;
            } else if (!panel.getAttribute('src')) panel.src = panel.dataset.src;
        }
        windowEl.hidden = false;
        toggle.setAttribute('aria-expanded', 'true');
        widget.querySelector('[data-contact-chat-close]').focus();
    };
    toggle.addEventListener('click', (event) => {
        event.preventDefault();
        if (windowEl.hidden) open(); else close();
    });
    widget.querySelector('[data-contact-chat-close]').addEventListener('click', close);
    document.addEventListener('click', (event) => {
        const link = event.target.closest('[data-contact-chat-open], [data-contact-feedback-action]');
        if (!link || new URL(link.href).searchParams.get('page') !== 'tu_van') return;
        event.preventDefault();
        open(link.hasAttribute('data-contact-chat-open') ? null : link.href);
    });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !windowEl.hidden) close(); });
    if (location.hash === '#chat') open();
});

// Hồ sơ cá nhân & đổi mật khẩu bên khách hàng: xem trước ảnh đại diện, ẩn/hiện mật khẩu và kiểm tra dữ liệu.
document.addEventListener('DOMContentLoaded', () => {
    const profileForm = document.querySelector('[data-customer-profile-form]');
    const passwordForm = document.querySelector('[data-customer-password-form]');
    if (!profileForm && !passwordForm) return;

    const avatarInput = document.querySelector('[data-customer-avatar-input]');
    if (avatarInput) {
        const preview = document.querySelector('[data-customer-avatar-preview]');
        const fallback = document.querySelector('[data-customer-avatar-default]');
        const error = document.getElementById('customer-avatar-error');
        const savedAvatarUrl = preview ? (preview.getAttribute('src') || '') : '';
        let previewUrl = '';

        function clearPreview() {
            if (previewUrl) URL.revokeObjectURL(previewUrl);
            previewUrl = '';
            if (!preview || !fallback) return;
            preview.hidden = savedAvatarUrl === '';
            fallback.toggleAttribute('hidden', savedAvatarUrl !== '');
            if (savedAvatarUrl) preview.src = savedAvatarUrl;
            else preview.removeAttribute('src');
        }

        function showAvatarError(text) {
            clearPreview();
            avatarInput.value = '';
            if (error) {
                error.textContent = text;
                error.hidden = false;
            }
        }

        avatarInput.addEventListener('change', () => {
            if (error) error.hidden = true;
            const file = avatarInput.files[0];
            clearPreview();
            if (!file) return;
            if (!['image/jpeg', 'image/png', 'image/gif', 'image/webp'].includes(file.type)) {
                showAvatarError('Vui lòng chọn ảnh JPG, PNG, GIF hoặc WEBP.');
                return;
            }
            if (file.size > 5 * 1024 * 1024) {
                showAvatarError('Ảnh đại diện không vượt quá 5 MB.');
                return;
            }
            const url = URL.createObjectURL(file);
            previewUrl = url;
            preview.onload = () => {
                if (previewUrl !== url) return;
                preview.hidden = false;
                fallback.setAttribute('hidden', '');
            };
            preview.onerror = () => {
                if (previewUrl === url) showAvatarError('Không đọc được ảnh này. Vui lòng chọn ảnh khác.');
            };
            preview.src = url;
        });

        window.addEventListener('pagehide', clearPreview);
    }

    document.querySelectorAll('[data-customer-password-toggle]').forEach(button => {
        const input = document.getElementById(button.getAttribute('aria-controls'));
        if (!input) return;
        const label = (button.getAttribute('aria-label') || 'mật khẩu').replace(/^Hiện /, '');
        button.addEventListener('click', () => {
            const reveal = input.type === 'password';
            input.type = reveal ? 'text' : 'password';
            button.setAttribute('aria-pressed', String(reveal));
            button.setAttribute('aria-label', `${reveal ? 'Ẩn' : 'Hiện'} ${label}`);
        });
    });

    [profileForm, passwordForm].filter(Boolean).forEach(form => {
        const message = form.querySelector('[data-customer-form-message]');
        form.addEventListener('input', () => {
            if (message) message.hidden = true;
            form.querySelectorAll('input').forEach(input => input.setCustomValidity(''));
        });
        form.addEventListener('submit', event => {
            if (form === profileForm) {
                const name = form.elements.ho_ten;
                const phone = form.elements.so_dien_thoai;
                if (name && name.value.trim().length < 2) {
                    name.setCustomValidity('Họ và tên cần ít nhất 2 ký tự.');
                }
                if (phone && !/^\+?[0-9]{9,15}$/.test(phone.value.replace(/[\s().-]/g, ''))) {
                    phone.setCustomValidity('Số điện thoại cần từ 9 đến 15 chữ số.');
                }
            } else {
                const current = form.elements.mat_khau_hien_tai;
                const next = form.elements.mat_khau_moi;
                const confirm = form.elements.xac_nhan_mat_khau;
                if (next) {
                    if (next.value.length < 8 || new TextEncoder().encode(next.value).length > 72) {
                        next.setCustomValidity('Mật khẩu mới cần ít nhất 8 ký tự và tối đa 72 byte.');
                    } else if (current && next.value === current.value) {
                        next.setCustomValidity('Mật khẩu mới phải khác mật khẩu hiện tại.');
                    }
                }
                if (confirm && next && confirm.value !== next.value) {
                    confirm.setCustomValidity('Mật khẩu xác nhận chưa trùng khớp.');
                }
            }
            if (!form.reportValidity()) {
                event.preventDefault();
            }
        });
    });
});
