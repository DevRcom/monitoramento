import oracledb from "oracledb";

try {
  console.log("🧠 Inicializando Oracle Client...");
  oracledb.initOracleClient({ libDir: "C:\\Oracle\\instantclient_21" });
  console.log("✅ Oracle Client inicializado com sucesso!");
} catch (err) {
  console.error("❌ Falha ao inicializar Oracle Client:", err);
  console.error("💡 Verifique se o Visual C++ Redistributable está instalado e se as DLLs são 64 bits.");
}
