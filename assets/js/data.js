/* ============================================================
   GRÁFICA MODELO — dados ILUSTRATIVOS (somente para o preview)
   No sistema final estes dados vêm do Supabase (PostgreSQL + RLS).
   ============================================================ */
window.GM = window.GM || {};

GM.materiais = [
  { cod:'MAT-0012', nome:'Papel Couché Brilho 150g', cat:'Papel', setor:'Impressão', un:'Folha', fisico:8200, reserv:1200, min:3000, rep:4500, max:15000, forn:'Suzano S.A.', loc:'A-02' },
  { cod:'MAT-0027', nome:'Tinta Offset Ciano', cat:'Tinta', setor:'Impressão', un:'kg', fisico:42, reserv:8, min:30, rep:45, max:120, forn:'Flint Group', loc:'B-05' },
  { cod:'MAT-0031', nome:'Lona Fosca 440g (Plotter)', cat:'Mídia', setor:'Plotter', un:'m²', fisico:95, reserv:30, min:120, rep:160, max:400, forn:'Ritrama', loc:'C-01' },
  { cod:'MAT-0044', nome:'Vinil Adesivo Branco Brilho', cat:'Mídia', setor:'Plotter', un:'m²', fisico:0, reserv:0, min:80, rep:110, max:350, forn:'Avery Dennison', loc:'C-03' },
  { cod:'MAT-0058', nome:'Chapa CTP Térmica 745x605', cat:'Insumo', setor:'Impressão', un:'un', fisico:210, reserv:40, min:150, rep:200, max:500, forn:'Kodak', loc:'A-07' },
  { cod:'MAT-0063', nome:'Verniz UV Localizado', cat:'Acabamento', setor:'Impressão', un:'kg', fisico:18, reserv:2, min:20, rep:28, max:80, forn:'Actega', loc:'D-02' },
  { cod:'MAT-0071', nome:'Cola PVA Encadernação', cat:'Acabamento', setor:'Impressão', un:'kg', fisico:64, reserv:6, min:25, rep:35, max:100, forn:'Henkel', loc:'D-04' },
  { cod:'MAT-0080', nome:'Papel Offset 90g A1', cat:'Papel', setor:'Impressão', un:'Folha', fisico:12400, reserv:900, min:5000, rep:7000, max:20000, forn:'Suzano S.A.', loc:'A-01' },
  { cod:'MAT-0092', nome:'Tinta Solvente Magenta (Plotter)', cat:'Tinta', setor:'Plotter', un:'L', fisico:6, reserv:1, min:8, rep:12, max:40, forn:'Roland DG', loc:'C-06' },
  { cod:'MAT-0105', nome:'Lâmina de Corte Plotter', cat:'Peça', setor:'Plotter', un:'un', fisico:14, reserv:0, min:6, rep:10, max:30, forn:'Summa', loc:'C-08' },
  { cod:'MAT-0118', nome:'Papel Cartão Supremo 300g', cat:'Papel', setor:'Impressão', un:'Folha', fisico:3100, reserv:600, min:2000, rep:2800, max:9000, forn:'Ibema', loc:'A-04' },
  { cod:'MAT-0120', nome:'Fita Hot Stamping Ouro', cat:'Acabamento', setor:'Impressão', un:'m', fisico:420, reserv:50, min:300, rep:450, max:1200, forn:'Kurz', loc:'D-07' },
];

GM.fornecedores = [
  { nome:'Suzano S.A.', cnpj:'16.404.287/0001-55', uf:'SP', cat:'Papel', cond:'28 dias', prazo:'5 dias', compras:142, situ:'Ativo' },
  { nome:'Flint Group', cnpj:'60.398.138/0001-77', uf:'SP', cat:'Tintas', cond:'30/60 dias', prazo:'7 dias', compras:58, situ:'Ativo' },
  { nome:'Avery Dennison', cnpj:'43.774.264/0001-20', uf:'SP', cat:'Mídias', cond:'À vista', prazo:'10 dias', compras:33, situ:'Ativo' },
  { nome:'Kodak Brasileira', cnpj:'33.182.896/0001-04', uf:'SP', cat:'Insumos CTP', cond:'28 dias', prazo:'6 dias', compras:21, situ:'Ativo' },
  { nome:'Ritrama do Brasil', cnpj:'02.558.157/0001-62', uf:'PR', cat:'Mídias', cond:'30 dias', prazo:'8 dias', compras:17, situ:'Ativo' },
  { nome:'Henkel Ltda', cnpj:'47.544.585/0001-00', uf:'SP', cat:'Acabamento', cond:'À vista', prazo:'4 dias', compras:12, situ:'Inativo' },
];

