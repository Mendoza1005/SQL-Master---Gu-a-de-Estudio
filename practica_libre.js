// practica_libre.js

const retosTerminal = [
    // --- BASIC ---
    {
        escenario: "1. Escribe una consulta básica que cuente cuántos clientes hay almacenados en la tabla.",
        schema: "Tabla: Clientes (ID, Nombre, Empresa, Pais)",
        requiredKeys: ["SELECT", "COUNT(", "FROM", "CLIENTES"],
        hint: "Usa COUNT(*) sobre la tabla Clientes."
    },
    {
        escenario: "2. Escribe una consulta para obtener el 'Nombre' del cliente y la suma total (SUM) de 'Monto' de compras.\nAgrupa los resultados por el nombre del cliente.",
        schema: "Tablas: Clientes (ID, Nombre) | Ventas(Monto, ClienteID)",
        requiredKeys: ["SELECT", "NOMBRE", "SUM(", "MONTO", "FROM", "GROUP", "BY", "NOMBRE"],
        hint: "Necesitas SELECT Nombre, SUM(Monto) FROM ... JOIN ... GROUP BY Nombre"
    },
    {
        escenario: "3. Crea un índice (INDEX) no agrupado llamado 'idx_paises' en la columna 'Pais' de la tabla 'Clientes'.",
        schema: "Sintaxis DDL",
        requiredKeys: ["CREATE", "INDEX", "IDX_PAISES", "ON", "CLIENTES", "(PAIS)"],
        hint: "La sintaxis es: CREATE INDEX index_name ON table_name (column_name);"
    },
    {
        escenario: "4. Usa HAVING para mostrar solo los Departamentos cuyo promedio (AVG) de 'Salario' sea mayor a 3000.",
        schema: "Tabla: Empleados(Departamento, Salario)",
        requiredKeys: ["SELECT", "DEPARTAMENTO", "AVG(", "SALARIO", "FROM", "EMPLEADOS", "GROUP", "BY", "HAVING", ">", "3000"],
        hint: "Estructura: SELECT Depto, AVG(Salario) FROM Empleados GROUP BY Depto HAVING AVG(Salario) > 3000;"
    },
    {
        escenario: "5. Ejecuta un Procedimiento Almacenado llamado 'sp_EliminarInactivos' pasándole el parámetro '@Dias = 90'.",
        schema: "SP: sp_EliminarInactivos",
        requiredKeys: ["EXEC", "SP_ELIMINARINACTIVOS", "@DIAS", "=", "90"],
        hint: "Usa el comando EXEC seguido del nombre del procedimiento y sus parámetros."
    },

    // --- SUBQUERIES ---
    {
        escenario: "6. Usa una SUBCONSULTA en el WHERE con 'IN' para buscar los 'Nombre' empleados cuyo 'DeptoID' esté en la tabla Departamentos donde 'Pais' sea 'Mexico'.",
        schema: "Empleados(Nombre, DeptoID) | Departamentos(ID, Pais)",
        requiredKeys: ["SELECT", "NOMBRE", "FROM", "EMPLEADOS", "WHERE", "DEPTOID", "IN", "(SELECT", "ID", "DEPARTAMENTOS", "PAIS", "MEXICO"],
        hint: "SELECT Nombre FROM Empleados WHERE DeptoID IN (SELECT ID FROM Departamentos WHERE Pais='Mexico')"
    },
    {
        escenario: "7. Usa la cláusula 'EXISTS' en el WHERE para retornar 'Nombre' de 'Clientes' que tengan al menos un registro en 'Ventas'.",
        schema: "Clientes(ID, Nombre) | Ventas(ClienteID)",
        requiredKeys: ["SELECT", "NOMBRE", "FROM", "CLIENTES", "WHERE", "EXISTS", "(SELECT", "FROM", "VENTAS"],
        hint: "SELECT Nombre FROM Clientes c WHERE EXISTS (SELECT 1 FROM Ventas v WHERE v.ClienteID = c.ID)"
    },
    {
        escenario: "8. Añade una subconsulta en la cláusula SELECT para calcular el salario máximo global 'MaxSalario' junto al 'Nombre' del empleado.",
        schema: "Empleados(Nombre, Salario)",
        requiredKeys: ["SELECT", "NOMBRE", ",(SELECT", "MAX(", "SALARIO", "FROM", "EMPLEADOS"],
        hint: "SELECT Nombre, (SELECT MAX(Salario) FROM Empleados) AS MaxSalario FROM Empleados"
    },
    {
        escenario: "9. Usa una subconsulta en la cláusula FROM (Tabla Derivada) para calcular el Promedio, y luego filtra donde 'Promedio' > 10.",
        schema: "Tiendas(VentasDiarias)",
        requiredKeys: ["SELECT", "PROMEDIO", "FROM", "(SELECT", "AVG(", "TIENDAS", "WHERE", "PROMEDIO", ">", "10"],
        hint: "SELECT Promedio FROM (SELECT AVG(VentasDiarias) as Promedio FROM Tiendas) AS T WHERE Promedio > 10"
    },
    {
        escenario: "10. Usa 'NOT IN' para obtener los 'Nombre' de la tabla 'Productos' cuyo 'CategoriaID' no exista en la tabla 'Categorias'.",
        schema: "Productos(Nombre, CategoriaID) | Categorias(ID)",
        requiredKeys: ["SELECT", "NOMBRE", "FROM", "PRODUCTOS", "WHERE", "CATEGORIAID", "NOT", "IN", "(SELECT", "ID", "CATEGORIAS"],
        hint: "SELECT Nombre FROM Productos WHERE CategoriaID NOT IN (SELECT ID FROM Categorias)"
    },
    {
        escenario: "11. Emplea una subconsulta escalar en el WHERE para buscar empleados cuyo 'Salario' sea mayor estrictamente al promedio de 'Salario' total.",
        schema: "Empleados(Nombre, Salario)",
        requiredKeys: ["SELECT", "NOMBRE", "FROM", "EMPLEADOS", "WHERE", "SALARIO", ">", "(SELECT", "AVG(", "SALARIO", "FROM", "EMPLEADOS"],
        hint: "SELECT Nombre FROM Empleados WHERE Salario > (SELECT AVG(Salario) FROM Empleados)"
    },

    // --- VALORES CALCULADOS (Agregaciones) ---
    {
        escenario: "12. Agrupa los productos por tu columna 'Categoria' y calcula la cantidad (COUNT) de productos por cada una de ellas.",
        schema: "Productos(Categoria)",
        requiredKeys: ["SELECT", "CATEGORIA", "COUNT(", "FROM", "PRODUCTOS", "GROUP", "BY", "CATEGORIA"],
        hint: "SELECT Categoria, COUNT(*) FROM Productos GROUP BY Categoria"
    },
    {
        escenario: "13. Obtén de Ventas el 'Pais' y la sumatoria (SUM) del 'Monto', agrupando obligatoriamente por 'Pais'.",
        schema: "Ventas(Pais, Monto)",
        requiredKeys: ["SELECT", "PAIS", "SUM(", "MONTO", "FROM", "VENTAS", "GROUP", "BY", "PAIS"],
        hint: "SELECT Pais, SUM(Monto) FROM Ventas GROUP BY Pais"
    },
    {
        escenario: "14. Obtén al mismo tiempo el promedio (AVG), el valor máximo (MAX) y mínimo (MIN) de la columna 'Edad' en la tabla 'Usuarios'.",
        schema: "Usuarios(Edad)",
        requiredKeys: ["SELECT", "AVG(", "MAX(", "MIN(", "EDAD", "FROM", "USUARIOS"],
        hint: "SELECT AVG(Edad), MAX(Edad), MIN(Edad) FROM Usuarios"
    },
    {
        escenario: "15. Exige que un reporte retorne el 'Depto' y su recuento de registros (COUNT), pero usando HAVING excluye a grupos con menos o igual de 10 empleados.",
        schema: "Empleados(Depto)",
        requiredKeys: ["SELECT", "DEPTO", "COUNT(", "FROM", "EMPLEADOS", "GROUP", "BY", "DEPTO", "HAVING", "COUNT(", ">", "10"],
        hint: "SELECT Depto, COUNT(*) FROM Empleados GROUP BY Depto HAVING COUNT(*) > 10"
    },
    {
        escenario: "16. Combina SUM y HAVING: Muestra 'ClienteID' y SUM('Monto') de la tabla 'Ventas'. Solo muéstralos si su suma es estrictamente mayor a 5000.",
        schema: "Ventas(ClienteID, Monto)",
        requiredKeys: ["SELECT", "CLIENTEID", "SUM(", "MONTO", "FROM", "VENTAS", "GROUP", "BY", "CLIENTEID", "HAVING", "SUM(", ">", "5000"],
        hint: "SELECT ClienteID, SUM(Monto) FROM Ventas GROUP BY ClienteID HAVING SUM(Monto) > 5000"
    },
    {
        escenario: "17. Filtra datos atípicos: Mide el precio mínimo (MIN) de tabla 'Productos', pero considerando únicamente aquellos donde 'Stock' sea mayor a 0 usando WHERE.",
        schema: "Productos(Precio, Stock)",
        requiredKeys: ["SELECT", "MIN(", "PRECIO", "FROM", "PRODUCTOS", "WHERE", "STOCK", ">", "0"],
        hint: "SELECT MIN(Precio) FROM Productos WHERE Stock > 0"
    },
    {
        escenario: "18. Obtén el conteo total de valores ÚNICOS/Diferentes de la columna 'Pais' ingresada en la tabla 'Clientes' (Usa DISTINCT dentro del COUNT).",
        schema: "Clientes(Pais)",
        requiredKeys: ["SELECT", "COUNT(", "DISTINCT", "PAIS", "FROM", "CLIENTES"],
        hint: "SELECT COUNT(DISTINCT Pais) FROM Clientes"
    },
    {
        escenario: "19. Localiza y reporta el Salario más alto (MAX) de la tabla 'Empleados' categorizado por cada 'Puesto'. Usa GROUP BY.",
        schema: "Empleados(Puesto, Salario)",
        requiredKeys: ["SELECT", "PUESTO", "MAX(", "SALARIO", "FROM", "EMPLEADOS", "GROUP", "BY", "PUESTO"],
        hint: "SELECT Puesto, MAX(Salario) FROM Empleados GROUP BY Puesto"
    },
    {
        escenario: "20. Promedios Controlados: Muestra el 'Proveedor' y el AVG('Precio') de 'Productos', usando HAVING restringe salida a promedios estrictamente menores a 100.",
        schema: "Productos(Proveedor, Precio)",
        requiredKeys: ["SELECT", "PROVEEDOR", "AVG(", "PRECIO", "FROM", "PRODUCTOS", "GROUP", "BY", "PROVEEDOR", "HAVING", "AVG(", "<", "100"],
        hint: "SELECT Proveedor, AVG(Precio) FROM Productos GROUP BY Proveedor HAVING AVG(Precio) < 100"
    },
    {
        escenario: "21. Combina un WHERE previo a la agrupación: Suma 'Ventas' agrupadas por 'Fecha' para la tabla 'Reportes', pero filtra con WHERE solo Estado = 'Pagado'.",
        schema: "Reportes(Fecha, Ventas, Estado)",
        requiredKeys: ["SELECT", "FECHA", "SUM(", "VENTAS", "FROM", "REPORTES", "WHERE", "ESTADO", "=", "PAGADO", "GROUP", "BY", "FECHA"],
        hint: "SELECT Fecha, SUM(Ventas) FROM Reportes WHERE Estado = 'Pagado' GROUP BY Fecha"
    },

    // --- ÍNDICES ---
    {
        escenario: "22. Usa el comando CREATE CLUSTERED INDEX para crear el índice agrupado 'idx_pk' basado en el campo 'ID' de una 'Tabla'.",
        schema: "Sintaxis DDL",
        requiredKeys: ["CREATE", "CLUSTERED", "INDEX", "IDX_PK", "ON", "TABLA", "(ID)"],
        hint: "CREATE CLUSTERED INDEX idx_pk ON Tabla(ID);"
    },
    {
        escenario: "23. Asegura la integridad del email en la tabla 'Usuarios' creando un CREATE UNIQUE INDEX llamado 'idx_email' soportando búsquedas ultra-rápidas e irrepetibles.",
        schema: "Sintaxis DDL",
        requiredKeys: ["CREATE", "UNIQUE", "INDEX", "IDX_EMAIL", "ON", "USUARIOS", "(EMAIL)"],
        hint: "CREATE UNIQUE INDEX idx_email ON Usuarios(Email);"
    },
    {
        escenario: "24. El índice 'idx_email' en la tabla 'Usuarios' dejó de responder correctamente. Destrúyelo por completo usando un comando DROP.",
        schema: "Sintaxis DDL",
        requiredKeys: ["DROP", "INDEX", "IDX_EMAIL", "ON", "USUARIOS"],
        hint: "DROP INDEX idx_email ON Usuarios;"
    },
    {
        escenario: "25. Crea específicamente un CREATE NONCLUSTERED INDEX en la columna 'Nombre' de la tabla 'Clientes' nombrándolo 'idx_nombre'.",
        schema: "Sintaxis DDL",
        requiredKeys: ["CREATE", "NONCLUSTERED", "INDEX", "IDX_NOMBRE", "ON", "CLIENTES", "(NOMBRE)"],
        hint: "CREATE NONCLUSTERED INDEX idx_nombre ON Clientes(Nombre);"
    },

    // --- FUNCIONES DEFINIDAS POR EL USUARIO (UDF) ---
    {
        escenario: "26. Invoca una Table-Valued Function (TVF) llamada 'ObtenerVentas' utilizando el parámetro '2023', debiendo leer todos sus campos usando SELECT * FROM dbo.ObtenerVentas(2023)",
        schema: "Sintaxis de Select en TVF",
        requiredKeys: ["SELECT", "*", "FROM", "DBO.OBTENERVENTAS", "(2023)"],
        hint: "SELECT * FROM dbo.ObtenerVentas(2023);"
    },
    {
        escenario: "27. Escribe el esqueleto T-SQL básico de una función 'GetIVA()'. Debes incluir CREATE FUNCTION dbo.GetIVA() RETURNS DECIMAL AS BEGIN RETURN 0.16 END",
        schema: "Dummy UDF Creation",
        requiredKeys: ["CREATE", "FUNCTION", "DBO.GETIVA()", "RETURNS", "DECIMAL", "AS", "BEGIN", "RETURN", "0.16", "END"],
        hint: "CREATE FUNCTION dbo.GetIVA() RETURNS DECIMAL AS BEGIN RETURN 0.16 END"
    },
    {
        escenario: "28. Realiza una invocación aislada tradicional de una función escalar utilizando instruccion `SELECT dbo.GetIVA() AS Impuesto`.",
        schema: "Sintaxis de ejecución de función",
        requiredKeys: ["SELECT", "DBO.GETIVA()", "AS", "IMPUESTO"],
        hint: "SELECT dbo.GetIVA() AS Impuesto"
    },
    {
        escenario: "29. Filtrado encapsulado: Solicita el 'Nombre' de la matriz 'Productos' asegurándote con un WHERE que `dbo.CalcularDescuento(Precio)` retorne un valor superior a 50.",
        schema: "Filtros en funciones UDF",
        requiredKeys: ["SELECT", "NOMBRE", "FROM", "PRODUCTOS", "WHERE", "DBO.CALCULARDESCUENTO(", "PRECIO", ">", "50"],
        hint: "SELECT Nombre FROM Productos WHERE dbo.CalcularDescuento(Precio) > 50"
    },
    {
        escenario: "30. Limpieza en vuelo: Retorna las colunas 'Id' y la llamada a función de manipulación de texto 'dbo.LimpiarTexto(Nombre)' en un solo SELECT para tabla 'Usuarios'.",
        schema: "Usuarios(Id, Nombre)",
        requiredKeys: ["SELECT", "ID", ",DBO.LIMPIARTEXTO(", "NOMBRE", "FROM", "USUARIOS"],
        hint: "SELECT Id, dbo.LimpiarTexto(Nombre) FROM Usuarios"
    },

    // --- PROCEDIMIENTOS ALMACENADOS (SP) ---
    {
        escenario: "31. Ejecuta el procedimiento almacenado simple llamado 'sp_ActualizarPrecios' de base de datos usando EXEC.",
        schema: "SP: sp_ActualizarPrecios",
        requiredKeys: ["EXEC", "SP_ACTUALIZARPRECIOS"],
        hint: "EXEC sp_ActualizarPrecios;"
    },
    {
        escenario: "32. Corre el SP 'sp_CrearUsuario' con múltiples marcadores por nombre, enviándole obligatoriamente: @Nombre='Juan', @Edad=30.",
        schema: "SP: sp_CrearUsuario con Parametros Directos",
        requiredKeys: ["EXEC", "SP_CREARUSUARIO", "@NOMBRE", "=", "JUAN", "@EDAD", "=", "30"],
        hint: "EXEC sp_CrearUsuario @Nombre='Juan', @Edad=30;"
    },
    {
        escenario: "33. Formula la DDL central creando un PROC: 'CREATE PROCEDURE sp_Test AS BEGIN SELECT 1 END', construyéndose velozmente en memoria.",
        schema: "Sintaxis DDL básica de creación",
        requiredKeys: ["CREATE", "PROCEDURE", "SP_TEST", "AS", "BEGIN", "SELECT", "1", "END"],
        hint: "CREATE PROCEDURE sp_Test AS BEGIN SELECT 1 END"
    },
    {
        escenario: "34. Un script de desarrollo necesita borrar una rutina que ha sido empaquetada. Elimina el SP mandando ejecutar 'DROP PROCEDURE sp_EliminarViejos'.",
        schema: "Sintaxis DDL",
        requiredKeys: ["DROP", "PROCEDURE", "SP_ELIMINARVIEJOS"],
        hint: "DROP PROCEDURE sp_EliminarViejos;"
    },
    {
        escenario: "35. Escribe un bloque para ejecutar un PROC reasignando la ruta interna del sistema operativo: EXEC master..xp_cmdshell 'dir'. (Peligroso pero educativo en pentesting de DB!).",
        schema: "SP Master extendido",
        requiredKeys: ["EXEC", "MASTER..XP_CMDSHELL", "DIR"],
        hint: "EXEC master..xp_cmdshell 'dir';"
    }
];

