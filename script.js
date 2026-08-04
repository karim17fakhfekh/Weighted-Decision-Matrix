// Application State
let criteria = []; // Array of { id, name, weight, isEditing }
let options = [];  // Array of { id, name, scores: { criterionId: score } }
let sortBy = 'desc'; // Current sorting order: 'desc' | 'asc' | 'alpha' | 'custom'
let customOrderIds = []; // Stores the custom order of Option IDs
let currentLang = 'en'; // Active language configuration: 'en' | 'fr' | 'ar'

// --- Multi-Language Localization System Dictionary ---
const translations = {
    en: {
        title: "Weighted Decision Matrix",
        helpBtn: "Help Guide",
        addCriteriaHeader: "Add Criteria & Weights",
        critNamePlaceholder: "Add criteria",
        critWeightPlaceholder: "Weight",
        addCriteriaBtn: "Add",
        addOptionsHeader: "Add Options",
        optionNamePlaceholder: "e.g., Option A",
        addOptionsBtn: "Add Option",
        scoreOptionsHeader: "Score Options (0.00 - 10.00)",
        colOption: "Option",
        colWeightSuffix: "x",
        matrixEmpty: "Add options and criteria above to open the matrix.",
        leaderboardHeader: "Leaderboard",
        orderByLabel: "Order by:",
        sortDesc: "Highest Score First",
        sortAsc: "Lowest Score First",
        sortAlpha: "Alphabetical (A-Z)",
        sortCustom: "Custom Order",
        leaderboardEmpty: "Add criteria and options to see results.",
        winnerSuffix: " [Winner]",
        footerText: "© 2026 Karim Fakhfakh. All rights reserved.",
        editBtn: "Edit",
        saveBtn: "Save",
        cancelBtn: "Cancel",
        alertEmptyCrit: "Please enter both a criterion name and a valid numeric weight.",
        alertEmptyOpt: "Please enter an option name.",
        alertInvalidEdit: "Please enter a valid name and weight.",
        upBtn: "Up",
        downBtn: "Down",
        modalTitle: "University Orientation Decision Guide",
        modalIntro: "Deciding where to spend your future academic years is a major milestone. This interactive guide shows you how to use this Weighted Decision Matrix to find the absolute best university for your profile based on objective, personalized criteria.",
        modalMathTitle: "Mathematical Foundation",
        modalMathText: "The system multiplies each rating by its designated weight, totals them up, and divides by the combined weights to produce a flawless scientific average score out of 10.00:",
        modalTip1Title: "Public vs Private (Cost)",
        modalTip1Text: "If comparing free vs expensive universities, create an \"Affordability\" criterion. Give State Uni a 10/10 (highly affordable) and Private Uni a 2/10.",
        modalTip2Title: "Manual Control",
        modalTip2Text: "If the math doesn't align with your gut, select \"Custom Order\" to manually rearrange universities with interactive up and down buttons.",
        modalCloseBtn: "Understood",
        modalScenarioHtml: `
            <h3 class="text-base font-semibold text-white mb-2 text-start">Practical Example: Choosing Your Faculty</h3>
            <p class="mb-3 text-start">Suppose you are comparing three classic Tunisian pathways: <strong>INSAT</strong>, <strong>TBS</strong>, and <strong>FST</strong>.</p>
            <ul class="space-y-3 list-decimal list-inside bg-neutral-950 p-4 rounded border border-neutral-850 text-start">
                <li>
                    <strong class="text-white">Define your criteria and importance (Weights):</strong>
                    <ul class="list-disc list-inside ml-5 mt-1 text-neutral-400 space-y-1">
                        <li><em>Embauche (Job Demand)</em> &rarr; Weight: <strong>10</strong> (Crucial)</li>
                        <li><em>Distance from Home (Transport)</em> &rarr; Weight: <strong>6</strong> (Moderate)</li>
                        <li><em>Campus Life (Clubs)</em> &rarr; Weight: <strong>4</strong> (Nice to have)</li>
                    </ul>
                </li>
                <li>
                    <strong class="text-white">Add your university options:</strong>
                    <p class="text-neutral-400 ml-5 mt-1">Add "INSAT", "TBS", and "FST" into the options list.</p>
                </li>
                <li>
                    <strong class="text-white">Rate them in the Matrix (0.00 to 10.00):</strong>
                    <p class="text-neutral-400 ml-5 mt-1">Rate how good each university is relative to your criteria. For example, give INSAT a <code class="text-white">9.00</code> for Job Demand but a <code class="text-white">4.00</code> for distance if it's far away.</p>
                </li>
                <li>
                    <strong class="text-white">Analyze the Leaderboard:</strong>
                    <p class="text-neutral-400 ml-5 mt-1">The system automatically multiplies, scales, and highlights the highest mathematical winner in solid white.</p>
                </li>
            </ul>
        `
    },
    fr: {
        title: "Matrice de Décision Pondérée",
        helpBtn: "Guide d'aide",
        addCriteriaHeader: "Ajouter des Critères & Coefficients",
        critNamePlaceholder: "Ajouter un critère",
        critWeightPlaceholder: "Coefficient",
        addCriteriaBtn: "Ajouter",
        addOptionsHeader: "Ajouter des Options",
        optionNamePlaceholder: "ex: Option A",
        addOptionsBtn: "Ajouter une option",
        scoreOptionsHeader: "Évaluer les Options (0.00 - 10.00)",
        colOption: "Option",
        colWeightSuffix: "x",
        matrixEmpty: "Ajoutez des options et des critères ci-dessus pour ouvrir la matrice.",
        leaderboardHeader: "Classement",
        orderByLabel: "Trier par :",
        sortDesc: "Plus haut score en premier",
        sortAsc: "Plus bas score en premier",
        sortAlpha: "Alphabétique (A-Z)",
        sortCustom: "Ordre personnalisé",
        leaderboardEmpty: "Ajoutez des critères et des options pour voir les résultats.",
        winnerSuffix: " [Gagnant]",
        footerText: "© 2026 Karim Fakhfakh. Tous droits réservés.",
        editBtn: "Modifier",
        saveBtn: "Enregistrer",
        cancelBtn: "Annuler",
        alertEmptyCrit: "Veuillez saisir un nom de critère et un coefficient numérique valide.",
        alertEmptyOpt: "Veuillez saisir un nom d'option.",
        alertInvalidEdit: "Veuillez saisir un nom et un coefficient valides.",
        upBtn: "Monter",
        downBtn: "Descendre",
        modalTitle: "Guide d'Orientation Universitaire",
        modalIntro: "Décider où passer vos futures années universitaires est une étape majeure. Ce guide interactif vous montre comment utiliser la matrice de décision pour trouver la meilleure université selon votre profil, sur la base de critères objectifs.",
        modalMathTitle: "Fondement Mathématique",
        modalMathText: "Le système multiplie chaque évaluation par son coefficient, les additionne et divise par la somme des coefficients pour produire un score moyen précis sur 10.00 :",
        modalTip1Title: "Public vs Privé (Coût)",
        modalTip1Text: "Si vous comparez des universités gratuites et payantes, créez un critère d'abordabilité. Donnez un 10/10 à l'université publique (très abordable) et un 2/10 à l'université privée.",
        modalTip2Title: "Contrôle Manuel",
        modalTip2Text: "Si les calculs ne correspondent pas à votre intuition, sélectionnez l'ordre personnalisé pour réorganiser manuellement les universités avec les boutons monter et descendre.",
        modalCloseBtn: "Compris",
        modalScenarioHtml: `
            <h3 class="text-base font-semibold text-white mb-2 text-start">Exemple Pratique : Choisir Sa Faculté</h3>
            <p class="mb-3 text-start">Supposons que vous comparez trois parcours tunisiens classiques : <strong>INSAT</strong>, <strong>TBS</strong> et <strong>FST</strong>.</p>
            <ul class="space-y-3 list-decimal list-inside bg-neutral-950 p-4 rounded border border-neutral-850 text-start">
                <li>
                    <strong class="text-white">Définissez vos critères et leur importance (Coefficients) :</strong>
                    <ul class="list-disc list-inside ml-5 mt-1 text-neutral-400 space-y-1">
                        <li><em>Embauche (Demande sur le marché)</em> &rarr; Coefficient : <strong>10</strong> (Crucial)</li>
                        <li><em>Distance (Transport)</em> &rarr; Coefficient : <strong>6</strong> (Modéré)</li>
                        <li><em>Vie Associative (Clubs)</em> &rarr; Coefficient : <strong>4</strong> (Secondaire)</li>
                    </ul>
                </li>
                <li>
                    <strong class="text-white">Ajoutez vos options universitaires :</strong>
                    <p class="text-neutral-400 ml-5 mt-1">Ajoutez "INSAT", "TBS", et "FST" dans la liste des options.</p>
                </li>
                <li>
                    <strong class="text-white">Évaluez-les dans la Matrice (0.00 à 10.00) :</strong>
                    <p class="text-neutral-400 ml-5 mt-1">Attribuez des notes selon vos critères. Par exemple, donnez un <code class="text-white">9.00</code> à l'INSAT pour l'embauche mais un <code class="text-white">4.00</code> pour la distance si elle est loin de chez vous.</p>
                </li>
                <li>
                    <strong class="text-white">Analysez le Classement :</strong>
                    <p class="text-neutral-400 ml-5 mt-1">Le système multiplie, ajuste et met automatiquement en évidence le gagnant mathématique en blanc uni.</p>
                </li>
            </ul>
        `
    },
    ar: {
        title: "مصفوفة القرار الموزون",
        helpBtn: "دليل المساعدة",
        addCriteriaHeader: "إضافة المعايير والأوزان",
        critNamePlaceholder: "أدخل معياراً",
        critWeightPlaceholder: "الوزن",
        addCriteriaBtn: "إضافة",
        addOptionsHeader: "إضافة الخيارات",
        optionNamePlaceholder: "مثال: الخيار أ",
        addOptionsBtn: "إضافة خيار",
        scoreOptionsHeader: "تقييم الخيارات (0.00 - 10.00)",
        colOption: "الخيار",
        colWeightSuffix: "x",
        matrixEmpty: "أضف خيارات ومعايير أعلاه لفتح مصفوفة التقييم.",
        leaderboardHeader: "لوحة الصدارة",
        orderByLabel: "ترتيب حسب:",
        sortDesc: "النتيجة الأعلى أولاً",
        sortAsc: "النتيجة الأقل أولاً",
        sortAlpha: "أبجدي (أ-ي)",
        sortCustom: "ترتيب مخصص",
        leaderboardEmpty: "أضف معايير وخيارات لرؤية النتائج.",
        winnerSuffix: " [الفائز]",
        footerText: "© 2026 كريم فخفاخ. جميع الحقوق محفوظة.",
        editBtn: "تعديل",
        saveBtn: "حفظ",
        cancelBtn: "إلغاء",
        alertEmptyCrit: "يرجى إدخال اسم المعيار وقيمة وزن رقمية صالحة.",
        alertEmptyOpt: "يرجى إدخال اسم الخيار.",
        alertInvalidEdit: "يرجى إدخال اسم ووزن صالحين للتعديل.",
        upBtn: "أعلى",
        downBtn: "أسفل",
        modalTitle: "دليل اتخاذ قرار التوجيه الجامعي",
        modalIntro: "يعد تحديد مكان قضاء سنواتك الدراسية المقبلة علامة فارقة. يوضح لك هذا الدليل التفاعلي كيفية استخدام مصفوفة القرار للعثور على أفضل جامعة لملفك الشخصي بناءً على معايير موضوعية وشخصية.",
        modalMathTitle: "الأساس الرياضي",
        modalMathText: "يقوم النظام بضرب كل تقييم في الوزن المخصص له، ثم يجمعها ويقسمها على مجموع الأوزان للحصول على معدل علمي دقيق من 10.00:",
        modalTip1Title: "الجامعات الحكومية مقابل الخاصة (التكلفة)",
        modalTip1Text: "إذا كنت تقارن بين جامعات مجانية وأخرى مكلفة، فقم بإنشاء معيار يسمى القدرة المالية. امنح الجامعة الحكومية 10/10 لكونها مناسبة مادياً والجامعة الخاصة 2/10.",
        modalTip2Title: "التحكم اليدوي",
        modalTip2Text: "إذا لم تتوافق الرياضيات مع رغبتك الباطنية، فحدد خيار الترتيب المخصص لإعادة ترتيب الجامعات يدوياً وبسهولة تامة باستخدام أزرار الأعلى والأسفل.",
        modalCloseBtn: "مفهوم",
        modalScenarioHtml: `
            <h3 class="text-base font-semibold text-white mb-2 text-start">مثال عملي: اختيار الكلية المناسبة</h3>
            <p class="mb-3 text-start">نفترض أنك تقارن بين ثلاثة مسارات تونسية كلاسيكية: <strong>INSAT</strong> و <strong>TBS</strong> و <strong>FST</strong>.</p>
            <ul class="space-y-3 list-decimal list-inside bg-neutral-950 p-4 rounded border border-neutral-850 text-start">
                <li>
                    <strong class="text-white">حدد معاييرك ومستوى أهميتها (الأوزان):</strong>
                    <ul class="list-disc list-inside mr-5 mt-1 text-neutral-400 space-y-1">
                        <li><em>التشغيلية (مطلوب في سوق الشغل)</em> &rarr; الوزن: <strong>10</strong> (مهم جداً)</li>
                        <li><em>المسافة (وسائل النقل والموقع)</em> &rarr; الوزن: <strong>6</strong> (متوسط الأهمية)</li>
                        <li><em>الحياة الطلابية (النوادي والأنشطة)</em> &rarr; الوزن: <strong>4</strong> (ثانوي)</li>
                    </ul>
                </li>
                <li>
                    <strong class="text-white">أضف خياراتك الجامعية:</strong>
                    <p class="text-neutral-400 ml-5 mt-1">قم بإضافة "INSAT" و "TBS" و "FST" في قائمة الخيارات.</p>
                </li>
                <li>
                    <strong class="text-white">قم بتقييمها في المصفوفة (من 0.00 إلى 10.00):</strong>
                    <p class="text-neutral-400 ml-5 mt-1">قيّم مدى جودة كل جامعة بناءً على معاييرك. على سبيل المثال، امنح INSAT علامة <code class="text-white">9.00</code> في معيار التشغيلية ولكن <code class="text-white">4.00</code> في المسافة إذا كانت بعيدة عن منزلك.</p>
                </li>
                <li>
                    <strong class="text-white">تحليل لوحة الصدارة:</strong>
                    <p class="text-neutral-400 ml-5 mt-1">يقوم النظام تلقائياً بضرب المعدلات الحسابية وعرض الخيار الفائز باللون الأبيض المميز في الأعلى.</p>
                </li>
            </ul>
        `
    }
};

