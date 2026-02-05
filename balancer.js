// Модуль балансировки химических уравнений

/**
 * Балансировка химического уравнения
 */
function balanceEquation() {
    const input = document.getElementById('balancer-input').value.trim();
    const resultDiv = document.getElementById('balancer-result');
    
    if (!input) {
        resultDiv.innerHTML = '<div class="error">Введите химическое уравнение</div>';
        return;
    }
    
    try {
        // Парсим уравнение
        const equation = parseEquation(input);
        
        // Балансируем
        const balanced = balance(equation);
        
        if (balanced) {
            // Формируем красивый вывод
            const leftSide = equation.reactants.map((r, i) => {
                const coef = balanced[i] > 1 ? `<b>${balanced[i]}</b>` : '';
                return `${coef}${r.formula}`;
            }).join(' + ');
            
            const rightSide = equation.products.map((p, i) => {
                const coef = balanced[equation.reactants.length + i] > 1 ? `<b>${balanced[equation.reactants.length + i]}</b>` : '';
                return `${coef}${p.formula}`;
            }).join(' + ');
            
            resultDiv.innerHTML = `
                <div class="success">
                    <h4>Уравненное уравнение:</h4>
                    <div class="balanced-equation">${leftSide} = ${rightSide}</div>
                </div>
            `;
        } else {
            resultDiv.innerHTML = '<div class="error">Не удалось уравнять уравнение. Проверьте правильность ввода.</div>';
        }
    } catch (error) {
        resultDiv.innerHTML = `<div class="error">Ошибка: ${error.message}</div>`;
    }
}

/**
 * Парсинг химического уравнения
 */
function parseEquation(input) {
    // Нормализуем ввод
    input = normalizeFormulaInput(input);
    
    // Разделяем на левую и правую части
    const parts = input.split(/[=→]/);
    if (parts.length !== 2) {
        throw new Error('Уравнение должно содержать знак = или →');
    }
    
    // Парсим реагенты и продукты
    const reactants = parseCompounds(parts[0]);
    const products = parseCompounds(parts[1]);
    
    if (reactants.length === 0 || products.length === 0) {
        throw new Error('Некорректное уравнение');
    }
    
    return { reactants, products };
}

/**
 * Парсинг соединений
 */
function parseCompounds(str) {
    const compounds = str.split('+').map(s => s.trim()).filter(s => s);
    return compounds.map(formula => ({
        formula: formula,
        composition: parseFormulaToComposition(formula)
    }));
}

/**
 * Балансировка методом подбора матрицы
 */
function balance(equation) {
    const reactants = equation.reactants;
    const products = equation.products;
    const n = reactants.length + products.length;
    
    // Собираем все элементы
    const elements = new Set();
    [...reactants, ...products].forEach(compound => {
        Object.keys(compound.composition).forEach(el => elements.add(el));
    });
    
    const elementsList = Array.from(elements);
    const m = elementsList.length;
    
    // Создаём матрицу для системы уравнений
    const matrix = [];
    
    for (let i = 0; i < m; i++) {
        const row = [];
        const element = elementsList[i];
        
        // Реагенты (положительные)
        for (let j = 0; j < reactants.length; j++) {
            row.push(reactants[j].composition[element] || 0);
        }
        
        // Продукты (отрицательные)
        for (let j = 0; j < products.length; j++) {
            row.push(-(products[j].composition[element] || 0));
        }
        
        matrix.push(row);
    }
    
    // Решаем систему методом Гаусса с подбором
    const coefficients = solveMatrix(matrix, n);
    
    if (coefficients) {
        return coefficients;
    }
    
    // Если не получилось, пробуем метод подбора для простых случаев
    return bruteForceBalance(equation);
}

/**
 * Решение матрицы методом Гаусса с последующим подбором
 * Улучшенная версия для лучшей стабильности
 */
function solveMatrix(matrix, n) {
    // Для простоты используем метод подбора малых коэффициентов
    // Пробуем различные комбинации коэффициентов от 1 до 15 (увеличено для сложных реакций)
    const maxCoef = 15;
    
    function tryCoefficients(coeffs, index) {
        if (index === n) {
            // Проверяем, балансируется ли уравнение
            if (checkBalance(matrix, coeffs)) {
                return coeffs.slice();
            }
            return null;
        }
        
        for (let c = 1; c <= maxCoef; c++) {
            coeffs[index] = c;
            const result = tryCoefficients(coeffs, index + 1);
            if (result) return result;
        }
        
        return null;
    }
    
    return tryCoefficients(new Array(n).fill(1), 0);
}

/**
 * Проверка баланса
 */
function checkBalance(matrix, coeffs) {
    for (let row of matrix) {
        let sum = 0;
        for (let i = 0; i < row.length; i++) {
            sum += row[i] * coeffs[i];
        }
        if (sum !== 0) return false;
    }
    return true;
}

/**
 * Метод грубой силы для простых уравнений
 */
function bruteForceBalance(equation) {
    const maxCoef = 15; // Увеличено для сложных уравнений
    const reactants = equation.reactants;
    const products = equation.products;
    const n = reactants.length + products.length;
    
    // Генерируем все возможные комбинации коэффициентов
    function generate(coeffs, index) {
        if (index === n) {
            if (isBalanced(equation, coeffs)) {
                return coeffs.slice();
            }
            return null;
        }
        
        for (let c = 1; c <= maxCoef; c++) {
            coeffs[index] = c;
            const result = generate(coeffs, index + 1);
            if (result) return result;
        }
        
        return null;
    }
    
    return generate(new Array(n).fill(1), 0);
}

/**
 * Проверка, сбалансировано ли уравнение
 */
function isBalanced(equation, coeffs) {
    const elements = new Set();
    
    // Собираем все элементы
    [...equation.reactants, ...equation.products].forEach(compound => {
        Object.keys(compound.composition).forEach(el => elements.add(el));
    });
    
    // Проверяем каждый элемент
    for (let element of elements) {
        let leftCount = 0;
        let rightCount = 0;
        
        // Считаем в реагентах
        for (let i = 0; i < equation.reactants.length; i++) {
            const count = equation.reactants[i].composition[element] || 0;
            leftCount += count * coeffs[i];
        }
        
        // Считаем в продуктах
        for (let i = 0; i < equation.products.length; i++) {
            const count = equation.products[i].composition[element] || 0;
            rightCount += count * coeffs[equation.reactants.length + i];
        }
        
        if (leftCount !== rightCount) {
            return false;
        }
    }
    
    return true;
}

/**
 * Загрузка примера в поле ввода
 */
function loadExample(example) {
    document.getElementById('balancer-input').value = example;
    balanceEquation();
}