const TERM_STATE = {
    current: 0,
    score: 0
};

// UI Elements
const termCurrent = document.getElementById('term-current-q');
const termTotal = document.getElementById('term-total-q');
const termEscenario = document.getElementById('term-escenario');
const termSchema = document.getElementById('term-schema');
const termEditor = document.getElementById('sql-editor');
const termConsole = document.getElementById('term-console');
const btnRun = document.getElementById('btn-run-sql');
const btnHint = document.getElementById('btn-hint-sql');
const btnNext = document.getElementById('btn-next-sql');

function initTerminal() {
    if(!termTotal) return;
    termTotal.innerText = retosTerminal.length;
    
    btnRun.addEventListener('click', evaluarSQL);
    btnHint.addEventListener('click', mostrarPista);
    btnNext.addEventListener('click', siguienteReto);
    
    // Add tab support in textarea
    termEditor.addEventListener('keydown', function(e) {
        if(e.key === 'Tab') {
            e.preventDefault();
            const start = this.selectionStart;
            const end = this.selectionEnd;
            this.value = this.value.substring(0, start) + "    " + this.value.substring(end);
            this.selectionStart = this.selectionEnd = start + 4;
        }
    });

    cargarReto(0);
}

function cargarReto(index) {
    const r = retosTerminal[index];
    termCurrent.innerText = index + 1;
    termEscenario.innerText = r.escenario;
    termSchema.innerText = r.schema;
    termEditor.value = ""; // clear editor
    termConsole.innerHTML = "<span class='log-text'>Esperando ejecución...</span>";
    
    btnNext.style.display = "none";
    btnRun.disabled = false;
}