// --- Language Controller Functions ---
function changeLanguage(lang) {
    currentLang = lang;
    const htmlRoot = document.getElementById('html-root');
    
    // Toggle RTL layouts natively for Arabic support
    if (lang === 'ar') {
        htmlRoot.setAttribute('dir', 'rtl');
    } else {
        htmlRoot.setAttribute('dir', 'ltr');
    }

    applyTranslations();
    renderAll();
}

function applyTranslations() {
    const t = translations[currentLang];

    // Core Dashboard Elements
    document.getElementById('ui-title').innerText = t.title;
    document.getElementById('ui-help-btn').innerText = t.helpBtn;
    document.getElementById('ui-criteria-header').innerText = t.addCriteriaHeader;
    document.getElementById('ui-criteria-add-btn').innerText = t.addCriteriaBtn;
    document.getElementById('ui-options-header').innerText = t.addOptionsHeader;
    document.getElementById('ui-options-add-btn').innerText = t.addOptionsBtn;
    document.getElementById('ui-matrix-header-title').innerText = t.scoreOptionsHeader;
    document.getElementById('ui-matrix-col-option').innerText = t.colOption;
    document.getElementById('ui-leaderboard-header').innerText = t.leaderboardHeader;
    document.getElementById('ui-sort-label').innerText = t.orderByLabel;
    document.getElementById('ui-footer-text').innerText = t.footerText;

    // Sorting Option Elements
    document.getElementById('ui-sort-desc').innerText = t.sortDesc;
    document.getElementById('ui-sort-asc').innerText = t.sortAsc;
    document.getElementById('ui-sort-alpha').innerText = t.sortAlpha;
    document.getElementById('ui-sort-custom').innerText = t.sortCustom;

    // Placeholders
    document.getElementById('crit-name').placeholder = t.critNamePlaceholder;
    document.getElementById('crit-weight').placeholder = t.critWeightPlaceholder;
    document.getElementById('option-name').placeholder = t.optionNamePlaceholder;

    // Help Guide Modal Elements
    document.getElementById('modal-title').innerText = t.modalTitle;
    document.getElementById('modal-intro').innerText = t.modalIntro;
    document.getElementById('modal-math-title').innerText = t.modalMathTitle;
    document.getElementById('modal-math-text').innerText = t.modalMathText;
    document.getElementById('modal-tip1-title').innerText = t.modalTip1Title;
    document.getElementById('modal-tip1-text').innerText = t.modalTip1Text;
    document.getElementById('modal-tip2-title').innerText = t.modalTip2Title;
    document.getElementById('modal-tip2-text').innerText = t.modalTip2Text;
    document.getElementById('modal-close-btn').innerText = t.modalCloseBtn;
    document.getElementById('modal-scenario-container').innerHTML = t.modalScenarioHtml;
}

