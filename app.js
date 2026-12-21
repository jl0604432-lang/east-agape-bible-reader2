const OT_BOOKS_COUNT = 39;

const bibleDatabase = {
    SVD: {
        label: "فان دايك (SVD)",
        books: [
            {
                id: "gen",
                name: "سفر التكوين",
                testament: "العهد القديم",
                chapters: {
                    1: [
                        "فِي الْبَدْءِ خَلَقَ اللهُ السَّمَاوَاتِ وَالأَرْضَ.",
                        "وَكَانَتِ الأَرْضُ خَرِبَةً وَخَالِيَةً، وَعَلَى وَجْهِ الْغَمْرِ ظُلْمَةٌ، وَرُوحُ اللهِ يَرِفُّ عَلَى وَجْهِ الْمِيَاهِ.",
                        "وَقَالَ اللهُ: «لِيَكُنْ نُورٌ»، فَكَانَ نُورٌ.",
                        "وَرَأَى اللهُ النُّورَ أَنَّهُ حَسَنٌ. وَفَصَلَ اللهُ بَيْنَ النُّورِ وَالظُّلْمَةِ.",
                        "وَدَعَا اللهُ النُّورَ نَهَارًا، وَالظُّلْمَةُ دَعَاهَا لَيْلاً. وَكَانَ مَسَاءٌ وَكَانَ صَبَاحٌ يَوْمًا وَاحِدًا."
                    ]
                }
            },
            {
                id: "jhn",
                name: "إنجيل يوحنا",
                testament: "العهد الجديد",
                chapters: {
                    1: [
                        "فِي الْبَدْءِ كَانَ الْكَلِمَةُ، وَالْكَلِمَةُ كَانَ عِنْدَ اللهِ، وَكَانَ الْكَلِمَةُ اللهَ.",
                        "هذَا كَانَ فِي الْبَدْءِ عِنْدَ اللهِ.",
                        "كُلُّ شَيْءٍ بِهِ كَانَ، وَبِغَيْرِهِ لَمْ يَكُنْ شَيْءٌ مِمَّا كَانَ.",
                        "فِيهِ كَانَتِ الْحَيَاةُ، وَالْحَيَاةُ كَانَتْ نُورَ النَّاسِ،",
                        "وَالنُّورُ يُضِيءُ فِي الظُّلْمَةِ، وَالظُّلْمَةُ لَمْ تُدْرِكْهُ."
                    ]
                }
            }
        ]
    },
    NAV: {
        label: "كتاب الحياة (NAV)",
        books: [
            {
                id: "gen",
                name: "سفر التكوين",
                testament: "العهد القديم",
                chapters: {
                    1: [
                        "فِي الْبَدْءِ خَلَقَ اللهُ السَّمَاوَاتِ وَالأَرْضَ،",
                        "وَإِذْ كَانَتِ الأَرْضُ مُشَوَّشَةً وَمُقْفِرَةً وَتَكْتَنِفُ الظُّلْمَةُ وَجْهَ الْمِيَاهِ، وَإِذْ كَانَ رُوحُ اللهِ يُرَفْرِفُ عَلَى سَطْحِ الْمِيَاهِ،",
                        "أَمَرَ اللهُ: «لِيَكُنْ نُورٌ». فَصَارَ نُورٌ.",
                        "وَرَأَى اللهُ النُّورَ فَاسْتَحْسَنَهُ وَفَصَلَ بَيْنَهُ وَبَيْنَ الظَّلامِ.",
                        "وَسَمَّى اللهُ النُّورَ نَهَاراً، أَمَّا الظَّلامُ فَسَمَّاهُ لَيْلاً. وَهَكَذَا جَاءَ مَسَاءٌ أعْقَبَهُ صَبَاحٌ، فَكَانَ الْيَوْمُ الأَوَّلُ."
                    ]
                }
            },
            {
                id: "jhn",
                name: "إنجيل يوحنا",
                testament: "العهد الجديد",
                chapters: {
                    1: [
                        "فِي الْبَدْءِ كَانَ الْكَلِمَةُ، وَالْكَلِمَةُ كَانَ عِنْدَ اللهِ. وَكَانَ الْكَلِمَةُ هُوَ اللهُ.",
                        "هُوَ نَفْسُهُ كَانَ فِي الْبَدْءِ عِنْدَ اللهِ.",
                        "بِهِ تَكَوَّنَ كُلُّ شَيْءٍ، وَبِغَيْرِهِ لَمْ يَتَكَوَّنْ شَيْءٌ مِمَّا تَكَوَّنَ.",
                        "فِيهِ كَانَتِ الْحَيَاةُ، وَالْحَيَاةُ كَانَتْ نُورَ النَّاسِ.",
                        "وَالنُّورُ يُضِيءُ فِي الظَّلامِ، وَالظَّلامُ لَمْ يَقْوَ عَلَيْهِ."
                    ]
                }
            }
        ]
    },
    GNT: {
        label: "الترجمة المشتركة (GNT)",
        books: [
            {
                id: "gen",
                name: "سفر التكوين",
                testament: "العهد القديم",
                chapters: {
                    1: [
                        "في البدء خلق الله السماوات والأرض،",
                        "وكانت الأرض خاوية خالية وعلى وجه الغمر ظلام، وروح الله يرف على وجه المياه.",
                        "وقال الله: «ليكن نور» فكان نور.",
                        "ورأى الله أن النور حسن، وفصل الله بين النور والظلام.",
                        "وسمى الله النور نهارا والظلام ليلا. وكان مساء وكان صباح: يوم أول."
                    ]
                }
            },
            {
                id: "jhn",
                name: "إنجيل يوحنا",
                testament: "العهد الجديد",
                chapters: {
                    1: [
                        "في البدء كان الكلمة، والكلمة كان لدى الله، والكلمة هو الله.",
                        "كان في البدء لدى الله.",
                        "به كان كل شيء، وبدونه ما كان شيء مما كان.",
                        "فيه كانت الحياة، والحياة نور الناس.",
                        "والنور يشرق في الظلام، والظلام لم يدركه."
                    ]
                }
            }
        ]
    },
    SAB: {
        label: "العربية المبسطة (SAB)",
        books: [
            {
                id: "gen",
                name: "سفر التكوين",
                testament: "العهد القديم",
                chapters: {
                    1: [
                        "في البداية خلق الله السماوات والأرض.",
                        "وكانت الأرض بلا شكل وخالية، وكان الظلام يغطي المياه العميقة، وروح الله يرفرف فوق سطح المياه.",
                        "فقال الله: «ليكن نور». فصار نور.",
                        "ورأى الله أن النور جيد، ففصل بين النور والظلام.",
                        "وسمى الله النور نهارا، وسمى الظلام ليلا. وهكذا مر مساء وصباح، فكان ذلك اليوم الأول."
                    ]
                }
            },
            {
                id: "jhn",
                name: "إنجيل يوحنا",
                testament: "العهد الجديد",
                chapters: {
                    1: [
                        "في البداية كان الكلمة موجودا، وكان الكلمة مع الله، وكان الكلمة هو الله.",
                        "كان منذ البداية مع الله.",
                        "كل شيء خلق بواسطته، ولم يخلق أي شيء بدونه.",
                        "فيه كانت الحياة، وهذه الحياة كانت النور للبشر.",
                        "هذا النور يضيء في الظلام، والظلام لم يستطع أن يطفئه."
                    ]
                }
            }
        ]
    }
};

