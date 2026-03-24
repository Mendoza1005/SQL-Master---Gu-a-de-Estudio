// practica_libre.js

const modulos = {
    // ---------------------------------------------
    // 15 RETOS: SUBCONSULTAS
    // ---------------------------------------------
    subconsultas: [
        { escenario: "Subconsulta en WHERE con IN: Busca 'Nombre' de 'Empleados' cuyo 'DeptoID' exista en 'Departamentos' localizados en 'Mexico'.", schema: "Empleados(Nombre, DeptoID) | Departamentos(ID, Pais)", requiredKeys: ["SELECT", "NOMBRE", "FROM", "EMPLEADOS", "WHERE", "IN", "(SELECT", "ID", "DEPARTAMENTOS"], hint: "WHERE DeptoID IN (SELECT ID FROM Departamentos WHERE Pais='Mexico')" },
        { escenario: "Subconsulta de Existencia: Selecciona 'Nombre' de 'Clientes' que tengan registros (EXISTS) en 'Ventas'.", schema: "Clientes(ID, Nombre) | Ventas(ClienteID)", requiredKeys: ["SELECT", "NOMBRE", "FROM", "CLIENTES", "WHERE", "EXISTS", "(SELECT"], hint: "WHERE EXISTS (SELECT 1 FROM Ventas v WHERE v.ClienteID = c.ID)" },
        { escenario: "Subconsulta en SELECT (Campo Calculado): Retorna 'Nombre' y el 'Salario' más alto MAX() subconsultado como una columna extra.", schema: "Empleados(Nombre, Salario)", requiredKeys: ["SELECT", "NOMBRE", ",(SELECT", "MAX(", "SALARIO", "FROM", "EMPLEADOS"], hint: "SELECT Nombre, (SELECT MAX(Salario) FROM Empleados) FROM Empleados" },
        { escenario: "Subconsulta en FROM (Tabla Derivada): Extrae el 'Promedio' de una subconsulta que calcula AVG(Ventas) en la tabla 'Tiendas'. Filtra a > 10.", schema: "Tiendas(Ventas)", requiredKeys: ["SELECT", "PROMEDIO", "FROM", "(SELECT", "AVG(", "Ventas", "WHERE", ">", "10"], hint: "SELECT Promedio FROM (SELECT AVG(Ventas) as Promedio FROM Tiendas) as T WHERE Promedio > 10" },
        { escenario: "Subconsulta con NOT IN: Muestra 'Nombre' de 'Productos' cuyo 'CategoriaID' no exista en la tabla 'Categorias'.", schema: "Productos(Nombre, CategoriaID) | Categorias(ID)", requiredKeys: ["SELECT", "NOMBRE", "FROM", "PRODUCTOS", "WHERE", "NOT", "IN", "(SELECT", "ID", "CATEGORIAS"], hint: "WHERE CategoriaID NOT IN (SELECT ID FROM Categorias)" },
        { escenario: "Subconsulta Escalar en WHERE (=): Filtra a los 'Empleados' cuyo 'Salario' es exactamente igual al salario máximo (MAX) de todos.", schema: "Empleados(Nombre, Salario)", requiredKeys: ["WHERE", "SALARIO", "=", "(SELECT", "MAX(", "SALARIO", "FROM", "EMPLEADOS"], hint: "WHERE Salario = (SELECT MAX(Salario) FROM Empleados)" },
        { escenario: "Subconsulta Escalar en WHERE (>): Busca 'Nombre' de 'Empleados' con 'Salario' mayor al promedio (AVG) de su compañía.", schema: "Empleados(Nombre, Salario)", requiredKeys: ["WHERE", "SALARIO", ">", "(SELECT", "AVG(", "SALARIO", "FROM", "EMPLEADOS"], hint: "WHERE Salario > (SELECT AVG(Salario) FROM Empleados)" },
        { escenario: "Subconsulta Escalar (<): Busca Empleados con Salario menor al MIN() Salario del Depto 'IT'.", schema: "Empleados(Nombre, Salario, Depto)", requiredKeys: ["WHERE", "SALARIO", "<", "(SELECT", "MIN(", "SALARIO", "FROM", "EMPLEADOS", "WHERE", "IT"], hint: "WHERE Salario < (SELECT MIN(Salario) FROM Empleados WHERE Depto='IT')" },
        { escenario: "Subconsulta con operador ANY: Obtén el 'Nombre' de 'Productos' donde el 'Precio' > ANY precio en la categoría 'B'.", schema: "Productos(Nombre, Precio, Categoria)", requiredKeys: ["WHERE", "PRECIO", ">", "ANY", "(SELECT", "PRECIO", "FROM", "PRODUCTOS", "WHERE"], hint: "WHERE Precio > ANY (SELECT Precio FROM Productos WHERE Categoria='B')" },
        { escenario: "Subconsulta con operador ALL: Idem anterior, pero 'Precio' > ALL de los precios en categoría 'B'.", schema: "Productos(Nombre, Precio, Categoria)", requiredKeys: ["WHERE", "PRECIO", ">", "ALL", "(SELECT", "PRECIO", "FROM", "PRODUCTOS", "WHERE"], hint: "WHERE Precio > ALL (SELECT Precio FROM Productos WHERE Categoria='B')" },
        { escenario: "Subconsulta Correlacionada Compleja: Mostrar 'Nombre' en 'Clientes' c donde la suma SUM de sus ventas en 'Ventas' v > 500.", schema: "Clientes(ID, Nombre) | Ventas(ClienteID, Monto)", requiredKeys: ["SELECT", "NOMBRE", "FROM", "CLIENTES", "C", "WHERE", "(SELECT", "SUM(", "MONTO", "FROM", "VENTAS", "V", "C.ID", ">", "500"], hint: "SELECT c.Nombre FROM Clientes c WHERE (SELECT SUM(Monto) FROM Ventas v WHERE v.ClienteID = c.ID) > 500;" },
        { escenario: "Subconsulta NOT EXISTS: Muestra 'Clientes' con 'Nombre' sin registros en 'Deudas'.", schema: "Clientes(ID, Nombre) | Deudas(ClienteID)", requiredKeys: ["SELECT", "NOMBRE", "FROM", "CLIENTES", "WHERE", "NOT", "EXISTS", "(SELECT"], hint: "WHERE NOT EXISTS (SELECT 1 FROM Deudas d WHERE d.ClienteID = C.ID)" },
        { escenario: "Borrado Mutante: Borra (DELETE) Empleados cuyo 'DeptoID' pertenezca (IN) al Depto con 'Estado'='Cerrado'.", schema: "Empleados(DeptoID) | Departamentos(ID, Estado)", requiredKeys: ["DELETE", "FROM", "EMPLEADOS", "WHERE", "DEPTOID", "IN", "(SELECT", "ID", "DEPARTAMENTOS"], hint: "DELETE FROM Empleados WHERE DeptoID IN (SELECT ID FROM Departamentos WHERE Estado='Cerrado')" },
        { escenario: "Actualización Mutante: Sube el 'Bono' a 100 mediante un UPDATE para Empleados cuyo 'DeptoID' esté en 'Pais'='US'.", schema: "Empleados(DeptoID, Bono) | Deptos(ID, Pais)", requiredKeys: ["UPDATE", "EMPLEADOS", "SET", "BONO", "=", "100", "WHERE", "IN", "(SELECT"], hint: "UPDATE Empleados SET Bono = 100 WHERE DeptoID IN (SELECT ID FROM Deptos WHERE Pais='US')" },
        { escenario: "Inserción Masiva (Nested Select): Transfiere todos los 'ID' de la tabla 'Viejos' insertándolos a la tabla 'Archivo'.", schema: "Archivo(ID) | Viejos(ID)", requiredKeys: ["INSERT", "INTO", "ARCHIVO", "(ID)", "SELECT", "ID", "FROM", "VIEJOS"], hint: "INSERT INTO Archivo (ID) SELECT ID FROM Viejos" }
    ],

    // ---------------------------------------------
    // 15 RETOS: VALORES CALCULADOS (Agregaciones)
    // ---------------------------------------------
    valores: [
        { escenario: "Conteo Universal: Obtén el simple conteo total (COUNT) de todos los registros (*) en la tabla 'Clientes'.", schema: "Clientes(ID)", requiredKeys: ["SELECT", "COUNT(*)", "FROM", "CLIENTES"], hint: "SELECT COUNT(*) FROM Clientes" },
        { escenario: "Conteo de Columna Específica: Cuenta cuántos valores no nulos hay en la columna 'Email' de 'Clientes'.", schema: "Clientes(Email)", requiredKeys: ["SELECT", "COUNT(", "EMAIL", "FROM", "CLIENTES"], hint: "SELECT COUNT(Email) FROM Clientes" },
        { escenario: "Suma Global: Suma el 'Monto' total de la tabla 'Ventas'.", schema: "Ventas(Monto)", requiredKeys: ["SELECT", "SUM(", "MONTO", "FROM", "VENTAS"], hint: "SELECT SUM(Monto) FROM Ventas" },
        { escenario: "Promedio: Calcula el promedio 'AVG' de la columna 'Salario' en 'Empleados'.", schema: "Empleados(Salario)", requiredKeys: ["SELECT", "AVG(", "SALARIO", "FROM", "EMPLEADOS"], hint: "SELECT AVG(Salario) FROM Empleados" },
        { escenario: "Valor Máximo: Extrae el precio máximo 'MAX' en 'Productos'.", schema: "Productos(Precio)", requiredKeys: ["SELECT", "MAX(", "PRECIO", "FROM", "PRODUCTOS"], hint: "SELECT MAX(Precio) FROM Productos" },
        { escenario: "Valor Mínimo: Extrae el inventario 'Stock' mínimo 'MIN' en 'Productos'.", schema: "Productos(Stock)", requiredKeys: ["SELECT", "MIN(", "STOCK", "FROM", "PRODUCTOS"], hint: "SELECT MIN(Stock) FROM Productos" },
        { escenario: "Agrupación 1 Nivel: Agrupa por 'Categoria' y cuenta (*) los 'Productos'.", schema: "Productos(Categoria)", requiredKeys: ["SELECT", "CATEGORIA", "COUNT(", "FROM", "PRODUCTOS", "GROUP", "BY", "CATEGORIA"], hint: "SELECT Categoria, COUNT(*) FROM Productos GROUP BY Categoria" },
        { escenario: "Agrupación 2 Niveles: Agrupa por 'Pais' y 'Ciudad', mostrando el COUNT(*) global en 'Clientes'.", schema: "Clientes(Pais, Ciudad)", requiredKeys: ["SELECT", "PAIS", "CIUDAD", "COUNT(", "FROM", "CLIENTES", "GROUP", "BY", "PAIS", "CIUDAD"], hint: "SELECT Pais, Ciudad, COUNT(*) FROM Clientes GROUP BY Pais, Ciudad" },
        { escenario: "Agrupación Matemática: Extrae 'Depto' y su respectivo SUM() de 'Salario' en 'Empleados'.", schema: "Empleados(Depto, Salario)", requiredKeys: ["SELECT", "DEPTO", "SUM(", "SALARIO", "FROM", "EMPLEADOS", "GROUP", "BY", "DEPTO"], hint: "SELECT Depto, SUM(Salario) FROM Empleados GROUP BY Depto" },
        { escenario: "Agrupación de Extremos: Extrae 'Categoria' y su respectivo MAX() de 'Precio' en 'Productos'.", schema: "Productos(Categoria, Precio)", requiredKeys: ["SELECT", "CATEGORIA", "MAX(", "PRECIO", "FROM", "PRODUCTOS", "GROUP", "BY", "CATEGORIA"], hint: "SELECT Categoria, MAX(Precio) FROM Productos GROUP BY Categoria" },
        { escenario: "Filtro Post-Agrupación (HAVING COUNT): Agrupa Empleados por 'Depto'. Exige que el COUNT sean > 5.", schema: "Empleados(Depto)", requiredKeys: ["GROUP", "BY", "DEPTO", "HAVING", "COUNT(", ">", "5"], hint: "SELECT Depto, COUNT(*) FROM Empleados GROUP BY Depto HAVING COUNT(*) > 5" },
        { escenario: "Filtro Post-Agrupación (HAVING SUM): Muestra 'ClienteID' de Ventas donde el SUM('Monto') rebase > 1000.", schema: "Ventas(ClienteID, Monto)", requiredKeys: ["GROUP", "BY", "CLIENTEID", "HAVING", "SUM(", ">", "1000"], hint: "SELECT ClienteID, SUM(Monto) FROM Ventas GROUP BY ClienteID HAVING SUM(Monto) > 1000" },
        { escenario: "Filtro Post-Agrupación (HAVING AVG): Busca al 'Proveedor' cuyo AVG('Precio') en Productos sea menor (< 50).", schema: "Productos(Proveedor, Precio)", requiredKeys: ["GROUP", "BY", "PROVEEDOR", "HAVING", "AVG(", "<", "50"], hint: "... GROUP BY Proveedor HAVING AVG(Precio) < 50" },
        { escenario: "Combinación WHERE + GROUP BY: Aplica filtro PREVIO Activo=1 (WHERE) a 'Empleados' y luego agrupa por 'Depto' para un COUNT(*).", schema: "Empleados(Depto, Activo)", requiredKeys: ["WHERE", "ACTIVO", "=", "1", "GROUP", "BY", "DEPTO"], hint: "WHERE Activo = 1 GROUP BY Depto" },
        { escenario: "Conteo de Únicos (DISTINCT): Cuenta cuántos países DISTINTOS existen dentro del campo 'Pais' en 'Clientes'.", schema: "Clientes(Pais)", requiredKeys: ["SELECT", "COUNT(", "DISTINCT", "PAIS", "FROM", "CLIENTES"], hint: "SELECT COUNT(DISTINCT Pais) FROM Clientes" }
    ],

    // ---------------------------------------------
    // 15 RETOS: ÍNDICES
    // ---------------------------------------------
    indices: [
        { escenario: "Crea un índice estándar CREATE INDEX llamado 'idx_nom' sobre la tabla 'Clientes' campo 'Nombre'.", schema: "Sintaxis DDL básica", requiredKeys: ["CREATE", "INDEX", "IDX_NOM", "ON", "CLIENTES", "(NOMBRE)"], hint: "CREATE INDEX idx_nom ON Clientes(Nombre)" },
        { escenario: "Crea un índice único CREATE UNIQUE INDEX llamado 'idx_email' sobre la tabla 'Usuarios' campo 'Email'.", schema: "Sintaxis DDL", requiredKeys: ["CREATE", "UNIQUE", "INDEX", "IDX_EMAIL", "ON", "USUARIOS", "(EMAIL)"], hint: "CREATE UNIQUE INDEX idx_email ON Usuarios(Email)" },
        { escenario: "Crea el índice Físico CREATE CLUSTERED INDEX 'idx_pk' apuntando a campo 'ID' de 'Tabla'.", schema: "Sintaxis DDL", requiredKeys: ["CREATE", "CLUSTERED", "INDEX", "IDX_PK", "ON", "TABLA", "(ID)"], hint: "CREATE CLUSTERED INDEX idx_pk ON Tabla(ID)" },
        { escenario: "Asegura explicitamente CREATE NONCLUSTERED INDEX 'idx_nc' campo 'Fecha' tabla 'Ventas'.", schema: "Sintaxis DDL", requiredKeys: ["CREATE", "NONCLUSTERED", "INDEX", "IDX_NC", "ON", "VENTAS", "(FECHA)"], hint: "CREATE NONCLUSTERED INDEX idx_nc ON Ventas(Fecha)" },
        { escenario: "Eliminación básica de índice: Realiza un DROP INDEX sobre 'idx_nom' perteneciente a 'Clientes' (Sintaxis T-SQL / MySQL varía, asume 'ON Clientes').", schema: "Sintaxis DDL", requiredKeys: ["DROP", "INDEX", "IDX_NOM", "ON", "CLIENTES"], hint: "DROP INDEX idx_nom ON Clientes" },
        { escenario: "Eliminación sobre Usuarios: Desaparece el 'idx_email' con DROP INDEX ... ON Usuarios.", schema: "Sintaxis DDL", requiredKeys: ["DROP", "INDEX", "IDX_EMAIL", "ON", "USUARIOS"], hint: "DROP INDEX idx_email ON Usuarios" },
        { escenario: "Índice de Múltiples Columnas: CREATE INDEX 'idx_nom_ape' sobre 'Clientes' campos (Nombre, Apellido).", schema: "Sintaxis DDL Multi-column", requiredKeys: ["CREATE", "INDEX", "IDX_NOM_APE", "ON", "CLIENTES", "(NOMBRE", "APELLIDO)"], hint: "CREATE INDEX idx_nom_ape ON Clientes(Nombre, Apellido)" },
        { escenario: "Índice Descendente: Diseña CREATE INDEX 'idx_fecha' en 'Ventas' apoyado en (Fecha DESC).", schema: "Sintaxis DDL ASC/DESC", requiredKeys: ["CREATE", "INDEX", "IDX_FECHA", "ON", "VENTAS", "(FECHA", "DESC)"], hint: "CREATE INDEX idx_fecha ON Ventas(Fecha DESC)" },
        { escenario: "Híbrido Clustered+Unique: T-SQL permite CREATE UNIQUE CLUSTERED INDEX. Nómbralo 'idx_id' tabla 'Tabla' campo (ID).", schema: "Sintaxis DDL Av.", requiredKeys: ["CREATE", "UNIQUE", "CLUSTERED", "INDEX", "IDX_ID", "ON", "TABLA", "(ID)"], hint: "CREATE UNIQUE CLUSTERED INDEX idx_id ON Tabla(ID)" },
        { escenario: "Eliminación agrupada: Borra mediante DROP INDEX el 'idx_pk' de 'Tabla'.", schema: "Sintaxis DDL", requiredKeys: ["DROP", "INDEX", "IDX_PK", "ON", "TABLA"], hint: "DROP INDEX idx_pk ON Tabla" },
        { escenario: "Híbrido Multi-column Non-Clustered: CREATE NONCLUSTERED INDEX 'idx_nc2' en 'Empleados' por (Depto, Salario).", schema: "Sintaxis DDL Av.", requiredKeys: ["CREATE", "NONCLUSTERED", "INDEX", "IDX_NC2", "ON", "EMPLEADOS", "(DEPTO", "SALARIO)"], hint: "CREATE NONCLUSTERED INDEX idx_nc2 ON Empleados(Depto, Salario)" },
        { escenario: "Híbrido Múltiple: Ejecuta CREATE UNIQUE NONCLUSTERED INDEX 'idx_unc' 'Correos' campo (Email).", schema: "Sintaxis DDL Av.", requiredKeys: ["CREATE", "UNIQUE", "NONCLUSTERED", "INDEX", "IDX_UNC", "ON", "CORREOS", "(EMAIL)"], hint: "CREATE UNIQUE NONCLUSTERED INDEX idx_unc ON Correos(Email)" },
        { escenario: "Max Index: Genera el poderoso CREATE INDEX 'idx_full' para 'Ubicacion' (Pais, Estado, Ciudad).", schema: "Sintaxis DDL Triple col", requiredKeys: ["CREATE", "INDEX", "IDX_FULL", "ON", "UBICACION", "(PAIS", "ESTADO", "CIUDAD)"], hint: "CREATE INDEX idx_full ON Ubicacion(Pais, Estado, Ciudad)" },
        { escenario: "Diferente DROP Sintaxis: MySQL y PG a veces usan: DROP INDEX nombre_indice. Genera DROP INDEX idx_viejo", schema: "Sintaxis DDL Direct", requiredKeys: ["DROP", "INDEX", "IDX_VIEJO"], hint: "DROP INDEX idx_viejo;" },
        { escenario: "Orden de Log: Mide latencias agregando CREATE CLUSTERED INDEX 'idx_c_date' en logs 'Logs(CreatedAt)'.", schema: "Sintaxis DDL Date Time", requiredKeys: ["CREATE", "CLUSTERED", "INDEX", "IDX_C_DATE", "ON", "LOGS", "(CREATEDAT)"], hint: "CREATE CLUSTERED INDEX idx_c_date ON Logs(CreatedAt)" }
    ],

    // ---------------------------------------------
    // 15 RETOS: FUNCIONES UDF
    // ---------------------------------------------
    funciones: [
        { escenario: "Creación (Dummy): Escribe CREATE FUNCTION GetDateCustom() RETURNS DATETIME AS BEGIN RETURN GETDATE() END", schema: "Sintaxis UDF Básica", requiredKeys: ["CREATE", "FUNCTION", "GETDATECUSTOM()", "RETURNS", "DATETIME", "AS", "BEGIN", "RETURN", "GETDATE()", "END"], hint: "Igual que en las instrucciones." },
        { escenario: "Parámetros UDF: Agrega 1 parámetro: CREATE FUNCTION Calc(@Num INT) RETURNS INT AS BEGIN RETURN @Num*2 END", schema: "Sintaxis UDF Parametros", requiredKeys: ["CREATE", "FUNCTION", "CALC(@NUM", "INT)", "RETURNS", "INT", "AS", "BEGIN", "RETURN", "@NUM*2", "END"], hint: "Ojo con los espacios." },
        { escenario: "Invocación T-SQL: Haz un SELECT sobre esquema dbo en la función `Calc(5)` retornando el escalar.", schema: "Llamada T-SQL pura", requiredKeys: ["SELECT", "DBO.CALC(5)"], hint: "SELECT dbo.Calc(5)" },
        { escenario: "Filtros en el WHERE: Haz SELECT ID FROM T filtrando donde `dbo.Calc(V)` sea mayor a 10.", schema: "Funciones en el WHERE", requiredKeys: ["SELECT", "ID", "FROM", "T", "WHERE", "DBO.CALC(V)", ">", "10"], hint: "SELECT ID FROM T WHERE dbo.Calc(V) > 10" },
        { escenario: "Clasificación con UDF: Imprime SELECT ID FROM T, agregando ORDER BY invocando a `dbo.Calc(V)`.", schema: "Funciones en Subrutinas", requiredKeys: ["SELECT", "ID", "FROM", "T", "ORDER", "BY", "DBO.CALC(V)"], hint: "SELECT ID FROM T ORDER BY dbo.Calc(V)" },
        { escenario: "Multiparámteros Escalares: Ejecuta un SELECT de la función de Sumar `dbo.Suma(5, 10)`", schema: "Sintaxis Ejecución", requiredKeys: ["SELECT", "DBO.SUMA(5,", "10)"], hint: "SELECT dbo.Suma(5, 10)" },
        { escenario: "Invocación de Tablas (TVF): SELECT * de la función de tabla poblada `dbo.GetVentas(20)`", schema: "Sintaxis de tabla TVF", requiredKeys: ["SELECT", "*", "FROM", "DBO.GETVENTAS(20)"], hint: "SELECT * FROM dbo.GetVentas(20)" },
        { escenario: "TVF con Filtros Propios: Haz tu SELECT * FROM `dbo.GetVentas(20)` encadenándole WHERE Monto > 100", schema: "Filtrando Tablas Virtuales", requiredKeys: ["SELECT", "*", "FROM", "DBO.GETVENTAS(20)", "WHERE", "MONTO", ">", "100"], hint: "SELECT * FROM dbo.GetVentas(20) WHERE Monto > 100" },
        { escenario: "Join Fusión Dinámica: Haz CROSS APPLY (o Join) con una TVF. Requiere: `SELECT * FROM Clientes c JOIN dbo.GetVentas(c.ID) v ON 1=1`", schema: "Unión de Variables Tabla TVF", requiredKeys: ["SELECT", "*", "FROM", "CLIENTES", "C", "JOIN", "DBO.GETVENTAS(C.ID)", "V"], hint: "Usa el JOIN inyectando c.ID a la función." },
        { escenario: "TVF Column Select: Despierta el select eligiendo `Monto, Fecha` de tabulación desde `dbo.GetVentas(5)`", schema: "Extracción", requiredKeys: ["SELECT", "MONTO", "FECHA", "FROM", "DBO.GETVENTAS(5)"], hint: "SELECT Monto, Fecha FROM dbo.GetVentas(5)" },
        { escenario: "Creación TVF: Construye: CREATE FUNCTION GetT() RETURNS TABLE AS RETURN (SELECT * FROM T)", schema: "Bloque Función Retorno Tabla T-SQL", requiredKeys: ["CREATE", "FUNCTION", "GETT()", "RETURNS", "TABLE", "AS", "RETURN", "(SELECT", "*", "FROM", "T)"], hint: "CREATE FUNCTION GetT() RETURNS TABLE AS RETURN (SELECT * FROM T)" },
        { escenario: "Sintaxis sin DBO: Algunas bases de datos (PG) prescinden del prefijo DBO, escribe un `SELECT FuncionLimpieza(String)` explícito.", schema: "No SQLServer", requiredKeys: ["SELECT", "FUNCIONLIMPIEZA(STRING)"], hint: "SELECT FuncionLimpieza(String);" },
        { escenario: "Llamada de Biblioteca String incorporada o emulada: `SELECT dbo.Concat('A', 'B')`", schema: "Uso Escalar Práctico", requiredKeys: ["SELECT", "DBO.CONCAT('A',", "'B')"], hint: "SELECT dbo.Concat('A', 'B')" },
        { escenario: "Llamada de Biblioteca Time: Formatea invocando `SELECT dbo.FormatDate(GETDATE())`", schema: "Parámetros anidados", requiredKeys: ["SELECT", "DBO.FORMATDATE(GETDATE())"], hint: "SELECT dbo.FormatDate(GETDATE())" },
        { escenario: "Modificaciones al vuelo (ALTER): Escribe el comando `ALTER FUNCTION GetDateCustom() RETURNS INT` en dummy para resetear lógica.", schema: "Mantenimiento UDF DDL", requiredKeys: ["ALTER", "FUNCTION", "GETDATECUSTOM()", "RETURNS", "INT"], hint: "ALTER FUNCTION GetDateCustom() RETURNS INT" }
    ],

    // ---------------------------------------------
    // 15 RETOS: PROCEDIMIENTOS ALMACENADOS (SP)
    // ---------------------------------------------
    procedimientos: [
        { escenario: "Arranque Simple: Exige con EXEC() un SP. Código esperado: `EXEC sp_Start`", schema: "Operativo", requiredKeys: ["EXEC", "SP_START"], hint: "EXEC sp_Start" },
        { escenario: "Arranque Parametrizado: Usa el comando para SP y manda su id: `EXEC sp_Del @Id = 5`", schema: "Operativo con 1 Arg", requiredKeys: ["EXEC", "SP_DEL", "@ID", "=", "5"], hint: "EXEC sp_Del @Id = 5" },
        { escenario: "Arranque Multi-Parámetro: Usa variables marcadas: `EXEC sp_Add @N = 'A', @E = 10`", schema: "Operativo List Arg", requiredKeys: ["EXEC", "SP_ADD", "@N", "=", "'A'", "@E", "=", "10"], hint: "EXEC sp_Add @N = 'A', @E = 10" },
        { escenario: "Creación Dinámica 1 Arg: Escribe la sintaxis base `CREATE PROCEDURE sp_D @Id INT AS BEGIN DELETE FROM T WHERE ID = @Id END`", schema: "Compilable Object", requiredKeys: ["CREATE", "PROCEDURE", "SP_D", "@ID", "INT", "AS", "BEGIN", "DELETE", "FROM", "T", "WHERE", "ID", "=", "@ID"], hint: "Mira bien los espacios y tipos." },
        { escenario: "Creación 2 Arg: `CREATE PROCEDURE sp_A @A INT, @B INT AS BEGIN SELECT @A+@B END`", schema: "Compilable Object", requiredKeys: ["CREATE", "PROCEDURE", "SP_A", "@A", "INT", "@B", "INT", "AS", "BEGIN", "SELECT", "@A+@B", "END"], hint: "Muy parecido al anterior pero retorna sum." },
        { escenario: "Modificación a Código SP Existente (ALTER): Corre el script: `ALTER PROCEDURE sp_Start AS BEGIN SELECT 1 END`", schema: "Mantenimiento DDL", requiredKeys: ["ALTER", "PROCEDURE", "SP_START", "AS", "BEGIN", "SELECT", "1", "END"], hint: "ALTER PROCEDURE sp_Start AS BEGIN SELECT 1 END" },
        { escenario: "Erradicación SP: Aplica la navaja con un `DROP PROCEDURE sp_Start`", schema: "Destrucción de SP", requiredKeys: ["DROP", "PROCEDURE", "SP_START"], hint: "DROP PROCEDURE sp_Start" },
        { escenario: "Reasignación Dinámica desde la llamada del SP por Variables Output: `EXEC @V = sp_Test`", schema: "Call Routing Return Var", requiredKeys: ["EXEC", "@V", "=", "SP_TEST"], hint: "EXEC @V = sp_Test" },
        { escenario: "Try/Catch Ejecución T-SQL Bloques de transacciones: Declara textualmente `BEGIN TRY EXEC sp_Err END TRY`", schema: "Transaccional y Errores", requiredKeys: ["BEGIN", "TRY", "EXEC", "SP_ERR", "END", "TRY"], hint: "BEGIN TRY EXEC sp_Err END TRY" },
        { escenario: "Transacciones Garantizadas: Encapsula la llamada del SP: `BEGIN TRAN EXEC sp_Test COMMIT`", schema: "Transaccional Locking", requiredKeys: ["BEGIN", "TRAN", "EXEC", "SP_TEST", "COMMIT"], hint: "BEGIN TRAN EXEC sp_Test COMMIT" },
        { escenario: "Inyecciones y SQL Dinámico en modo String: Manda a correr un text-query interno con `EXEC('SELECT * FROM T')`", schema: "SQL Dinámico Evaluado", requiredKeys: ["EXEC('SELECT", "*", "FROM", "T')"], hint: "EXEC('SELECT * FROM T')" },
        { escenario: "Ejecución extendida (Sintaxis Larga Alternativa al EXEC corto): Escribe `EXECUTE sp_Run`", schema: "Formato largo de exec", requiredKeys: ["EXECUTE", "SP_RUN"], hint: "EXECUTE sp_Run" },
        { escenario: "Short-Sintax para Crear Proc: Córrete el modo corto en T-SQL `CREATE PROC sp_Run AS SELECT 1`", schema: "Short-hand DDL", requiredKeys: ["CREATE", "PROC", "SP_RUN", "AS", "SELECT", "1"], hint: "CREATE PROC sp_Run AS SELECT 1" },
        { escenario: "Short-sintax Drop Proc: En su contraparte: `DROP PROC sp_Run`", schema: "Destruccion", requiredKeys: ["DROP", "PROC", "SP_RUN"], hint: "DROP PROC sp_Run" },
        { escenario: "Short-sintax Alter: `ALTER PROC sp_Run AS SELECT 2`", schema: "Modificacion", requiredKeys: ["ALTER", "PROC", "SP_RUN", "AS", "SELECT", "2"], hint: "ALTER PROC sp_Run AS SELECT 2" }
    ]
};

