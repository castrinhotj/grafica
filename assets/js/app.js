/* ============================================================
   GRÁFICA MODELO — Sistema de Gestão (PREVIEW)
   Router SPA (hash) + views. Dados ilustrativos (data.js).
   ============================================================ */

/* ---------- Tema ---------- */
(function(){ var t = localStorage.getItem('gm_theme'); if (t) document.documentElement.setAttribute('data-theme', t); })();
function toggleTheme(){
  var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', cur);
  localStorage.setItem('gm_theme', cur);
  if (window.__renderCurrent) window.__renderCurrent(); // redesenha gráficos nas cores novas
}

/* ---------- Sidebar mobile ---------- */
function openSidebar(){ document.getElementById('sidebar').classList.add('open'); document.getElementById('backdrop').classList.add('show'); }
function closeSidebar(){ document.getElementById('sidebar').classList.remove('open'); document.getElementById('backdrop').classList.remove('show'); }

/* ---------- Ícones (inline SVG) ---------- */
var I = {
  dash:'<path d="M3 13h8V3H3zM13 21h8v-8h-8zM13 3v6h8V3zM3 21h8v-4H3z"/>',
  box:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  cart:'<circle cx="9" cy="21" r="1"/><circle cx="18" cy="21" r="1"/><path d="M1 1h4l2.6 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
  inbox:'<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13l3.5 7v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/>',
  truck:'<path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/>',
  report:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h8M8 9h2"/>',
  tag:'<path d="M20 10 11 1H4v7l9 9z"/><circle cx="7" cy="5" r="1.4"/>',
  users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13A4 4 0 0 1 16 11"/>',
  cog:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 6.8 19l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3 13.6H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.6 7L4.5 7a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 10 4.6V4a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8z"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', filter:'<path d="M22 3H2l8 9.5V19l4 2v-8.5z"/>',
  down:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/>',
  print:'<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z"/>',
  check:'<path d="M20 6 9 17l-5-5"/>', money:'<circle cx="12" cy="12" r="10"/><path d="M12 6v12M9 9h4.5a2 2 0 0 1 0 4H9m0 0h5"/>',
  alert:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  refresh:'<path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/>',
  abc:'<path d="M4 20V9M10 20V4M16 20v-8M22 20H2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
};
function svg(p, size){ return '<svg width="'+(size||18)+'" height="'+(size||18)+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">'+p+'</svg>'; }

/* ---------- Mapa de rotas ---------- */
var ROUTES = {
  meudia:       { title:'Meu Dia',             crumb:'Início',        render:viewMeuDia },
  dashboard:    { title:'Dashboard',           crumb:'Início',        render:viewDashboard },
  estoque:      { title:'Estoque',             crumb:'Operação',      render:viewEstoque },
  reposicao:    { title:'Reposição sugerida',  crumb:'Operação',      render:viewReposicao },
  abc:          { title:'Curva ABC',           crumb:'Gestão',        render:viewABC },
  solicitacoes: { title:'Solicitações',        crumb:'Operação',      render:viewSolicitacoes },
  'nova-sol':   { title:'Nova solicitação',    crumb:'Solicitações',  render:viewNovaSolicitacao },
  compras:      { title:'Central de Compras',  crumb:'Operação',      render:viewCompras },
  recebimento:  { title:'Recebimento',         crumb:'Operação',      render:viewRecebimento },
  etiquetas:    { title:'Etiquetas / QR',       crumb:'Operação',      render:viewEtiquetas, after:afterEtiquetas },
  fornecedores: { title:'Fornecedores',        crumb:'Cadastros',     render:viewFornecedores },
  relatorios:   { title:'Relatórios',          crumb:'Gestão',        render:viewRelatorios },
  config:       { title:'Configurações',       crumb:'Sistema',       render:viewConfig },
};

var NAV = [
  { group:'Principal', items:[
    {k:'meudia', ic:I.sun, t:'Meu Dia'},
    {k:'dashboard', ic:I.dash, t:'Dashboard'},
  ] },
  { group:'Operação',  items:[
    {k:'estoque', ic:I.box, t:'Estoque'},
    {k:'reposicao', ic:I.refresh, t:'Reposição sugerida', badge:2},
    {k:'solicitacoes', ic:I.inbox, t:'Solicitações', badge:3},
    {k:'compras', ic:I.cart, t:'Central de Compras'},
    {k:'recebimento', ic:I.truck, t:'Recebimento'},
  ]},
  { group:'Cadastros', items:[
    {k:'fornecedores', ic:I.users, t:'Fornecedores'},
    {k:'etiquetas', ic:I.tag, t:'Etiquetas / QR'},
  ]},
  { group:'Gestão',    items:[
    {k:'relatorios', ic:I.report, t:'Relatórios'},
    {k:'abc', ic:I.abc, t:'Curva ABC'},
    {k:'notificacoes', ic:I.bell, t:'Notificações', soon:true},
  ]},
  { group:'Sistema',   items:[
    {k:'config', ic:I.cog, t:'Configurações'},
    {k:'auditoria', ic:I.shield, t:'Auditoria', soon:true},
  ]},
];

/* ---------- Monta a navegação ---------- */
function buildNav(active){
  var html = '';
  NAV.forEach(function(g){
    html += '<div class="nav-group">'+g.group+'</div>';
    g.items.forEach(function(it){
      var cls = 'nav-item' + (it.k === active ? ' active' : '');
      var right = it.badge ? '<span class="badge-mini">'+it.badge+'</span>' : (it.soon ? '<span class="soon">em breve</span>' : '');
      var href = it.soon ? '#/'+active : '#/'+it.k;
      html += '<a class="'+cls+'" href="'+href+'"'+(it.soon?' onclick="toastSoon(event)"':'')+'><span class="ic">'+svg(it.ic)+'</span>'+it.t+right+'</a>';
    });
  });
  document.getElementById('nav').innerHTML = html;
}
function toastSoon(e){ e.preventDefault(); alert('Módulo previsto para as próximas etapas do desenvolvimento.'); }

/* ---------- Router ---------- */
var _charts = [];
function clearCharts(){ _charts.forEach(function(c){ try{c.destroy();}catch(e){} }); _charts = []; }

function router(){
  var hash = (location.hash || '#/dashboard').replace('#/','');
  var key = hash.split('?')[0] || 'dashboard';
  var route = ROUTES[key] || ROUTES.dashboard;
  var navKey = (key === 'nova-sol') ? 'solicitacoes' : key;

  if (typeof closeModal === 'function') closeModal();
  buildNav(navKey);
  document.getElementById('pageTitle').textContent = route.title;
  document.getElementById('crumb').textContent = route.crumb;
  clearCharts();
  window.__renderCurrent = route.render;
  document.getElementById('view').innerHTML = route.render();
  if (route.after) route.after();
  // QR da etiqueta: abre a ficha do material ao escanear (#/estoque?mat=COD)
  var q = hash.indexOf('?') >= 0 ? hash.slice(hash.indexOf('?')+1) : '';
  if (key === 'estoque') { var mm = q.match(/mat=([^&]+)/); if (mm) setTimeout(function(){ abrirMaterial(decodeURIComponent(mm[1])); }, 60); }
  window.scrollTo(0,0);
  closeSidebar();
}
window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', router);

/* ============================================================
   Helpers
   ============================================================ */
function disp(m){ return m.fisico - m.reserv; }
function statusEstoque(m){
  var d = disp(m);
  if (d <= 0) return { cls:'b-zero', txt:'Zerado' };
  if (d < m.min) return { cls:'b-danger', txt:'Crítico' };
  if (d <= m.rep) return { cls:'b-rep', txt:'Repor' };
  if (d <= m.rep * 1.15) return { cls:'b-warn', txt:'Atenção' };
  return { cls:'b-ok', txt:'Normal' };
}
function barColor(st){ return {'b-ok':'var(--ok)','b-warn':'var(--warn)','b-rep':'#e67812','b-danger':'var(--danger)','b-zero':'var(--text-mute)'}[st]; }
function nf(n){ return n.toLocaleString('pt-BR'); }
function statusBadge(s){
  var map = {
    'Aguardando validação':'b-warn','Em análise':'b-info','Aprovada':'b-ok','Reprovada':'b-danger',
    'Aguardando compra':'b-warn','Em cotação':'b-info','Compra autorizada':'b-ok','Pedido realizado':'b-info',
    'Parcialmente recebido':'b-rep','Recebido':'b-ok','Encerrado':'b-neutral','Cancelado':'b-zero'
  };
  return '<span class="badge '+(map[s]||'b-neutral')+'">'+s+'</span>';
}
function priBadge(p){
  if (p==='Urgente') return '<span class="badge b-danger">Urgente</span>';
  if (p==='Atenção') return '<span class="badge b-warn">Atenção</span>';
  return '<span class="badge b-neutral plain">Normal</span>';
}
/* Consumo / cobertura / valor (para ABC, reposição e cobertura em dias) */
function consumoDiario(m){ return Math.max(1, Math.round(m.rep / 6)); }
function coberturaDias(m){ var d = disp(m); return d <= 0 ? 0 : Math.round(d / consumoDiario(m)); }
function coberturaBadge(m){
  var dias = coberturaDias(m);
  var cls = dias <= 0 ? 'b-zero' : (dias < 7 ? 'b-danger' : (dias < 15 ? 'b-warn' : 'b-ok'));
  return '<span class="badge '+cls+'">'+(dias<=0?'0 dias':dias+' dias')+'</span>';
}
var PRECO_CAT = { 'Papel':2.1, 'Tinta':86, 'Mídia':39, 'Insumo':18, 'Acabamento':64, 'Peça':47 };
function precoUnit(m){ return PRECO_CAT[m.cat] || 12; }
function valorEstoque(m){ return Math.round(disp(m) * precoUnit(m)); }
function brl(n){ return 'R$ ' + nf(n); }
function sugeridoRepor(m){ return Math.max(0, m.max - disp(m)); }
/* Kardex (extrato) — ilustrativo, saldo acumulado consistente terminando no físico atual */
function kardex(m){
  var f = m.fisico;
  var movs = [
    { data:'15/12/2026', tipo:'Entrada', ref:'PC-0180',        delta: Math.round(f*0.30) },
    { data:'18/12/2026', tipo:'Saída',   ref:'Req. produção',  delta: -Math.round(f*0.18) },
    { data:'20/12/2026', tipo:'Ajuste',  ref:'Inventário',     delta: Math.round(f*0.03) },
    { data:'22/12/2026', tipo:'Saída',   ref:'Req. produção',  delta: -Math.round(f*0.12) },
    { data:'24/12/2026', tipo:'Entrada', ref:'PC-0198',        delta: 0 }
  ];
  var sum = movs.reduce(function(a,b){ return a + b.delta; }, 0);
  movs[movs.length-1].delta += (f - sum);
  var saldo = 0; movs.forEach(function(mv){ saldo += mv.delta; mv.saldo = saldo; });
  return movs.reverse();
}

/* ============================================================
   Modal de detalhe ("direcionar para a informação")
   ============================================================ */
function ensureModal(){
  if (document.getElementById('modalWrap')) return;
  var w = document.createElement('div');
  w.className = 'modal-wrap'; w.id = 'modalWrap';
  w.innerHTML = '<div class="ov" onclick="closeModal()"></div><div class="modal" id="modalCard"></div>';
  document.body.appendChild(w);
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeModal(); });
}
function openModal(html){ ensureModal(); document.getElementById('modalCard').innerHTML = html; document.getElementById('modalWrap').classList.add('show'); }
function closeModal(){ var w = document.getElementById('modalWrap'); if (w) w.classList.remove('show'); }
function mHead(title, sub){
  return '<div class="m-head"><div><h3>'+title+'</h3><p>'+sub+'</p></div>'
    + '<button class="m-close" onclick="closeModal()" aria-label="Fechar">'
    + '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>';
}
function di(label, val, full){ return '<div class="di'+(full?' full':'')+'"><label>'+label+'</label><b>'+val+'</b></div>'; }