const prefs = JSON.parse(localStorage.getItem("agape_prefs") || "{}");

let state = {
    primaryTrans: "SVD",
    secondaryTrans: "NAV",
    compareMode: false,
    currentBookIndex: 0,
    currentChapter: 1,
    activeVerse: null,
    theme: prefs.theme || "light",
    font: prefs.font || "serif",
    fontSize: prefs.fontSize || 23,
    diacritics: prefs.diacritics !== undefined ? prefs.diacritics : true,
    bookmarks: JSON.parse(localStorage.getItem("agape_bookmarks") || "[]"),
    highlights: JSON.parse(localStorage.getItem("agape_highlights") || "[]")
};

function savePrefs() {
    localStorage.setItem("agape_prefs", JSON.stringify({
        theme: state.theme,
        font: state.font,
        fontSize: state.fontSize,
        diacritics: state.diacritics
    }));
}

function removeDiacritics(text) {
    return String(text || "").replace(/[\u064B-\u065F\u0670]/g, "");
}

function formatText(text) {
    return state.diacritics ? String(text || "") : removeDiacritics(text);
}

function getChapterList(book) {
    if (!book || !book.chapters) return [1];
    return Object.keys(book.chapters).map(Number).filter(n => !Number.isNaN(n)).sort((a, b) => a - b);
}

