// Переводы для русского и казахского языков
const translations = {
    ru: {
        // Меню
        menu_periodic_table: "Таблица Менделеева",
        menu_solubility: "Растворимость",
        menu_valency: "Валентности",
        menu_metal_activity: "Ряд активности",
        menu_indicators: "Индикаторы",
        menu_constants: "Константы",
        menu_formulas: "Формулы",
        menu_balancer: "Балансировка реакций",
        menu_molecule: "Модель молекул",
        menu_calculator: "Калькулятор",
        menu_theory: "База теории",
        menu_notes: "Конспектирование",
        menu_tests: "Тесты",
        
        // Таблица Менделеева
        periodic_table_title: "Периодическая таблица Менделеева",
        filter_all: "Все элементы",
        filter_metals: "Металлы",
        filter_nonmetals: "Неметаллы",
        filter_metalloids: "Полуметаллы",
        filter_noble: "Инертные газы",
        filter_alkali: "Щелочные",
        filter_alkaline_earth: "Щёлочноземельные",
        filter_transition: "Переходные",
        filter_halogens: "Галогены",
        filter_chalcogens: "Халькогены",
        periods_label: "ПЕРИОДЫ",
        groups_label: "ГРУППЫ",
        lanthanides_label: "Лантаноиды",
        actinides_label: "Актиноиды",
        highest_oxides: "Высшие оксиды",
        volatile_hydrides: "Летучие водородные соединения",
        
        // Растворимость
        solubility_title: "Таблица растворимости",
        legend_soluble: "Р — растворимое",
        legend_low_soluble: "М — малорастворимое",
        legend_insoluble: "Н — нерастворимое",
        legend_hydrolysis: "Г — гидролиз",
        legend_non_existent: "— не существует",
        
        // Валентность
        valency_title: "Валентности элементов",
        valency_description: "Валентность — способность атома образовывать определённое число химических связей.",
        
        // Ряд активности
        metal_activity_title: "Электрохимический ряд напряжений металлов",
        active_metals: "Активные металлы",
        medium_metals: "Среднеактивные металлы",
        hydrogen: "Водород",
        weak_metals: "Слабоактивные металлы",
        
        // Индикаторы
        indicators_title: "Кислотно-основные индикаторы",
        
        // Константы
        constants_title: "Химические константы",
        
        // Формулы
        formulas_title: "Часто используемые формулы",
        reaction_types_title: "Типы химических реакций",
        
        // Балансировка
        balancer_title: "Балансировка химических уравнений",
        balancer_description: "Введите химическое уравнение, и система автоматически подберёт коэффициенты для его балансировки.",
        balancer_placeholder: "Например: H2 + O2 = H2O",
        balance_button: "Уравнять",
        examples_title: "Примеры:",
        
        // Молекулы
        molecule_title: "2D Модель молекул",
        molecule_placeholder: "Введите формулу (например: H2O, CO2, CH4, NH3)",
        build_molecule_button: "Построить молекулу",
        
        // Калькулятор
        calculator_title: "Химический калькулятор",
        calc_molar_mass: "Молярная масса",
        calc_amount: "Количество вещества (n = m / M)",
        calc_volume: "Объём газа (V = n × 22.4)",
        calc_concentration: "Концентрация (C = n / V)",
        calc_mass_fraction: "Массовая доля (ω)",
        calc_density: "Плотность (ρ = m / V)",
        calc_button: "Рассчитать",
        calc_formula_placeholder: "Формула (например: H2O)",
        calc_mass_placeholder: "Масса (г)",
        calc_molar_placeholder: "Молярная масса (г/моль)",
        calc_amount_placeholder: "Количество вещества (моль)",
        calc_volume_placeholder: "Объём раствора (л)",
        calc_volume_ml_placeholder: "Объём (мл)",
        calc_substance_mass_placeholder: "Масса вещества (г)",
        calc_solution_mass_placeholder: "Масса раствора (г)",
        
        // Теория
        theory_title: "База знаний по химии",
        
        // Конспектирование
        notes_title: "Конспектирование текста",
        notes_description: "Вставьте текст по химии, и система автоматически создаст подробный конспект с ключевыми понятиями, формулами и вопросами для самопроверки.",
        notes_placeholder: "Вставьте или введите текст для конспектирования...",
        make_notes_button: "Сделать конспект",
        copy_button: "Скопировать",
        download_button: "Скачать TXT",
        clear_notes_button: "Очистить текст",
        
        // Тесты
        tests_title: "Тестирование знаний",
        test_easy: "Лёгкий уровень (10 вопросов)",
        test_medium: "Средний уровень (25 вопросов)",
        test_hard: "Сложный уровень (15 вопросов)",
        prev_button: "Назад",
        next_button: "Далее",
        submit_button: "Завершить тест",
        test_results_title: "Результаты теста",
        retry_button: "Пройти ещё раз",
    },
    
    kk: {
        // Меню
        menu_periodic_table: "Менделеев кестесі",
        menu_solubility: "Ерігіштік",
        menu_valency: "Валенттілік",
        menu_metal_activity: "Белсенділік қатары",
        menu_indicators: "Индикаторлар",
        menu_constants: "Тұрақтылар",
        menu_formulas: "Формулалар",
        menu_balancer: "Реакцияларды теңестіру",
        menu_molecule: "Молекулалар моделі",
        menu_calculator: "Калькулятор",
        menu_theory: "Теория базасы",
        menu_notes: "Конспектілеу",
        menu_tests: "Тесттер",
        
        // Таблица Менделеева
        periodic_table_title: "Менделеевтің периодтық кестесі",
        filter_all: "Барлық элементтер",
        filter_metals: "Металдар",
        filter_nonmetals: "Бейметалдар",
        filter_metalloids: "Жартылай металдар",
        filter_noble: "Инертті газдар",
        filter_alkali: "Сілтілік металдар",
        filter_alkaline_earth: "Сілтілік жер металдары",
        filter_transition: "Өтпелі металдар",
        filter_halogens: "Галогендер",
        filter_chalcogens: "Халькогендер",
        periods_label: "ПЕРИОДТАР",
        groups_label: "ТОПТАР",
        lanthanides_label: "Лантаноидтар",
        actinides_label: "Актиноидтар",
        highest_oxides: "Жоғарғы оксидтер",
        volatile_hydrides: "Ұшқыш сутегі қосылыстары",
        
        // Растворимость
        solubility_title: "Ерігіштік кестесі",
        legend_soluble: "Е — ерігіш",
        legend_low_soluble: "А — аз ерігіш",
        legend_insoluble: "Е — ерімейтін",
        legend_hydrolysis: "Г — гидролиз",
        legend_non_existent: "— жоқ",
        
        // Валентность
        valency_title: "Элементтердің валенттілігі",
        valency_description: "Валенттілік — атомның белгілі бір санда химиялық байланыс түзу қабілеті.",
        
        // Ряд активности
        metal_activity_title: "Металдардың электрохимиялық кернеу қатары",
        active_metals: "Белсенді металдар",
        medium_metals: "Орташа белсенді металдар",
        hydrogen: "Сутегі",
        weak_metals: "Әлсіз белсенді металдар",
        
        // Индикаторы
        indicators_title: "Қышқылды-негіздік индикаторлар",
        
        // Константы
        constants_title: "Химиялық тұрақтылар",
        
        // Формулы
        formulas_title: "Жиі қолданылатын формулалар",
        reaction_types_title: "Химиялық реакциялар түрлері",
        
        // Балансировка
        balancer_title: "Химиялық теңдеулерді теңестіру",
        balancer_description: "Химиялық теңдеуді енгізіңіз, жүйе оны теңестіру үшін коэффициенттерді автоматты түрде таңдайды.",
        balancer_placeholder: "Мысалы: H2 + O2 = H2O",
        balance_button: "Теңестіру",
        examples_title: "Мысалдар:",
        
        // Молекулы
        molecule_title: "2D Молекулалар моделі",
        molecule_placeholder: "Формуланы енгізіңіз (мысалы: H2O, CO2, CH4, NH3)",
        build_molecule_button: "Молекуланы құру",
        
        // Калькулятор
        calculator_title: "Химиялық калькулятор",
        calc_molar_mass: "Молярлық масса",
        calc_amount: "Зат мөлшері (n = m / M)",
        calc_volume: "Газ көлемі (V = n × 22.4)",
        calc_concentration: "Концентрация (C = n / V)",
        calc_mass_fraction: "Массалық үлес (ω)",
        calc_density: "Тығыздық (ρ = m / V)",
        calc_button: "Есептеу",
        calc_formula_placeholder: "Формула (мысалы: H2O)",
        calc_mass_placeholder: "Масса (г)",
        calc_molar_placeholder: "Молярлық масса (г/моль)",
        calc_amount_placeholder: "Зат мөлшері (моль)",
        calc_volume_placeholder: "Ерітінді көлемі (л)",
        calc_volume_ml_placeholder: "Көлем (мл)",
        calc_substance_mass_placeholder: "Зат массасы (г)",
        calc_solution_mass_placeholder: "Ерітінді массасы (г)",
        
        // Теория
        theory_title: "Химия бойынша білім базасы",
        
        // Конспектирование
        notes_title: "Мәтінді конспектілеу",
        notes_description: "Химия бойынша мәтінді қойыңыз, жүйе негізгі ұғымдармен, формулалармен және өзін-өзі тексеруге арналған сұрақтармен толық конспект жасайды.",
        notes_placeholder: "Конспектілеу үшін мәтінді қойыңыз немесе енгізіңіз...",
        make_notes_button: "Конспект жасау",
        copy_button: "Көшіру",
        download_button: "TXT жүктеу",
        clear_notes_button: "Мәтінді тазалау",
        
        // Тесты
        tests_title: "Білімді тексеру",
        test_easy: "Жеңіл деңгей (10 сұрақ)",
        test_medium: "Орташа деңгей (25 сұрақ)",
        test_hard: "Қиын деңгей (15 сұрақ)",
        prev_button: "Артқа",
        next_button: "Алға",
        submit_button: "Тестті аяқтау",
        test_results_title: "Тест нәтижелері",
        retry_button: "Тағы өту",
    }
};