/* Ficha do material */
function abrirMaterial(cod){
  var m = GM.materiais.filter(function(x){ return x.cod===cod; })[0]; if (!m) return;
  var d = disp(m), st = statusEstoque(m), pdr = m.rep;
  openModal(
    mHead(m.nome, m.cod + ' · ' + m.cat + ' · Setor ' + m.setor)
    + '<div class="m-body">'
    + '<div style="margin-bottom:16px"><span class="badge '+st.cls+'">'+st.txt+'</span> '
    +   (d<=pdr ? '<span class="badge b-warn">Abaixo do ponto de reposição</span>' : '') + '</div>'
    + '<div class="dl">'
    +   di('Saldo físico', nf(m.fisico)+' '+m.un) + di('Reservado', nf(m.reserv)+' '+m.un)
    +   di('Disponível', '<span style="color:var(--brand-700)">'+nf(d)+' '+m.un+'</span>') + di('Estoque mínimo', nf(m.min)+' '+m.un)
    +   di('Ponto de reposição', nf(m.rep)+' '+m.un) + di('Estoque máximo', nf(m.max)+' '+m.un)
    +   di('Cobertura estimada', coberturaDias(m)+' dias') + di('Valor em estoque', brl(valorEstoque(m)))
    +   di('Fornecedor preferencial', m.forn) + di('Localização', 'Prateleira '+m.loc)
    + '</div>'
    + '<label style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:.5px;color:var(--text-mute);font-weight:700;margin:18px 0 8px">Movimentações (Kardex)</label>'
    + '<div class="table-wrap"><table class="tbl"><thead><tr><th>Data</th><th>Tipo</th><th>Documento</th><th style="text-align:right">Qtd.</th><th style="text-align:right">Saldo</th></tr></thead><tbody>'
    +   kardex(m).map(function(mv){ var c = mv.delta>=0?'var(--ok)':'var(--danger)';
        return '<tr><td class="cell-mute">'+mv.data+'</td><td>'+mv.tipo+'</td><td class="cell-mute">'+mv.ref+'</td>'
          + '<td class="cell-mono" style="text-align:right;color:'+c+'">'+(mv.delta>=0?'+':'')+nf(mv.delta)+'</td>'
          + '<td class="cell-mono cell-strong" style="text-align:right">'+nf(mv.saldo)+'</td></tr>'; }).join('')
    + '</tbody></table></div>'
    + '<p class="help" style="margin-top:12px">Ponto de reposição = consumo médio × prazo de entrega + reserva de segurança.</p>'
    + '</div>'
    + '<div class="m-foot"><button class="btn btn-outline btn-sm" onclick="closeModal()">Fechar</button>'
    +   '<button class="btn btn-outline btn-sm">'+svg(I.edit,15)+' Editar</button>'
    +   '<a class="btn btn-primary btn-sm" href="#/nova-sol" onclick="closeModal()">'+svg(I.cart,15)+' Solicitar reposição</a></div>'
  );
}

/* Ficha da solicitação (com linha do tempo) */
function abrirSolicitacao(id){
  var s = GM.solicitacoes.filter(function(x){ return x.id===id; })[0]; if (!s) return;
  var fluxo = ['Aguardando validação','Em análise','Aprovada','Em cotação','Pedido realizado','Recebido'];
  var atual = fluxo.indexOf(s.status); if (atual < 0) atual = (s.status==='Reprovada'?1:0);
  var tl = fluxo.map(function(f,i){
    var cls = i<atual ? 'done' : (i===atual ? 'cur' : '');
    var sub = i<atual ? 'concluído' : (i===atual ? (s.status==='Reprovada'?'reprovada':'etapa atual') : 'pendente');
    return '<div class="tl-item '+cls+'"><div class="tl-dot"></div><div class="tl-b"><b>'+f+'</b><br><span>'+sub+'</span></div></div>';
  }).join('');
  openModal(
    mHead('Solicitação '+s.id, s.itens + ' · ' + s.qtd)
    + '<div class="m-body">'
    + '<div style="margin-bottom:16px">'+statusBadge(s.status)+' '+priBadge(s.pri)+'</div>'
    + '<div class="dl" style="margin-bottom:18px">'
    +   di('Setor', s.setor) + di('Solicitante', s.solic) + di('Data', s.data) + di('Itens', s.qtd)
    + '</div>'
    + '<label style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:.5px;color:var(--text-mute);font-weight:700;margin-bottom:10px">Andamento</label>'
    + '<div class="timeline">'+tl+'</div>'
    + '</div>'
    + '<div class="m-foot"><button class="btn btn-outline btn-sm" onclick="closeModal()">Fechar</button>'
    +   '<a class="btn btn-primary btn-sm" href="#/compras" onclick="closeModal()">Ver na central de compras</a></div>'
  );
}

/* Detalhe do card de compra (kanban) */
function abrirCompra(id, titulo, forn, valor, qtd, etapa){
  openModal(
    mHead(titulo, id + ' · ' + etapa)
    + '<div class="m-body"><div class="dl">'
    +   di('Identificador', id) + di('Etapa', etapa)
    +   di('Quantidade', qtd) + di('Fornecedor / origem', forn)
    +   di('Valor', valor==='—' ? 'a cotar' : valor, true)
    + '</div><p class="help" style="margin-top:14px">No sistema final, aqui ficam cotações, anexos, aprovações por alçada e o pedido em PDF.</p></div>'
    + '<div class="m-foot"><button class="btn btn-outline btn-sm" onclick="closeModal()">Fechar</button>'
    +   '<a class="btn btn-primary btn-sm" href="#/compras" onclick="closeModal()">Abrir no fluxo</a></div>'
  );
}

/* Ficha do fornecedor */
function abrirFornecedor(cnpj){
  var f = GM.fornecedores.filter(function(x){ return x.cnpj===cnpj; })[0]; if (!f) return;
  var sit = f.situ==='Ativo' ? '<span class="badge b-ok">Ativo</span>' : '<span class="badge b-zero">Inativo</span>';
  openModal(
    mHead(f.nome, 'CNPJ ' + f.cnpj + ' · ' + f.uf)
    + '<div class="m-body"><div style="margin-bottom:16px">'+sit+' <span class="badge b-neutral plain">'+f.cat+'</span></div>'
    + '<div class="dl">'
    +   di('Categoria', f.cat) + di('UF', f.uf)
    +   di('Condições de pagamento', f.cond) + di('Prazo médio de entrega', f.prazo)
    +   di('Compras no histórico', '<span style="color:var(--brand-700)">'+f.compras+' pedidos</span>') + di('Situação', f.situ)
    + '</div><p class="help" style="margin-top:14px">No sistema final: anexos, propostas e histórico completo de compras por fornecedor.</p></div>'
    + '<div class="m-foot"><button class="btn btn-outline btn-sm" onclick="closeModal()">Fechar</button>'
    +   '<button class="btn btn-outline btn-sm">'+svg(I.edit,15)+' Editar</button>'
    +   '<a class="btn btn-primary btn-sm" href="#/compras" onclick="closeModal()">Ver compras</a></div>'
  );
}

/* Ficha do recebimento */
function abrirRecebimento(pc){
  var r = GM.recebimentos.filter(function(x){ return x.pc===pc; })[0]; if (!r) return;
  var divergencia = r.sit==='Divergência' || r.sol!==r.rec;
  openModal(
    mHead('Recebimento ' + r.pc, r.mat + ' · ' + r.forn)
    + '<div class="m-body"><div style="margin-bottom:16px"><span class="badge '+r.cls+'">'+r.sit+'</span>'
    +   (divergencia ? ' <span class="badge b-warn">Confira quantidade</span>' : '') + '</div>'
    + '<div class="dl">'
    +   di('Pedido', r.pc) + di('Fornecedor', r.forn)
    +   di('Qtd. solicitada', r.sol) + di('Qtd. recebida', '<span style="color:'+(divergencia?'var(--warn)':'var(--brand-700)')+'">'+r.rec+'</span>')
    +   di('Data do recebimento', r.data) + di('Conferido por', r.resp)
    +   di('Observações', r.obs, true)
    + '</div><p class="help" style="margin-top:14px">Recebimentos parciais mantêm o pedido aberto até a conclusão. Divergências ficam na auditoria.</p></div>'
    + '<div class="m-foot"><button class="btn btn-outline btn-sm" onclick="closeModal()">Fechar</button>'
    +   '<button class="btn btn-primary btn-sm" onclick="closeModal()">'+svg(I.check,15)+' Dar entrada no estoque</button></div>'
  );
}

/* ============================================================
   VIEW: Meu Dia (pendências do usuário)
   ============================================================ */