// --- Help Modal Controllers ---
function openHelpModal() {
    const modal = document.getElementById('help-modal');
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function closeHelpModal() {
    const modal = document.getElementById('help-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// 1. Add a Criterion
function addCriterion() {
    const t = translations[currentLang];
    const nameInput = document.getElementById('crit-name');
    const weightInput = document.getElementById('crit-weight');
    
    const name = nameInput.value.trim();
    const weight = parseFloat(weightInput.value);

    if (!name || isNaN(weight)) {
        alert(t.alertEmptyCrit);
        return;
    }

    const id = 'crit_' + Date.now();
    criteria.push({ id, name, weight, isEditing: false });

    // Initialize this new criterion score to 0.00 for all existing options
    options.forEach(opt => opt.scores[id] = 0.00);

    // Reset inputs & Refresh UI
    nameInput.value = '';
    weightInput.value = '';
    renderAll();
}

// 2. Add an Option
function addOption() {
    const t = translations[currentLang];
    const nameInput = document.getElementById('option-name');
    const name = nameInput.value.trim();

    if (!name) {
        alert(t.alertEmptyOpt);
        return;
    }

    const id = 'opt_' + Date.now();
    const scores = {};
    
    // Default all current criteria scores to 0.00 for this new option
    criteria.forEach(crit => scores[crit.id] = 0.00);

    options.push({ id, name, scores });
    customOrderIds.push(id); // Append new option to the bottom of the custom order list

    nameInput.value = '';
    renderAll();
}

// 3. Edit Criterion Triggers
function toggleEditCriterion(id) {
    const crit = criteria.find(c => c.id === id);
    if (crit) {
        crit.isEditing = true;
        renderAll();
    }
}

// Cancel editing a criterion
function cancelEditCriterion(id) {
    const crit = criteria.find(c => c.id === id);
    if (crit) {
        crit.isEditing = false;
        renderAll();
    }
}

// Save edited criterion details
function saveCriterion(id) {
    const t = translations[currentLang];
    const crit = criteria.find(c => c.id === id);
    if (crit) {
        const editNameInput = document.getElementById(`edit-name-${id}`);
        const editWeightInput = document.getElementById(`edit-weight-${id}`);
        
        const newName = editNameInput.value.trim();
        const newWeight = parseFloat(editWeightInput.value);

        if (!newName || isNaN(newWeight)) {
            alert(t.alertInvalidEdit);
            return;
        }

        crit.name = newName;
        crit.weight = newWeight;
        crit.isEditing = false;
        
        renderAll();
    }
}

// 4. Update Score, Clamp Range & Format as float (2 decimals)
function updateScore(optionId, criterionId, inputElement) {
    let score = parseFloat(inputElement.value);
    
    if (isNaN(score)) {
        score = 0.00;
    } else {
        // Enforce 0.00-10.00 scale restriction logically
        if (score < 0) score = 0.00;
        if (score > 10) score = 10.00;
    }

    const option = options.find(opt => opt.id === optionId);
    if (option) {
        option.scores[criterionId] = parseFloat(score.toFixed(2));
        calculateAndSort();
    }
}

// Keep input styling elegant on focus out
function formatOnBlur(inputElement, optionId, criterionId) {
    let val = parseFloat(inputElement.value) || 0.00;
    inputElement.value = val.toFixed(2);
}

// 5. Change Sort Setting
function changeSort(value) {
    sortBy = value;
    calculateAndSort();
}

// 6. Move Option Position (For Custom Order)
function moveOption(index, direction) {
    if (direction === 'up' && index > 0) {
        const temp = customOrderIds[index];
        customOrderIds[index] = customOrderIds[index - 1];
        customOrderIds[index - 1] = temp;
    } else if (direction === 'down' && index < customOrderIds.length - 1) {
        const temp = customOrderIds[index];
        customOrderIds[index] = customOrderIds[index + 1];
        customOrderIds[index + 1] = temp;
    }
    calculateAndSort();
}

// 7. Mathematical Algorithm: Calculate and Sort (Ensuring exact 2-decimal floats)
function calculateAndSort() {
    if (criteria.length === 0) return [];

    const totalWeight = criteria.reduce((sum, crit) => sum + crit.weight, 0);

    // Calculate total score for each option
    const calculatedOptions = options.map(opt => {
        let weightedSum = 0;
        
        criteria.forEach(crit => {
            const score = opt.scores[crit.id] || 0.00;
            weightedSum += score * crit.weight;
        });

        // Weighted Average calculation
        const finalScore = totalWeight > 0 ? (weightedSum / totalWeight) : 0.00;

        return {
            id: opt.id,
            name: opt.name,
            score: parseFloat(finalScore.toFixed(2)) // Keep as float
        };
    });

    // Handle leaderboard sorting based on user select input
    if (sortBy === 'desc') {
        calculatedOptions.sort((a, b) => b.score - a.score);
    } else if (sortBy === 'asc') {
        calculatedOptions.sort((a, b) => a.score - b.score);
    } else if (sortBy === 'alpha') {
        calculatedOptions.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'custom') {
        // Sort using the customOrderIds array sequence
        calculatedOptions.sort((a, b) => {
            return customOrderIds.indexOf(a.id) - customOrderIds.indexOf(b.id);
        });
    }

    renderLeaderboard(calculatedOptions);
}

// --- UI Rendering Helpers ---

function renderAll() {
    renderCriteriaList();
    renderOptionsList();
    renderMatrix();
    calculateAndSort();
}

function renderCriteriaList() {
    const t = translations[currentLang];
    const list = document.getElementById('criteria-list');
    list.innerHTML = criteria.map(c => {
        if (c.isEditing) {
            // Render active editable fields inline
            return `
                <li class="flex flex-col gap-2 bg-neutral-900 border border-neutral-700 p-3 rounded text-sm text-neutral-300">
                    <div class="flex gap-2">
                        <input type="text" id="edit-name-${c.id}" value="${c.name}" class="bg-neutral-800 border border-neutral-700 text-white p-1 px-2 rounded flex-grow focus:outline-none focus:ring-1 focus:ring-white text-start">
                        <input type="number" id="edit-weight-${c.id}" value="${c.weight}" min="1" class="bg-neutral-800 border border-neutral-700 text-white p-1 px-2 rounded w-20 focus:outline-none focus:ring-1 focus:ring-white text-start" placeholder="W.">
                    </div>
                    <div class="flex gap-1 justify-end">
                        <button onclick="saveCriterion('${c.id}')" class="bg-white text-black px-2.5 py-1 rounded hover:bg-neutral-200 transition-colors font-semibold text-xs">${t.saveBtn}</button>
                        <button onclick="cancelEditCriterion('${c.id}')" class="bg-neutral-800 border border-neutral-700 text-neutral-300 px-2.5 py-1 rounded hover:bg-neutral-700 transition-colors text-xs">${t.cancelBtn}</button>
                    </div>
                </li>
            `;
        } else {
            // Render standard element with the Edit action button
            return `
                <li class="flex justify-between items-center bg-neutral-800 border border-neutral-700/50 p-2.5 rounded text-sm text-neutral-300">
                    <div class="flex flex-col text-start">
                        <span><strong>${c.name}</strong></span>
                        <span class="text-neutral-400 text-xs">${t.critWeightPlaceholder}: ${c.weight}</span>
                    </div>
                    <button onclick="toggleEditCriterion('${c.id}')" class="bg-neutral-900 border border-neutral-700 text-neutral-300 px-2.5 py-1.5 rounded text-xs hover:bg-neutral-750 hover:text-white transition-colors">
                        ${t.editBtn}
                    </button>
                </li>
            `;
        }
    }).join('');
}

function renderOptionsList() {
    const list = document.getElementById('options-list');
    list.innerHTML = options.map(o => `
        <li class="bg-neutral-800 border border-neutral-700/50 p-2.5 rounded text-sm font-medium text-neutral-300 text-start">${o.name}</li>
    `).join('');
}

function renderMatrix() {
    const t = translations[currentLang];
    const header = document.getElementById('matrix-header');
    const body = document.getElementById('matrix-body');

    // Render Headers
    header.innerHTML = `<th class="p-3 text-sm font-semibold text-neutral-300 text-start">${t.colOption}</th>` + 
        criteria.map(c => `<th class="p-3 text-sm font-semibold text-neutral-300 text-start">${c.name} (${t.colWeightSuffix}${c.weight})</th>`).join('');

    // Render Rows
    if (options.length === 0) {
        body.innerHTML = `<tr><td colspan="100%" class="p-4 text-neutral-500 italic text-center">${t.matrixEmpty}</td></tr>`;
        return;
    }

    body.innerHTML = options.map(opt => `
        <tr class="border-b border-neutral-800 hover:bg-neutral-800/20">
            <td class="p-3 font-medium text-neutral-200 text-start">${opt.name}</td>
            ${criteria.map(crit => {
                const currentScore = opt.scores[crit.id] !== undefined ? opt.scores[crit.id].toFixed(2) : "0.00";
                return `
                    <td class="p-3">
                        <input type="number" min="0" max="10" step="0.01" 
                            value="${currentScore}" 
                            oninput="updateScore('${opt.id}', '${crit.id}', this)"
                            onblur="formatOnBlur(this, '${opt.id}', '${crit.id}')"
                            class="w-24 bg-neutral-800 border border-neutral-700 text-white p-1 rounded text-center focus:ring-1 focus:ring-white outline-none">
                    </td>
                `;
            }).join('')}
        </tr>
    `).join('');
}

function renderLeaderboard(sortedResults) {
    const t = translations[currentLang];
    const leaderboard = document.getElementById('leaderboard');
    if (sortedResults.length === 0) {
        leaderboard.innerHTML = `<p class="text-neutral-500 italic text-start">${t.leaderboardEmpty}</p>`;
        return;
    }

    const isCustom = (sortBy === 'custom');

    leaderboard.innerHTML = sortedResults.map((res, index) => {
        // Highlight the mathematically top option only when sorting by highest score (desc) using inverse stark-white aesthetics
        const isWinner = (sortBy === 'desc' && index === 0);
        
        return `
            <li class="p-2.5 rounded transition-all duration-200 ${isWinner ? 'bg-white border border-white font-bold text-black' : 'bg-neutral-900 border border-neutral-800'} flex justify-between items-center">
                <div class="flex items-center gap-3">
                    ${isCustom ? `
                        <div class="flex flex-col text-neutral-500 text-[10px] leading-tight select-none mr-1">
                            <button onclick="moveOption(${index}, 'up')" class="hover:text-white focus:outline-none" title="${t.upBtn}">${t.upBtn}</button>
                            <button onclick="moveOption(${index}, 'down')" class="hover:text-white focus:outline-none" title="${t.downBtn}">${t.downBtn}</button>
                        </div>
                    ` : ''}
                    <span class="${isWinner ? 'text-black' : 'text-neutral-200'}">
                        <span class="${isWinner ? 'text-neutral-700' : 'text-neutral-500'} font-mono text-sm mr-1">${index + 1}.</span> 
                        ${res.name} 
                        ${isWinner ? t.winnerSuffix : ''}
                    </span>
                </div>
                <span class="font-mono ${isWinner ? 'text-black font-extrabold' : 'text-neutral-400 font-semibold'}">${res.score.toFixed(2)} / 10</span>
            </li>
        `;
    }).join('');
}

// --- Initial Setup Execution ---
document.addEventListener('DOMContentLoaded', () => {
    applyTranslations();
    renderAll();
});