// simulador.js

const queriesPracticas = [
    {
        escenario: "Mostrar los Nombres de los clientes cuyo total de compras en dinero es estrictamente mayor al promedio de compras de la tienda.",
        schema: "Tablas: Clientes (ID, Nombre) | Ventas (ID, ClienteID, Monto)",
        opciones: [
            "SELECT c.Nombre FROM Clientes c JOIN Ventas v ON c.ID = v.ClienteID \nGROUP BY c.Nombre \nHAVING SUM(v.Monto) > (SELECT AVG(Monto) FROM Ventas);",
            "SELECT Nombre FROM Clientes \nWHERE Monto > AVG(Monto);",
            "SELECT c.Nombre FROM Clientes c JOIN Ventas v \nON c.ID = v.ClienteID \nHAVING SUM(v.Monto) > AVG(v.Monto);",
            "SELECT SUM(Monto) FROM Ventas \nWHERE Monto > (SELECT AVG(Monto) FROM Ventas);"
        ],
        correcta: 0
    },
    {
        escenario: "Listar los departamentos que no tienen NINGÚN empleado asignado.",
        schema: "Tablas: Departamentos (ID, NombreDepto) | Empleados (ID, DeptoID, Nombre)",
        opciones: [
            "SELECT NombreDepto FROM Departamentos d \nWHERE d.ID = (SELECT DeptoID FROM Empleados);",
            "SELECT NombreDepto FROM Departamentos d \nLEFT JOIN Empleados e ON d.ID = e.DeptoID \nWHERE e.ID IS NULL;",
            "SELECT NombreDepto FROM Departamentos \nWHERE DeptoID = NULL;",
            "SELECT NombreDepto FROM Departamentos d \nJOIN Empleados e ON d.ID = e.DeptoID \nHAVING COUNT(e.ID) = 0;"
        ],
        correcta: 1
    },
    {
        escenario: "Obtener el segundo salario más alto de la empresa.",
        schema: "Tabla: Empleados (ID, Nombre, Salario)",
        opciones: [
            "SELECT MAX(Salario) FROM Empleados \nWHERE Salario < MAX(Salario);",
            "SELECT Salario FROM Empleados ORDER BY Salario DESC LIMIT 2;",
            "SELECT MAX(Salario) FROM Empleados \nWHERE Salario < (SELECT MAX(Salario) FROM Empleados);",
            "SELECT TOP 2 Salario FROM Empleados;"
        ],
        correcta: 2
    },
    {
        escenario: "Crear un índice compuesto para optimizar búsquedas frecuentes por Apellido y luego Nombre.",
        schema: "Tabla: Usuarios (ID, Nombre, Apellido, Email)",
        opciones: [
            "CREATE CLUSTERED INDEX idx_nombre ON Usuarios(Nombre, Apellido);",
            "CREATE INDEX idx_nombres_usuarios ON Usuarios(Apellido, Nombre);",
            "CREATE INDEX idx_nombres_usuarios ON Usuarios(Nombre) AND Usuarios(Apellido);",
            "ADD INDEX idx_nombres_usuarios TO Usuarios (Apellido; Nombre);"
        ],
        correcta: 1
    },
    {
        escenario: "Retornar la cantidad de Empleados por Departamento, pero solo de los departamentos con más de 5 empleados.",
        schema: "Tablas: Departamentos (ID, Nombre) | Empleados (ID, DeptoID, Nombre)",
        opciones: [
            "SELECT d.Nombre, COUNT(e.ID) FROM Departamentos d \nJOIN Empleados e ON d.ID = e.DeptoID \nWHERE COUNT(e.ID) > 5 \nGROUP BY d.Nombre;",
            "SELECT d.Nombre, COUNT(e.ID) FROM Departamentos d \nJOIN Empleados e ON d.ID = e.DeptoID \nGROUP BY d.Nombre \nHAVING COUNT(e.ID) > 5;",
            "SELECT Nombre, COUNT(*) FROM Departamentos \nHAVING Empleados > 5;",
            "SELECT d.Nombre, COUNT(e.ID) FROM Departamentos d \nWHERE Empleados > 5 \nGROUP BY d.Nombre;"
        ],
        correcta: 1
    },
    {
        escenario: "Crear una Función Escalar que reciba el precio y regrese el precio con el 16% de IVA agregado.",
        schema: "SQL Server (T-SQL)",
        opciones: [
            "CREATE FUNCTION dbo.AddIVA (@precio DECIMAL) \nRETURNS DECIMAL \nAS \nBEGIN \n  RETURN @precio * 1.16; \nEND;",
            "CREATE PROCEDURE dbo.AddIVA (@precio DECIMAL) \nRETURNS DECIMAL \nAS RETURN @precio * 1.16;",
            "CREATE FUNCTION dbo.AddIVA (@precio DECIMAL) \nAS \nBEGIN \n  SELECT @precio * 1.16; \nEND;",
            "CREATE UDF AddIVA (precio) \nRETURNS precio * 1.16;"
        ],
        correcta: 0
    },
    {
        escenario: "Eliminar todos los registros de 'Ventas' del cliente cuyo ID es 10, asegurando usar una transacción.",
        schema: "Tabla: Ventas (ID, ClienteID, Monto)",
        opciones: [
            "DELETE FROM Ventas WHERE ClienteID = 10; \nCOMMIT;",
            "BEGIN TRANSACTION; \nDELETE FROM Ventas WHERE ClienteID = 10; \nCOMMIT TRANSACTION;",
            "START TRAN; \nDROP Ventas WHERE ClienteID = 10; \nEND TRAN;",
            "DELETE Ventas WHERE ClienteID = 10 WITH TRANSACTION;"
        ],
        correcta: 1
    },
    {
        escenario: "Mostrar los empleados cuyo nombre comienza con 'A' y terminan con 'o'.",
        schema: "Tabla: Empleados (ID, Nombre)",
        opciones: [
            "SELECT * FROM Empleados WHERE Nombre = 'A%o';",
            "SELECT * FROM Empleados WHERE Nombre LIKE 'A*o';",
            "SELECT * FROM Empleados WHERE Nombre IN ('A', 'o');",
            "SELECT * FROM Empleados WHERE Nombre LIKE 'A%o';"
        ],
        correcta: 3
    },
    {
        escenario: "Calcular el promedio de salarios, pero tratar todos los salarios NULL como si fueran 0 (Cero).",
        schema: "Tabla: Empleados (ID, Nombre, Salario)",
        opciones: [
            "SELECT AVG(Salario = 0) FROM Empleados;",
            "SELECT AVG(ISNULL(Salario, 0)) FROM Empleados;",
            "SELECT AVG(Salario) FROM Empleados WHERE Salario IS NOT NULL;",
            "SELECT ISNULL(AVG(Salario), 0) FROM Empleados;"
        ],
        correcta: 1
    },
    {
        escenario: "Seleccionar el Nombre del Empleado y el Nombre de su Manager (que también es un empleado en la misma tabla).",
        schema: "Tabla: Empleados (ID, Nombre, ManagerID) - Self Join",
        opciones: [
            "SELECT e1.Nombre AS Empleado, e2.Nombre AS Manager \nFROM Empleados e1 \nJOIN Empleados e2 ON e1.ManagerID = e2.ID;",
            "SELECT e.Nombre, m.Nombre \nFROM Empleados \nJOIN Manager m ON e.ManagerID = m.ID;",
            "SELECT e1.Nombre, e2.Nombre \nFROM Empleados e1, Empleados e2 \nWHERE e1.ID = e2.ID;",
            "SELECT Nombre, (SELECT Nombre FROM Empleados) AS Manager FROM Empleados;"
        ],
        correcta: 0
    },
    {
        escenario: "Obtener la suma total gastada por CADA cliente junto a su nombre, ordenando del que más gastó al que menos gastó.",
        schema: "Tablas: Clientes (ID, Nombre) | Ventas (Monto, ClienteID)",
        opciones: [
            "SELECT c.Nombre, SUM(v.Monto) \nFROM Clientes c \nJOIN Ventas v ON c.ID = v.ClienteID \nGROUP BY c.Nombre \nORDER BY 2 DESC;",
            "SELECT c.Nombre, SUM(v.Monto) \nFROM Clientes c \nJOIN Ventas v ON c.ID = v.ClienteID \nORDER BY SUM(v.Monto) DESC;",
            "SELECT Nombre, SUM(Monto) \nFROM Ventas \nGROUP BY Nombre \nORDER BY Monto DESC;",
            "SELECT c.Nombre, SUM(v.Monto) \nFROM Clientes c \nJOIN Ventas v ON c.ID = v.ClienteID \nGROUP BY c.Nombre \nORDER BY c.Nombre DESC;"
        ],
        correcta: 0
    },
    {
        escenario: "Mostrar los departamentos y el promedio salarial de sus empleados, pero mostrando SOLO aquellos cuyo promedio salarial sea menor o igual a $50,000.",
        schema: "Tabla: Empleados (Depto, Salario)",
        opciones: [
            "SELECT Depto, AVG(Salario) FROM Empleados WHERE AVG(Salario) <= 50000 GROUP BY Depto;",
            "SELECT Depto, AVG(Salario) FROM Empleados GROUP BY Depto HAVING AVG(Salario) <= 50000;",
            "SELECT Depto, AVG(Salario) FROM Empleados GROUP BY Depto WHERE Salario <= 50000;",
            "SELECT Depto, AVG(Salario) FROM Empleados HAVING AVG(Salario) <= 50000;"
        ],
        correcta: 1
    },
    {
        escenario: "Retornar los 3 productos más caros de la tabla, ordenados por precio descendente. (Suma lógica de límites)",
        schema: "Tabla: Productos (ID, Nombre, Precio)",
        opciones: [
            "SELECT LIMIT 3 Nombre, Precio FROM Productos ORDER BY Precio DESC;",
            "SELECT Nombre, Precio FROM Productos WHERE Precio = MAX(Precio) LIMIT 3;",
            "SELECT TOP 3 Nombre, Precio FROM Productos ORDER BY Precio DESC;",
            "SELECT Nombre, Precio FROM Productos MAX 3 ORDER BY Precio;"
        ],
        correcta: 2
    },
    {
        escenario: "Usar una subconsulta de existencia ('EXISTS') para retornar los nombres de los clientes que SÍ tienen al menos una venta registrada.",
        schema: "Tablas: Clientes (ID, Nombre) | Ventas (ClienteID)",
        opciones: [
            "SELECT Nombre FROM Clientes c WHERE EXISTS \n(SELECT 1 FROM Ventas v WHERE v.ClienteID = c.ID);",
            "SELECT Nombre FROM Clientes c WHERE EXISTS IN \n(SELECT ClienteID FROM Ventas);",
            "SELECT Nombre FROM Clientes WHERE \nEXISTS (SELECT * FROM Ventas);",
            "SELECT Nombre FROM Clientes c WHERE \n(SELECT COUNT(*) FROM Ventas v) EXISTS;"
        ],
        correcta: 0
    },
    {
        escenario: "Declarar una variable a nivel de script local (no dentro de un SP) e imprimir su valor asignado en T-SQL.",
        schema: "Sintaxis puramente T-SQL",
        opciones: [
            "VAR @Valor INT = 10; \nPRINT @Valor;",
            "DECLARE @Valor INT = 10; \nSELECT @Valor;",
            "SET @Valor INT = 10; \nPRINT @Valor;",
            "Dim Valor As Integer = 10; \nSelect Valor;"
        ],
        correcta: 1
    }
];

