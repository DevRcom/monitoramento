import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer
} from "recharts";

const Monitoramento = () => {
  const [status, setStatus] = useState("conectando...");
  const [dados, setDados] = useState([]);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setStatus("🔄 Conectando ao servidor...");
        const response = await axios.get("http://localhost:3001/api/test-connection");
        if (response.data.status === "conectado") {
          setStatus("✅ Conectado ao Oracle!");
          const result = await axios.get("http://localhost:3001/api/dados");
          const formatted = result.data.map((item) => ({
            processado: item[0],
            indices: item[1],
          }));
          setDados(formatted);
        }
      } catch (err) {
        setStatus("❌ Falha na conexão com o Oracle");
        setErro(err.message);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-900 text-gray-100">
      <h1 className="text-4xl font-bold mb-6 text-blue-400">
        📊 Monitoramento de Processos ECM
      </h1>
      <p className="mb-6 text-lg">{status}</p>

      {erro && (
        <div className="bg-red-700 px-4 py-2 rounded mb-4">
          <strong>Erro:</strong> {erro}
        </div>
      )}

      {dados.length > 0 ? (
        <div className="w-full max-w-3xl bg-gray-800 p-6 rounded-2xl shadow-lg">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dados}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="processado" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="indices" fill="#60A5FA" barSize={50} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <p className="mt-8 text-gray-400">Nenhum dado encontrado.</p>
      )}
    </div>
  );
};

export default Monitoramento;