function viewMeuDia(){
  var repo = GM.materiais.filter(function(m){ return disp(m) <= m.rep; });
  var zero = GM.materiais.filter(function(m){ return disp(m) <= 0; });
  var pend = [
    { ic:I.inbox, c:'b', val:7, label:'Solicitações para validar', go:'solicitacoes' },
    { ic:I.refresh, c:'y', val:repo.length, label:'Itens para repor', go:'reposicao' },
    { ic:I.cart, c:'y', val:3, label:'Compras para aprovar', go:'compras' },
    { ic:I.truck, c:'b', val:2, label:'Pedidos para receber', go:'recebimento' },
  ];
  var arrow = '<span class="go">'+svg('<path d="M5 12h14M13 6l6 6-6 6"/>',16)+'</span>';
  var cards = pend.map(function(k){
    return '<a class="kpi clickable" href="#/'+k.go+'">'+arrow+'<div class="kpi-ic '+k.c+'">'+svg(k.ic,20)+'</div><div class="kpi-val">'+k.val+'</div><div class="kpi-label">'+k.label+'</div></a>';
  }).join('');

  var rotina = [
    { d:'Segunda e quinta · até 09h', t:'Conferir saldos e enviar demandas (Plotter/Impressão)', done:true },
    { d:'Segunda e quinta · até 11h', t:'Gerente valida as demandas', cur:true },
    { d:'Segunda e quinta · tarde', t:'Cotações e pedidos', done:false },
    { d:'Sexta · até 16h', t:'Revisar pendências', done:false },
    { d:'Diário', t:'Conferir materiais críticos e registrar urgências', done:false },
  ];
  var rot = rotina.map(function(r){
    var cls = r.done ? 'done' : (r.cur ? 'cur' : '');
    return '<div class="tl-item '+cls+'"><div class="tl-dot"></div><div class="tl-b"><b>'+r.t+'</b><br><span>'+r.d+'</span></div></div>';
  }).join('');

  var alertas = ''
    + '<div class="act-item"><div class="ai-ic" style="background:rgba(224,49,49,.12);color:var(--danger)">'+svg(I.alert,16)+'</div><div class="ai-body"><b>'+ (zero.length) +' material(is) zerado(s)</b> <span>'+(zero[0]?zero[0].nome:'')+'</span></div><a class="ai-time link" href="#/estoque">ver</a></div>'
    + '<div class="act-item"><div class="ai-ic" style="background:rgba(232,164,0,.14);color:var(--warn)">'+svg(I.refresh,16)+'</div><div class="ai-body"><b>'+repo.length+' abaixo do ponto de reposição</b> <span>gerar compra sugerida</span></div><a class="ai-time link" href="#/reposicao">repor</a></div>'
    + '<div class="act-item"><div class="ai-ic" style="background:rgba(232,164,0,.14);color:var(--warn)">'+svg(I.truck,16)+'</div><div class="ai-body"><b>1 recebimento com divergência</b> <span>Vinil Adesivo · PC-0190</span></div><a class="ai-time link" href="#/recebimento">conferir</a></div>'
    + '<div class="act-item"><div class="ai-ic" style="background:rgba(47,127,209,.12);color:var(--info)">'+svg(I.clock,16)+'</div><div class="ai-body"><b>2 pedidos próximos do prazo</b> <span>acompanhar entregas</span></div><a class="ai-time link" href="#/compras">abrir</a></div>';

  return ''
  + '<div class="page-head"><div><h2>Bom dia, Tiago 👋</h2><p>Quinta-feira, 24 de dezembro de 2026 · aqui estão suas pendências</p></div>'
  +   '<div class="toolbar"><a class="btn btn-primary btn-sm" href="#/reposicao">'+svg(I.refresh,16)+' Reposição sugerida</a></div></div>'
  + '<div class="grid cols-4" style="margin-bottom:16px">'+cards+'</div>'
  + '<div class="grid cols-3">'
  +   '<div class="card span-2"><div class="card-head"><h3>Alertas e tarefas de hoje</h3></div><div class="card-pad act-list">'+alertas+'</div></div>'
  +   '<div class="card"><div class="card-head"><h3>Rotina da semana</h3></div><div class="card-pad"><div class="timeline">'+rot+'</div></div></div>'
  + '</div>';
}

/* ============================================================
   VIEW: Reposição sugerida (gera compra em 1 clique)
   ============================================================ */
function viewReposicao(){
  var itens = GM.materiais.filter(function(m){ return disp(m) <= m.rep; })
                .sort(function(a,b){ return coberturaDias(a) - coberturaDias(b); });
  var valorTotal = itens.reduce(function(a,m){ return a + sugeridoRepor(m) * precoUnit(m); }, 0);
  var rows = itens.map(function(m){
    var st = statusEstoque(m);
    return '<tr>'
      + '<td data-label=""><input type="checkbox" class="repo-check" data-cod="'+m.cod+'" checked style="width:17px;height:17px"></td>'
      + '<td><div class="cell-strong">'+m.nome+'</div><div class="cell-mute" style="font-size:12px">'+m.cod+' · '+m.forn+'</div></td>'
      + '<td data-label="Disponível" class="cell-mono cell-strong">'+nf(disp(m))+' <span class="cell-mute">'+m.un+'</span></td>'
      + '<td data-label="Cobertura">'+coberturaBadge(m)+'</td>'
      + '<td data-label="Ponto rep." class="cell-mono cell-mute hide-phone">'+nf(m.rep)+'</td>'
      + '<td data-label="Estoque máx." class="cell-mono cell-mute hide-phone">'+nf(m.max)+'</td>'
      + '<td data-label="Sugerido" class="cell-mono cell-strong" style="color:var(--brand-700)">'+nf(sugeridoRepor(m))+' '+m.un+'</td>'
      + '<td data-label="Status">'+'<span class="badge '+st.cls+'">'+st.txt+'</span></td>'
      + '</tr>';
  }).join('');

  return ''
  + '<div class="page-head"><div><h2>Reposição sugerida</h2><p>O sistema calcula o que comprar: quantidade sugerida = estoque máximo − disponível</p></div>'
  +   '<div class="toolbar"><button class="btn btn-outline btn-sm" onclick="toggleAllRepo()">Marcar / desmarcar</button>'
  +   '<button class="btn btn-primary btn-sm" onclick="gerarSolicitacaoRepo()">'+svg(I.check,16)+' Gerar solicitação de compra</button></div></div>'
  + '<div class="grid cols-4" style="margin-bottom:16px">'
  +   '<div class="kpi"><div class="kpi-ic y">'+svg(I.refresh,20)+'</div><div class="kpi-val">'+itens.length+'</div><div class="kpi-label">Itens a repor</div></div>'
  +   '<div class="kpi"><div class="kpi-ic r">'+svg(I.alert,20)+'</div><div class="kpi-val">'+itens.filter(function(m){return disp(m)<=0;}).length+'</div><div class="kpi-label">Zerados</div></div>'
  +   '<div class="kpi"><div class="kpi-ic b">'+svg(I.clock,20)+'</div><div class="kpi-val">'+ (itens.filter(function(m){return coberturaDias(m)<7;}).length) +'</div><div class="kpi-label">Cobertura &lt; 7 dias</div></div>'
  +   '<div class="kpi"><div class="kpi-ic g">'+svg(I.money,20)+'</div><div class="kpi-val">'+brl(Math.round(valorTotal))+'</div><div class="kpi-label">Investimento estimado</div></div>'
  + '</div>'
  + '<div class="card"><div class="table-wrap"><table class="tbl tbl-cards"><thead><tr>'
  +   '<th></th><th>Material</th><th>Disponível</th><th>Cobertura</th><th>Ponto rep.</th><th>Estoque máx.</th><th>Sugerido</th><th>Status</th>'
  +   '</tr></thead><tbody>'+rows+'</tbody></table></div></div>'
  + '<p class="help" style="margin-top:14px">💡 Isso automatiza a rotina de segunda/quinta: em vez de conferir item a item, o encarregado revisa a lista pronta e envia a solicitação.</p>';
}
function toggleAllRepo(){
  var cbs = [].slice.call(document.querySelectorAll('.repo-check'));
  var allOn = cbs.every(function(c){ return c.checked; });
  cbs.forEach(function(c){ c.checked = !allOn; });
}
function gerarSolicitacaoRepo(){
  var cods = [].slice.call(document.querySelectorAll('.repo-check:checked')).map(function(c){ return c.getAttribute('data-cod'); });
  if (!cods.length) { alert('Selecione ao menos um item.'); return; }
  var mats = cods.map(function(c){ return GM.materiais.filter(function(m){ return m.cod===c; })[0]; }).filter(Boolean);
  var linhas = mats.map(function(m){ return '<tr><td class="cell-strong">'+m.nome+'</td><td class="cell-mono" style="text-align:right">'+nf(sugeridoRepor(m))+' '+m.un+'</td></tr>'; }).join('');
  var valor = mats.reduce(function(a,m){ return a + sugeridoRepor(m)*precoUnit(m); }, 0);
  openModal(
    mHead('Solicitação gerada ✓', cods.length + ' item(ns) · estimativa ' + brl(Math.round(valor)))
    + '<div class="m-body"><p class="help" style="margin-bottom:12px">Número gerado: <b>SOL-2026-0482</b> · status inicial: Aguardando validação.</p>'
    + '<div class="table-wrap"><table class="tbl"><thead><tr><th>Material</th><th style="text-align:right">Qtd. sugerida</th></tr></thead><tbody>'+linhas+'</tbody></table></div></div>'
    + '<div class="m-foot"><button class="btn btn-outline btn-sm" onclick="closeModal()">Fechar</button>'
    +   '<a class="btn btn-primary btn-sm" href="#/solicitacoes" onclick="closeModal()">Ver solicitações</a></div>'
  );
}

/* ============================================================
   VIEW: Curva ABC
   ============================================================ */