const SIM_STATE = {
    current: 0,
    score: 0,
    active: false
};

const elSimStart = document.getElementById('sim-start');
const elSimPlay = document.getElementById('sim-play');
const elSimResult = document.getElementById('sim-result');
const btnSimStart = document.getElementById('sim-start-btn');
const btnSimRestart = document.getElementById('sim-restart-btn');

const simCurrentNum = document.getElementById('sim-current-q');
const simTotalNum = document.getElementById('sim-total-q');
const simScoreVal = document.getElementById('sim-score-val');
const simProgressFill = document.getElementById('sim-progress-fill');

const simEscenario = document.getElementById('sim-escenario');
const simSchema = document.getElementById('sim-schema');
const simOptionsGrid = document.getElementById('sim-options-grid');

const simFinalScore = document.getElementById('sim-final-score-val');
const simFinalTotal = document.getElementById('sim-final-total');

function initSimulador() {
    if(!btnSimStart) return; // guard
    simTotalNum.innerText = queriesPracticas.length;
    simFinalTotal.innerText = queriesPracticas.length;
    btnSimStart.addEventListener('click', startSim);
    btnSimRestart.addEventListener('click', startSim);
}

function startSim() {
    SIM_STATE.current = 0;
    SIM_STATE.score = 0;
    SIM_STATE.active = true;
    
    elSimStart.classList.remove('active');
    elSimResult.classList.remove('active');
    elSimPlay.classList.add('active');
    
    updateSimScore();
    loadSimQuestion(SIM_STATE.current);
}