// Текущий язык
let currentLang = 'ru';

// Функция смены языка
function switchLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('chemmaster_lang', lang);
    
    // Обновляем кнопки языка
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
    
    // Обновляем все элементы с переводами
    updateTranslations();
}

// Обновление переводов на странице
function updateTranslations() {
    const lang = translations[currentLang];
    
    // Обновляем текст элементов с атрибутом data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (lang[key]) {
            el.textContent = lang[key];
        }
    });
    
    // Обновляем placeholder элементов
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (lang[key]) {
            el.placeholder = lang[key];
        }
    });
    
    // Перерисовываем динамический контент
    if (typeof renderMetalActivity === 'function') renderMetalActivity();
    if (typeof renderTheory === 'function') renderTheory();
}

// Инициализация языка при загрузке
document.addEventListener('DOMContentLoaded', () => {
    // Восстанавливаем сохранённый язык
    const savedLang = localStorage.getItem('chemmaster_lang') || 'ru';
    currentLang = savedLang;
    
    // Устанавливаем обработчики для кнопок языка
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            switchLanguage(lang);
        });
        
        // Активируем текущий язык
        if (btn.getAttribute('data-lang') === currentLang) {
            btn.classList.add('active');
        }
    });
    
    // Применяем переводы
    updateTranslations();
});