function extractVerseText(verseItem) {
    if (typeof verseItem === "string") return verseItem;
    if (verseItem && typeof verseItem === "object") {
        return verseItem.text ?? verseItem.verse_text ?? verseItem.content ?? "";
    }
    return "";
}

function normalizeBook(book, index) {
    const chaptersObj = {};
    const rawChapters = book.chapters;

    if (Array.isArray(rawChapters)) {
        rawChapters.forEach((chItem, cIdx) => {
            const chNum = (chItem && typeof chItem === "object" && !Array.isArray(chItem) && chItem.chapter)
                ? Number(chItem.chapter)
                : (cIdx + 1);

            let rawVerses = [];
            if (Array.isArray(chItem)) {
                rawVerses = chItem;
            } else if (chItem && typeof chItem === "object") {
                rawVerses = Array.isArray(chItem.verses) ? chItem.verses : (Array.isArray(chItem.chapters) ? chItem.chapters : []);
            }

            chaptersObj[chNum] = rawVerses.map(extractVerseText);
        });
    } else if (rawChapters && typeof rawChapters === "object") {
        Object.entries(rawChapters).forEach(([chKey, chVal]) => {
            const chNum = Number(chKey);
            const rawVerses = Array.isArray(chVal)
                ? chVal
                : (chVal && Array.isArray(chVal.verses) ? chVal.verses : []);
            chaptersObj[chNum] = rawVerses.map(extractVerseText);
        });
    }

    if (Object.keys(chaptersObj).length === 0) {
        chaptersObj[1] = [];
    }

    const derivedId = String(book.id || book.abbrev || book.code || `book_${index + 1}`).toLowerCase();
    const derivedName = book.name || book.title || book.book || `سفر ${index + 1}`;
    const derivedTestament = book.testament || (index < OT_BOOKS_COUNT ? "العهد القديم" : "العهد الجديد");

    return {
        id: derivedId,
        name: derivedName,
        testament: derivedTestament,
        chapters: chaptersObj
    };
}

function parseBooksPayload(raw) {
    let bookArray = [];
    if (Array.isArray(raw)) {
        bookArray = raw;
    } else if (raw && typeof raw === "object") {
        if (Array.isArray(raw.books)) bookArray = raw.books;
        else if (Array.isArray(raw.data)) bookArray = raw.data;
        else if (raw.books && typeof raw.books === "object") bookArray = Object.values(raw.books);
    }

    if (!bookArray.length) {
        throw new Error("Unsupported JSON format");
    }

    return bookArray.map((b, idx) => normalizeBook(b, idx));
}

function registerTranslation(key, label, books, selectAsPrimary = true) {
    bibleDatabase[key] = { label, books };

    ["primaryTransSelect", "secondaryTransSelect"].forEach(id => {
        const sel = document.getElementById(id);
        let opt = sel.querySelector(`option[value="${key}"]`);
        if (!opt) {
            opt = document.createElement("option");
            opt.value = key;
            sel.appendChild(opt);
        }
        opt.textContent = label;
    });

    if (selectAsPrimary) {
        state.primaryTrans = key;
        document.getElementById("primaryTransSelect").value = key;
        state.currentBookIndex = 0;
        state.currentChapter = getChapterList(books[0])[0] || 1;
        populateIndex();
        renderChapter();
    }
}

