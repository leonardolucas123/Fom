import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request) {
  try {
    const body = await request.json();
    const { nomeFormulario, dataResposta } = body;

    if (!nomeFormulario || !dataResposta) {
      return NextResponse.json({ error: 'Dados incompletos' }, { status: 400 });
    }

    const { error } = await supabase
      .from('respostas_forms')
      .insert([{ nome_formulario: nomeFormulario, data_resposta: dataResposta }]);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Registrado com sucesso!' });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}