GM.solicitacoes = [
  { id:'SOL-2026-0481', setor:'Plotter', solic:'Carla Ferreira', itens:'Lona Fosca 440g · Vinil Adesivo', qtd:'3 itens', pri:'Urgente', data:'24/12/2026', status:'Aguardando validação' },
  { id:'SOL-2026-0480', setor:'Impressão', solic:'Rogério Dias', itens:'Chapa CTP Térmica', qtd:'200 un', pri:'Normal', data:'23/12/2026', status:'Em cotação' },
  { id:'SOL-2026-0479', setor:'Impressão', solic:'Marina Alves', itens:'Verniz UV Localizado', qtd:'15 kg', pri:'Atenção', data:'23/12/2026', status:'Aprovada' },
  { id:'SOL-2026-0478', setor:'Plotter', solic:'Carla Ferreira', itens:'Tinta Solvente Magenta', qtd:'10 L', pri:'Urgente', data:'22/12/2026', status:'Pedido realizado' },
  { id:'SOL-2026-0477', setor:'Impressão', solic:'Tiago Castro', itens:'Papel Couché 150g', qtd:'5.000 folhas', pri:'Normal', data:'22/12/2026', status:'Recebido' },
  { id:'SOL-2026-0476', setor:'Impressão', solic:'Rogério Dias', itens:'Cola PVA', qtd:'20 kg', pri:'Normal', data:'21/12/2026', status:'Reprovada' },
];

GM.compras = {
  'Validação': [
    { id:'SOL-0481', t:'Lona Fosca + Vinil', v:'—', m:'Plotter', pri:'urg', q:'3 itens' },
    { id:'SOL-0482', t:'Papel Cartão Supremo', v:'—', m:'Impressão', pri:'', q:'2.000 folhas' },
  ],
  'Cotação': [
    { id:'SOL-0480', t:'Chapa CTP Térmica', v:'3 fornec.', m:'Impressão', pri:'', q:'200 un' },
    { id:'SOL-0475', t:'Tinta Offset Ciano', v:'2 fornec.', m:'Impressão', pri:'at', q:'60 kg' },
  ],
  'Aprovação': [
    { id:'PC-0203', t:'Verniz UV Localizado', v:'R$ 4.820', m:'Actega', pri:'at', q:'15 kg' },
  ],
  'Pedido': [
    { id:'PC-0201', t:'Tinta Solvente Magenta', v:'R$ 2.140', m:'Roland DG', pri:'urg', q:'10 L' },
    { id:'PC-0199', t:'Lâmina de Corte', v:'R$ 680', m:'Summa', pri:'', q:'10 un' },
  ],
  'Recebimento': [
    { id:'PC-0198', t:'Papel Couché 150g', v:'R$ 9.450', m:'Suzano', pri:'', q:'5.000 fl · parcial' },
  ],
};

GM.recebimentos = [
  { pc:'PC-0198', forn:'Suzano S.A.',     mat:'Papel Couché 150g',  sol:'5.000 fl', rec:'3.000 fl', sit:'Parcialmente recebido', cls:'b-rep',  data:'24/12/2026', resp:'Rogério Dias', obs:'Saldo de 2.000 folhas em segunda remessa.' },
  { pc:'PC-0195', forn:'Flint Group',     mat:'Tinta Offset Ciano', sol:'60 kg',    rec:'60 kg',    sit:'Recebido',               cls:'b-ok',   data:'22/12/2026', resp:'Rogério Dias', obs:'Conferido, sem divergências.' },
  { pc:'PC-0194', forn:'Kodak',           mat:'Chapa CTP Térmica',  sol:'200 un',   rec:'200 un',   sit:'Recebido',               cls:'b-ok',   data:'20/12/2026', resp:'Marina Alves', obs:'—' },
  { pc:'PC-0190', forn:'Avery Dennison',  mat:'Vinil Adesivo',      sol:'350 m²',   rec:'340 m²',   sit:'Divergência',            cls:'b-warn', data:'18/12/2026', resp:'Rogério Dias', obs:'10 m² a menos que o pedido — registrado para o fornecedor.' },
];

GM.atividades = [
  { ic:'in',  t:'Rogério Dias', d:'registrou entrada de 5.000 folhas · Papel Couché 150g', time:'há 12 min' },
  { ic:'ap',  t:'Fernanda Melo', d:'aprovou a compra PC-0201 (R$ 2.140)', time:'há 48 min' },
  { ic:'sol', t:'Carla Ferreira', d:'abriu a solicitação SOL-2026-0481 (Urgente)', time:'há 1 h' },
  { ic:'out', t:'Marina Alves', d:'reservou 8 kg · Tinta Offset Ciano', time:'há 2 h' },
  { ic:'al',  t:'Sistema', d:'alerta: Vinil Adesivo Branco com estoque ZERADO', time:'há 3 h' },
  { ic:'in',  t:'Tiago Castro', d:'ajuste de inventário · Papel Offset 90g (+120)', time:'há 5 h' },
];

GM.charts = {
  comprasMes: { labels:['Jul','Ago','Set','Out','Nov','Dez'], valores:[38, 42, 35, 51, 47, 44] },
  gastosCat:  { labels:['Papel','Tintas','Mídias','Insumos CTP','Acabamento','Peças'], valores:[42, 23, 15, 10, 7, 3] },
  consumo:    { labels:['Jul','Ago','Set','Out','Nov','Dez'], entrada:[120,135,110,160,148,140], saida:[105,128,122,141,139,132] },
};