function renderChapter() {
    const pData = bibleDatabase[state.primaryTrans];
    const sData = bibleDatabase[state.secondaryTrans];
    const book = pData.books[state.currentBookIndex] || pData.books[0];
    const availableChapters = getChapterList(book);

    if (!availableChapters.includes(state.currentChapter)) {
        state.currentChapter = availableChapters[0] || 1;
    }

    const verses = book.chapters[state.currentChapter] || [];

    document.getElementById("testamentLabel").textContent = book.testament || "العهد القديم";
    document.getElementById("bookTitle").textContent = book.name;
    document.getElementById("chapterSubtitle").textContent =
        `الإصحاح ${state.currentChapter} • ${pData.label}` +
        (state.compareMode ? ` • ${sData.label}` : "");

    const container = document.getElementById("versesContainer");
    container.innerHTML = "";

    if (!state.compareMode) {
        container.className = "verses-container single-mode";
        verses.forEach((vText, idx) => {
            const vNum = idx + 1;
            const refKey = `${book.id}-${state.currentChapter}-${vNum}`;
            const span = document.createElement("span");
            span.className = "verse-item";
            if (state.bookmarks.some(b => b.key === refKey)) span.classList.add("bookmarked");
            if (state.highlights.includes(refKey)) span.classList.add("highlighted");

            span.innerHTML = `<span class="verse-num">${vNum}</span>${formatText(vText)} `;
            span.onclick = () => openVerseAction(book.name, book.id, state.currentChapter, vNum, vText);
            container.appendChild(span);
        });
    } else {
        container.className = "verses-container compare-mode";
        const sBook = sData.books.find(b => b.id === book.id) || sData.books[state.currentBookIndex] || sData.books[0];
        const sVerses = (sBook && sBook.chapters[state.currentChapter]) || [];

        verses.forEach((vText, idx) => {
            const vNum = idx + 1;
            const refKey = `${book.id}-${state.currentChapter}-${vNum}`;
            const sText = sVerses[idx] || "—";
            const row = document.createElement("div");
            row.className = "verse-row";
            if (state.highlights.includes(refKey)) row.classList.add("highlighted");

            row.innerHTML = `
                <div>
                    <span class="compare-col-title">${pData.label}</span>
                    <span class="verse-num">${vNum}</span>${formatText(vText)}
                </div>
                <div>
                    <span class="compare-col-title">${sData.label}</span>
                    <span class="verse-num">${vNum}</span>${formatText(sText)}
                </div>
            `;
            row.onclick = () => openVerseAction(book.name, book.id, state.currentChapter, vNum, `${vText}\n\n${sText}`);
            container.appendChild(row);
        });
    }
}

function toggleCompareMode() {
    state.compareMode = !state.compareMode;
    document.getElementById("compareToggleBtn").classList.toggle("active", state.compareMode);
    document.getElementById("secondaryTransGroup").style.display = state.compareMode ? "flex" : "none";
    renderChapter();
}

function changeTranslation() {
    state.primaryTrans = document.getElementById("primaryTransSelect").value;
    state.secondaryTrans = document.getElementById("secondaryTransSelect").value;
    const books = bibleDatabase[state.primaryTrans].books;
    if (state.currentBookIndex >= books.length) {
        state.currentBookIndex = 0;
    }
    state.currentChapter = getChapterList(books[state.currentBookIndex])[0] || 1;
    populateIndex();
    renderChapter();
}

function navigateChapter(dir) {
    const book = bibleDatabase[state.primaryTrans].books[state.currentBookIndex];
    const chapters = getChapterList(book);
    const idx = chapters.indexOf(state.currentChapter);

    if (idx + dir >= 0 && idx + dir < chapters.length) {
        state.currentChapter = chapters[idx + dir];
        renderChapter();
        window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
        showToast("نهاية الإصحاحات المتاحة");
    }
}