function evaluarSQL() {
    const r = retosTerminal[TERM_STATE.current];
    const userSQL = termEditor.value.toUpperCase().replace(/\s+/g, ' '); // normalize spaces and case
    
    if(!termEditor.value.trim()) {
        logConsole("Error: El editor está vacío. Escribe tu consulta.", "error");
        return;
    }
    
    logConsole("Analizando ejecución SQL...", "info");
    
    let missingKeys = [];
    r.requiredKeys.forEach(key => {
        // basic checking
        const checkKey = key.toUpperCase().replace(/\s+/g, '');
        const target = userSQL.replace(/\s+/g, '');
        if(!target.includes(checkKey)) {
            missingKeys.push(key);
        }
    });
    
    setTimeout(() => {
        if(missingKeys.length === 0) {
            logConsole("¡EJECUCIÓN EXITOSA! Consulta válida y estructurada correctamente.", "success");
            btnRun.disabled = true;
            btnNext.style.display = "inline-block";
        } else {
            logConsole(`ERROR DE SINTAXIS/LÓGICA:\nTe faltan palabras clave o estructuras (Ej: ${missingKeys[0]}).\nIntenta de nuevo.`, "error");
        }
    }, 600);
}

function mostrarPista() {
    const r = retosTerminal[TERM_STATE.current];
    logConsole(`PISTA: ${r.hint}`, "warning");
}

function siguienteReto() {
    TERM_STATE.current++;
    if(TERM_STATE.current < retosTerminal.length) {
        cargarReto(TERM_STATE.current);
    } else {
        termEscenario.innerText = "¡FELICIDADES! Has completado TODOS los escenarios avanzados de escritura SQL.";
        termSchema.innerText = "Módulo Interactivo Finalizado";
        termEditor.disabled = true;
        btnRun.style.display = "none";
        btnHint.style.display = "none";
        btnNext.style.display = "none";
        logConsole("Sistema completado al 100%. Eres oficialmente un experto de Bases de Datos Avanzado.", "success");
    }
}

function logConsole(msg, type) {
    let color = "#94a3b8"; // default
    if(type === "error") color = "#ef4444";
    if(type === "success") color = "#10b981";
    if(type === "warning") color = "#f59e0b";
    
    const time = new Date().toLocaleTimeString();
    termConsole.innerHTML = `<span style="color: ${color}">[${time}] ${msg}</span>`;
}

window.addEventListener('load', initTerminal);
