import express from "express";
import oracledb from "oracledb";
import cors from "cors";

const app = express();
app.use(cors()); // Habilita CORS globalmente

// 🔧 Configuração do Oracle
const dbConfig = {
  user: "ruanpereira",
  password: "Metro2025!",
  connectString:
    "(DESCRIPTION=(ADDRESS=(PROTOCOL=TCP)(HOST=172.19.7.204)(PORT=1521))(CONNECT_DATA=(SERVICE_NAME=dbprod)))",
};

// Inicialização do Oracle Client
try {
  const clientPath = "C:\\Oracle\\instantclient_19_17";
  console.log("🧩 Inicializando Oracle Client em:", clientPath);
  oracledb.initOracleClient({ libDir: clientPath });
  console.log("✅ Oracle Client inicializado com sucesso!");
} catch (err) {
  console.error("❌ Falha ao inicializar Oracle Client:", err);
}

// Função auxiliar para executar queries
async function executarQuery(sql, binds = {}, options = {}) {
  let connection;
  try {
    connection = await oracledb.getConnection(dbConfig);
    const result = await connection.execute(sql, binds, options);
    return result.rows;
  } catch (error) {
    console.error("💥 Erro ao executar query:", error);
    throw error;
  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (error) {
        console.error("⚠️ Erro ao fechar conexão:", error);
      }
    }
  }
}

// 🧠 Teste de conexão
app.get("/api/test-connection", async (req, res) => {
  console.log("🔄 Testando conexão com o Oracle...");
  try {
    const connection = await oracledb.getConnection(dbConfig);
    await connection.close();
    console.log("✅ Conexão bem-sucedida!");
    res.json({ status: "conectado", message: "Conexão bem-sucedida!" });
  } catch (error) {
    console.error("❌ Erro de conexão:", error.message);
    res.status(500).json({ status: "erro", message: error.message });
  }
});

// 📊 Rota principal — retorna dados agregados
app.get("/api/dados", async (req, res) => {
  const sql = `
    SELECT 
      DECODE(fl_processado, 
        'f', 'não', 
        't', 'sim', 
        'x', 'erro-iniciar-processo', 
        'erro') AS STATUS,
      COUNT(1) AS TOTAL
    FROM desenv.decathlon_ecm_3a
    GROUP BY DECODE(fl_processado, 
        'f', 'não', 
        't', 'sim', 
        'x', 'erro-iniciar-processo', 
        'erro')
  `;
 

 try {
    const rows = await executarQuery(sql);
    console.log(`📦 ${rows.length} registros retornados.`);
    res.json(rows);
  } catch (error) {
    console.error("❌ Erro ao buscar dados:", error);
    res.status(500).json({ status: "erro", message: error.message });
  }
});
// 🚀 Inicialização do servidor
const PORT = 3001;
app.listen(PORT, () =>
  console.log(`✅ API Oracle Monitor rodando em http://localhost:${PORT}`)
);
