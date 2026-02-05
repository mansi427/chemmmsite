// Глобальные переменные
let periodicTableData = [];
let solubilityData = {};
let constantsData = {};
let formulasData = {};
let testsData = {};
let currentTest = null;
let currentQuestionIndex = 0;
let userAnswers = [];


// Нормализация ввода формулы: заменяем похожие кириллические буквы на латиницу
function normalizeFormulaInput(input) {
    if (!input) return "";
    let s = String(input).trim();

    const map = {
        // Uppercase lookalikes
        "А":"A","В":"B","С":"C","Е":"E","Н":"H","К":"K","М":"M","О":"O","Р":"P","Т":"T","Х":"X","У":"Y",
        "І":"I","Ј":"J","Л":"L",
        // Lowercase lookalikes
        "а":"a","в":"b","с":"c","е":"e","н":"h","к":"k","м":"m","о":"o","р":"p","т":"t","х":"x","у":"y",
        "і":"i","ј":"j","л":"l"
    };

    s = s.split("").map(ch => map[ch] || ch).join("");

    // Удаляем пробелы внутри
    s = s.replace(/\s+/g, "");

    return s;
}

// Загрузка данных при старте
document.addEventListener('DOMContentLoaded', async () => {
    await loadAllData();
    initializeApp();
});

// Загрузка всех данных из JSON файлов
async function loadAllData() {
    try {
        const responses = await Promise.all([
            fetch('data/periodic_table.json'),
            fetch('data/solubility.json'),
            fetch('data/constants.json'),
            fetch('data/formulas.json'),
            fetch('data/tests.json')
        ]);
        
        periodicTableData = await responses[0].json();
        solubilityData = await responses[1].json();
        constantsData = await responses[2].json();
        formulasData = await responses[3].json();
        testsData = await responses[4].json();
    } catch (error) {
        console.error('Ошибка загрузки данных:', error);
    }
}

// Инициализация приложения
function initializeApp() {
    setupNavigation();
    renderPeriodicTable();
    renderLanthanidesActinides();
    renderTableFormulas();
    renderSolubilityTable();
    renderValencyTable();
    renderMetalActivity();
    renderIndicators();
    renderConstants();
    renderFormulas();
    setupFilters();
    setupMoleculeBuilder();
    renderTheory();
}

// Навигация между разделами
function setupNavigation() {
    const menuLinks = document.querySelectorAll('.menu a');
    const sections = document.querySelectorAll('.content-section');
    
    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Убираем активный класс со всех ссылок и секций
            menuLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Добавляем активный класс к текущей ссылке
            link.classList.add('active');
            
            // Показываем нужную секцию
            const tabId = link.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// Отрисовка таблицы Менделеева
function renderPeriodicTable() {
    const grid = document.getElementById('periodic-table-grid');
    grid.innerHTML = '';
    
    // Создаём сетку 7x18 с пустыми ячейками
    const positions = {};
    periodicTableData.forEach(el => {
        const key = `${el.period}-${el.group}`;
        positions[key] = el;
    });
    
    // Создаём элементы по позициям
    for (let period = 1; period <= 7; period++) {
        for (let group = 1; group <= 18; group++) {
            const key = `${period}-${group}`;
            const elementData = positions[key];
            
            if (elementData) {
                const elementDiv = createElementCard(elementData);
                grid.appendChild(elementDiv);
            } else {
                // Пустая ячейка
                const emptyDiv = document.createElement('div');
                emptyDiv.className = 'element-empty';
                grid.appendChild(emptyDiv);
            }
        }
    }
}

// Создание карточки элемента
function createElementCard(element) {
    const div = document.createElement('div');
    div.className = 'element';
    div.setAttribute('data-type', element.type);
    div.setAttribute('data-category', element.category);
    
    div.innerHTML = `
        <div class="element-number">${element.number}</div>
        <div class="element-symbol">${element.symbol}</div>
        <div class="element-name">${element.name}</div>
        <div class="element-mass">${element.mass}</div>
    `;
    
    div.addEventListener('click', () => showElementDetails(element));
    
    return div;
}

// Показ деталей элемента в модальном окне
function showElementDetails(element) {
    const modal = document.getElementById('element-modal');
    const details = document.getElementById('element-details');
    
    const discoveryInfo = element.year 
        ? `${element.discoverer}, ${element.year} г.`
        : element.discoverer;
    
    const enValue = element.electronegativity 
        ? element.electronegativity 
        : 'не определена';
    
    details.innerHTML = `
        <h3>${element.symbol} — ${element.name}</h3>
        <p><strong>Атомный номер:</strong> ${element.number}</p>
        <p><strong>Атомная масса:</strong> ${element.mass} а.е.м.</p>
        <p><strong>Период:</strong> ${element.period}</p>
        <p><strong>Группа:</strong> ${element.group || 'Лантаноиды/Актиноиды'}</p>
        <p><strong>Тип:</strong> ${element.type}</p>
        <p><strong>Категория:</strong> ${element.category}</p>
        <p><strong>Открыт:</strong> ${discoveryInfo}</p>
        <p><strong>Электронная конфигурация:</strong> ${element.config}</p>
        <p><strong>Протонов:</strong> ${element.protons}</p>
        <p><strong>Нейтронов:</strong> ${element.neutrons}</p>
        <p><strong>Электронов:</strong> ${element.electrons}</p>
        <p><strong>Электроотрицательность:</strong> ${enValue}</p>
        <p><strong>Валентности:</strong> ${element.valences.join(', ')}</p>
        <p><strong>Степени окисления:</strong> ${element.oxidation_states.join(', ')}</p>
    `;
    
    modal.style.display = 'block';
}

// Закрытие модального окна
document.addEventListener('click', (e) => {
    const modal = document.getElementById('element-modal');
    if (e.target.classList.contains('modal-close') || e.target === modal) {
        modal.style.display = 'none';
    }
});

// Фильтрация элементов
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const elements = document.querySelectorAll('.element');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            
            elements.forEach(el => {
                if (filter === 'all') {
                    el.classList.remove('hidden');
                } else {
                    const type = el.getAttribute('data-type');
                    const category = el.getAttribute('data-category');
                    
                    if (type === filter || category === filter) {
                        el.classList.remove('hidden');
                    } else {
                        el.classList.add('hidden');
                    }
                }
            });
        });
    });
}

// Таблица растворимости
function renderSolubilityTable() {
    const container = document.getElementById('solubility-table');
    
    let html = '<table><thead><tr><th>Катион/Анион</th>';
    solubilityData.headers.forEach(header => {
        html += `<th>${header}</th>`;
    });
    html += '</tr></thead><tbody>';
    
    solubilityData.cations.forEach(cation => {
        html += `<tr><th>${cation}</th>`;
        solubilityData.headers.forEach(anion => {
            const value = solubilityData.table[cation][solubilityData.headers.indexOf(anion)];
            let className = '';
            
            if (value === 'Р') className = 'soluble';
            else if (value === 'М') className = 'low-soluble';
            else if (value === 'Н') className = 'insoluble';
            else if (value === 'Г') className = 'hydrolysis';
            else if (value === '-') className = 'non-existent';
            
            html += `<td class="${className}">${value}</td>`;
        });
        html += '</tr>';
    });
    
    html += '</tbody></table>';
    container.innerHTML = html;
}

