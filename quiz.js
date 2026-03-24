// quiz.js

const questions = [
    // --- TOPIC: SUBCONSULTAS ---
    {
        q: "¿Dónde se utiliza comúnmente una subconsulta si quiero que su resultado devuelva una columna adicional calculada por cada fila de la consulta principal?",
        options: ["En la cláusula FROM", "En la cláusula SELECT", "En la cláusula WHERE", "En la cláusula GROUP BY"],
        correct: 1
    },
    {
        q: "Si deseo usar una subconsulta para filtrar con una lista de múltiples valores de retorno (ej. devolver IDs de cierta ciudad), ¿qué operador lógico es ideal?",
        options: ["LIKE", "=", "IN / NOT IN", "BETWEEN"],
        correct: 2
    },
    {
        q: "¿Qué nombre recibe una subconsulta cuando se coloca dentro de la cláusula FROM?",
        options: ["Función Escalar", "Tabla Derivada (Derived Table)", "Vista Materializada", "Índice Agrupado"],
        correct: 1
    },
    {
        q: "¿Qué sucede si una subconsulta colocada después de un operador `=` o `<` retorna MÁS de una fila?",
        options: ["Se fusionan y devuelven el primer registro", "Lanza un error de tiempo de ejecución (runtime error)", "Las ignora y retorna falso", "Realiza un JOIN dinámico automático"],
        correct: 1
    },
    {
        q: "Si uso la cláusula `EXISTS` combinada con una subconsulta, ¿qué es lo que evalúa el motor de la base de datos?",
        options: ["Verdadero, si la subconsulta devuelve ninguna fila.", "Falso, si la consulta retorna valores escalares.", "Verdadero, si la subconsulta devuelve al menos una fila.", "El número de columnas seleccionadas."],
        correct: 2
    },
    {
        q: "Analiza el siguiente código SQL. ¿Qué tipo de subconsulta se está utilizando aquí?",
        code: "SELECT p.Nombre, p.Precio \nFROM Productos p \nWHERE p.Precio > (SELECT AVG(Precio) FROM Productos);",
        filename: "eval_subquery.sql",
        options: ["Subconsulta en FROM (Derived Table)", "Subconsulta correlacionada en WHERE", "Subconsulta independiente/autocontenida en WHERE", "Join implicito"],
        correct: 2
    },

    // --- TOPIC: FUNCIONES AGREGADAS ---
    {
        q: "¿Cuál función de agregación usarías excluyentemente si quieres saber el número total de filas en una tabla sin omitir los valores nulos (NULL)?",
        options: ["SUM()", "COUNT(*)", "COUNT(Columna)", "MAX(*)"],
        correct: 1
    },
    {
        q: "Si utilizas funciones de agregación (por ej. AVG) combinadas con columnas normales (no agregadas) en un SELECT, ¿qué cláusula estás OBLIGADO a añadir?",
        options: ["ORDER BY", "HAVING", "GROUP BY", "WHERE"],
        correct: 2
    },
    {
        q: "¿Cuál es la diferencia primordial entre el filtro WHERE y el filtro HAVING?",
        options: ["WHERE filtra antes de agrupar, HAVING filtra después de agrupar.", "WHERE filtra después de agrupar, HAVING filtra antes.", "WHERE solo funciona con subconsultas.", "HAVING solo filtra datos tipo String/Varchar."],
        correct: 0
    },
    {
        q: "¿Qué devolverá la expresión `SUM(Salario)` si todas las filas del conjunto a evaluar tienen NULL en la columna Salario?",
        options: ["Un error fatal", "0", "NULL", "Un valor flotante"],
        correct: 2
    },
    {
        q: "Estoy agrupando ventas por 'Mes'. Deseo mostrar solo aquellos meses donde la suma total de ventas superó los $10,000. ¿Cuál es el orden correcto de las cláusulas a utilizar?",
        options: ["HAVING SUM(V) > 10000 GROUP BY Mes", "GROUP BY Mes HAVING SUM(V) > 10000", "WHERE SUM(V) > 10000 GROUP BY Mes", "GROUP BY Mes WHERE SUM(V) > 10000"],
        correct: 1
    },

    // --- TOPIC: ÍNDICES ---
    {
        q: "¿Qué es un Índice 'Clustered' (Agrupado)?",
        options: ["Un índice que no altera los datos físicamente. Solo guarda punteros.", "Un índice que ordena y almacena las filas físicas de la tabla en base a la clave del índice.", "Un índice que junta (clusters) múltiples tablas en la memoria RAM.", "Un índice especial solo para Procedimientos."],
        correct: 1
    },
    {
        q: "¿Cuál es el límite máximo de Índices Clustered o Agrupados que puedes crear por cada tabla relacional?",
        options: ["255", "10", "Depende de la CPU", "Solo 1"],
        correct: 3
    },
    {
        q: "Los índices mejoran abismalmente la velocidad de las sentencias SELECT. Pero... ¿Sobre qué operaciones tienen un efecto negativo en rendimiento?",
        options: ["INSERT, UPDATE y DELETE", "Solo sobre DELETE", "Transacciones DDL exclusivas", "Ninguna, también las aceleran"],
        correct: 0
    },
    {
        q: "¿Cuál es la estructura interna de almacenamiento en disco más comúnmente utilizada para construir índices en bases de datos relacionales tradicionales?",
        options: ["Listas enlazadas circulares (Circular Lists)", "Arboles Binarios Puros", "Árbol-B (B-Tree)", "Hash Tables estáticas"],
        correct: 2
    },
    {
        q: "Se recomienda ampliamente crear Índices de tipo Non-Clustered (No agrupados) sobre las columnas que...",
        options: ["Tienen valores únicos e irrepetibles únicamente (Primary Key)", "Generalmente contienen descripciones de texto muy largas", "Nunca o rara vez se usan para leer datos.", "Intervienen mucho como filtros en el WHERE, o en condiciones JOIN."],
        correct: 3
    },

    // --- TOPIC: UDF (Funciones definidas por usuario) ---
    {
        q: "¿Cuál es la **REGLA DE ORO PROHIBIDA** dentro del cuerpo lógico de una UDF (Función Definida por Usuario)?",
        options: ["No puede realizar cálculos matemáticos complejos.", "No puede operar sobre tablas que tengan índices.", "No puede modificar el estado subyacente de la BD (Insert, Update, Delete) en tablas permanentes.", "No puede definir variables locales (DECLARE)"],
        correct: 2
    },
    {
        q: "¿Cómo se llama el tipo de función personalizada que devuelve un conjunto de tablas completo y se puede hacer un SELECT FROM sobre ella?",
        options: ["Función Escalar (Scalar Function)", "Función Analítica Múltiple", "Vista Dinámica Inyectable", "Función con Valor de Tabla (Table-Valued Function - TVF)"],
        correct: 3
    },
    {
        q: "¿De qué forma correcta mandamos a llamar una Función Escalar desde una sentencia SQL (asumiendo que su esquema es dbo)?",
        options: ["EXEC dbo.MiFuncion(param);", "CALL MiFuncion() AS Salida;", "SELECT dbo.MiFuncion(param);", "INVOKE dbo.MiFuncion();"],
        correct: 2
    },

    // --- TOPIC: PROCs (Procedimientos Almacenados) ---
    {
        q: "¿Al usar un Procedimiento Almacenado, ¿cuál es el comando estándar (en SQL Server / T-SQL) utilizado para ejecutar todas las lógicas contenidas en él?",
        options: ["EVAL", "EXECUTE o EXEC", "RUN_PROC", "CALLUTE"],
        correct: 1
    },
    {
        q: "¡Competencia vs UDFs! Los Procedimientos Almacenados tienen una capacidad vital muy requerida para sistemas financieros que las UDF NO poseen. ¿Cuál es?",
        options: ["Permiten invocar funciones escalares internas", "Aceptan parámetros de entrada", "Se guardan pre-compilados", "Control explícito de Transacciones (BEGIN TRAN, ROLLBACK, COMMIT) a nivel del código fuente."],
        correct: 3
    },
    {
        q: "Si quiero que un Procedimiento Almacenado procese datos, y modifique una variable para devolver un un valor 'individual' extra aparte del Select al final. ¿Qué uso?",
        options: ["Un parámetro definido como OUTPUT", "Una excepción global paralela", "Trigger secuencial", "Un índice clustered temporal"],
        correct: 0
    },
    
    // --- MIX BONUS ---
    {
        q: "¿Qué función en SQL Server o Postgres puede usarse para reemplazar un valor NULL por otro de tu preferencia durante una consulta (`SELECT`)?",
        options: ["REPLACE_NULL()", "IF_NULL() / ISNULL() / COALESCE()", "NULL_INTO()", "NONULL()"],
        correct: 1
    },
    {
        q: "De los siguientes objetos, ¿cuál está específicamente diseñado para la manipulación compleja y mutación masiva segura de datos?",
        options: ["Table-Valued Functions (TVF)", "Procedimientos Almacenados (SPs)", "Vistas indexadas", "Índices Clustering"],
        correct: 1
    },
    {
        q: "Felicidades, llegaste al final. ¿Qué sucede con los Bloqueos (Locks) en las Bases de Datos durante un proceso Update masivo si la BD no usa correctamente índices?",
        options: ["Nada. Los bloqueos no existen hoy en día.", "Ocurre un 'Table Scan', el motor bloqueará todas o la gran mayoría de filas entorpeciendo el sistema.", "Libera la memoria RAM pero se daña el disco duro.", "Reescribe silenciosamente el índice clustered al vuelo."],
        correct: 1
    }
];

