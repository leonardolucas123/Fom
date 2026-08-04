'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function Home() {
  const [respostas, setRespostas] = useState([]);
  const [loading, setLoading] = useState(true);

  async function carregarRespostas() {
    setLoading(true);
    const { data, error } = await supabase
      .from('respostas_forms')
      .select('*')
      .order('id', { ascending: false });

    if (!error && data) setRespostas(data);
    setLoading(false);
  }

  useEffect(() => {
    carregarRespostas();
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">Histórico de Respostas dos Formulários</h1>
          <button 
            onClick={carregarRespostas}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            Atualizar
          </button>
        </div>

        {loading ? (
          <p className="text-slate-400">Carregando dados...</p>
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/50 text-slate-400 text-sm">
                  <th className="p-4">Formulário</th>
                  <th className="p-4">Data da Resposta</th>
                  <th className="p-4">Recebido no Banco</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {respostas.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="p-4 text-center text-slate-500">
                      Nenhuma resposta registrada ainda.
                    </td>
                  </tr>
                ) : (
                  respostas.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-800/50">
                      <td className="p-4 font-semibold text-indigo-400">{item.nome_formulario}</td>
                      <td className="p-4">{item.data_resposta}</td>
                      <td className="p-4 text-slate-500 text-sm">
                        {new Date(item.created_at).toLocaleString('pt-BR')}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}