// Валентности
function renderValencyTable() {
    const container = document.getElementById('valency-table');
    container.innerHTML = '';
    
    periodicTableData.slice(0, 50).forEach(element => {
        const card = document.createElement('div');
        card.className = 'valency-card';
        card.innerHTML = `
            <h4>${element.symbol} — ${element.name}</h4>
            <p>Валентность: ${element.valences.join(', ')}</p>
        `;
        container.appendChild(card);
    });
}

// Ряд активности металлов с цветовой дифференциацией и пояснениями
function renderMetalActivity() {
    const container = document.getElementById('metal-activity-series');
    const desc = document.getElementById('metal-activity-desc');
    
    const descriptions = {
        'ru': 'Ряд активности металлов (сокращённый вид) — расположение металлов в порядке убывания их восстановительной способности.',
        'kk': 'Металдардың белсенділік қатары (қысқартылған түр) — металдардың тотықсыздандырғыш қабілетінің кемею ретіндегі орналасуы.'
    };
    
    desc.textContent = descriptions[currentLang] || descriptions['ru'];
    
    container.innerHTML = '';
    
    // Активные металлы (красный)
    const activeMetals = ['Li', 'K', 'Ba', 'Ca', 'Na'];
    // Среднеактивные металлы (зелёный)
    const mediumMetals = ['Mg', 'Al', 'Mn', 'Zn', 'Cr', 'Fe', 'Cd', 'Co', 'Ni', 'Sn', 'Pb'];
    // Водород (фиолетовый)
    const hydrogen = ['H₂'];
    // Слабоактивные металлы (жёлтый)
    const weakMetals = ['Sb', 'Bi', 'Cu', 'Hg', 'Ag', 'Pd', 'Pt', 'Au'];
    
    const allMetals = [...activeMetals, ...mediumMetals, ...hydrogen, ...weakMetals];
    
    allMetals.forEach(metal => {
        const div = document.createElement('div');
        div.className = 'metal-item';
        
        if (activeMetals.includes(metal)) {
            div.classList.add('active-metal');
        } else if (mediumMetals.includes(metal)) {
            div.classList.add('medium-metal');
        } else if (hydrogen.includes(metal)) {
            div.classList.add('hydrogen');
        } else if (weakMetals.includes(metal)) {
            div.classList.add('weak-metal');
        }
        
        div.textContent = metal;
        container.appendChild(div);
    });
    
    // Добавляем поясняющую информацию
    const activitySection = document.getElementById('metal-activity');
    let infoBlock = activitySection.querySelector('.activity-info');
    
    if (!infoBlock) {
        infoBlock = document.createElement('div');
        infoBlock.className = 'activity-info';
        activitySection.querySelector('.activity-legend').after(infoBlock);
    }
    
    const infoContent = {
        'ru': `
            <h4>Основные свойства и закономерности:</h4>
            <ul>
                <li><strong>Восстановительные свойства:</strong> металлы, находящиеся левее в ряду активности, являются более сильными восстановителями, так как легче отдают электроны.</li>
                <li><strong>Реакции с кислотами:</strong> металлы, расположенные в ряду до водорода, способны вытеснять водород из растворов кислот (кроме концентрированных азотной и серной кислот).</li>
                <li><strong>Реакции замещения:</strong> металл, стоящий в ряду левее, вытесняет металл, стоящий правее, из раствора его соли (например, железо вытесняет медь из раствора медного купороса).</li>
                <li><strong>Активные металлы:</strong> металлы до алюминия активны, легко окисляются на воздухе, многие из них реагируют с водой с образованием щелочей.</li>
                <li><strong>Благородные металлы:</strong> металлы, расположенные после водорода (медь, серебро, золото и др.), не вытесняют водород из кислот и обладают высокой устойчивостью к коррозии.</li>
            </ul>
        `,
        'kk': `
            <h4>Негізгі қасиеттері және заңдылықтар:</h4>
            <ul>
                <li><strong>Тотықсыздандырғыш қасиеттері:</strong> белсенділік қатарында сол жақта тұрған металдар күшті тотықсыздандырғыштар болып табылады, өйткені электрондарды оңай береді.</li>
                <li><strong>Қышқылдармен реакциялар:</strong> қатарда сутегінен бұрын орналасқан металдар қышқылдардың ерітінділерінен сутегін ығыстыруға қабілетті (концентрленген азот және күкірт қышқылдарынан басқа).</li>
                <li><strong>Алмастыру реакциялары:</strong> қатарда сол жақта тұрған металл оң жақта тұрған металлды оның тұзының ерітіндісінен ығыстырады.</li>
                <li><strong>Белсенді металдар:</strong> алюминийге дейінгі металдар белсенді, ауада оңай тотығады, олардың көптегені сілтілер түзе отырып, сумен әрекеттеседі.</li>
                <li><strong>Асыл металдар:</strong> сутегінен кейін орналасқан металдар (мыс, күміс, алтын және т.б.) қышқылдардан сутегін ығыстырмайды және коррозияға жоғары төзімділікке ие.</li>
            </ul>
        `
    };
    
    infoBlock.innerHTML = infoContent[currentLang] || infoContent['ru'];
}