// Shuffle Array Helper for randomizing questions if needed, but we will play them linearly to measure progress.
// (Questions are listed logically)

const QUIZ_STATE = {
    currentIdx: 0,
    score: 0,
    active: false
};

// Elements
const elStartScreen = document.getElementById('quiz-start');
const elPlayScreen = document.getElementById('quiz-play');
const elResultScreen = document.getElementById('quiz-result');

const btnStart = document.getElementById('start-btn');
const btnRestart = document.getElementById('restart-btn');

const elQuestionText = document.getElementById('question-text');
const elOptionsGrid = document.getElementById('options-grid');
const elCurrentQ = document.getElementById('current-q');
const elTotalQ = document.getElementById('total-q');
const elScoreVal = document.getElementById('score-val');
const elProgressFill = document.getElementById('quiz-progress-fill');

const elCodeSnippetContainer = document.getElementById('code-snippet-container');
const elCodeSnippetFilename = document.getElementById('snippet-filename');
const elCodeSnippetCode = document.getElementById('question-code');

const elFinalScoreVal = document.getElementById('final-score-val');
const elFinalTotal = document.getElementById('final-total');
const elRankText = document.getElementById('rank-text');
const elResultIcon = document.getElementById('result-icon');


function initQuiz() {
    elTotalQ.innerText = questions.length;
    elFinalTotal.innerText = questions.length;
    
    btnStart.addEventListener('click', startQuiz);
    btnRestart.addEventListener('click', startQuiz);
}

