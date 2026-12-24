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
};
function svg(p, size){ return '<svg width="'+(size||18)+'" height="'+(size||18)+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">'+p+'</svg>'; }

/* ---------- Mapa de rotas ---------- */
var ROUTES = {
  dashboard:    { title:'Dashboard',           crumb:'Início',        render:viewDashboard },
  estoque:      { title:'Estoque',             crumb:'Operação',      render:viewEstoque },
  solicitacoes: { title:'Solicitações',        crumb:'Operação',      render:viewSolicitacoes },
  'nova-sol':   { title:'Nova solicitação',    crumb:'Solicitações',  render:viewNovaSolicitacao },
  compras:      { title:'Central de Compras',  crumb:'Operação',      render:viewCompras },
  recebimento:  { title:'Recebimento',         crumb:'Operação',      render:viewRecebimento },
  fornecedores: { title:'Fornecedores',        crumb:'Cadastros',     render:viewFornecedores },
  relatorios:   { title:'Relatórios',          crumb:'Gestão',        render:viewRelatorios },
  config:       { title:'Configurações',       crumb:'Sistema',       render:viewConfig },
};

var NAV = [
  { group:'Principal', items:[ {k:'dashboard', ic:I.dash, t:'Dashboard'} ] },
  { group:'Operação',  items:[
    {k:'estoque', ic:I.box, t:'Estoque'},
    {k:'solicitacoes', ic:I.inbox, t:'Solicitações', badge:3},
    {k:'compras', ic:I.cart, t:'Central de Compras'},
    {k:'recebimento', ic:I.truck, t:'Recebimento'},
  ]},
  { group:'Cadastros', items:[
    {k:'fornecedores', ic:I.users, t:'Fornecedores'},
    {k:'etiquetas', ic:I.tag, t:'Etiquetas / QR', soon:true},
  ]},
  { group:'Gestão',    items:[
    {k:'relatorios', ic:I.report, t:'Relatórios'},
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
    +   di('Fornecedor preferencial', m.forn) + di('Localização', 'Prateleira '+m.loc)
    + '</div>'
    + '<p class="help" style="margin-top:14px">Ponto de reposição = consumo médio × prazo de entrega + reserva de segurança.</p>'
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
  +   '<th>Material</th><th>Setor</th><th>Físico</th><th>Reservado</th><th>Disponível</th><th>Nível</th><th>Status</th><th></th>'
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
function viewRelatorios(){
  var reps = [
    ['Posição atual do estoque','Saldo físico, reservado e disponível de todos os materiais'],
    ['Histórico de movimentações','Entradas, saídas, ajustes e reservas por período'],
    ['Abaixo do ponto de reposição','Materiais que precisam de compra'],
    ['Consumo por período','Consumo por material, setor e categoria'],
    ['Compras realizadas','Pedidos, valores e fornecedores'],
    ['Compras por fornecedor','Volume e valor por parceiro'],
    ['Solicitações por setor','Demanda interna por área'],
    ['Compras atrasadas','Pedidos com entrega fora do prazo'],
    ['Materiais sem movimentação','Itens parados em estoque'],
    ['Inventário e divergências','Comparativo físico × sistema'],
    ['Gastos por categoria','Distribuição do investimento'],
    ['Solicitações pendentes','Fila de validação e cotação'],
  ];
  var cards = reps.map(function(r){
    return '<div class="card"><div class="card-pad rep-card"><div class="ri">'+svg(I.report,20)+'</div><div style="flex:1"><b>'+r[0]+'</b><p>'+r[1]+'</p>'
      + '<div class="acts"><button class="btn btn-outline btn-sm">'+svg(I.print,15)+' PDF</button><button class="btn btn-outline btn-sm">'+svg(I.down,15)+' Excel</button></div></div></div></div>';
  }).join('');
  return ''
  + '<div class="page-head"><div><h2>Relatórios e indicadores</h2><p>Filtros por período, setor, material, fornecedor e responsável</p></div>'
  +   '<div class="toolbar"><button class="btn btn-outline btn-sm">'+svg(I.filter,16)+' Período: Dezembro/2026</button></div></div>'
  + '<div class="grid cols-3">'+cards+'</div>';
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
