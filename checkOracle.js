import oracledb from "oracledb";

try {
  oracledb.initOracleClient({ libDir: "C:\\oracle\\instantclient_21_13" });
  console.log("✅ Oracle Client carregado com sucesso!");
} catch (err) {
  console.error("❌ Erro ao carregar Oracle Client:", err);
}