const TERM_STATE = {
    currentModuloKey: 'subconsultas',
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

const selectorModulo = document.getElementById('term-category');

function initTerminal() {
    if(!termTotal) return;
    
    // Bind Selector Logic
    selectorModulo.addEventListener('change', function(e) {
        TERM_STATE.currentModuloKey = e.target.value;
        iniciarModulo();
    });
    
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

    // Arrancar primer módulo por defecto
    iniciarModulo();
}

function iniciarModulo() {
    TERM_STATE.current = 0;
    TERM_STATE.score = 0;
    
    const maxLocal = modulos[TERM_STATE.currentModuloKey].length;
    termTotal.innerText = maxLocal;
    
    termEditor.disabled = false;
    btnRun.style.display = "inline-block";
    btnHint.style.display = "inline-block";
    btnNext.style.display = "none";
    
    logConsole(`Cargando módulo: ${TERM_STATE.currentModuloKey.toUpperCase()} listo con ${maxLocal} retos.`, "info");
    
    cargarReto(0);
}

function cargarReto(index) {
    const arr = modulos[TERM_STATE.currentModuloKey];
    const r = arr[index];
    
    termCurrent.innerText = index + 1;
    termEscenario.innerText = r.escenario;
    termSchema.innerText = r.schema;
    termEditor.value = ""; // clear editor
    termConsole.innerHTML = "<span class='log-text'>Esperando ejecución...</span>";
    
    btnNext.style.display = "none";
    btnRun.disabled = false;
}

function evaluarSQL() {
    const arr = modulos[TERM_STATE.currentModuloKey];
    const r = arr[TERM_STATE.currentModuloKey, TERM_STATE.current];
    const userSQL = termEditor.value.toUpperCase().replace(/\s+/g, ' '); 
    
    if(!termEditor.value.trim()) {
        logConsole("Error: El editor está vacío. Escribe tu consulta.", "error");
        return;
    }
    
    logConsole("Analizando ejecución SQL...", "warning");
    
    let missingKeys = [];
    r.requiredKeys.forEach(key => {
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
            logConsole(`ERROR DE SINTAXIS/LÓGICA:\nFaltan palabras clave o estructuras (Ej: ${missingKeys[0]}).\nPor favor intenta de nuevo.`, "error");
        }
    }, 600);
}