// Индикаторы с цветовой визуализацией
function renderIndicators() {
    const container = document.getElementById('indicators-table');
    
    // Цвета соответствуют реальным цветам индикаторов
    const colorMap = {
        'красный': '#ff6b6b',
        'фиолетовый': '#845ec2',
        'оранжевый': '#ff9671',
        'розовый': '#ff6f91',
        'бесцветный': '#f0f0f0',
        'жёлтый': '#feca57',
        'синий': '#4dabf7'
    };
    
    let html = `
        <table>
            <thead>
                <tr>
                    <th>Индикатор</th>
                    <th>Кислая среда</th>
                    <th>Нейтральная среда</th>
                    <th>Щелочная среда</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    formulasData.indicators.forEach(ind => {
        const acidColor = colorMap[ind.acid.toLowerCase()] || '#ff6b6b';
        const neutralColor = colorMap[ind.neutral.toLowerCase()] || '#f0f0f0';
        const alkaliColor = colorMap[ind.alkali.toLowerCase()] || '#4dabf7';
        
        const acidTextColor = ['#f0f0f0', '#feca57'].includes(acidColor) ? '#333' : 'white';
        const neutralTextColor = '#333';
        const alkaliTextColor = acidTextColor;
        
        html += `
            <tr>
                <td><strong>${ind.name}</strong></td>
                <td style="background: ${acidColor}; color: ${acidTextColor};">${ind.acid}</td>
                <td style="background: ${neutralColor}; color: ${neutralTextColor};">${ind.neutral}</td>
                <td style="background: ${alkaliColor}; color: ${alkaliTextColor};">${ind.alkali}</td>
            </tr>
        `;
    });
    
    html += '</tbody></table>';
    container.innerHTML = html;
}

// Константы
function renderConstants() {
    const container = document.getElementById('constants-list');
    container.innerHTML = '';
    
    constantsData.constants.forEach(constant => {
        const card = document.createElement('div');
        card.className = 'constant-card';
        card.innerHTML = `
            <h4>${constant.name}</h4>
            <div class="symbol">${constant.symbol}</div>
            <div class="value">${constant.value}</div>
            <div class="description">${constant.description}</div>
        `;
        container.appendChild(card);
    });
}

// Формулы
function renderFormulas() {
    const formulasList = document.getElementById('formulas-list');
    const reactionTypes = document.getElementById('reaction-types');
    
    formulasList.innerHTML = '';
    formulasData.formulas.forEach(formula => {
        const card = document.createElement('div');
        card.className = 'formula-card';
        
        let variablesHtml = '';
        for (let key in formula.variables) {
            variablesHtml += `<strong>${key}</strong> — ${formula.variables[key]}<br>`;
        }
        
        card.innerHTML = `
            <h4>${formula.name}</h4>
            <div class="formula">${formula.formula}</div>
            <div class="variables">${variablesHtml}</div>
        `;
        formulasList.appendChild(card);
    });
    
    reactionTypes.innerHTML = '';
    formulasData.reaction_types.forEach(reaction => {
        const card = document.createElement('div');
        card.className = 'reaction-card';
        card.innerHTML = `
            <h4>${reaction.type}</h4>
            <p>${reaction.description}</p>
            <div class="example">${reaction.example}</div>
        `;
        reactionTypes.appendChild(card);
    });
}

// Построение молекулы
function setupMoleculeBuilder() {
    const btn = document.getElementById('build-molecule-btn');
    btn.addEventListener('click', buildMolecule);
}

function buildMolecule() {
    const inputRaw = document.getElementById('molecule-input').value.trim();
    const message = document.getElementById('molecule-message');
    const canvas = document.getElementById('molecule-canvas');
    const ctx = canvas.getContext('2d');

    if (!inputRaw) {
        message.textContent = 'Пожалуйста, введите формулу';
        message.className = 'error';
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
    }

    // НЕ делаем toUpperCase(), иначе ломаются символы типа Cl, Fe, Al
    const input = inputRaw.replace(/\s+/g, '');

    // Парсинг формулы (поддержка скобок)
    const parsed = parseFormula(input);

    if (!parsed.valid) {
        message.textContent = 'Ошибка: некорректная формула (проверь элементы, скобки и индексы)';
        message.className = 'error';
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
    }

    // Молярная масса
    const molarMass = calculateMolarMassFromAtoms(parsed.atoms).toFixed(3);

    // Сообщение + состав
    const compLines = Object.entries(parsed.composition)
        .map(([sym, cnt]) => `${sym}: ${cnt}`)
        .join(', ');

    message.innerHTML = `<div class="success">Построено: <b>${input}</b></div>
                         <div>Состав: ${compLines}</div>
                         <div>Молярная масса: <b>${molarMass}</b> г/моль</div>`;
    message.className = 'success';

    // Отрисовка молекулы (учебная 2D-схема)
    drawMolecule(ctx, parsed, canvas.width, canvas.height);
}

function parseFormula(formula) {
    formula = normalizeFormulaInput(formula);
    // Универсальный парсер формул: поддержка скобок, индексов.
    // Возвращает atoms (список атомов) и composition (подсчёт).
    try {
        const composition = parseFormulaToComposition(formula);

        // Проверяем, что все элементы существуют в таблице
        const atoms = [];
        for (const [symbol, count] of Object.entries(composition)) {
            const elementData = periodicTableData.find(el => el.symbol === symbol);
            if (!elementData) return { valid: false };
            if (!Number.isInteger(count) || count <= 0) return { valid: false };
            for (let i = 0; i < count; i++) atoms.push(elementData);
        }

        if (atoms.length === 0) return { valid: false };

        return { valid: true, atoms, composition };
    } catch (err) {
        return { valid: false };
    }
}

function parseFormulaToComposition(formula) {
    formula = normalizeFormulaInput(formula);
    // Пример: Al2(SO4)3 -> {Al:2, S:3, O:12}
    if (!formula) throw new Error("empty");
    // запретим странные символы
    if (/[^A-Za-z0-9()]/.test(formula)) throw new Error("bad chars");

    const stack = [Object.create(null)];
    let i = 0;

    while (i < formula.length) {
        const ch = formula[i];

        if (ch === '(') {
            stack.push(Object.create(null));
            i++;
            continue;
        }

        if (ch === ')') {
            i++;
            let numStr = '';
            while (i < formula.length && /\d/.test(formula[i])) {
                numStr += formula[i++];
            }
            const mult = parseInt(numStr || '1', 10);
            if (!(mult > 0)) throw new Error("bad multiplier");

            const group = stack.pop();
            if (!group) throw new Error("stack");
            const top = stack[stack.length - 1];
            for (const [sym, cnt] of Object.entries(group)) {
                top[sym] = (top[sym] || 0) + cnt * mult;
            }
            continue;
        }

        // Элемент: заглавная + необязательная строчная
        if (/[A-Z]/.test(ch)) {
            let sym = ch;
            i++;
            if (i < formula.length && /[a-z]/.test(formula[i])) {
                sym += formula[i];
                i++;
            }

            let numStr = '';
            while (i < formula.length && /\d/.test(formula[i])) {
                numStr += formula[i++];
            }
            const cnt = parseInt(numStr || '1', 10);
            if (!(cnt > 0)) throw new Error("bad count");

            const top = stack[stack.length - 1];
            top[sym] = (top[sym] || 0) + cnt;
            continue;
        }

        // Если цифра без элемента/скобок — ошибка
        if (/\d/.test(ch)) throw new Error("orphan digit");

        // Любой другой символ — ошибка
        throw new Error("unexpected");
    }

    if (stack.length !== 1) throw new Error("unclosed");

    return stack[0];
}

function calculateMolarMassFromAtoms(atoms) {
    let sum = 0;
    atoms.forEach(el => {
        const m = Number(el.mass ?? el.atomic_mass);
        if (!isFinite(m)) return;
        sum += m;
    });
    return sum;
}

function drawMolecule(ctx, parsed, width, height) {
    ctx.clearRect(0, 0, width, height);
    
    const atoms = parsed.atoms;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = 30;
    
    // Цвета элементов
    const colors = {
        'H': '#FFFFFF',
        'C': '#909090',
        'N': '#3050F8',
        'O': '#FF0D0D',
        'S': '#FFFF30',
        'P': '#FF8000',
        'F': '#90E050',
        'Cl': '#1FF01F',
        'Br': '#A62929',
        'I': '#940094'
    };
    
    // Простое расположение атомов
    if (atoms.length === 1) {
        // Один атом
        drawAtom(ctx, centerX, centerY, atoms[0], radius, colors);
    } else if (atoms.length === 2) {
        // Два атома
        drawAtom(ctx, centerX - 80, centerY, atoms[0], radius, colors);
        drawAtom(ctx, centerX + 80, centerY, atoms[1], radius, colors);
        drawBond(ctx, centerX - 80 + radius, centerY, centerX + 80 - radius, centerY);
    } else if (atoms.length === 3) {
        // Три атома (линейная или угловая)
        drawAtom(ctx, centerX, centerY - 80, atoms[0], radius, colors);
        drawAtom(ctx, centerX - 80, centerY + 40, atoms[1], radius, colors);
        drawAtom(ctx, centerX + 80, centerY + 40, atoms[2], radius, colors);
        drawBond(ctx, centerX, centerY - 80 + radius, centerX - 80, centerY + 40 - radius);
        drawBond(ctx, centerX, centerY - 80 + radius, centerX + 80, centerY + 40 - radius);
    } else if (atoms.length === 4) {
        // Четыре атома (тетраэдрическая проекция)
        drawAtom(ctx, centerX, centerY, atoms[0], radius, colors);
        drawAtom(ctx, centerX, centerY - 100, atoms[1], radius, colors);
        drawAtom(ctx, centerX - 90, centerY + 50, atoms[2], radius, colors);
        drawAtom(ctx, centerX + 90, centerY + 50, atoms[3], radius, colors);
        drawBond(ctx, centerX, centerY - radius, centerX, centerY - 100 + radius);
        drawBond(ctx, centerX - radius, centerY, centerX - 90 + radius, centerY + 50 - radius);
        drawBond(ctx, centerX + radius, centerY, centerX + 90 - radius, centerY + 50 - radius);
    } else {
        // Много атомов - круговое расположение
        const angleStep = (2 * Math.PI) / atoms.length;
        const orbitRadius = 150;
        
        atoms.forEach((atom, i) => {
            const angle = i * angleStep;
            const x = centerX + orbitRadius * Math.cos(angle);
            const y = centerY + orbitRadius * Math.sin(angle);
            drawAtom(ctx, x, y, atom, radius, colors);
            
            if (i > 0) {
                const prevAngle = (i - 1) * angleStep;
                const prevX = centerX + orbitRadius * Math.cos(prevAngle);
                const prevY = centerY + orbitRadius * Math.sin(prevAngle);
                drawBond(ctx, prevX, prevY, x, y);
            }
        });
    }
}

function drawAtom(ctx, x, y, element, radius, colors) {
    // Круг атома
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fillStyle = colors[element.symbol] || '#CCCCCC';
    ctx.fill();
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Символ элемента
    ctx.fillStyle = '#000';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(element.symbol, x, y);
}

function drawBond(ctx, x1, y1, x2, y2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 3;
    ctx.stroke();
}

// Калькулятор
function calculateMolarMass() {
    const raw = document.getElementById('calc-formula').value;
    const formula = normalizeFormulaInput(raw);
    const result = document.getElementById('molar-mass-result');

    if (!formula) {
        result.textContent = 'Введите формулу';
        return;
    }

    try {
        // Поддержка скобок: Al2(SO4)3 и т.д.
        const comp = parseFormulaToComposition(formula);
        let totalMass = 0;

        for (const [element, count] of Object.entries(comp)) {
            const elementData = periodicTableData.find(el => el.symbol === element);
            if (!elementData) {
                result.textContent = `Элемент ${element} не найден`;
                return;
            }
            const m = Number(elementData.mass ?? elementData.atomic_mass);
            if (!isFinite(m)) continue;
            totalMass += m * count;
        }

        result.textContent = `Молярная масса: ${totalMass.toFixed(3)} г/моль`;
    } catch (e) {
        result.textContent = 'Ошибка формулы';
    }
}

function calculateAmount() {
    const mass = parseFloat(document.getElementById('calc-mass').value);
    const molar = parseFloat(document.getElementById('calc-molar').value);
    const result = document.getElementById('amount-result');
    
    if (isNaN(mass) || isNaN(molar)) {
        result.textContent = 'Введите все значения';
        return;
    }
    
    const amount = mass / molar;
    result.textContent = `n = ${amount.toFixed(3)} моль`;
}

function calculateVolume() {
    const amount = parseFloat(document.getElementById('calc-amount-gas').value);
    const result = document.getElementById('volume-result');
    
    if (isNaN(amount)) {
        result.textContent = 'Введите количество вещества';
        return;
    }
    
    const volume = amount * 22.4;
    result.textContent = `V = ${volume.toFixed(2)} л (при н.у.)`;
}

function calculateConcentration() {
    const n = parseFloat(document.getElementById('calc-n').value);
    const v = parseFloat(document.getElementById('calc-v').value);
    const result = document.getElementById('concentration-result');
    
    if (isNaN(n) || isNaN(v)) {
        result.textContent = 'Введите все значения';
        return;
    }
    
    const concentration = n / v;
    result.textContent = `C = ${concentration.toFixed(3)} моль/л`;
}

function calculateMassFraction() {
    const mSubstance = parseFloat(document.getElementById('calc-m-substance').value);
    const mSolution = parseFloat(document.getElementById('calc-m-solution').value);
    const result = document.getElementById('mass-fraction-result');
    
    if (isNaN(mSubstance) || isNaN(mSolution)) {
        result.textContent = 'Введите все значения';
        return;
    }
    
    const fraction = (mSubstance / mSolution) * 100;
    result.textContent = `ω = ${fraction.toFixed(2)}%`;
}

function calculateDensity() {
    const mass = parseFloat(document.getElementById('calc-m-density').value);
    const volume = parseFloat(document.getElementById('calc-v-density').value);
    const result = document.getElementById('density-result');
    
    if (isNaN(mass) || isNaN(volume)) {
        result.textContent = 'Введите все значения';
        return;
    }
    
    const density = mass / volume;
    result.textContent = `ρ = ${density.toFixed(3)} г/мл`;
}

// Конспектирование
function makeNotes() {
    const input = document.getElementById('notes-input').value.trim();
    const output = document.getElementById('notes-output');
    const content = document.getElementById('notes-content');
    
    if (!input) {
        alert('Пожалуйста, введите текст для конспектирования');
        return;
    }
    
    // Анализ текста - более подробный
    const summary = generateDetailedSummary(input);
    const terms = extractTermsDetailed(input);
    const formulas = extractFormulas(input);
    const keyPoints = extractKeyPoints(input);
    const questions = generateDetailedQuestions(input);
    
    let html = '<h4>📝 Краткое содержание темы</h4>';
    html += `<p style="text-align: justify;">${summary}</p>`;
    
    html += '<h4>🔑 Основные понятия и определения</h4>';
    html += '<ul>';
    terms.forEach(term => {
        html += `<li><strong>${term.term}:</strong> ${term.definition}</li>`;
    });
    html += '</ul>';
    
    if (keyPoints.length > 0) {
        html += '<h4>💡 Ключевые моменты</h4>';
        html += '<ul>';
        keyPoints.forEach(point => {
            html += `<li>${point}</li>`;
        });
        html += '</ul>';
    }
    
    if (formulas.length > 0) {
        html += '<h4>📐 Формулы и уравнения</h4>';
        html += '<ul>';
        formulas.forEach(formula => {
            html += `<li><code style="background: #f0f0f0; padding: 2px 8px; border-radius: 4px;">${formula}</code></li>`;
        });
        html += '</ul>';
    }
    
    html += '<h4>❓ Контрольные вопросы для проверки понимания</h4>';
    html += '<ol>';
    questions.forEach(q => {
        html += `<li>${q}</li>`;
    });
    html += '</ol>';
    
    content.innerHTML = html;
    output.style.display = 'block';
}

// Функция очистки текста
function clearNotes() {
    const input = document.getElementById('notes-input');
    const output = document.getElementById('notes-output');
    
    if (input.value.trim() && !confirm('Вы уверены, что хотите очистить весь текст?')) {
        return;
    }
    
    input.value = '';
    output.style.display = 'none';
    input.focus();
}

function generateDetailedSummary(text) {
    // Берём первые 3-5 предложений для более полного описания
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [];
    const summaryLength = Math.min(5, Math.max(3, sentences.length));
    let summary = sentences.slice(0, summaryLength).join(' ');
    
    // Если текст слишком короткий, возвращаем весь текст
    if (text.length < 500) {
        return text;
    }
    
    return summary || text.substring(0, 500) + '...';
}

function extractTermsDetailed(text) {
    // Расширенный поиск терминов с определениями
    const chemTermsWithDef = {
        'атом': 'Наименьшая химически неделимая частица вещества',
        'молекула': 'Наименьшая частица вещества, сохраняющая его химические свойства',
        'элемент': 'Вид атомов с одинаковым зарядом ядра',
        'соединение': 'Вещество, состоящее из атомов разных элементов',
        'реакция': 'Процесс превращения одних веществ в другие',
        'валентность': 'Способность атома образовывать химические связи',
        'степень окисления': 'Условный заряд атома в соединении',
        'кислота': 'Соединение, содержащее атомы водорода, способные замещаться на металл',
        'основание': 'Соединение, содержащее гидроксогруппу OH',
        'соль': 'Продукт замещения водорода в кислоте на металл',
        'оксид': 'Соединение элемента с кислородом',
        'катион': 'Положительно заряженный ион',
        'анион': 'Отрицательно заряженный ион',
        'электрон': 'Отрицательно заряженная элементарная частица',
        'протон': 'Положительно заряженная частица в ядре атома',
        'нейтрон': 'Нейтральная частица в ядре атома',
        'ядро': 'Центральная часть атома',
        'химическая связь': 'Взаимодействие атомов, приводящее к образованию молекул',
        'ионная связь': 'Связь за счет электростатического притяжения ионов',
        'ковалентная связь': 'Связь за счет обобществления электронных пар',
        'раствор': 'Однородная смесь двух или более веществ',
        'растворимость': 'Способность вещества растворяться в растворителе',
        'концентрация': 'Содержание растворенного вещества в растворе',
        'молярная масса': 'Масса одного моля вещества'
    };
    
    const found = [];
    const lowerText = text.toLowerCase();
    
    Object.keys(chemTermsWithDef).forEach(term => {
        if (lowerText.includes(term)) {
            found.push({
                term: term.charAt(0).toUpperCase() + term.slice(1),
                definition: chemTermsWithDef[term]
            });
        }
    });
    
    return found.slice(0, 8);
}

function extractKeyPoints(text) {
    // Извлекаем ключевые предложения
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [];
    const keyPoints = [];
    
    const keywords = [
        'важно', 'необходимо', 'следует', 'основной', 'главный',
        'свойство', 'характеристика', 'особенность', 'применение',
        'используется', 'образуется', 'получают', 'является'
    ];
    
    sentences.forEach(sentence => {
        const lowerSentence = sentence.toLowerCase();
        if (keywords.some(keyword => lowerSentence.includes(keyword))) {
            keyPoints.push(sentence.trim());
        }
    });
    
    return keyPoints.slice(0, 5);
}

function extractFormulas(text) {
    // Поиск химических формул (упрощённо)
    const formulaPattern = /[A-Z][a-z]?\d*(?:[A-Z][a-z]?\d*)*/g;
    const matches = text.match(formulaPattern) || [];
    
    return [...new Set(matches)].slice(0, 10);
}

function generateDetailedQuestions(text) {
    const questions = [];
    const lowerText = text.toLowerCase();
    
    // Базовые вопросы
    questions.push('В чём заключается основная суть данной темы?');
    questions.push('Какие ключевые понятия и определения рассматриваются?');
    
    // Контекстно-зависимые вопросы
    if (lowerText.includes('реакци')) {
        questions.push('Какие типы химических реакций описаны и в чём их особенности?');
        questions.push('Каковы условия протекания описанных реакций?');
    }
    
    if (lowerText.includes('элемент') || lowerText.includes('вещество')) {
        questions.push('Какие химические элементы и вещества упоминаются в тексте?');
        questions.push('Каковы основные свойства рассмотренных веществ?');
    }
    
    if (lowerText.includes('формул')) {
        questions.push('Какие формулы приведены и что они означают?');
    }
    
    if (lowerText.includes('применени') || lowerText.includes('используе')) {
        questions.push('Каковы практические применения описанных веществ и явлений?');
    }
    
    // Общие вопросы
    questions.push('Как связаны между собой рассмотренные понятия?');
    questions.push('Какие примеры приведены для иллюстрации материала?');
    questions.push('Какие выводы можно сделать на основе изученного материала?');
    
    return questions.slice(0, 8);
}

function copyNotes() {
    const content = document.getElementById('notes-content').innerText;
    navigator.clipboard.writeText(content).then(() => {
        alert('Конспект скопирован в буфер обмена!');
    });
}

function downloadNotes() {
    const content = document.getElementById('notes-content').innerText;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'конспект_химия.txt';
    a.click();
    URL.revokeObjectURL(url);
}

// Тестирование
function startTest(level) {
    const testSelection = document.querySelector('.test-selection');
    const testContainer = document.getElementById('test-container');
    const testResults = document.getElementById('test-results');
    
    testSelection.style.display = 'none';
    testContainer.style.display = 'block';
    testResults.style.display = 'none';
    
    currentTest = testsData[level];
    currentQuestionIndex = 0;
    userAnswers = new Array(currentTest.length).fill(null);
    
    showQuestion();
}

function showQuestion() {
    const question = currentTest[currentQuestionIndex];
    const container = document.getElementById('test-question-container');
    const questionNumber = document.getElementById('test-question-number');
    const progressFill = document.getElementById('progress-fill');
    
    questionNumber.textContent = `Вопрос ${currentQuestionIndex + 1} из ${currentTest.length}`;
    progressFill.style.width = `${((currentQuestionIndex + 1) / currentTest.length) * 100}%`;
    
    let html = `<div class="question-card">`;
    html += `<div class="question-text">${question.question}</div>`;
    
    if (question.type === 'single') {
        question.options.forEach((option, i) => {
            const selected = userAnswers[currentQuestionIndex] === i ? 'selected' : '';
            html += `<div class="option ${selected}" onclick="selectSingleAnswer(${i})">
                ${option}
            </div>`;
        });
    } else if (question.type === 'multiple') {
        question.options.forEach((option, i) => {
            const checked = userAnswers[currentQuestionIndex] && 
                            userAnswers[currentQuestionIndex].includes(i) ? 'checked' : '';
            html += `<div class="option">
                <input type="checkbox" id="opt-${i}" ${checked} onchange="selectMultipleAnswer(${i})">
                <label for="opt-${i}">${option}</label>
            </div>`;
        });
    } else if (question.type === 'matching') {
        html += '<p>Соотнесите пары (функционал в упрощённой версии):</p>';
        question.left.forEach((left, i) => {
            html += `<div class="option">${left} ⟷ ${question.right[i]}</div>`;
        });
    }
    
    html += '</div>';
    container.innerHTML = html;
    
    // Управление кнопками навигации
    document.getElementById('test-prev-btn').disabled = currentQuestionIndex === 0;
    
    if (currentQuestionIndex === currentTest.length - 1) {
        document.getElementById('test-next-btn').style.display = 'none';
        document.getElementById('test-submit-btn').style.display = 'inline-block';
    } else {
        document.getElementById('test-next-btn').style.display = 'inline-block';
        document.getElementById('test-submit-btn').style.display = 'none';
    }
}

function selectSingleAnswer(index) {
    userAnswers[currentQuestionIndex] = index;
    showQuestion();
}

function selectMultipleAnswer(index) {
    if (!userAnswers[currentQuestionIndex]) {
        userAnswers[currentQuestionIndex] = [];
    }
    
    const answers = userAnswers[currentQuestionIndex];
    const idx = answers.indexOf(index);
    
    if (idx > -1) {
        answers.splice(idx, 1);
    } else {
        answers.push(index);
    }
}

function nextQuestion() {
    if (currentQuestionIndex < currentTest.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion();
    }
}

function submitTest() {
    const testContainer = document.getElementById('test-container');
    const testResults = document.getElementById('test-results');
    const scoreDiv = document.getElementById('test-score');
    const detailsDiv = document.getElementById('test-details');
    
    testContainer.style.display = 'none';
    testResults.style.display = 'block';
    
    let correctCount = 0;
    let detailsHtml = '';
    
    currentTest.forEach((question, i) => {
        const userAnswer = userAnswers[i];
        let isCorrect = false;
        
        if (question.type === 'single') {
            isCorrect = userAnswer === question.correct;
        } else if (question.type === 'multiple') {
            isCorrect = JSON.stringify(userAnswer?.sort()) === JSON.stringify(question.correct.sort());
        } else if (question.type === 'matching') {
            isCorrect = true; // Упрощено
        }
        
        if (isCorrect) correctCount++;
        
        const resultClass = isCorrect ? 'correct' : 'incorrect';
        detailsHtml += `
            <div class="result-item ${resultClass}">
                <strong>Вопрос ${i + 1}:</strong> ${question.question}<br>
                <strong>Ваш ответ:</strong> ${isCorrect ? '✓ Правильно' : '✗ Неправильно'}<br>
                <strong>Объяснение:</strong> ${question.explanation}
            </div>
        `;
    });
    
    const percentage = ((correctCount / currentTest.length) * 100).toFixed(1);
    let grade = '';
    
    if (percentage >= 90) grade = 'Отлично! 🎉';
    else if (percentage >= 75) grade = 'Хорошо! 👍';
    else if (percentage >= 60) grade = 'Удовлетворительно';
    else grade = 'Нужно повторить материал';
    
    scoreDiv.innerHTML = `
        <div>Правильных ответов: ${correctCount} из ${currentTest.length}</div>
        <div>Процент: ${percentage}%</div>
        <div style="margin-top: 15px; font-size: 28px;">${grade}</div>
    `;
    
    detailsDiv.innerHTML = detailsHtml;
}

function resetTest() {
    const testSelection = document.querySelector('.test-selection');
    const testResults = document.getElementById('test-results');
    
    testResults.style.display = 'none';
    testSelection.style.display = 'flex';
    
    currentTest = null;
    currentQuestionIndex = 0;
    userAnswers = [];
}

// Функция выхода из теста
function exitTest() {
    if (confirm(currentLang === 'ru' ? 'Вы уверены, что хотите выйти из теста?' : 'Тестен шығуға сенімдісіз бе?')) {
        resetTest();
    }
}

// Рендеринг лантаноидов и актиноидов
function renderLanthanidesActinides() {
    const lanthanidesRow = document.getElementById('lanthanides-row');
    const actinidesRow = document.getElementById('actinides-row');
    
    // Лантаноиды (57-71)
    lanthanidesRow.innerHTML = '';
    for (let i = 57; i <= 71; i++) {
        const element = periodicTableData.find(el => el.number === i);
        if (element) {
            const card = createElementCard(element);
            card.classList.add('lanthanide');
            lanthanidesRow.appendChild(card);
        }
    }
    
    // Актиноиды (89-103)
    actinidesRow.innerHTML = '';
    for (let i = 89; i <= 103; i++) {
        const element = periodicTableData.find(el => el.number === i);
        if (element) {
            const card = createElementCard(element);
            card.classList.add('actinide');
            actinidesRow.appendChild(card);
        }
    }
}

// Рендеринг формул под таблицей
function renderTableFormulas() {
    const oxidesRow = document.getElementById('oxides-row');
    const hydridesRow = document.getElementById('hydrides-row');
    
    // Формулы высших оксидов для групп 1-18
    const oxides = [
        'R₂O', 'RO', '', '', '', '', '', 'R₂O₇', '', '', '', '', 'R₂O₃', 'RO₂', 'R₂O₅', 'RO₃', 'R₂O₇', ''
    ];
    
    // Летучие водородные соединения (только для групп 14-17)
    const hydrides = [
        '', '', '', '', '', '', '', '', '', '', '', '', '', 'RH₄', 'RH₃', 'H₂R', 'HR', ''
    ];
    
    oxidesRow.innerHTML = '';
    hydridesRow.innerHTML = '';
    
    for (let i = 0; i < 18; i++) {
        const oxideDiv = document.createElement('div');
        oxideDiv.className = 'formula-cell';
        oxideDiv.textContent = oxides[i];
        oxidesRow.appendChild(oxideDiv);
        
        const hydrideDiv = document.createElement('div');
        hydrideDiv.className = 'formula-cell';
        hydrideDiv.textContent = hydrides[i];
        hydridesRow.appendChild(hydrideDiv);
    }
}

// Расширенная теория с подробными объяснениями
function renderTheory() {
    const container = document.getElementById('theory-grid');
    
    const theoryData = {
        'ru': [
            {
                title: 'Атом',
                content: 'Атом — наименьшая химически неделимая частица вещества. Состоит из положительно заряженного ядра (протоны + нейтроны) и отрицательно заряженной электронной оболочки. Протоны определяют химические свойства элемента, а нейтроны — его массу. Электроны участвуют в образовании химических связей.'
            },
            {
                title: 'Молекула',
                content: 'Молекула — наименьшая частица вещества, сохраняющая его химические свойства. Молекулы состоят из двух или более атомов, связанных химическими связями. Например: H₂O (вода), O₂ (кислород), CO₂ (углекислый газ).'
            },
            {
                title: 'Простые вещества',
                content: 'Простые вещества состоят из атомов одного химического элемента. Примеры: O₂ (кислород), H₂ (водород), Fe (железо), Cu (медь), S (сера). Многие неметаллы существуют в виде двухатомных молекул.'
            },
            {
                title: 'Сложные вещества',
                content: 'Сложные вещества (соединения) состоят из атомов разных химических элементов, соединённых в определённых соотношениях. Примеры: H₂O (вода), NaCl (поваренная соль), CO₂ (углекислый газ), H₂SO₄ (серная кислота).'
            },
            {
                title: 'Валентность',
                content: 'Валентность — способность атома образовывать определённое число химических связей с другими атомами. Валентность показывает, сколько атомов водорода или других одновалентных элементов может присоединить данный атом. Например, кислород двухвалентен (H₂O), азот трёхвалентен (NH₃).'
            },
            {
                title: 'Степень окисления',
                content: 'Степень окисления — условный заряд атома в соединении, вычисленный исходя из предположения, что все связи ионные. Положительная степень окисления у металлов и водорода (в большинстве соединений), отрицательная — у неметаллов. Сумма степеней окисления в нейтральной молекуле равна нулю.'
            },
            {
                title: 'Химическая связь',
                content: 'Химическая связь — взаимодействие атомов, приводящее к образованию молекул и кристаллов. Типы связей: <br>• Ионная — между металлом и неметаллом (NaCl)<br>• Ковалентная — между неметаллами (H₂, O₂)<br>• Металлическая — между атомами металлов<br>• Водородная — между молекулами с H, связанным с O, N, F.'
            },
            {
                title: 'Реагенты и продукты',
                content: 'В химическом уравнении реагенты — это исходные вещества (записываются слева от стрелки), а продукты — вещества, образующиеся в результате реакции (справа от стрелки). Пример: 2H₂ + O₂ → 2H₂O (реагенты: H₂ и O₂, продукт: H₂O).'
            },
            {
                title: 'Кислоты',
                content: 'Кислоты — сложные вещества, молекулы которых состоят из атомов водорода, способных замещаться на атомы металлов, и кислотного остатка. В водном растворе диссоциируют с образованием ионов H⁺. Примеры: HCl (соляная), H₂SO₄ (серная), HNO₃ (азотная кислота). Изменяют окраску индикаторов: лакмус краснеет.'
            },
            {
                title: 'Основания (щёлочи)',
                content: 'Основания — сложные вещества, состоящие из атомов металла и гидроксогрупп OH⁻. Растворимые в воде основания называются щелочами. В растворе образуют ионы OH⁻. Примеры: NaOH (едкий натр), Ca(OH)₂ (гашёная известь), KOH (едкое кали). Изменяют окраску индикаторов: лакмус синеет.'
            },
            {
                title: 'Соли',
                content: 'Соли — сложные вещества, состоящие из атомов металла (или иона аммония NH₄⁺) и кислотного остатка. Образуются при реакции кислот с основаниями (реакция нейтрализации), при взаимодействии металлов с кислотами, при обменных реакциях. Примеры: NaCl (хлорид натрия), CuSO₄ (сульфат меди), KNO₃ (нитрат калия).'
            },
            {
                title: 'Оксиды',
                content: 'Оксиды — бинарные соединения элементов с кислородом, в которых кислород имеет степень окисления -2. Делятся на: <br>• Основные (образованы металлами): Na₂O, CaO<br>• Кислотные (образованы неметаллами): CO₂, SO₃<br>• Амфотерные (проявляют двойственные свойства): Al₂O₃, ZnO.'
            },
            {
                title: 'ОВР (Окислительно-восстановительные реакции)',
                content: 'ОВР — реакции, в которых происходит изменение степеней окисления атомов. Окисление — процесс отдачи электронов (повышение степени окисления). Восстановление — процесс присоединения электронов (понижение степени окисления). Вещество, отдающее электроны, — восстановитель, принимающее — окислитель.'
            },
            {
                title: 'Изотопы',
                content: 'Изотопы — разновидности атомов одного химического элемента с одинаковым числом протонов (одинаковый атомный номер), но разным числом нейтронов (разная атомная масса). Примеры: углерод-12 и углерод-14, водород (протий), дейтерий и тритий. Изотопы имеют идентичные химические свойства.'
            },
            {
                title: 'Электроотрицательность',
                content: 'Электроотрицательность — способность атома в молекуле притягивать к себе электроны химической связи. В периоде увеличивается слева направо (максимум у фтора), в группе — снизу вверх. Самый электроотрицательный элемент — фтор (4.0 по шкале Полинга), наименее — франций и цезий.'
            },
            {
                title: 'Катализатор',
                content: 'Катализатор — вещество, ускоряющее химическую реакцию, но не расходующееся в ней и не входящее в состав продуктов. Катализаторы снижают энергию активации реакции. Примеры: платина в производстве серной кислоты, ферменты в живых организмах, оксид ванадия (V) V₂O₅.'
            }
        ],
        'kk': [
            {
                title: 'Атом',
                content: 'Атом — заттың ең кіші химиялық бөлінбейтін бөлшегі. Оң зарядталған ядродан (протондар + нейтрондар) және теріс зарядталған электрондық қабықшадан тұрады. Протондар элементтің химиялық қасиеттерін анықтайды, ал нейтрондар оның массасын анықтайды. Электрондар химиялық байланыстар түзуге қатысады.'
            },
            {
                title: 'Молекула',
                content: 'Молекула — заттың химиялық қасиеттерін сақтайтын ең кіші бөлшегі. Молекулалар химиялық байланыстармен байланысқан екі немесе одан да көп атомдардан тұрады. Мысалы: H₂O (су), O₂ (оттегі), CO₂ (көмірқышқыл газы).'
            },
            {
                title: 'Жай заттар',
                content: 'Жай заттар бір химиялық элементтің атомдарынан тұрады. Мысалдар: O₂ (оттегі), H₂ (сутегі), Fe (темір), Cu (мыс), S (күкірт). Көптеген бейметалдар екі атомды молекулалар түрінде болады.'
            },
            {
                title: 'Күрделі заттар',
                content: 'Күрделі заттар (қосылыстар) белгілі бір қатынаста қосылған әртүрлі химиялық элементтердің атомдарынан тұрады. Мысалдар: H₂O (су), NaCl (ас тұзы), CO₂ (көмірқышқыл газы), H₂SO₄ (күкірт қышқылы).'
            },
            {
                title: 'Валенттілік',
                content: 'Валенттілік — атомның басқа атомдармен белгілі бір санда химиялық байланыс түзу қабілеті. Валенттілік берілген атом неше сутегі атомын немесе басқа бір валентті элементтерді қосып ала алатынын көрсетеді. Мысалы, оттегі екі валентті (H₂O), азот үш валентті (NH₃).'
            },
            {
                title: 'Тотығу дәрежесі',
                content: 'Тотығу дәрежесі — қосылыстағы атомның шартты заряды, барлық байланыстардың иондық екенін ескере отырып есептелген. Металдар мен сутегінің тотығу дәрежесі оң (көпшілік қосылыстарда), бейметалдардікі — теріс. Бейтарап молекуладағы тотығу дәрежелерінің қосындысы нөлге тең.'
            },
            {
                title: 'Химиялық байланыс',
                content: 'Химиялық байланыс — молекулалар мен кристалдар түзуге әкелетін атомдардың өзара әрекеттесуі. Байланыс түрлері: <br>• Иондық — металл мен бейметалл арасында (NaCl)<br>• Коваленттік — бейметалдар арасында (H₂, O₂)<br>• Металдық — металдар атомдары арасында<br>• Сутектік — O, N, F-ке байланысқан H бар молекулалар арасында.'
            },
            {
                title: 'Реагенттер және өнімдер',
                content: 'Химиялық теңдеуде реагенттер — бастапқы заттар (көрсеткіштің сол жағында жазылады), ал өнімдер — реакция нәтижесінде түзілетін заттар (оң жағында). Мысал: 2H₂ + O₂ → 2H₂O (реагенттер: H₂ және O₂, өнім: H₂O).'
            },
            {
                title: 'Қышқылдар',
                content: 'Қышқылдар — молекулалары металл атомдарымен алмастырыла алатын сутегі атомдары мен қышқыл қалдығынан тұратын күрделі заттар. Сулы ерітіндіде H⁺ иондарын түзе отырып диссоциацияланады. Мысалдар: HCl (тұз қышқылы), H₂SO₄ (күкірт қышқылы), HNO₃ (азот қышқылы). Индикаторлардың түсін өзгертеді: лакмусты қызартады.'
            },
            {
                title: 'Негіздер (сілтілер)',
                content: 'Негіздер — металл атомдары мен гидроксотоптардан OH⁻ тұратын күрделі заттар. Суда еритін негіздер сілтілер деп аталады. Ерітіндіде OH⁻ иондарын түзеді. Мысалдар: NaOH (сілтілік натр), Ca(OH)₂ (сөндірілген әк), KOH (сілтілік калий). Индикаторлардың түсін өзгертеді: лакмусты көгілтеді.'
            },
            {
                title: 'Тұздар',
                content: 'Тұздар — металл атомдарынан (немесе аммоний ионынан NH₄⁺) және қышқыл қалдығынан тұратын күрделі заттар. Қышқылдардың негіздермен реакциясынан (бейтараптану реакциясы), металдардың қышқылдармен әрекеттесуінен, алмасу реакцияларынан түзіледі. Мысалдар: NaCl (натрий хлориді), CuSO₄ (мыс сульфаты), KNO₃ (калий нитраты).'
            },
            {
                title: 'Оксидтер',
                content: 'Оксидтер — оттегімен элементтердің екілік қосылыстары, оларда оттегінің тотығу дәрежесі -2. Бөлінеді: <br>• Негіздік (металдармен түзілген): Na₂O, CaO<br>• Қышқылдық (бейметалдармен түзілген): CO₂, SO₃<br>• Амфотерлі (қос қасиет көрсететін): Al₂O₃, ZnO.'
            },
            {
                title: 'ТҚР (Тотығу-тотықсыздану реакциялары)',
                content: 'ТҚР — атомдардың тотығу дәрежелерінің өзгеруімен жүретін реакциялар. Тотығу — электрондарды беру процесі (тотығу дәрежесінің жоғарылауы). Тотықсыздану — электрондарды қосып алу процесі (тотығу дәрежесінің төмендеуі). Электрондарды беретін зат — тотықсыздандырғыш, қабылдайтын — тотықтырғыш.'
            },
            {
                title: 'Изотоптар',
                content: 'Изотоптар — бір химиялық элементтің протондар саны бірдей (атомдық нөмірі бірдей), бірақ нейтрондар саны әртүрлі (атомдық массасы әртүрлі) атомдарының түрлері. Мысалдар: көміртегі-12 және көміртегі-14, сутегі (протий), дейтерий және тритий. Изотоптардың химиялық қасиеттері бірдей.'
            },
            {
                title: 'Электртерістілік',
                content: 'Электртерістілік — молекуладағы атомның химиялық байланыс электрондарын өзіне тарту қабілеті. Периодта солдан оңға қарай артады (максимум фторда), топта — төменнен жоғары қарай. Ең электртеріс элемент — фтор (Полинг шкаласы бойынша 4.0), ең аз — франций және цезий.'
            },
            {
                title: 'Катализатор',
                content: 'Катализатор — химиялық реакцияны жеделдететін, бірақ онда шығындалмайтын және өнімдердің құрамына кірмейтін зат. Катализаторлар реакцияның белсендіру энергиясын төмендетеді. Мысалдар: күкірт қышқылы өндірісінде платина, тірі ағзаларда ферменттер, ванадий(V) оксиді V₂O₅.'
            }
        ]
    };
    
    const data = theoryData[currentLang] || theoryData['ru'];
    
    container.innerHTML = '';
    data.forEach(item => {
        const card = document.createElement('div');
        card.className = 'theory-card';
        card.innerHTML = `
            <h3>${item.title}</h3>
            <p>${item.content}</p>
        `;
        container.appendChild(card);
    });
}