function startQuiz() {
    QUIZ_STATE.currentIdx = 0;
    QUIZ_STATE.score = 0;
    QUIZ_STATE.active = true;
    
    // UI Transitions
    elStartScreen.classList.remove('active');
    elResultScreen.classList.remove('active');
    elPlayScreen.classList.add('active');
    
    updateScore();
    loadQuestion(QUIZ_STATE.currentIdx);
}

function loadQuestion(index) {
    const qData = questions[index];
    
    // Update Progress UI
    elCurrentQ.innerText = index + 1;
    elProgressFill.style.width = `${((index) / questions.length) * 100}%`;
    
    // Inject Question Text
    elQuestionText.innerText = qData.q;
    
    // Inject Code Snippet if exists
    if(qData.code) {
        elCodeSnippetContainer.style.display = "block";
        elCodeSnippetFilename.innerText = qData.filename || 'codigo.sql';
        elCodeSnippetCode.innerText = qData.code;
    } else {
        elCodeSnippetContainer.style.display = "none";
        elCodeSnippetCode.innerText = "";
    }
    
    // Render Options
    elOptionsGrid.innerHTML = "";
    qData.options.forEach((optText, i) => {
        const btn = document.createElement('button');
        btn.className = "option-btn";
        btn.innerText = optText;
        btn.onclick = () => handleAnswer(i, btn);
        elOptionsGrid.appendChild(btn);
    });
}

function handleAnswer(selectedIndex, btnElement) {
    if(!QUIZ_STATE.active) return;
    QUIZ_STATE.active = false; // block inputs
    
    const correctIndex = questions[QUIZ_STATE.currentIdx].correct;
    
    // Disable all btns
    const allBtns = elOptionsGrid.querySelectorAll('.option-btn');
    allBtns.forEach(b => b.disabled = true);
    
    if (selectedIndex === correctIndex) {
        btnElement.classList.add('correct');
        QUIZ_STATE.score++;
        updateScore();
    } else {
        btnElement.classList.add('wrong');
        // highlight correct one
        allBtns[correctIndex].classList.add('correct');
    }
    
    // update progress to include this question
    elProgressFill.style.width = `${((QUIZ_STATE.currentIdx + 1) / questions.length) * 100}%`;
    
    // Wait then next
    setTimeout(() => {
        QUIZ_STATE.currentIdx++;
        if (QUIZ_STATE.currentIdx < questions.length) {
            QUIZ_STATE.active = true;
            loadQuestion(QUIZ_STATE.currentIdx);
        } else {
            endQuiz();
        }
    }, 1500);
}

function updateScore() {
    elScoreVal.innerText = QUIZ_STATE.score;
}

function endQuiz() {
    elPlayScreen.classList.remove('active');
    elResultScreen.classList.add('active');
    
    const finalScore = QUIZ_STATE.score;
    const maxScore = questions.length;
    
    elFinalScoreVal.innerText = finalScore;
    
    // Calculate Rank
    let rank = "";
    let color = "";
    let iconClass = "";
    
    if (finalScore === maxScore) {
        rank = "DBA God (Administrador de Base de Datos Divino) 👑";
        color = "var(--color-yellow)";
        iconClass = "fa-solid fa-crown";
    } else if (finalScore >= 20) {
        rank = "Senior SQL Master 🚀";
        color = "var(--accent-purple)";
        iconClass = "fa-solid fa-medal";
    } else if (finalScore >= 15) {
        rank = "Data Analyst Junior 🔍";
        color = "var(--accent-cyan)";
        iconClass = "fa-solid fa-star";
    } else if (finalScore >= 10) {
        rank = "Estudiante Comprometido 📚";
        color = "var(--color-green)";
        iconClass = "fa-solid fa-book-open";
    } else {
        rank = "SQL Trainee (Necesitas repasar) 😅";
        color = "var(--color-red)";
        iconClass = "fa-solid fa-triangle-exclamation";
    }
    
    elRankText.innerText = rank;
    elRankText.style.borderColor = color;
    elRankText.style.color = color;
    
    elResultIcon.className = `${iconClass} quiz-hero-icon`;
    elResultIcon.style.color = color;
}

// Bind load
window.addEventListener('load', initQuiz);