function populateIndex() {
    const books = bibleDatabase[state.primaryTrans].books;
    const booksGrid = document.getElementById("booksGrid");
    booksGrid.innerHTML = "";

    books.forEach((b, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = b.name;
        if (idx === state.currentBookIndex) btn.classList.add("active");
        btn.onclick = () => {
            state.currentBookIndex = idx;
            state.currentChapter = getChapterList(b)[0] || 1;
            populateIndex();
            renderChapter();
        };
        booksGrid.appendChild(btn);
    });

    const currentBook = books[state.currentBookIndex] || books[0];
    const chaptersGrid = document.getElementById("chaptersGrid");
    chaptersGrid.innerHTML = "";

    getChapterList(currentBook).forEach(ch => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = `إصحاح ${ch}`;
        if (ch === state.currentChapter) btn.classList.add("active");
        btn.onclick = () => {
            state.currentChapter = ch;
            renderChapter();
            closeModal("indexModal");
        };
        chaptersGrid.appendChild(btn);
    });
}

function openVerseAction(bookName, bookId, chapter, verseNum, text) {
    const key = `${bookId}-${chapter}-${verseNum}`;
    state.activeVerse = {
        key,
        ref: `${bookName} ${chapter}:${verseNum}`,
        text
    };
    document.getElementById("verseModalRef").textContent = state.activeVerse.ref;
    document.getElementById("verseModalText").textContent = formatText(text);

    const isBookmarked = state.bookmarks.some(b => b.key === key);
    const isHighlighted = state.highlights.includes(key);
    document.getElementById("bookmarkActionBtn").classList.toggle("active", isBookmarked);
    document.getElementById("highlightActionBtn").classList.toggle("active", isHighlighted);

    openModal("verseModal");
}

function copyActiveVerse() {
    if (!state.activeVerse) return;
    const payload = `${formatText(state.activeVerse.text)} (${state.activeVerse.ref})`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(payload).catch(() => {});
    }
    showToast("تم النسخ");
    closeModal("verseModal");
}

function toggleBookmarkActiveVerse() {
    if (!state.activeVerse) return;
    const exists = state.bookmarks.findIndex(b => b.key === state.activeVerse.key);
    if (exists > -1) {
        state.bookmarks.splice(exists, 1);
        showToast("أُزيل من المفضلة");
    } else {
        state.bookmarks.push(state.activeVerse);
        showToast("أُضيف إلى المفضلة");
    }
    localStorage.setItem("agape_bookmarks", JSON.stringify(state.bookmarks));
    renderChapter();
    closeModal("verseModal");
}

function removeBookmark(key) {
    state.bookmarks = state.bookmarks.filter(b => b.key !== key);
    localStorage.setItem("agape_bookmarks", JSON.stringify(state.bookmarks));
    renderBookmarks();
    renderChapter();
    showToast("أُزيل من المفضلة");
}

function toggleHighlightActiveVerse() {
    if (!state.activeVerse) return;
    const idx = state.highlights.indexOf(state.activeVerse.key);
    if (idx > -1) {
        state.highlights.splice(idx, 1);
        showToast("أُزيل التمييز");
    } else {
        state.highlights.push(state.activeVerse.key);
        showToast("تم التمييز");
    }
    localStorage.setItem("agape_highlights", JSON.stringify(state.highlights));
    renderChapter();
    closeModal("verseModal");
}

function performSearch() {
    const q = removeDiacritics(document.getElementById("searchInput").value.trim());
    const resultsDiv = document.getElementById("searchResults");
    resultsDiv.innerHTML = "";
    if (q.length < 2) return;

    const books = bibleDatabase[state.primaryTrans].books;
    let count = 0;

    books.forEach((b, bIdx) => {
        Object.entries(b.chapters).forEach(([ch, verses]) => {
            verses.forEach((v, vIdx) => {
                if (removeDiacritics(v).includes(q)) {
                    count++;
                    const item = document.createElement("div");
                    item.className = "result-item";
                    item.innerHTML = `<strong>${b.name} ${ch}:${vIdx + 1}</strong><div style="font-family: var(--font-reading); margin-top: 4px;">${formatText(v)}</div>`;
                    item.onclick = () => {
                        state.currentBookIndex = bIdx;
                        state.currentChapter = Number(ch);
                        renderChapter();
                        closeModal("searchModal");
                    };
                    resultsDiv.appendChild(item);
                }
            });
        });
    });

    if (count === 0) {
        resultsDiv.innerHTML = `<div class="empty-state">لا توجد نتائج</div>`;
    }
}