function loadSimQuestion(index) {
    const q = queriesPracticas[index];
    simCurrentNum.innerText = index + 1;
    simProgressFill.style.width = `${((index) / queriesPracticas.length) * 100}%`;
    
    simEscenario.innerText = q.escenario;
    simSchema.innerText = q.schema;
    
    simOptionsGrid.innerHTML = "";
    q.opciones.forEach((codeText, i) => {
        const btn = document.createElement('button');
        btn.className = "sim-option-btn";
        
        const pre = document.createElement('pre');
        const code = document.createElement('code');
        code.className = "language-sql";
        code.innerText = codeText;
        pre.appendChild(code);
        
        btn.appendChild(pre);
        btn.onclick = () => handleSimAnswer(i, btn);
        simOptionsGrid.appendChild(btn);
    });
}

function handleSimAnswer(selectedIndex, btnElement) {
    if(!SIM_STATE.active) return;
    SIM_STATE.active = false;
    
    const correctIndex = queriesPracticas[SIM_STATE.current].correcta;
    const allBtns = simOptionsGrid.querySelectorAll('.sim-option-btn');
    allBtns.forEach(b => b.classList.add('disabled-sim'));
    
    if (selectedIndex === correctIndex) {
        btnElement.classList.add('correct');
        SIM_STATE.score++;
        updateSimScore();
    } else {
        btnElement.classList.add('wrong');
        allBtns[correctIndex].classList.add('correct');
    }
    
    simProgressFill.style.width = `${((SIM_STATE.current + 1) / queriesPracticas.length) * 100}%`;
    
    setTimeout(() => {
        SIM_STATE.current++;
        if (SIM_STATE.current < queriesPracticas.length) {
            SIM_STATE.active = true;
            loadSimQuestion(SIM_STATE.current);
        } else {
            endSim();
        }
    }, 2000);
}

function updateSimScore() {
    simScoreVal.innerText = SIM_STATE.score;
}

function endSim() {
    elSimPlay.classList.remove('active');
    elSimResult.classList.add('active');
    simFinalScore.innerText = SIM_STATE.score;
}

window.addEventListener('load', initSimulador);
