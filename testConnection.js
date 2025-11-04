import oracledb from "oracledb";

const dbConfig = {
  user: "ruanpereira",
  password: "Metro2025!",
  connectString:
    "(DESCRIPTION=(ADDRESS=(PROTOCOL=TCP)(HOST=172.19.7.204)(PORT=1521))(CONNECT_DATA=(SERVICE_NAME=dbprod)))",
};

async function testConnection() {
  try {
    console.log("Inicializando cliente Oracle...");
    oracledb.initOracleClient({ libDir: "C:\\oracle\\instantclient_19_17" });

    console.log("Conectando ao Oracle...");
    const connection = await oracledb.getConnection(dbConfig);

    console.log("✅ Conectado com sucesso!");
    const result = await connection.execute("SELECT 'Conexão OK' AS status FROM dual");
    console.log(result.rows);

    await connection.close();
  } catch (err) {
    console.error("❌ Falha ao conectar ao Oracle:", err);
  }
}

testConnection();
