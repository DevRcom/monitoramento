import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import { motion } from "framer-motion";

function App() {
  const [dados, setDados] = useState([]);
  const [status, setStatus] = useState("Carregando...");
  const [ultimaAtualizacao, setUltimaAtualizacao] = useState(null);

  const cores = ["#2563eb", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

  const carregarDados = async () => {
    try {
      const resposta = await fetch("http://localhost:3001/api/dados");
      const data = await resposta.json();
      setDados(data);
      setStatus("✅ Conectado ao Oracle e dados atualizados!");
      setUltimaAtualizacao(new Date().toLocaleTimeString());
    } catch (error) {
      setStatus("❌ Erro ao buscar dados da API.");
      console.error("Erro:", error);
    }
  };

  useEffect(() => {
    carregarDados();
    const intervalo = setInterval(carregarDados, 30000);
    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 text-gray-800 dark:from-gray-900 dark:to-gray-800 dark:text-gray-100 transition-colors">
      {/* Cabeçalho */}
      <header className="text-center py-10 border-b border-gray-300 bg-white dark:bg-gray-900 shadow-sm">
        <h1 className="text-4xl font-bold mb-2">📊 Painel de Monitoramento Oracle</h1>
        <p className="italic text-gray-500 dark:text-gray-400">{status}</p>
        {ultimaAtualizacao && (
          <p className="text-sm text-gray-400 mt-1">
            Última atualização: {ultimaAtualizacao}
          </p>
        )}
      </header>

      {/* Cards de resumo */}
      <motion.section
        className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto mt-10 px-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {dados.length > 0 ? (
          dados.map((item, i) => (
            <motion.div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5 text-center hover:shadow-xl transition"
              whileHover={{ scale: 1.03 }}
            >
              <p className="text-gray-500 dark:text-gray-400 text-sm uppercase">{item.STATUS}</p>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{item.TOTAL}</p>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 italic">
            Nenhum dado disponível no momento...
          </div>
        )}
      </motion.section>

      {/* Gráficos */}
      <main className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mt-12 px-4 pb-16">
        {/* Gráfico de Barras */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 transition hover:shadow-2xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-center text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4">
            📈 Distribuição por Status
          </h3>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={dados}>
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
              <XAxis dataKey="STATUS" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip contentStyle={{ borderRadius: "8px", backgroundColor: "#fff" }} />
              <Legend />
              <Bar dataKey="TOTAL">
                {dados.map((entry, index) => (
                  <Cell key={index} fill={cores[index % cores.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Gráfico de Pizza */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 transition hover:shadow-2xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h3 className="text-center text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4">
            🥧 Proporção dos Status
          </h3>
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={dados}
                dataKey="TOTAL"
                nameKey="STATUS"
                cx="50%"
                cy="50%"
                outerRadius={110}
                label
              >
                {dados.map((entry, index) => (
                  <Cell key={index} fill={cores[index % cores.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: "8px", backgroundColor: "#fff" }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </main>
    </div>
  );
}

export default App;