function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const raw = JSON.parse(e.target.result);
            const formattedBooks = parseBooksPayload(raw);
            const customKey = "CUSTOM_" + Date.now();
            const label = (raw && !Array.isArray(raw) && (raw.title || raw.name))
                ? String(raw.title || raw.name)
                : file.name.replace(/\.json$/i, "");

            registerTranslation(customKey, label, formattedBooks, true);
            closeModal("settingsModal");
            showToast("تم التحميل");
        } catch (err) {
            showToast("ملف JSON غير صالح");
        } finally {
            event.target.value = "";
        }
    };
    reader.readAsText(file, "utf-8");
}

function setTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    ["light", "sepia", "dark"].forEach(t => {
        const btn = document.getElementById(`theme-${t}`);
        if (btn) btn.classList.toggle("active", t === theme);
    });
    savePrefs();
}

function setFont(fontType) {
    state.font = fontType;
    const stack = fontType === "serif"
        ? "'Amiri', 'Traditional Arabic', 'Scheherazade New', serif"
        : "'Cairo', 'Segoe UI', Tahoma, sans-serif";
    document.documentElement.style.setProperty("--font-reading", stack);
    ["serif", "sans-serif"].forEach(f => {
        const btn = document.getElementById(`font-${f}`);
        if (btn) btn.classList.toggle("active", f === fontType);
    });
    savePrefs();
}

function setFontSize(val) {
    const num = Number(val);
    state.fontSize = num;
    document.documentElement.style.setProperty("--font-size", `${num}px`);
    document.getElementById("fontSizeVal").textContent = num;
    document.getElementById("fontSizeRange").value = num;
    savePrefs();
}

function setDiacritics(enabled) {
    state.diacritics = Boolean(enabled);
    document.getElementById("diacriticsToggle").checked = state.diacritics;
    savePrefs();
    renderChapter();
}

function renderBookmarks() {
    const list = document.getElementById("bookmarksList");
    list.innerHTML = "";

    if (!state.bookmarks.length) {
        list.innerHTML = `<div class="empty-state">لا توجد عناصر محفوظة</div>`;
        return;
    }

    state.bookmarks.forEach(b => {
        const div = document.createElement("div");
        div.className = "bookmark-item";

        const content = document.createElement("div");
        content.className = "bookmark-content";
        content.innerHTML = `<strong>${b.ref}</strong><div style="font-family: var(--font-reading); margin-top: 4px;">${formatText(b.text)}</div>`;
        content.onclick = () => {
            const [bookId, ch] = b.key.split("-");
            const books = bibleDatabase[state.primaryTrans].books;
            const bIdx = books.findIndex(item => item.id === bookId);
            if (bIdx > -1) {
                state.currentBookIndex = bIdx;
                state.currentChapter = Number(ch);
                renderChapter();
            }
            closeModal("bookmarksModal");
        };

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "icon-btn";
        delBtn.textContent = "✕";
        delBtn.onclick = () => removeBookmark(b.key);

        div.appendChild(content);
        div.appendChild(delBtn);
        list.appendChild(div);
    });
}

function openModal(id) {
    if (id === "indexModal") populateIndex();
    if (id === "bookmarksModal") renderBookmarks();
    document.getElementById(id).classList.add("open");
}

function closeModal(id) {
    document.getElementById(id).classList.remove("open");
}

function closeModalOnBackdrop(e, id) {
    if (e.target.id === id) closeModal(id);
}

function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.open").forEach(m => m.classList.remove("open"));
    }
});

setTheme(state.theme);
setFont(state.font);
setFontSize(state.fontSize);
setDiacritics(state.diacritics);
renderChapter();