function mostrarPista() {
    const arr = modulos[TERM_STATE.currentModuloKey];
    const r = arr[TERM_STATE.current];
    logConsole(`PISTA: ${r.hint}`, "warning");
}

function siguienteReto() {
    const arr = modulos[TERM_STATE.currentModuloKey];
    TERM_STATE.current++;
    if(TERM_STATE.current < arr.length) {
        cargarReto(TERM_STATE.current);
    } else {
        termEscenario.innerText = "¡FELICIDADES! Has completado al 100% este módulo especial.";
        termSchema.innerText = "Módulo Interactivo Finalizado";
        termEditor.disabled = true;
        btnRun.style.display = "none";
        btnHint.style.display = "none";
        btnNext.style.display = "none";
        logConsole(`Módulo ${TERM_STATE.currentModuloKey.toUpperCase()} finalizado con éxito. Cambia tu módulo en el menú superior para seguir aprendiendo.`, "success");
    }
}

function logConsole(msg, type) {
    let color = "#94a3b8"; // default
    if(type === "error") color = "#ef4444";
    if(type === "success") color = "#10b981";
    if(type === "info") color = "#3b82f6";
    if(type === "warning") color = "#f59e0b";
    
    const time = new Date().toLocaleTimeString();
    termConsole.innerHTML = `<span style="color: ${color}">[${time}] ${msg}</span>`;
}

window.addEventListener('load', initTerminal);