function viewABC(){
  var lista = GM.materiais.map(function(m){ return { m:m, v:valorEstoque(m) }; })
               .sort(function(a,b){ return b.v - a.v; });
  var total = lista.reduce(function(a,x){ return a + x.v; }, 0) || 1;
  var acc = 0;
  var counts = { A:0, B:0, C:0 }, valCls = { A:0, B:0, C:0 };
  lista.forEach(function(x){ acc += x.v; var p = acc/total*100; x.cls = p<=80?'A':(p<=95?'B':'C'); x.accP = p; counts[x.cls]++; valCls[x.cls]+=x.v; });
  var rows = lista.map(function(x){
    var badge = { A:'b-ok', B:'b-warn', C:'b-zero' }[x.cls];
    return '<tr>'
      + '<td><div class="cell-strong">'+x.m.nome+'</div><div class="cell-mute" style="font-size:12px">'+x.m.cod+'</div></td>'
      + '<td data-label="Categoria" class="hide-phone"><span class="badge b-neutral plain">'+x.m.cat+'</span></td>'
      + '<td data-label="Valor em estoque" class="cell-mono cell-strong">'+brl(x.v)+'</td>'
      + '<td data-label="% do total" class="cell-mono cell-mute">'+(x.v/total*100).toFixed(1)+'%</td>'
      + '<td data-label="% acumulado" class="cell-mono cell-mute hide-phone">'+x.accP.toFixed(1)+'%</td>'
      + '<td data-label="Classe"><span class="badge '+badge+'">Classe '+x.cls+'</span></td>'
      + '</tr>';
  }).join('');
  function abcCard(cls, titulo, cor){
    return '<div class="kpi"><div class="kpi-ic '+cor+'">'+svg(I.abc,20)+'</div><div class="kpi-val">'+counts[cls]+' itens</div>'
      + '<div class="kpi-label">Classe '+cls+' · '+titulo+'</div><div class="kpi-delta up" style="color:var(--text-soft)">'+Math.round(valCls[cls]/total*100)+'% do valor</div></div>';
  }
  return ''
  + '<div class="page-head"><div><h2>Curva ABC de materiais</h2><p>Priorize atenção e negociação pelos itens que concentram o valor em estoque</p></div>'
  +   '<div class="toolbar"><button class="btn btn-outline btn-sm">'+svg(I.down,16)+' Exportar</button></div></div>'
  + '<div class="grid cols-3" style="margin-bottom:16px">'
  +   abcCard('A','alta prioridade','g') + abcCard('B','média','y') + abcCard('C','baixa','b')
  + '</div>'
  + '<div class="card"><div class="table-wrap"><table class="tbl tbl-cards"><thead><tr>'
  +   '<th>Material</th><th>Categoria</th><th>Valor em estoque</th><th>% do total</th><th>% acumulado</th><th>Classe</th>'
  +   '</tr></thead><tbody>'+rows+'</tbody></table></div></div>'
  + '<p class="help" style="margin-top:14px">💡 Classe A ≈ 80% do valor (controle rígido), B ≈ próximos 15%, C ≈ últimos 5%. Valores ilustrativos.</p>';
}

/* ============================================================
   VIEW: Dashboard
   ============================================================ */
function viewDashboard(){
  var repoCount = GM.materiais.filter(function(m){ var s=statusEstoque(m); return s.cls==='b-rep'||s.cls==='b-danger'; }).length;
  var zeroCount = GM.materiais.filter(function(m){ return disp(m)<=0; }).length;

  var kpis = [
    { ic:I.box,   c:'g', val:GM.materiais.length, label:'Materiais cadastrados', d:'up', dv:'+4 no mês', go:'estoque' },
    { ic:I.check, c:'g', val:GM.materiais.length-zeroCount, label:'Materiais disponíveis', go:'estoque' },
    { ic:I.alert, c:'y', val:repoCount, label:'Abaixo do ponto de reposição', d:'down', dv:'atenção', go:'estoque' },
    { ic:I.alert, c:'r', val:zeroCount, label:'Estoque zerado', go:'estoque' },
    { ic:I.inbox, c:'b', val:7, label:'Solicitações pendentes', go:'solicitacoes' },
    { ic:I.cart,  c:'y', val:3, label:'Compras aguardando aprovação', go:'compras' },
    { ic:I.truck, c:'b', val:5, label:'Pedidos em andamento', go:'compras' },
    { ic:I.money, c:'g', val:'R$ 44 mil', label:'Compras no mês', go:'relatorios' },
  ];

  var arrow = '<span class="go">'+svg('<path d="M5 12h14M13 6l6 6-6 6"/>',16)+'</span>';
  var kpiHtml = kpis.map(function(k){
    var delta = k.d ? '<div class="kpi-delta '+k.d+'">'+(k.d==='up'?'▲':'▼')+' '+k.dv+'</div>' : '';
    return '<a class="kpi clickable" href="#/'+k.go+'">'+arrow+'<div class="kpi-ic '+k.c+'">'+svg(k.ic,20)+'</div><div class="kpi-val">'+k.val+'</div><div class="kpi-label">'+k.label+'</div>'+delta+'</a>';
  }).join('');

  var atos = GM.atividades.map(function(a){
    var ic = {in:I.down, ap:I.check, sol:I.inbox, out:I.cart, al:I.alert, edit:I.edit}[a.ic] || I.edit;
    return '<div class="act-item"><div class="ai-ic">'+svg(ic,16)+'</div><div class="ai-body"><b>'+a.t+'</b> <span>'+a.d+'</span></div><div class="ai-time">'+a.time+'</div></div>';
  }).join('');

  setTimeout(initDashCharts, 30);

  return ''
  + '<div class="page-head"><div><h2>Visão geral</h2><p>Indicadores operacionais atualizados · dezembro/2026</p></div>'
  +   '<div class="toolbar"><button class="btn btn-outline btn-sm">'+svg(I.filter,16)+' Período: Este mês</button>'
  +   '<a class="btn btn-primary btn-sm" href="#/nova-sol">'+svg(I.plus,16)+' Nova solicitação</a></div></div>'

  + '<div class="alert-banner">'+svg(I.alert,18)+'<div><b>2 materiais</b> precisam de reposição e <b>1</b> está zerado. Confira o módulo de Estoque.</div></div>'

  + '<div class="grid cols-4" style="margin-bottom:16px">'+kpiHtml+'</div>'

  + '<div class="grid cols-3" style="margin-bottom:16px">'
  +   '<div class="card span-2"><div class="card-head"><h3>Compras por mês (R$ mil)</h3><span class="hint">Últimos 6 meses</span></div><div class="card-pad"><div class="chart-box"><canvas id="chCompras"></canvas></div></div></div>'
  +   '<div class="card"><div class="card-head"><h3>Gastos por categoria</h3></div><div class="card-pad"><div class="chart-box"><canvas id="chGastos"></canvas></div></div></div>'
  + '</div>'

  + '<div class="grid cols-3">'
  +   '<div class="card span-2"><div class="card-head"><h3>Evolução do estoque (entrada × saída)</h3><span class="hint">em milhares de un.</span></div><div class="card-pad"><div class="chart-box sm"><canvas id="chConsumo"></canvas></div></div></div>'
  +   '<div class="card"><div class="card-head"><h3>Últimas movimentações</h3></div><div class="card-pad act-list">'+atos+'</div></div>'
  + '</div>';
}

function cssVar(n){ return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
function initDashCharts(){
  if (!window.Chart) return;
  var grid = cssVar('--border'), txt = cssVar('--text-mute');
  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.color = txt;

  var c1 = document.getElementById('chCompras');
  if (c1) _charts.push(new Chart(c1, { type:'bar',
    data:{ labels:GM.charts.comprasMes.labels, datasets:[{ data:GM.charts.comprasMes.valores, backgroundColor:'#76B82A', borderRadius:7, maxBarThickness:42 }] },
    options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}},
      scales:{ y:{ grid:{color:grid}, border:{display:false} }, x:{ grid:{display:false}, border:{display:false} } } } }));

  var c2 = document.getElementById('chGastos');
  if (c2) _charts.push(new Chart(c2, { type:'doughnut',
    data:{ labels:GM.charts.gastosCat.labels, datasets:[{ data:GM.charts.gastosCat.valores,
      backgroundColor:['#76B82A','#FFCC00','#2f7fd1','#E30613','#8a5cf6','#14b8a6'], borderWidth:0 }] },
    options:{ responsive:true, maintainAspectRatio:false, cutout:'62%', plugins:{ legend:{ position:'right', labels:{ boxWidth:12, boxHeight:12, padding:12, font:{size:12} } } } } }));

  var c3 = document.getElementById('chConsumo');
  if (c3) _charts.push(new Chart(c3, { type:'line',
    data:{ labels:GM.charts.consumo.labels, datasets:[
      { label:'Entrada', data:GM.charts.consumo.entrada, borderColor:'#76B82A', backgroundColor:'rgba(118,184,42,.12)', fill:true, tension:.38, borderWidth:2.5, pointRadius:0 },
      { label:'Saída',   data:GM.charts.consumo.saida,   borderColor:'#E30613', backgroundColor:'transparent', fill:false, tension:.38, borderWidth:2.5, pointRadius:0, borderDash:[5,4] } ] },
    options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ position:'top', align:'end', labels:{boxWidth:12, padding:14} } },
      scales:{ y:{ grid:{color:grid}, border:{display:false} }, x:{ grid:{display:false}, border:{display:false} } } } }));
}

/* ============================================================
   VIEW: Estoque
   ============================================================ */
function viewEstoque(){
  var rows = GM.materiais.map(function(m){
    var st = statusEstoque(m), d = disp(m), pct = Math.min(100, Math.round(d / m.max * 100));
    return '<tr class="clickable" onclick="abrirMaterial(\''+m.cod+'\')">'
      + '<td><div class="mat-cell"><div class="mat-thumb">'+svg(I.box,16)+'</div><div><div class="cell-strong">'+m.nome+'</div><div class="cell-mute" style="font-size:12px">'+m.cod+' · '+m.cat+'</div></div></div></td>'
      + '<td data-label="Setor"><span class="badge b-neutral plain">'+m.setor+'</span></td>'
      + '<td data-label="Físico" class="cell-mono">'+nf(m.fisico)+' <span class="cell-mute">'+m.un+'</span></td>'
      + '<td data-label="Reservado" class="cell-mono cell-mute hide-phone">'+nf(m.reserv)+'</td>'
      + '<td data-label="Disponível" class="cell-mono cell-strong">'+nf(d)+'</td>'
      + '<td data-label="Cobertura" class="hide-phone">'+coberturaBadge(m)+'</td>'
      + '<td data-label="Nível" class="hide-phone"><div class="stockbar"><i style="width:'+pct+'%;background:'+barColor(st.cls)+'"></i></div></td>'
      + '<td data-label="Status"><span class="badge '+st.cls+'">'+st.txt+'</span></td>'
      + '<td data-label=""><button class="btn btn-ghost btn-icon btn-sm" title="Ver ficha">'+svg(I.eye,16)+'</button></td>'
      + '</tr>';
  }).join('');

  return ''
  + '<div class="page-head"><div><h2>Controle de estoque</h2><p>'+GM.materiais.length+' materiais cadastrados · Plotter e Impressão</p></div>'
  +   '<div class="toolbar"><button class="btn btn-outline btn-sm">'+svg(I.down,16)+' Exportar</button>'
  +   '<button class="btn btn-primary btn-sm">'+svg(I.plus,16)+' Novo material</button></div></div>'

  + '<div class="card" style="margin-bottom:16px"><div class="card-pad" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">'
  +   '<div class="search-box" style="flex:1;min-width:220px"><span class="ic">'+svg(I.dash?'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>':'',17)+'</span><input type="text" placeholder="Buscar por nome ou código…" style="width:100%"/></div>'
  +   '<button class="btn btn-outline btn-sm">Setor: Todos</button>'
  +   '<button class="btn btn-outline btn-sm">Categoria: Todas</button>'
  +   '<button class="btn btn-outline btn-sm">Status: Todos</button>'
  + '</div></div>'

  + '<div class="card"><div class="table-wrap"><table class="tbl tbl-cards"><thead><tr>'
  +   '<th>Material</th><th>Setor</th><th>Físico</th><th>Reservado</th><th>Disponível</th><th>Cobertura</th><th>Nível</th><th>Status</th><th></th>'
  +   '</tr></thead><tbody>'+rows+'</tbody></table></div>'
  +   '<div class="pager"><span>Mostrando 1–'+GM.materiais.length+' de '+GM.materiais.length+' materiais</span>'
  +     '<div class="pages"><button>‹</button><button class="active">1</button><button>2</button><button>3</button><button>›</button></div></div>'
  + '</div>';
}

