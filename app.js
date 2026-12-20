const bibleDatabase = {
    SVD: {
        label: "فان دايك (SVD)",
        books: [
            {
                id: "gen", name: "سفر التكوين", testament: "العهد القديم",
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
                id: "jhn", name: "إنجيل يوحنا", testament: "العهد الجديد",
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
                id: "gen", name: "سفر التكوين", testament: "العهد القديم",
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
                id: "jhn", name: "إنجيل يوحنا", testament: "العهد الجديد",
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
                id: "gen", name: "سفر التكوين", testament: "العهد القديم",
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
                id: "jhn", name: "إنجيل يوحنا", testament: "العهد الجديد",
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
                id: "gen", name: "سفر التكوين", testament: "العهد القديم",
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
                id: "jhn", name: "إنجيل يوحنا", testament: "العهد الجديد",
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

let state = {
    primaryTrans: 'SVD',
    secondaryTrans: 'NAV',
    compareMode: false,
    currentBookIndex: 0,
    currentChapter: 1,
    activeVerse: null,
    bookmarks: JSON.parse(localStorage.getItem('agape_bookmarks') || '[]'),
    highlights: JSON.parse(localStorage.getItem('agape_highlights') || '[]')
};

function removeDiacritics(text) {
    return text.replace(/[\u064B-\u065F\u0670]/g, "");
}

function formatText(text) {
    const showDiacritics = document.getElementById('diacriticsToggle').checked;
    return showDiacritics ? text : removeDiacritics(text);
}

function renderChapter() {
    const pData = bibleDatabase[state.primaryTrans];
    const sData = bibleDatabase[state.secondaryTrans];
    const book = pData.books[state.currentBookIndex];
    const verses = book.chapters[state.currentChapter] || [];

    document.getElementById('testamentLabel').innerText = book.testament || "الكتاب المقدس";
    document.getElementById('bookTitle').innerText = book.name;
    document.getElementById('chapterSubtitle').innerText = 
        `الإصحاح ${state.currentChapter} • ${pData.label}` + 
        (state.compareMode ? ` مقارنة مع ${sData.label}` : '');

    const container = document.getElementById('versesContainer');
    container.innerHTML = '';

    if (!state.compareMode) {
        container.className = 'verses-container single-mode';
        verses.forEach((vText, idx) => {
            const vNum = idx + 1;
            const refKey = `${book.id}-${state.currentChapter}-${vNum}`;
            const span = document.createElement('span');
            span.className = 'verse-item';
            if (state.bookmarks.some(b => b.key === refKey)) span.classList.add('bookmarked');
            if (state.highlights.includes(refKey)) span.classList.add('highlighted');
            
            span.innerHTML = `<span class="verse-num">${vNum}</span>${formatText(vText)} `;
            span.onclick = () => openVerseAction(book.name, book.id, state.currentChapter, vNum, vText);
            container.appendChild(span);
        });
    } else {
        container.className = 'verses-container compare-mode';
        const sBook = sData.books[state.currentBookIndex] || sData.books[0];
        const sVerses = (sBook && sBook.chapters[state.currentChapter]) || [];

        verses.forEach((vText, idx) => {
            const vNum = idx + 1;
            const sText = sVerses[idx] || "— غير متوفرة في هذه الترجمة —";
            const row = document.createElement('div');
            row.className = 'verse-row';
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
            row.onclick = () => openVerseAction(book.name, book.id, state.currentChapter, vNum, `${vText}\n\n[${sData.label}]: ${sText}`);
            container.appendChild(row);
        });
    }
}

function toggleCompareMode() {
    state.compareMode = !state.compareMode;
    document.getElementById('compareToggleBtn').classList.toggle('active', state.compareMode);
    document.getElementById('secondaryTransGroup').style.display = state.compareMode ? 'flex' : 'none';
    renderChapter();
}

function changeTranslation() {
    state.primaryTrans = document.getElementById('primaryTransSelect').value;
    state.secondaryTrans = document.getElementById('secondaryTransSelect').value;
    renderChapter();
}

function navigateChapter(dir) {
    const book = bibleDatabase[state.primaryTrans].books[state.currentBookIndex];
    const chapters = Object.keys(book.chapters).map(Number);
    const idx = chapters.indexOf(state.currentChapter);
    
    if (idx + dir >= 0 && idx + dir < chapters.length) {
        state.currentChapter = chapters[idx + dir];
        renderChapter();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        showToast("لا يوجد إصحاح آخر في النسخة المحملة");
    }
}

function populateIndex() {
    const books = bibleDatabase[state.primaryTrans].books;
    const booksGrid = document.getElementById('booksGrid');
    booksGrid.innerHTML = '';

    books.forEach((b, idx) => {
        const btn = document.createElement('button');
        btn.innerText = b.name;
        if (idx === state.currentBookIndex) btn.classList.add('active');
        btn.onclick = () => {
            state.currentBookIndex = idx;
            state.currentChapter = Number(Object.keys(b.chapters)[0]);
            populateIndex();
            renderChapter();
        };
        booksGrid.appendChild(btn);
    });

    const currentBook = books[state.currentBookIndex];
    const chaptersGrid = document.getElementById('chaptersGrid');
    chaptersGrid.innerHTML = '';
    Object.keys(currentBook.chapters).forEach(ch => {
        const btn = document.createElement('button');
        btn.innerText = `إصحاح ${ch}`;
        if (Number(ch) === state.currentChapter) btn.classList.add('active');
        btn.onclick = () => {
            state.currentChapter = Number(ch);
            renderChapter();
            closeModal('indexModal');
        };
        chaptersGrid.appendChild(btn);
    });
}

function openVerseAction(bookName, bookId, chapter, verseNum, text) {
    state.activeVerse = {
        key: `${bookId}-${chapter}-${verseNum}`,
        ref: `${bookName} ${chapter}: ${verseNum}`,
        text: text
    };
    document.getElementById('verseModalRef').innerText = state.activeVerse.ref;
    document.getElementById('verseModalText').innerText = text;
    openModal('verseModal');
}

function copyActiveVerse() {
    navigator.clipboard.writeText(`${state.activeVerse.text} (${state.activeVerse.ref})`);
    showToast("تم النسخ بنجاح");
    closeModal('verseModal');
}

function toggleBookmarkActiveVerse() {
    const exists = state.bookmarks.findIndex(b => b.key === state.activeVerse.key);
    if (exists > -1) {
        state.bookmarks.splice(exists, 1);
        showToast("تمت الإزالة من المفضلة");
    } else {
        state.bookmarks.push(state.activeVerse);
        showToast("تمت الإضافة إلى المفضلة");
    }
    localStorage.setItem('agape_bookmarks', JSON.stringify(state.bookmarks));
    renderChapter();
    closeModal('verseModal');
}

function toggleHighlightActiveVerse() {
    const idx = state.highlights.indexOf(state.activeVerse.key);
    if (idx > -1) state.highlights.splice(idx, 1);
    else state.highlights.push(state.activeVerse.key);
    localStorage.setItem('agape_highlights', JSON.stringify(state.highlights));
    renderChapter();
    closeModal('verseModal');
}

function performSearch() {
    const q = removeDiacritics(document.getElementById('searchInput').value.trim());
    const resultsDiv = document.getElementById('searchResults');
    resultsDiv.innerHTML = '';
    if (q.length < 2) return;

    const books = bibleDatabase[state.primaryTrans].books;
    books.forEach((b, bIdx) => {
        Object.entries(b.chapters).forEach(([ch, verses]) => {
            verses.forEach((v, vIdx) => {
                if (removeDiacritics(v).includes(q)) {
                    const item = document.createElement('div');
                    item.style.padding = '10px';
                    item.style.borderBottom = '1px solid var(--border)';
                    item.style.cursor = 'pointer';
                    item.innerHTML = `<strong>${b.name} ${ch}:${vIdx + 1}</strong><br><span style="font-family: var(--font-reading)">${v}</span>`;
                    item.onclick = () => {
                        state.currentBookIndex = bIdx;
                        state.currentChapter = Number(ch);
                        renderChapter();
                        closeModal('searchModal');
                    };
                    resultsDiv.appendChild(item);
                }
            });
        });
    });
}

function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const raw = JSON.parse(e.target.result);
            if (Array.isArray(raw)) {
                const formattedBooks = raw.map((b, i) => {
                    const chaptersObj = {};
                    b.chapters.forEach((chArr, cIdx) => {
                        chaptersObj[cIdx + 1] = chArr;
                    });
                    return {
                        id: b.abbrev || `book_${i}`,
                        name: b.name || `سفر ${i + 1}`,
                        testament: i < 39 ? "العهد القديم" : "العهد الجديد",
                        chapters: chaptersObj
                    };
                });

                const customKey = 'CUSTOM_' + Date.now();
                const fileName = file.name.replace('.json', '');
                bibleDatabase[customKey] = {
                    label: `ملف مرفوع (${fileName})`,
                    books: formattedBooks
                };

                [document.getElementById('primaryTransSelect'), document.getElementById('secondaryTransSelect')].forEach(sel => {
                    const opt = document.createElement('option');
                    opt.value = customKey;
                    opt.innerText = `ملف مرفوع (${fileName})`;
                    sel.appendChild(opt);
                });

                document.getElementById('primaryTransSelect').value = customKey;
                state.primaryTrans = customKey;
                state.currentBookIndex = 0;
                state.currentChapter = 1;
                document.getElementById('statusBanner').innerHTML = `تم تحميل الملف الكامل: <strong>${file.name}</strong> بنجاح.`;
                renderChapter();
                closeModal('settingsModal');
                showToast("تم استيراد الترجمة بنجاح");
            }
        } catch (err) {
            alert("صيغة ملف JSON غير مدعومة. تأكد من أن الملف مصفوفة أسفار قياسية.");
        }
    };
    reader.readAsText(file);
}

function setTheme(theme) { document.documentElement.setAttribute('data-theme', theme); }
function setFont(fontType) {
    const stack = fontType === 'serif' 
        ? "'Amiri', 'Traditional Arabic', 'Scheherazade New', serif" 
        : "'Cairo', 'Segoe UI', Tahoma, sans-serif";
    document.documentElement.style.setProperty('--font-reading', stack);
}
function setFontSize(val) {
    document.documentElement.style.setProperty('--font-size', val + 'px');
    document.getElementById('fontSizeVal').innerText = val;
}

function openModal(id) {
    if (id === 'indexModal') populateIndex();
    if (id === 'bookmarksModal') {
        const list = document.getElementById('bookmarksList');
        list.innerHTML = state.bookmarks.length ? '' : 'لا توجد آيات محفوظة بعد.';
        state.bookmarks.forEach(b => {
            const div = document.createElement('div');
            div.style.padding = '10px 0';
            div.style.borderBottom = '1px solid var(--border)';
            div.innerHTML = `<strong>${b.ref}</strong><p style="font-family:var(--font-reading)">${b.text}</p>`;
            list.appendChild(div);
        });
    }
    document.getElementById(id).classList.add('open');
}

function closeModal(id) { document.getElementById(id).classList.remove('open'); }
function closeModalOnBackdrop(e, id) { if (e.target.id === id) closeModal(id); }
function showToast(msg) {
    const t = document.getElementById('toast');
    t.innerText = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2500);
}

renderChapter();
