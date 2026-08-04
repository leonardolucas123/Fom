'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function Home() {
  const [respostasAgrupadas, setRespostasAgrupadas] = useState([]);
  const [loading, setLoading] = useState(true);

  async function carregarRespostas() {
    setLoading(true);
    const { data, error } = await supabase
      .from('respostas_forms')
      .select('*')
      .order('id', { ascending: false });

    if (!error && data) {
      const agrupados = data.reduce((acc, item) => {
        const nome = item.nome_formulario;

        if (!acc[nome]) {
          acc[nome] = {
            id: item.id,
            nome_formulario: nome,
            registros: []
          };
        }

        if (acc[nome].registros.length < 4) {
          acc[nome].registros.push(item.data_resposta);
        }

        return acc;
      }, {});

      setRespostasAgrupadas(Object.values(agrupados));
    }
    setLoading(false);
  }

  useEffect(() => {
    carregarRespostas();
  }, []);

  const baixarPDF = () => {
    window.print();
  };

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900 p-4 md:p-8 print:p-0 print:bg-white print:text-black">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Painel Superior (Escondido no PDF) */}
        <div className="flex justify-between items-center mb-6 print:hidden">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Registro de Territórios</h1>
            <p className="text-slate-500 text-sm">Histórico de designações e conclusões por formulário</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={carregarRespostas}
              className="bg-slate-700 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
            >
              Atualizar
            </button>
            <button 
              onClick={baixarPDF}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2"
            >
              📄 Baixar PDF
            </button>
          </div>
        </div>

        {loading ? (
          <p className="text-slate-500 text-center py-8 print:hidden">Carregando tabela...</p>
        ) : (
          <div className="overflow-x-auto bg-white border border-slate-400 shadow-sm print:shadow-none print:border-black">
            <table className="w-full text-center border-collapse border border-slate-400 text-xs print:text-[10pt] print:border-black">
              
              {/* Cabeçalho da Tabela Estilo Planilha */}
              <thead>
                <tr className="bg-slate-200 border-b border-slate-400 font-semibold text-slate-800 print:bg-gray-200 print:border-black">
                  <th rowSpan={2} className="border border-slate-400 p-2 w-44 bg-slate-200 print:border-black print:bg-gray-200">
                    *Jaraguá do Sul.* <br /> Núm. de terr.
                  </th>
                  <th rowSpan={2} className="border border-slate-400 p-2 w-28 bg-slate-200 print:border-black print:bg-gray-200">
                    Última data em que se completou*
                  </th>
                  <th colSpan={2} className="border border-slate-400 p-1 print:border-black">Designado a</th>
                  <th colSpan={2} className="border border-slate-400 p-1 print:border-black">Designado a</th>
                  <th colSpan={2} className="border border-slate-400 p-1 print:border-black">Designado a</th>
                  <th colSpan={2} className="border border-slate-400 p-1 print:border-black">Designado a</th>
                </tr>
                <tr className="bg-slate-100 border-b border-slate-400 font-semibold text-slate-700 print:bg-gray-100 print:border-black">
                  <th className="border border-slate-400 p-1 w-24 print:border-black">Data que se designou</th>
                  <th className="border border-slate-400 p-1 w-24 print:border-black">Data que se completou</th>
                  <th className="border border-slate-400 p-1 w-24 print:border-black">Data que se designou</th>
                  <th className="border border-slate-400 p-1 w-24 print:border-black">Data que se completou</th>
                  <th className="border border-slate-400 p-1 w-24 print:border-black">Data que se designou</th>
                  <th className="border border-slate-400 p-1 w-24 print:border-black">Data que se completou</th>
                  <th className="border border-slate-400 p-1 w-24 print:border-black">Data que se designou</th>
                  <th className="border border-slate-400 p-1 w-24 print:border-black">Data que se completou</th>
                </tr>
              </thead>

              {/* Corpo da Tabela */}
              <tbody className="divide-y divide-slate-400">
                {respostasAgrupadas.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="p-4 text-slate-500">
                      Nenhum registro encontrado.
                    </td>
                  </tr>
                ) : (
                  respostasAgrupadas.map((item) => {
                    const ultimaData = item.registros[0] || '';
                    return (
                      <tr key={item.id} className="hover:bg-slate-50 print:hover:bg-transparent">
                        {/* Coluna Verde do Território */}
                        <td className="border border-slate-400 p-2 font-semibold text-left bg-[#a8d08d] text-slate-900 print:bg-[#a8d08d] print:border-black">
                          {item.nome_formulario}
                        </td>

                        {/* Última Data */}
                        <td className="border border-slate-400 p-2 font-medium print:border-black">
                          {ultimaData}
                        </td>

                        {/* Renderiza até 4 pares de datas */}
                        {[0, 1, 2, 3].map((index) => {
                          const dataCompletou = item.registros[index] || '';
                          return (
                            <React.Fragment key={index}>
                              <td className="border border-slate-400 p-1 text-slate-400 print:border-black">
                                -
                              </td>
                              <td className="border border-slate-400 p-1 font-mono text-[11px] print:border-black">
                                {dataCompletou}
                              </td>
                            </React.Fragment>
                          );
                        })}
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}