/* ============================================================
   VIEW: Solicitações
   ============================================================ */
function viewSolicitacoes(){
  var rows = GM.solicitacoes.map(function(s){
    return '<tr class="clickable" onclick="abrirSolicitacao(\''+s.id+'\')">'
      + '<td><div class="cell-strong">'+s.itens+'</div><div class="cell-mute" style="font-size:12px">'+s.id+' · '+s.qtd+'</div></td>'
      + '<td data-label="Setor"><span class="badge b-neutral plain">'+s.setor+'</span></td>'
      + '<td data-label="Solicitante">'+s.solic+'</td>'
      + '<td data-label="Prioridade">'+priBadge(s.pri)+'</td>'
      + '<td data-label="Data" class="cell-mute">'+s.data+'</td>'
      + '<td data-label="Status">'+statusBadge(s.status)+'</td>'
      + '<td data-label=""><button class="btn btn-ghost btn-icon btn-sm">'+svg(I.eye,16)+'</button></td>'
      + '</tr>';
  }).join('');

  return ''
  + '<div class="page-head"><div><h2>Solicitações de materiais</h2><p>Acompanhe o andamento de cada pedido interno</p></div>'
  +   '<div class="toolbar"><a class="btn btn-primary btn-sm" href="#/nova-sol">'+svg(I.plus,16)+' Nova solicitação</a></div></div>'

  + '<div class="grid cols-4" style="margin-bottom:16px">'
  +   '<div class="kpi"><div class="kpi-val">7</div><div class="kpi-label">Aguardando validação</div></div>'
  +   '<div class="kpi"><div class="kpi-val">3</div><div class="kpi-label">Em cotação</div></div>'
  +   '<div class="kpi"><div class="kpi-val">5</div><div class="kpi-label">Em andamento</div></div>'
  +   '<div class="kpi"><div class="kpi-val">2</div><div class="kpi-label">Urgentes</div></div>'
  + '</div>'

  + '<div class="card"><div class="table-wrap"><table class="tbl tbl-cards"><thead><tr>'
  +   '<th>Itens</th><th>Setor</th><th>Solicitante</th><th>Prioridade</th><th>Data</th><th>Status</th><th></th>'
  +   '</tr></thead><tbody>'+rows+'</tbody></table></div>'
  +   '<div class="pager"><span>Mostrando 1–'+GM.solicitacoes.length+' de 23 solicitações</span>'
  +     '<div class="pages"><button>‹</button><button class="active">1</button><button>2</button><button>3</button><button>4</button><button>›</button></div></div>'
  + '</div>';
}

/* ============================================================
   VIEW: Nova solicitação (formulário)
   ============================================================ */
function viewNovaSolicitacao(){
  var opts = GM.materiais.map(function(m){ return '<option>'+m.nome+' ('+m.cod+')</option>'; }).join('');
  return ''
  + '<div class="page-head"><div><h2>Nova solicitação de material</h2><p>Preencha os dados abaixo · Nº será gerado automaticamente</p></div>'
  +   '<a class="btn btn-ghost btn-sm" href="#/solicitacoes">← Voltar</a></div>'

  + '<div class="grid cols-3">'
  + '<div class="card span-2"><div class="card-head"><h3>Dados da solicitação</h3></div><div class="card-pad">'
  +   '<div class="form-grid">'
  +     '<div class="field"><label>Setor solicitante</label><select class="input sel"><option>Plotter</option><option>Impressão</option><option>Acabamento</option></select></div>'
  +     '<div class="field"><label>Solicitante</label><input class="input" value="Tiago Castro" readonly></div>'
  +     '<div class="field full"><label>Material</label><select class="input sel">'+opts+'</select></div>'
  +     '<div class="field"><label>Quantidade</label><input class="input" type="number" placeholder="0"></div>'
  +     '<div class="field"><label>Unidade</label><select class="input sel"><option>Folha</option><option>kg</option><option>m²</option><option>un</option><option>L</option></select></div>'
  +     '<div class="field"><label>Prioridade</label><select class="input sel"><option>Normal</option><option>Atenção</option><option>Urgente</option></select></div>'
  +     '<div class="field"><label>Necessário até</label><input class="input" type="date"></div>'
  +     '<div class="field full"><label>Justificativa</label><textarea class="input" placeholder="Descreva a necessidade…"></textarea></div>'
  +   '</div>'
  +   '<div style="display:flex;gap:10px;margin-top:8px"><button class="btn btn-primary">'+svg(I.check,16)+' Enviar solicitação</button><button class="btn btn-outline">+ Adicionar outro item</button></div>'
  + '</div></div>'

  + '<div class="card"><div class="card-head"><h3>Fluxo do pedido</h3></div><div class="card-pad">'
  +   '<div class="act-list">'
  +     fluxoStep('Aguardando validação','O gerente analisa a necessidade',true)
  +     + fluxoStep('Cotação / Aprovação','Comprador cota e gestor aprova',false)
  +     + fluxoStep('Pedido ao fornecedor','Compra autorizada e emitida',false)
  +     + fluxoStep('Recebimento','Conferência e entrada em estoque',false)
  +   '</div>'
  +   '<p class="help" style="margin-top:14px">💡 No sistema final, o solicitante acompanha cada etapa em tempo real e recebe notificações.</p>'
  + '</div></div>'
  + '</div>';
}
function fluxoStep(t,d,active){
  var ic = active ? '<div class="ai-ic" style="background:var(--brand-050);color:var(--brand-700)">'+svg(I.inbox,16)+'</div>'
                  : '<div class="ai-ic">'+svg(I.check,16)+'</div>';
  return '<div class="act-item">'+ic+'<div class="ai-body"><b>'+t+'</b><br><span>'+d+'</span></div></div>';
}

/* ============================================================
   VIEW: Central de Compras (kanban)
   ============================================================ */
function viewCompras(){
  var cols = Object.keys(GM.compras).map(function(col){
    var cards = GM.compras[col].map(function(c){
      var pcls = c.pri==='urg'?' pri-urg':(c.pri==='at'?' pri-at':'');
      var pri = c.pri==='urg'?'<span class="badge b-danger">Urgente</span>':(c.pri==='at'?'<span class="badge b-warn">Atenção</span>':'<span class="badge b-neutral plain">Normal</span>');
      var args = [c.id,c.t,c.m,c.v,c.q,col].map(function(x){ return "'"+String(x).replace(/'/g,"\\'")+"'"; }).join(',');
      return '<div class="kan-card clickable'+pcls+'" onclick="abrirCompra('+args+')"><div class="kc-top"><span class="kc-id">'+c.id+'</span>'+pri+'</div>'
        + '<div class="kc-title">'+c.t+'</div><div class="cell-mute" style="font-size:12px">'+c.q+'</div>'
        + '<div class="kc-meta"><span>'+c.m+'</span><b>'+c.v+'</b></div></div>';
    }).join('');
    return '<div class="kan-col"><h4>'+col+'<span class="count">'+GM.compras[col].length+'</span></h4>'+cards+'</div>';
  }).join('');

  return ''
  + '<div class="page-head"><div><h2>Central de compras</h2><p>Solicitação → Validação → Cotação → Aprovação → Pedido → Recebimento</p></div>'
  +   '<div class="toolbar"><button class="btn btn-outline btn-sm">'+svg(I.filter,16)+' Filtrar</button>'
  +   '<button class="btn btn-primary btn-sm">'+svg(I.plus,16)+' Nova cotação</button></div></div>'
  + '<div class="kanban">'+cols+'</div>'

  + '<div class="card" style="margin-top:18px"><div class="card-head"><h3>Comparativo de cotação · Chapa CTP Térmica (SOL-0480)</h3></div>'
  + '<div class="table-wrap"><table class="tbl"><thead><tr><th>Fornecedor</th><th>Valor unit.</th><th>Frete</th><th>Prazo</th><th>Pagamento</th><th>Total</th><th></th></tr></thead><tbody>'
  +   '<tr style="background:var(--brand-050)"><td class="cell-strong">Kodak Brasileira '+svg(I.check,14)+'</td><td class="cell-mono">R$ 18,40</td><td class="cell-mono">R$ 120</td><td>6 dias</td><td>28 dias</td><td class="cell-mono cell-strong">R$ 3.800</td><td><span class="badge b-ok">Melhor</span></td></tr>'
  +   '<tr><td class="cell-strong">Agfa Graphics</td><td class="cell-mono">R$ 19,10</td><td class="cell-mono">R$ 90</td><td>8 dias</td><td>30 dias</td><td class="cell-mono">R$ 3.910</td><td></td></tr>'
  +   '<tr><td class="cell-strong">Fujifilm</td><td class="cell-mono">R$ 20,00</td><td class="cell-mono">Grátis</td><td>10 dias</td><td>À vista</td><td class="cell-mono">R$ 4.000</td><td></td></tr>'
  + '</tbody></table></div></div>';
}

/* ============================================================
   VIEW: Recebimento
   ============================================================ */
function viewRecebimento(){
  return ''
  + '<div class="page-head"><div><h2>Recebimento de materiais</h2><p>Conferência de pedidos e entrada automática no estoque</p></div>'
  +   '<div class="toolbar"><button class="btn btn-primary btn-sm">'+svg(I.plus,16)+' Registrar recebimento</button></div></div>'

  + '<div class="card"><div class="table-wrap"><table class="tbl tbl-cards"><thead><tr>'
  +   '<th>Material</th><th>Pedido</th><th>Fornecedor</th><th>Solicitado</th><th>Recebido</th><th>Situação</th><th>Data</th><th></th></tr></thead><tbody>'
  +   GM.recebimentos.map(recebRow).join('')
  +   '</tbody></table></div></div>'

  + '<p class="help" style="margin-top:14px">💡 Recebimentos parciais mantêm o pedido aberto até a conclusão ou o cancelamento formal do saldo. Divergências ficam registradas na auditoria.</p>';
}
function recebRow(r){
  return '<tr class="clickable" onclick="abrirRecebimento(\''+r.pc+'\')">'
    + '<td><div class="cell-strong">'+r.mat+'</div><div class="cell-mute" style="font-size:12px">'+r.pc+'</div></td>'
    + '<td data-label="Pedido" class="cell-mono hide-phone">'+r.pc+'</td><td data-label="Fornecedor">'+r.forn+'</td>'
    + '<td data-label="Solicitado" class="cell-mono hide-phone">'+r.sol+'</td><td data-label="Recebido" class="cell-mono">'+r.rec+'</td>'
    + '<td data-label="Situação"><span class="badge '+r.cls+'">'+r.sit+'</span></td>'
    + '<td data-label="Data" class="cell-mute">'+r.data+'</td>'
    + '<td data-label=""><button class="btn btn-ghost btn-icon btn-sm">'+svg(I.eye,16)+'</button></td></tr>';
}

/* ============================================================
   VIEW: Fornecedores
   ============================================================ */
function viewFornecedores(){
  var rows = GM.fornecedores.map(function(f){
    var sit = f.situ==='Ativo' ? '<span class="badge b-ok">Ativo</span>' : '<span class="badge b-zero">Inativo</span>';
    return '<tr class="clickable" onclick="abrirFornecedor(\''+f.cnpj+'\')"><td><div class="cell-strong">'+f.nome+'</div><div class="cell-mute" style="font-size:12px">'+f.cnpj+' · '+f.uf+'</div></td>'
      + '<td data-label="Categoria"><span class="badge b-neutral plain">'+f.cat+'</span></td><td data-label="Pagamento">'+f.cond+'</td><td data-label="Prazo médio" class="cell-mute hide-phone">'+f.prazo+'</td>'
      + '<td data-label="Compras" class="cell-mono cell-strong">'+f.compras+'</td><td data-label="Situação">'+sit+'</td>'
      + '<td data-label=""><button class="btn btn-ghost btn-icon btn-sm">'+svg(I.eye,16)+'</button> <button class="btn btn-ghost btn-icon btn-sm">'+svg(I.edit,16)+'</button></td></tr>';
  }).join('');
  return ''
  + '<div class="page-head"><div><h2>Fornecedores</h2><p>Cadastro, condições comerciais e histórico de compras</p></div>'
  +   '<div class="toolbar"><button class="btn btn-outline btn-sm">'+svg(I.down,16)+' Exportar</button><button class="btn btn-primary btn-sm">'+svg(I.plus,16)+' Novo fornecedor</button></div></div>'
  + '<div class="card"><div class="table-wrap"><table class="tbl tbl-cards"><thead><tr>'
  +   '<th>Fornecedor</th><th>Categoria</th><th>Pagamento</th><th>Prazo médio</th><th>Compras</th><th>Situação</th><th></th></tr></thead><tbody>'+rows+'</tbody></table></div></div>';
}

/* ============================================================
   VIEW: Relatórios
   ============================================================ */
var REPORTS = {
  posicao: { t:'Posição atual do estoque', d:'Saldo físico, reservado e disponível de todos os materiais',
    headers:['Código','Material','Setor','Físico','Reservado','Disponível','Status'],
    rows:function(){ return GM.materiais.map(function(m){ return [m.cod,m.nome,m.setor,m.fisico,m.reserv,disp(m),statusEstoque(m).txt]; }); } },
  movimentacoes: { t:'Histórico de movimentações', d:'Entradas, saídas, ajustes e reservas por período',
    headers:['Data','Usuário','Tipo','Material','Quantidade'],
    rows:function(){ return [
      ['24/12/2026','Rogério Dias','Entrada','Papel Couché 150g','+3.000 Folha'],
      ['24/12/2026','Marina Alves','Reserva','Tinta Offset Ciano','8 kg'],
      ['23/12/2026','Tiago Castro','Ajuste','Papel Offset 90g','+120 Folha'],
      ['22/12/2026','Rogério Dias','Saída','Chapa CTP Térmica','-40 un'],
      ['20/12/2026','Carla Ferreira','Saída','Lona Fosca 440g','-30 m²'] ]; } },
  reposicao: { t:'Abaixo do ponto de reposição', d:'Materiais que precisam de compra',
    headers:['Código','Material','Disponível','Ponto de reposição','Status'],
    rows:function(){ return GM.materiais.filter(function(m){ return disp(m)<=m.rep; }).map(function(m){ return [m.cod,m.nome,disp(m),m.rep,statusEstoque(m).txt]; }); } },
  consumo: { t:'Consumo por período', d:'Entrada × saída mensal (milhares de un.)',
    headers:['Mês','Entrada','Saída','Saldo'],
    rows:function(){ return GM.charts.consumo.labels.map(function(l,i){ var e=GM.charts.consumo.entrada[i],s=GM.charts.consumo.saida[i]; return [l,e,s,e-s]; }); } },
  compras: { t:'Compras realizadas', d:'Pedidos, valores e fornecedores',
    headers:['Pedido','Material','Fornecedor','Quantidade','Valor','Data'],
    rows:function(){ return [
      ['PC-0198','Papel Couché 150g','Suzano S.A.','5.000 fl','R$ 9.450','24/12/2026'],
      ['PC-0195','Tinta Offset Ciano','Flint Group','60 kg','R$ 5.280','22/12/2026'],
      ['PC-0194','Chapa CTP Térmica','Kodak','200 un','R$ 3.800','20/12/2026'],
      ['PC-0201','Tinta Solvente Magenta','Roland DG','10 L','R$ 2.140','em pedido'],
      ['PC-0199','Lâmina de Corte','Summa','10 un','R$ 680','em pedido'] ]; } },
  comprasForn: { t:'Compras por fornecedor', d:'Volume por parceiro',
    headers:['Fornecedor','Categoria','UF','Pedidos no histórico','Situação'],
    rows:function(){ return GM.fornecedores.map(function(f){ return [f.nome,f.cat,f.uf,f.compras,f.situ]; }); } },
  solSetor: { t:'Solicitações por setor', d:'Demanda interna por área',
    headers:['Setor','Solicitações','Urgentes'],
    rows:function(){ var m={},u={}; GM.solicitacoes.forEach(function(s){ m[s.setor]=(m[s.setor]||0)+1; if(s.pri==='Urgente')u[s.setor]=(u[s.setor]||0)+1; });
      return Object.keys(m).map(function(k){ return [k,m[k],u[k]||0]; }); } },
  atrasadas: { t:'Compras atrasadas', d:'Pedidos com entrega fora do prazo',
    headers:['Pedido','Fornecedor','Material','Prazo previsto','Atraso'],
    rows:function(){ return [
      ['PC-0190','Avery Dennison','Vinil Adesivo','16/12/2026','8 dias'],
      ['PC-0188','Ritrama do Brasil','Lona Fosca 440g','19/12/2026','5 dias'] ]; } },
  semMov: { t:'Materiais sem movimentação', d:'Itens parados em estoque',
    headers:['Código','Material','Última saída','Dias parado'],
    rows:function(){ return [
      ['MAT-0120','Fita Hot Stamping Ouro','18/10/2026','67 dias'],
      ['MAT-0105','Lâmina de Corte Plotter','02/11/2026','52 dias'] ]; } },
  inventario: { t:'Inventário e divergências', d:'Comparativo físico × sistema',
    headers:['Código','Material','Sistema','Contado','Divergência'],
    rows:function(){ return [
      ['MAT-0031','Lona Fosca 440g',95,93,'-2 m²'],
      ['MAT-0092','Tinta Solvente Magenta',6,6,'0'],
      ['MAT-0058','Chapa CTP Térmica',210,208,'-2 un'] ]; } },
  gastos: { t:'Gastos por categoria', d:'Distribuição do investimento',
    headers:['Categoria','Participação','Valor estimado'],
    rows:function(){ return GM.charts.gastosCat.labels.map(function(l,i){ var p=GM.charts.gastosCat.valores[i]; return [l,p+'%','R$ '+nf(Math.round(p/100*44000))]; }); } },
  solPend: { t:'Solicitações pendentes', d:'Fila de validação e cotação',
    headers:['Nº','Itens','Setor','Prioridade','Status'],
    rows:function(){ return GM.solicitacoes.filter(function(s){ return ['Aguardando validação','Em análise','Em cotação','Aguardando compra'].indexOf(s.status)>=0; }).map(function(s){ return [s.id,s.itens,s.setor,s.pri,s.status]; }); } },
};

function viewRelatorios(){
  var cards = Object.keys(REPORTS).map(function(k){
    var r = REPORTS[k];
    return '<div class="card"><div class="card-pad rep-card"><div class="ri">'+svg(I.report,20)+'</div><div style="flex:1"><b>'+r.t+'</b><p>'+r.d+'</p>'
      + '<div class="acts"><button class="btn btn-outline btn-sm" onclick="gerarPDF(\''+k+'\')">'+svg(I.print,15)+' PDF</button>'
      + '<button class="btn btn-outline btn-sm" onclick="gerarExcel(\''+k+'\')">'+svg(I.down,15)+' Excel</button></div></div></div></div>';
  }).join('');
  return ''
  + '<div class="page-head"><div><h2>Relatórios e indicadores</h2><p>Clique em PDF ou Excel para baixar · dados ilustrativos (preview)</p></div>'
  +   '<div class="toolbar"><button class="btn btn-outline btn-sm">'+svg(I.filter,16)+' Período: Dezembro/2026</button></div></div>'
  + '<div class="grid cols-3">'+cards+'</div>';
}

/* ---- Geradores de arquivo (client-side) ---- */
function gerarPDF(key){
  var r = REPORTS[key]; if (!r) return;
  if (!window.jspdf || !window.jspdf.jsPDF) { alert('Gerador de PDF ainda carregando, tente de novo.'); return; }
  var doc = new window.jspdf.jsPDF({ orientation: r.headers.length > 6 ? 'landscape' : 'portrait', unit:'mm' });
  var W = doc.internal.pageSize.getWidth();
  doc.setFillColor(22,26,31); doc.rect(0,0,W,20,'F');
  // marca
  doc.setFillColor(118,184,42); doc.circle(15,10,3,'F');
  doc.setFillColor(255,204,0); doc.circle(19,8.5,2,'F');
  doc.setFillColor(227,6,19); doc.circle(18.5,12,1.6,'F');
  doc.setTextColor(255,255,255); doc.setFont('helvetica','bold'); doc.setFontSize(13); doc.text('GRÁFICA MODELO', 25, 11);
  doc.setFont('helvetica','normal'); doc.setFontSize(8); doc.setTextColor(190,195,200); doc.text('Sistema de Gestão · Relatório', 25, 15.5);
  doc.setTextColor(28,36,48); doc.setFont('helvetica','bold'); doc.setFontSize(15); doc.text(r.t, 14, 32);
  doc.setFont('helvetica','normal'); doc.setFontSize(9); doc.setTextColor(120,128,138);
  doc.text('Emitido em 24/12/2026 · Teófilo Otoni/MG · dados ilustrativos (preview)', 14, 38);
  doc.autoTable({
    startY: 43, head:[r.headers], body: r.rows().map(function(row){ return row.map(String); }),
    styles:{ fontSize:8, cellPadding:2.5 }, headStyles:{ fillColor:[118,184,42], textColor:255, fontStyle:'bold' },
    alternateRowStyles:{ fillColor:[245,247,249] }, margin:{ left:14, right:14 }
  });
  var y = doc.lastAutoTable.finalY || 43;
  doc.setFontSize(8); doc.setTextColor(150,155,162);
  doc.text('Gráfica Modelo LTDA — relatório gerado pelo sistema de gestão (preview).', 14, Math.min(y+10, doc.internal.pageSize.getHeight()-8));
  doc.save('grafica-modelo_' + key + '.pdf');
}

function gerarExcel(key){
  var r = REPORTS[key]; if (!r) return;
  if (!window.XLSX) { alert('Gerador de Excel ainda carregando, tente de novo.'); return; }
  var aoa = [[r.t], ['Gráfica Modelo · emitido em 24/12/2026 · dados ilustrativos'], [], r.headers].concat(r.rows());
  var ws = XLSX.utils.aoa_to_sheet(aoa);
  ws['!cols'] = r.headers.map(function(h){ return { wch: Math.max(12, h.length + 4) }; });
  var wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Relatório');
  XLSX.writeFile(wb, 'grafica-modelo_' + key + '.xlsx');
}

/* ============================================================
   VIEW: Etiquetas de prateleira / QR Code
   ============================================================ */
function etqUrl(cod){ return location.origin + location.pathname + '#/estoque?mat=' + encodeURIComponent(cod); }

function viewEtiquetas(){
  var cards = GM.materiais.map(function(m){
    return '<div class="etq-wrap">'
      + '<input type="checkbox" class="etq-check" data-cod="'+m.cod+'" checked onchange="toggleEtq(this)">'
      + '<div class="etq" id="etq-'+m.cod+'">'
      +   '<div class="etq-main">'
      +     '<div class="etq-brand">◖◗ <b>GRÁFICA MODELO</b></div>'
      +     '<div class="etq-name">'+m.nome+'</div>'
      +     '<div class="etq-code">'+m.cod+' · '+m.cat+'</div>'
      +     '<div class="etq-spec">Unidade: '+m.un+' · Local: '+m.loc+'</div>'
      +     '<div class="etq-vals"><div>Estoque mín.<b>'+nf(m.min)+'</b></div><div>Ponto rep.<b>'+nf(m.rep)+'</b></div><div>Estoque máx.<b>'+nf(m.max)+'</b></div></div>'
      +   '</div>'
      +   '<div class="etq-qr" data-qr="'+etqUrl(m.cod)+'"><span class="ld">QR…</span></div>'
      + '</div></div>';
  }).join('');

  return ''
  + '<div class="page-head"><div><h2>Etiquetas de prateleira / QR</h2><p>Selecione os materiais e gere um PDF pronto para impressão. Escanear o QR abre a ficha do material.</p></div>'
  +   '<div class="toolbar"><button class="btn btn-outline btn-sm" onclick="toggleAllEtq()">Marcar / desmarcar todas</button>'
  +   '<button class="btn btn-primary btn-sm" onclick="gerarEtiquetasPDF()">'+svg(I.print,16)+' Gerar etiquetas (PDF)</button></div></div>'
  + '<div class="card" style="margin-bottom:16px"><div class="card-pad" style="display:flex;gap:10px;align-items:center;color:var(--text-soft);font-size:13px">'
  +   svg(I.tag,18)+' Cada etiqueta traz nome, código, especificação, unidade, estoque mínimo, ponto de reposição, estoque máximo e QR Code. Impressão em 2 colunas (10 por folha A4).</div></div>'
  + '<div class="etq-grid">'+cards+'</div>';
}

function afterEtiquetas(){
  if (!window.QRCode) return;
  [].slice.call(document.querySelectorAll('.etq-qr[data-qr]')).forEach(function(el){
    window.QRCode.toDataURL(el.getAttribute('data-qr'), { margin:1, width:120 }).then(function(url){
      el.innerHTML = '<img src="'+url+'" alt="QR">';
    }).catch(function(){ el.innerHTML = '<span class="ld">erro</span>'; });
  });
}

function toggleEtq(cb){ var e = document.getElementById('etq-'+cb.getAttribute('data-cod')); if (e) e.classList.toggle('off', !cb.checked); }
function toggleAllEtq(){
  var cbs = [].slice.call(document.querySelectorAll('.etq-check'));
  var allOn = cbs.every(function(c){ return c.checked; });
  cbs.forEach(function(c){ c.checked = !allOn; toggleEtq(c); });
}

async function gerarEtiquetasPDF(){
  if (!window.jspdf || !window.QRCode) { alert('Gerador ainda carregando, tente de novo.'); return; }
  var cods = [].slice.call(document.querySelectorAll('.etq-check:checked')).map(function(c){ return c.getAttribute('data-cod'); });
  if (!cods.length) { alert('Selecione ao menos um material.'); return; }
  var mats = cods.map(function(c){ return GM.materiais.filter(function(m){ return m.cod===c; })[0]; }).filter(Boolean);
  // gera os QR (dataURL) em paralelo
  var qrs = await Promise.all(mats.map(function(m){ return window.QRCode.toDataURL(etqUrl(m.cod), { margin:0, width:220 }); }));

  var doc = new window.jspdf.jsPDF({ unit:'mm', format:'a4' });
  var LW = 90, LH = 54, startX = 13, startY = 12, gapX = 6, perPage = 10;
  mats.forEach(function(m, i){
    var idx = i % perPage;
    if (idx === 0 && i > 0) doc.addPage();
    var col = idx % 2, row = Math.floor(idx / 2);
    var x = startX + col * (LW + gapX), y = startY + row * LH;
    // moldura
    doc.setDrawColor(205,210,216); doc.setLineWidth(0.3); doc.roundedRect(x, y, LW, LH-6, 2.5, 2.5, 'S');
    // marca
    doc.setFillColor(118,184,42); doc.circle(x+6, y+7, 1.7, 'F');
    doc.setFillColor(255,204,0); doc.circle(x+8.6, y+6, 1.1, 'F');
    doc.setFillColor(227,6,19); doc.circle(x+8.2, y+8.3, 0.9, 'F');
    doc.setFont('helvetica','bold'); doc.setFontSize(6.5); doc.setTextColor(90,96,104);
    doc.text('GRÁFICA MODELO', x+12, y+7.5);
    // nome
    doc.setTextColor(28,36,48); doc.setFontSize(10);
    var nome = doc.splitTextToSize(m.nome, LW-34);
    doc.text(nome, x+6, y+14);
    var yy = y + 14 + nome.length * 4.4;
    // código + especificação
    doc.setFont('helvetica','normal'); doc.setFontSize(7.5); doc.setTextColor(100,108,118);
    doc.text(m.cod + '  ·  ' + m.cat, x+6, yy);
    doc.text('Unidade: ' + m.un + '   Local: ' + m.loc, x+6, yy+4.5);
    // valores
    doc.setDrawColor(230,233,238); doc.line(x+6, y+LH-18, x+6+52, y+LH-18);
    doc.setFontSize(6.5); doc.setTextColor(120,126,134);
    doc.text('ESTOQUE MÍN.', x+6, y+LH-14); doc.text('PONTO REP.', x+25, y+LH-14); doc.text('ESTOQUE MÁX.', x+43, y+LH-14);
    doc.setFont('helvetica','bold'); doc.setFontSize(9); doc.setTextColor(28,36,48);
    doc.text(nf(m.min), x+6, y+LH-9.5); doc.text(nf(m.rep), x+25, y+LH-9.5); doc.text(nf(m.max), x+43, y+LH-9.5);
    // QR
    doc.addImage(qrs[i], 'PNG', x+LW-26, y+ (LH-6-24)/2, 24, 24, undefined, 'FAST');
    doc.setFont('helvetica','normal'); doc.setFontSize(5.5); doc.setTextColor(140,146,154);
    doc.text('ficha do material', x+LW-26, y+LH-9, { maxWidth:24 });
  });
  doc.save('grafica-modelo_etiquetas.pdf');
}

/* ============================================================
   VIEW: Configurações
   ============================================================ */
var _cfgTab = 'visual';
function viewConfig(){
  var tabs = [['visual','Identidade visual'],['users','Usuários e acessos'],['oper','Operacional'],['seg','Segurança'],['audit','Auditoria'],['backup','Backup']];
  var seg = tabs.map(function(t){ return '<button class="'+(_cfgTab===t[0]?'active':'')+'" onclick="setCfg(\''+t[0]+'\')">'+t[1]+'</button>'; }).join('');
  return ''
  + '<div class="page-head"><div><h2>Configurações e administração</h2><p>Gerencie o sistema sem depender de alterações no código</p></div></div>'
  + '<div class="seg" style="margin-bottom:18px">'+seg+'</div>'
  + '<div id="cfgBody">'+cfgBody()+'</div>';
}
function setCfg(t){ _cfgTab=t; document.getElementById('cfgBody').innerHTML = cfgBody(); }
function toggleSwitch(el){ el.classList.toggle('on'); }

function cfgBody(){
  if (_cfgTab==='visual') return ''
    + '<div class="grid cols-2">'
    + '<div class="card"><div class="card-head"><h3>Logo e marca</h3></div><div class="card-pad">'
    +   '<div style="display:flex;gap:16px;align-items:center;margin-bottom:16px">'
    +     '<div style="width:88px;height:88px;border-radius:14px;background:var(--side-bg);display:flex;align-items:center;justify-content:center">'
    +       '<svg width="52" height="52" viewBox="0 0 100 100"><circle cx="34" cy="42" r="24" fill="#76B82A"/><circle cx="66" cy="34" r="17" fill="#FFCC00"/><circle cx="60" cy="66" r="14" fill="#E30613"/></svg></div>'
    +     '<div><b>Logo principal</b><p class="help">PNG, JPG, JPEG ou SVG · até 2 MB</p>'
    +       '<div style="display:flex;gap:8px;margin-top:10px"><button class="btn btn-outline btn-sm">Substituir</button><button class="btn btn-ghost btn-sm">Remover</button></div></div>'
    +   '</div>'
    +   '<div class="setting-row"><div class="sr-info"><b>Logo para documentos</b><span>Usada em pedidos, relatórios e etiquetas em PDF</span></div><button class="btn btn-outline btn-sm">Enviar</button></div>'
    +   '<div class="setting-row"><div class="sr-info"><b>Nome da empresa</b><span>Exibido no cabeçalho e nos documentos</span></div><input class="input" style="max-width:220px" value="Gráfica Modelo LTDA"></div>'
    + '</div></div>'
    + '<div class="card"><div class="card-head"><h3>Cores do sistema</h3></div><div class="card-pad">'
    +   colorRow('Cor primária','#76B82A') + colorRow('Destaque','#FFCC00') + colorRow('Alerta','#E30613')
    +   '<div class="setting-row"><div class="sr-info"><b>Tema padrão</b><span>Claro ou escuro ao entrar</span></div><div class="seg"><button class="active">Claro</button><button>Escuro</button></div></div>'
    +   '<p class="help" style="margin-top:12px">💡 As alterações de identidade refletem automaticamente em todo o sistema.</p>'
    + '</div></div></div>';

  if (_cfgTab==='users') return ''
    + '<div class="card"><div class="card-head"><h3>Usuários e perfis</h3><button class="btn btn-primary btn-sm">'+svg(I.plus,15)+' Novo usuário</button></div>'
    + '<div class="table-wrap"><table class="tbl"><thead><tr><th>Usuário</th><th>Setor</th><th>Perfil</th><th>Último acesso</th><th>Situação</th><th></th></tr></thead><tbody>'
    +   usrRow('Tiago Castro','tiago@graficamodelo.com','Diretoria','Superadmin','agora','b-ok','Ativo')
    +   usrRow('Fernanda Melo','fernanda@graficamodelo.com','Gerência','Gerente','há 1 h','b-ok','Ativo')
    +   usrRow('Rogério Dias','rogerio@graficamodelo.com','Impressão','Encarregado de Estoque','há 2 h','b-ok','Ativo')
    +   usrRow('Marina Alves','marina@graficamodelo.com','Compras','Comprador','ontem','b-ok','Ativo')
    +   usrRow('Carla Ferreira','carla@graficamodelo.com','Plotter','Solicitante','há 3 dias','b-zero','Inativo')
    + '</tbody></table></div></div>'
    + '<div class="card" style="margin-top:16px"><div class="card-head"><h3>Perfis e permissões</h3></div><div class="card-pad">'
    +   '<p class="help" style="margin-bottom:14px">Permissões por módulo e por ação (visualizar, cadastrar, editar, excluir, aprovar, administrar). É possível criar novos perfis.</p>'
    +   '<div style="display:flex;gap:8px;flex-wrap:wrap">'+['Superadmin','Administrador','Gerente','Encarregado de Estoque','Comprador','Solicitante'].map(function(p){return '<span class="badge b-neutral">'+p+'</span>';}).join('')+'<span class="badge b-info plain">+ Criar perfil</span></div>'
    + '</div></div>';

  if (_cfgTab==='oper') return ''
    + '<div class="grid cols-2">'
    + cfgListCard('Cadastros auxiliares', ['Setores (Plotter, Impressão…)','Categorias de materiais','Unidades de medida','Tipos de material','Prioridades','Status do fluxo'])
    + '<div class="card"><div class="card-head"><h3>Rotina semanal automatizada</h3></div><div class="card-pad">'
    +   '<div class="setting-row"><div class="sr-info"><b>Segunda e quinta — até 09h</b><span>Encarregados conferem saldos e enviam demandas</span></div><button class="switch on" onclick="toggleSwitch(this)"></button></div>'
    +   '<div class="setting-row"><div class="sr-info"><b>Segunda e quinta — até 11h</b><span>Gerente valida as demandas</span></div><button class="switch on" onclick="toggleSwitch(this)"></button></div>'
    +   '<div class="setting-row"><div class="sr-info"><b>Sexta — até 16h</b><span>Gerente revisa pendências</span></div><button class="switch on" onclick="toggleSwitch(this)"></button></div>'
    +   '<div class="setting-row"><div class="sr-info"><b>Diário</b><span>Conferência de materiais críticos</span></div><button class="switch on" onclick="toggleSwitch(this)"></button></div>'
    +   '<p class="help" style="margin-top:12px">Horários e dias são configuráveis. O sistema gera lembretes automáticos para os responsáveis.</p>'
    + '</div></div></div>'
    + '<div class="card" style="margin-top:16px"><div class="card-head"><h3>Alçadas de aprovação</h3><button class="btn btn-outline btn-sm">+ Nova regra</button></div>'
    + '<div class="table-wrap"><table class="tbl"><thead><tr><th>Faixa de valor</th><th>Aprovador</th><th>Aprovação adicional</th></tr></thead><tbody>'
    +   '<tr><td class="cell-strong">Até R$ 1.000</td><td>Encarregado de Estoque</td><td class="cell-mute">—</td></tr>'
    +   '<tr><td class="cell-strong">R$ 1.000 a R$ 5.000</td><td>Gerente</td><td class="cell-mute">—</td></tr>'
    +   '<tr><td class="cell-strong">Acima de R$ 5.000</td><td>Gerente</td><td>Diretoria</td></tr>'
    + '</tbody></table></div></div>';

  if (_cfgTab==='seg') return ''
    + '<div class="grid cols-2">'
    + '<div class="card"><div class="card-head"><h3>Política de segurança</h3></div><div class="card-pad">'
    +   switchRow('Autenticação com e-mail e senha','Supabase Auth',true)
    +   switchRow('Exigir senha forte','Mínimo 8 caracteres, letras e números',true)
    +   switchRow('Recuperação de senha por e-mail','Link seguro com expiração',true)
    +   switchRow('Bloqueio após tentativas','Protege contra força bruta',true)
    +   switchRow('Expiração de sessão','Encerra sessões inativas',false)
    + '</div></div>'
    + cfgListCard('Registros de segurança', ['Histórico de acessos','Registro de atividades','Tentativas de login','Alterações realizadas','Controle de sessões ativas'])
    + '</div>';

  if (_cfgTab==='audit') return ''
    + '<div class="card"><div class="card-head"><h3>Trilha de auditoria</h3><button class="btn btn-outline btn-sm">'+svg(I.down,15)+' Exportar</button></div>'
    + '<div class="table-wrap"><table class="tbl"><thead><tr><th>Data / hora</th><th>Usuário</th><th>Ação</th><th>Registro</th></tr></thead><tbody>'
    +   audRow('24/12 10:42','Rogério Dias','Entrada de estoque','Papel Couché 150g (+3.000)')
    +   audRow('24/12 09:58','Fernanda Melo','Aprovou compra','PC-0201 · R$ 2.140')
    +   audRow('24/12 09:15','Carla Ferreira','Criou solicitação','SOL-2026-0481')
    +   audRow('23/12 17:30','Tiago Castro','Editou material','MAT-0031 · ponto de reposição')
    +   audRow('23/12 16:12','Marina Alves','Cadastrou fornecedor','Ritrama do Brasil')
    + '</tbody></table></div><p class="help" style="padding:14px 18px">Toda criação, edição, exclusão, aprovação ou movimentação fica registrada com data, hora e identificação.</p></div>';

  // backup
  return ''
  + '<div class="grid cols-2">'
  + '<div class="card"><div class="card-head"><h3>Backup e manutenção</h3></div><div class="card-pad">'
  +   switchRow('Backup automático diário','Banco de dados PostgreSQL',true)
  +   '<div class="setting-row"><div class="sr-info"><b>Último backup</b><span>Hoje, 03:00 · concluído</span></div><span class="badge b-ok">OK</span></div>'
  +   '<div class="setting-row"><div class="sr-info"><b>Verificação de integridade</b><span>Semanal</span></div><button class="btn btn-outline btn-sm">Executar agora</button></div>'
  + '</div></div>'
  + '<div class="card"><div class="card-head"><h3>Informações do sistema</h3></div><div class="card-pad">'
  +   infoRow('Banco de dados','Supabase · PostgreSQL 16') + infoRow('Armazenamento','Supabase Storage')
  +   infoRow('Controle de acesso','Row Level Security (RLS)') + infoRow('Versão do preview','v0.1 — layout')
  + '</div></div></div>';
}
function colorRow(n,c){ return '<div class="setting-row"><div class="sr-info"><b>'+n+'</b><span>'+c+'</span></div><div style="width:40px;height:28px;border-radius:8px;border:1px solid var(--border);background:'+c+'"></div></div>'; }
function usrRow(n,e,s,p,ac,cls,st){ return '<tr><td><div class="mat-cell"><div class="avatar" style="width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,var(--brand),var(--brand-700));color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px">'+n.split(' ').map(function(x){return x[0];}).slice(0,2).join('')+'</div><div><div class="cell-strong">'+n+'</div><div class="cell-mute" style="font-size:12px">'+e+'</div></div></div></td><td>'+s+'</td><td><span class="badge b-neutral plain">'+p+'</span></td><td class="cell-mute">'+ac+'</td><td><span class="badge '+cls+'">'+st+'</span></td><td><button class="btn btn-ghost btn-icon btn-sm">'+svg(I.edit,16)+'</button></td></tr>'; }
function audRow(d,u,a,r){ return '<tr><td class="cell-mono cell-mute">'+d+'</td><td class="cell-strong">'+u+'</td><td>'+a+'</td><td class="cell-mute">'+r+'</td></tr>'; }
function switchRow(t,d,on){ return '<div class="setting-row"><div class="sr-info"><b>'+t+'</b><span>'+d+'</span></div><button class="switch'+(on?' on':'')+'" onclick="toggleSwitch(this)"></button></div>'; }
function infoRow(t,v){ return '<div class="setting-row"><div class="sr-info"><b>'+t+'</b></div><span class="cell-mute">'+v+'</span></div>'; }
function cfgListCard(title, items){ return '<div class="card"><div class="card-head"><h3>'+title+'</h3><button class="btn btn-ghost btn-icon btn-sm">'+svg(I.plus,16)+'</button></div><div class="card-pad">'+items.map(function(i){return '<div class="setting-row"><div class="sr-info"><b>'+i+'</b></div><button class="btn btn-ghost btn-icon btn-sm">'+svg(I.edit,15)+'</button></div>';}).join('')+'</div></div>'; }
