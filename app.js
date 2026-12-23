const P=[{id:'p05',n:'Gás P05',p:87,c:0,swap:1},{id:'p08',n:'Gás P08',p:95,c:0,swap:1},{id:'p08c',n:'Gás P08 completo',p:315,c:0,swap:0},{id:'p13',n:'Gás P13',p:134,c:105,swap:1},{id:'p13c',n:'Gás P13 completo',p:354,c:290,swap:0},{id:'p20',n:'Gás P20',p:220,c:0,swap:1},{id:'p20c',n:'Gás P20 completo',p:870,c:0,swap:0},{id:'p45',n:'Gás P45',p:460,c:380,swap:1},{id:'valal',n:'Válvula Aliança',p:55,c:0,swap:0},{id:'valimar',n:'Válvula Imar Gás',p:35,c:0,swap:0},{id:'mang',n:'Mangueira de gás',p:25,c:0,swap:0},{id:'brac',n:'Braçadeira',p:3,c:0,swap:0}];
const ACC=['valal','valimar','mang','brac'],isAcc=id=>ACC.includes(id);
const ST=['Novo pedido','Aguardando atendimento','Aguardando entregador','Em preparação','Saiu para entrega','Entregue','Cancelado'];
const PAY=['Pix','Dinheiro','Cartão na entrega'];
const KEY='savio_v1';let D;
function def(){return{phone:'5547984942485',prods:P.map(x=>({...x})),orders:[],couriers:[{id:1,n:'Entregador 1',tel:'',on:true},{id:2,n:'Entregador 2',tel:'',on:true}],exp:[],stock:Object.fromEntries(P.map(x=>[x.id,{f:20,e:10}])),moves:[],min:{},pt:{},cs:[],customers:[],seq:1}}
D=def();
let STAFF=false,ME=null,LOC={},MYC=null;
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dg=s=>String(s||'').replace(/\D/g,'');
const cl=s=>String(s||'').replace(/[<>"`]/g,'').trim();
const wn=t=>{t=dg(t);return t.length<=11?'55'+t:t};
let PF={},CF={},CL=[],OF={s:'',q:''},CQ='',SF='',MAP=null,MV=null,LF='vencendo',LQ=[],LQ_TXT='',LMSG_TXT='';
const mnOf=p=>(D.min&&D.min[p.id]!=null)?D.min[p.id]:5;
const $=id=>document.getElementById(id),v=id=>$(id).value.trim();
const R=n=>'R$ '+Number(n).toLocaleString('pt-BR',{minimumFractionDigits:2});
const day=t=>new Date(t).toDateString(),fd=t=>new Date(t).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'});
const prod=id=>D.prods.find(x=>x.id===id);
const LOGO='img/logo-app.png';
const BOT=(id)=>{const h=id==='p45'?84:id==='p13c'?72:68;return`<svg viewBox="0 0 60 84" width="${h*.6}" height="${h}"><rect x="10" y="24" width="40" height="56" rx="15" fill="currentColor"/><path d="M21 24V14a9 9 0 0 1 18 0v10" fill="none" stroke="currentColor" stroke-width="5"/>${id==='p13c'?'<rect x="20" y="2" width="20" height="6" rx="3" fill="var(--ac)"/>':''}<rect x="18" y="46" width="24" height="10" rx="5" fill="#fff" opacity=".85"/></svg>`};
const FORM=st=>`<div class="card">
<fieldset><legend>1 · Seus dados</legend>
<label for="fn">Nome</label><input id="fn" autocomplete="name" value="${E(PF.n)}">
<label for="ft">Telefone (WhatsApp)</label><input id="ft" inputmode="tel" autocomplete="tel" value="${E(PF.t)}"></fieldset>
<fieldset><legend>2 · Entrega</legend>
<label for="fa">Endereço de entrega</label><input id="fa" autocomplete="street-address" placeholder="Rua, número, bairro" value="${E(PF.a)}">
<label for="fr">Ponto de referência (opcional)</label><input id="fr" placeholder="Ex.: casa azul, perto da padaria" value="${E(PF.r)}">${st?`<label for="fo">Observações</label><input id="fo" value="${E(PF.o)}">`:''}</fieldset>
<fieldset><legend>3 · Pagamento</legend>
<label for="fp">Produto</label><select id="fp" onchange="updTot()">${D.prods.map(x=>`<option value="${x.id}">${x.n} — ${R(x.p)}</option>`).join('')}</select>
<label for="fq">Quantidade</label><input id="fq" type="number" min="1" max="20" value="1" onchange="updTot()" oninput="updTot()">
<label for="fy">Pagamento</label><select id="fy" onchange="updTot()">${PAY.map(x=>`<option>${x}</option>`).join('')}</select>
<div id="fcw" style="display:none"><label for="fc">Troco para (só dinheiro)</label><input id="fc" type="number" placeholder="R$"></div></fieldset>
<div class="ftot"><span>Total</span><span id="ftot">${R(prod(D.prods[0].id).p)}</span></div>
<button class="ac lg2" style="width:100%" onclick="pedir(${st})">${st?'Registrar pedido':'Confirmar pedido e enviar no WhatsApp'}</button><div id="msg"></div></div>`;
const SB_URL='https://lmfwizxzldhecxglalkf.supabase.co',SB_KEY='sb_publishable_CdDG_pajFwN938YqvvidPg_cyshVjtb';
let sb=null;try{sb=supabase.createClient(SB_URL,SB_KEY)}catch(e){}
const soft=()=>{const a=document.activeElement;if(a&&/INPUT|SELECT|TEXTAREA/.test(a.tagName))return;render()};
const mapO=r=>({id:r.id,name:r.name,phone:r.phone,addr:r.addr,pid:r.pid,qty:r.qty,total:+r.total,pay:r.pay,change:+r.troco,status:r.status,courier:r.courier,ts:Date.parse(r.ts),ref:r.ref,notes:r.notes,cid:r.customer_id});
async function loadPub(){const {data}=await sb.from('kv').select('value').eq('key','catalog').maybeSingle();if(data){D.prods=data.value.prods.map(p=>({...p,c:0}));D.phone=data.value.phone}}
function syncCat(){if(!STAFF)return;const ids=D.prods.map(x=>x.id);if(P.every(x=>ids.includes(x.id)))return;const pt=D.pt||{},m=P.map(x=>D.prods.find(y=>y.id===x.id)||{...x,c:+(pt[x.id]&&pt[x.id].c)||x.c});D.prods.forEach(y=>{if(!m.some(z=>z.id===y.id))m.push(y)});D.prods=m;D.prods.forEach(p=>{if(!D.stock[p.id])D.stock[p.id]={f:0,e:0}});save();toast('Novos produtos publicados no site')}
async function loadAll(){const [o,c,k,cu,cs]=await Promise.all([sb.from('orders').select('*').order('id'),sb.from('couriers').select('*').order('id'),STAFF?sb.from('kv').select('*').eq('key','private').maybeSingle():Promise.resolve({}),STAFF?sb.from('customers').select('*').order('name'):Promise.resolve({}),STAFF?sb.from('counter_sales').select('*').order('id'):Promise.resolve({})]);
 D.orders=(o.data||[]).map(mapO);D.couriers=(c.data||[]).map(r=>({id:r.id,n:r.n,tel:r.tel,on:r.on_duty,email:r.email}));LOC={};D.customers=cu.data||[];D.cs=(cs.data||[]).map(x=>({...x,ts:Date.parse(x.ts),price:+x.price,cost:+x.cost}));
 const pv=k.data&&k.data.value;if(pv){D.stock=pv.stock||{};D.moves=pv.moves||[];D.exp=pv.exp||[];D.min=pv.min||{};D.pt=pv.pt||{};D.notif=pv.notif||{};D.prods.forEach(p=>{if(pv.costs&&pv.costs[p.id]!=null)p.c=pv.costs[p.id];if(!D.stock[p.id])D.stock[p.id]={f:0,e:0}})}
 MYC=ME?(D.couriers.find(x=>String(x.email||'').toLowerCase()===String(ME.email||'').toLowerCase())||null):null;
 if(STAFF){const l=await sb.from('loc').select('*');LOC={};(l.data||[]).forEach(r=>LOC[r.courier_id]=r)}
 else if(MYC){const l=await sb.from('loc').select('*').eq('courier_id',MYC.id);LOC={};(l.data||[]).forEach(r=>LOC[r.courier_id]=r)}}
function save(){if(!STAFF)return;const prods=D.prods.map(({c,...p})=>p),costs=Object.fromEntries(D.prods.map(p=>[p.id,p.c])),er=r=>{if(r.error)toast('Erro ao salvar: '+r.error.message)};
 sb.from('kv').upsert({key:'catalog',value:{phone:D.phone,prods}}).then(er);
 sb.rpc('save_private',{p:{exp:D.exp,costs,min:D.min||{},pt:D.pt||{},notif:D.notif||{}}}).then(er)}
function out(){sb.auth.signOut().then(()=>location.reload())}
let rt=0;function sub(){if(rt)return;rt=1;const f=()=>loadAll().then(()=>{checkNew();soft()});setInterval(()=>{if(ME&&sb)f()},30000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&ME&&sb)f()});
 sb.channel('rt').on('postgres_changes',{event:'*',schema:'public',table:'orders'},f).on('postgres_changes',{event:'*',schema:'public',table:'loc'},f).on('postgres_changes',{event:'*',schema:'public',table:'couriers'},f).on('postgres_changes',{event:'*',schema:'public',table:'counter_sales'},f).subscribe()}
const loginForm=(t='Área da equipe')=>`<div class="card" style="max-width:380px;margin:30px auto"><h2 style="margin-top:0">${t}</h2><label>E-mail</label><input id="le" type="email"><label>Senha</label><input id="lp" type="password"><button onclick="doLogin()">Entrar</button></div>`;
async function doLogin(){const {data,error}=await sb.auth.signInWithPassword({email:v('le'),password:v('lp')});if(error){toast('E-mail ou senha incorretos');return}await afterAuth(data.session)}
async function afterAuth(se){ready=true;ME=se?se.user:null;STAFF=false;if(!ME){render();return}
 STAFF=(await sb.rpc('is_admin')).data===true;await loadAll();syncCat();checkNew();sub();render()}
async function addC(){if(!v('cn')||!v('ce')||D.couriers.length>=5){toast('Informe nome e e-mail (máximo 5 entregadores)');return}
 await sb.from('couriers').insert({n:v('cn'),tel:v('ct'),email:v('ce').toLowerCase()});await loadAll();render()}
async function delC(id){ask('Remover entregador?',async()=>{await sb.from('couriers').delete().eq('id',id);await loadAll();render()})}
async function pedir(st){if(st)OWN=Date.now();const n=cl(v('fn')),t=cl(v('ft')),a=cl(v('fa')),r=cl(v('fr')),q=+v('fq'),pay=v('fy'),ch=pay==='Dinheiro'?(+v('fc')||0):0;
 const warn=m=>{$('msg').innerHTML='<div class="warn">'+m+'</div>'};
 if(n.length<2||dg(t).length<10||a.length<6||q<1||q>20){warn('Preencha nome, telefone válido, endereço e quantidade (1 a 20).');return}
 if(!sb){warn('Sistema não configurado.');return}
 const x=prod(v('fp')),tot=x.p*q;
 if(ch>0&&ch<tot){warn('O valor do troco deve ser maior ou igual ao total ('+R(tot)+').');return}
 const w=st?null:window.open('about:blank','_blank');let id,error;
 if(st){const rr=await sb.from('orders').insert({name:n,phone:t,addr:a,ref:r||null,notes:cl(v('fo'))||null,customer_id:PF.id||null,pid:x.id,qty:q,total:tot,pay,troco:ch}).select('id').single();id=rr.data&&rr.data.id;error=rr.error}
 else{const rr=await sb.rpc('create_order',{p_name:n,p_phone:t,p_addr:a,p_pid:x.id,p_qty:q,p_pay:pay,p_change:ch,p_ref:r||null});id=rr.data;error=rr.error}
 if(error){if(w)w.close();warn('Não foi possível registrar o pedido. Tente de novo ou chame no WhatsApp.');return}
 if(w)w.location='https://wa.me/'+D.phone.replace(/\D/g,'')+'?text='+encodeURIComponent(`*Pedido #${id}*\nCliente: ${n}\nTel: ${t}\nEndereço: ${a}${r?'\nReferência: '+r:''}\n${q}x ${x.n}\nTotal: ${R(tot)}\nPagamento: ${pay}${ch?' (troco para '+R(ch)+')':''}`);
 if(st){PF={};await loadAll();render()}else $('msg').innerHTML=`<div class="warn" style="background:#e3f7ec;color:#0b5a2e">Pedido #${id} registrado! Total ${R(tot)}. Se o WhatsApp não abriu, chame (47) 98494-2485.</div>`}
async function putOrder(o,withPay){if(!sb)return;const body={status:o.status,courier:o.courier};if(withPay)body.pay=o.pay;
 let r=await sb.from('orders').update(body).eq('id',o.id);
 if(r.error&&withPay){r=await sb.from('orders').update({status:o.status,courier:o.courier}).eq('id',o.id);if(!r.error)toast('Entrega confirmada, mas não consegui salvar a forma de pagamento (permissão do banco). Avise o administrador.')}
 if(r.error)toast('Não foi possível atualizar o pedido: '+r.error.message);await loadAll();render()}
const locLine=c=>{const l=LOC[c.id];if(!l)return'<div class="mu">Localização: não compartilhada</div>';const m=Math.round((Date.now()-Date.parse(l.ts))/6e4);return`<div class="mu">${m<3?'🟢 ao vivo':'há '+m+' min'} · <a href="https://www.google.com/maps?q=${+l.lat},${+l.lng}" target="_blank" rel="noopener">ver no mapa</a></div>`};
let gpsId=null,lastW=0,WL=null,BG=null,BGID=null;
const NATIVE=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
async function wl(on){try{if(on&&'wakeLock' in navigator){WL=await navigator.wakeLock.request('screen')}else if(WL){await WL.release();WL=null}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!NATIVE&&document.visibilityState==='visible'&&gpsId!==null)wl(true)});
async function sendLoc(cid,lat,lng){if(Date.now()-lastW<15000)return;lastW=Date.now();
 const row={courier_id:cid,lat:lat,lng:lng,ts:new Date().toISOString()};
 try{let r=await sb.from('loc').upsert(row);if(r.error){await sb.auth.refreshSession();await sb.from('loc').upsert(row)}}catch(e){}}
function gps(cid){
 if(gpsId!==null){if(NATIVE){if(BG&&BGID)BG.removeWatcher({id:BGID});BGID=null}else{navigator.geolocation.clearWatch(gpsId);wl(false)}gpsId=null;render();return}
 if(!ME){toast('Entre com sua conta primeiro.');return}
 if(NATIVE){
  BG=BG||Capacitor.registerPlugin('BackgroundGeolocation');gpsId='nativo';
  BG.addWatcher({backgroundTitle:'Sávio Gás',backgroundMessage:'Compartilhando sua localização com a central.',requestPermissions:true,stale:false,distanceFilter:15},(l,e)=>{
   if(e){if(e.code==='NOT_AUTHORIZED')ask('Para enviar a localização com a tela bloqueada, permita a localização "O tempo todo" nas configurações do app. Abrir agora?',()=>BG.openSettings());gpsId=null;BGID=null;render();return}
   if(l)sendLoc(cid,l.latitude,l.longitude)}).then(id=>{BGID=id});
  render();return}
 if(!navigator.geolocation){toast('Este aparelho não permite localização.');return}
 gpsId=navigator.geolocation.watchPosition(p=>{sendLoc(cid,p.coords.latitude,p.coords.longitude)},()=>{toast('Não foi possível obter a localização.');gpsId=null;render()},{enableHighAccuracy:true});wl(true);render()}
function csv(){const f=c=>'"'+String(c).replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')+'"';
 const rows=[['Pedido','Data','Cliente','Produto','Qtd','Total','Pagamento','Status']].concat(D.orders.map(o=>[o.id,fd(o.ts),o.name,prod(o.pid).n,o.qty,o.total.toFixed(2).replace('.',','),o.pay,o.status]));
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(f).join(';')).join('\n')],{type:'text/csv'}));a.download='faturamento-savio-gas.csv';a.click()}
async function init(){if(!sb){ready=true;render();document.body.insertAdjacentHTML('afterbegin','<p style="padding:12px;margin:0;background:#fff3e0">Configure SB_URL e SB_KEY no index.html (veja o README).</p>');return}
 await loadPub();render();const {data}=await sb.auth.getSession();await afterAuth(data.session)}
let view='app',tab='Painel',auth=false,cour=null,ready=false;
let _pendCb=null;
function ask(m,cb){_pendCb=cb;let d=$('dlg');if(d)d.remove();d=document.createElement('div');d.id='dlg';d.className='ov';
 d.innerHTML=`<div class="card" style="max-width:420px;width:100%"><p style="margin-top:0">${m}</p><button class="r sm" onclick="cfOk()">Confirmar</button> <button class="s sm" onclick="cfNo()">Cancelar</button></div>`;document.body.appendChild(d)}
function cfOk(){const cb=_pendCb;_pendCb=null;const d=$('dlg');if(d)d.remove();if(cb)cb()}
function cfNo(){_pendCb=null;const d=$('dlg');if(d)d.remove()}
const INFO={horario:'Seg a sex 8h–20h · Sáb 8h–14h · Dom 9h–13h30',plantao:'Plantão de entrega até as 20h, todos os dias',bairros:'Jaraguá do Sul e bairros próximos — consulte o seu',prazo:'em até 30 minutos',cancel:'chame no WhatsApp antes da saída para entrega'};
function updTot(){try{const p=$('fp'),q=$('fq'),y=$('fy'),tt=$('ftot'),w=$('fcw');if(!p||!q)return;const x=D.prods.find(z=>z.id===p.value);if(tt&&x)tt.textContent=R(x.p*(+q.value||1));if(w)w.style.display=(y&&y.value==='Dinheiro')?'':'none'}catch(e){}}
const wa=(tel,msg)=>window.open('https://wa.me/'+wn(tel)+'?text='+encodeURIComponent(msg),'_blank');
function go(x){view=x;location.hash=x;render()}
const hv=()=>{const h=location.hash.slice(1).toLowerCase();return h==='entregadores'?'entregador':h};
function render(){
 $('brand').innerHTML=`<img src="${LOGO}" alt="Sávio Gás">Sávio Gás`;
 $('nav').innerHTML=ME&&!STAFF?'<button class="s" onclick="out()">Sair</button>':'';
 $('app').innerHTML=!ready?'<p class="mu" style="text-align:center;margin-top:40px">Carregando…</p>':!ME?loginForm('Sávio Gás · Equipe'):STAFF?admin():MYC?entreg():'<div class="card" style="max-width:420px;margin:30px auto"><p>Esta conta não é de administrador nem de entregador cadastrado.</p><button class="sm s" onclick="out()">Sair</button></div>';
 if(STAFF&&tab==='Entregadores')drawMap();
}
/* ---------- LOJA ---------- */
function loja(){return`<div class="hero"><div><h1>Gás na sua porta, rápido e seguro</h1><p>Peça seu botijão pelo site e receba em casa. Atendimento todos os dias, com pagamento na entrega.</p><div class="cta"><a class="btn o" href="#pedido" onclick="$('pedido').scrollIntoView({behavior:'smooth'});return false">Fazer pedido</a><a class="btn w" href="#" onclick="wa(D.phone,'Olá, Sávio Gás! Quero fazer um pedido.');return false">WhatsApp (47) 98494-2485</a></div></div><div class="lg"><img src="${LOGO}" alt="Mascote Sávio Gás"></div></div>
<div class="grid"><div class="card"><b>Entrega rápida</b><p class="mu">Entregadores próprios na região de Jaraguá do Sul.</p></div><div class="card"><b>Pagamento fácil</b><p class="mu">Pix, dinheiro (com troco) ou cartão na entrega.</p></div><div class="card"><b style="color:var(--ac)">Promoção do dia</b><p class="mu">Pergunte pelo WhatsApp sobre ofertas para clientes frequentes.</p></div></div>
<h2>Produtos</h2><div class="grid">${D.prods.map(x=>`<div class="card pc">${x.id==='p13'?'<span class="tag">Mais pedido</span>':''}${BOT(x.id)}<b>${x.n}</b><div class="mu">${x.swap?'Troca — devolva seu botijão vazio':'Completo — botijão cheio, sem troca'}</div><div class="price">${R(x.p)}</div><a class="btn sm" href="#pedido" onclick="$('fp').value='${x.id}';updTot();$('pedido').scrollIntoView({behavior:'smooth'});return false">Pedir</a></div>`).join('')}</div>
<h2 id="pedido">Faça seu pedido</h2>${FORM(0)}
<div class="ft"><div><b>Sávio Gás</b><br>Jaraguá do Sul · SC</div><div>Telefone<br><b>3371-3377</b></div><div>WhatsApp<br><b>(47) 98494-2485</b></div></div>
<a class="btn wa" href="#" onclick="wa(D.phone,'Olá, Sávio Gás! Quero fazer um pedido.');return false">WhatsApp</a>`}
/* ---------- LOGIN ---------- */
function login(){return ME?'<div class="card" style="max-width:380px;margin:30px auto">Esta conta não tem permissão de administrador. <button class="sm s" onclick="sb.auth.signOut().then(()=>location.reload())">Sair</button></div>':loginForm()}
/* ---------- ADMIN ---------- */
const TABS=['Painel','Pedidos','Venda no balcão','Entregadores','Clientes','Lembretes','Marketing','Financeiro','Estoque','Preços e ajustes'];
const TABDESC={'Painel':'Resumo do dia — vendas, pedidos pendentes e alertas que precisam da sua atenção.','Pedidos':'Todos os pedidos recebidos, com cliente, endereço, pagamento e entregador.','Venda no balcão':'Lançamento de vendas feitas na loja, para o cliente que busca pessoalmente.','Clientes':'Base de clientes e histórico de compras.','Lembretes':'Quem está perto de precisar de gás de novo, com mensagem pronta para avisar no WhatsApp.','Marketing':'Textos prontos de promoção e mensagens para divulgar no WhatsApp e nas redes.','Estoque':'Botijões cheios e vazios, entradas, saídas e contagem de inventário.','Entregadores':'Equipe de entrega, mapa ao vivo e acesso de cada entregador.','Financeiro':'Faturamento, custos, despesas e lucro estimado por período.','Preços e ajustes':'Preços de venda da loja, custos dos produtos e WhatsApp da empresa.'};
function admin(){return`<div class="admhead"><div><div class="eyebrow" style="font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#b34700">Administração</div><h1 style="margin:2px 0 4px">${tab}</h1><p class="mu" style="margin:0 0 14px">${TABDESC[tab]}</p></div></div><div class="tabs">${TABS.map(t=>`<button class="${t===tab?'on':''}" onclick="tab='${t}';PF={};CF={};render()">${t}</button>`).join('')}<button class="s" onclick="sb.auth.signOut().then(()=>location.reload())">Sair</button></div>`+({'Painel':Painel,'Pedidos':Pedidos,'Venda no balcão':Portaria,'Entregadores':Entregadores,'Clientes':Clientes,'Lembretes':Lembretes,'Marketing':Marketing,'Financeiro':Financeiro,'Estoque':Estoque,'Preços e ajustes':Config}[tab])()}
const today=()=>D.orders.filter(o=>day(o.ts)===day(Date.now()));
const done=l=>l.filter(o=>o.status==='Entregue');
function Painel(){const t=today(),d=done(t),now=new Date(),mo=done(D.orders).filter(o=>{const x=new Date(o.ts);return x.getMonth()===now.getMonth()&&x.getFullYear()===now.getFullYear()}),top={},st={};
 done(D.orders).forEach(o=>top[o.pid]=(top[o.pid]||0)+o.qty);t.forEach(o=>st[o.status]=(st[o.status]||0)+1);
 const rev=d.reduce((s,o)=>s+o.total,0),low=D.prods.filter(p=>!isAcc(p.id)&&D.stock[p.id].f<=mnOf(p)),pend=D.orders.filter(o=>['Novo pedido','Aguardando atendimento'].includes(o.status)),sem=D.orders.filter(o=>['Aguardando entregador','Em preparação'].includes(o.status)&&!o.courier),live=D.couriers.filter(c=>LOC[c.id]&&(Date.now()-Date.parse(LOC[c.id].ts))<18e4).length;
 const cards=[['Pedidos hoje',t.length],['Pendentes',pend.length],['Em entrega',t.filter(o=>o.status==='Saiu para entrega').length],['Concluídas hoje',d.length],['Faturamento hoje',R(rev+csR(csToday()))],['Portaria hoje',csToday().reduce((s,x)=>s+x.qty,0)+' un · '+R(csR(csToday()))],['Ticket médio hoje',d.length?R(rev/d.length):'—'],['Faturamento do mês',R(mo.reduce((s,o)=>s+o.total,0)+csR((D.cs||[]).filter(x=>{const y=new Date(x.ts);return y.getMonth()===now.getMonth()&&y.getFullYear()===now.getFullYear()})))],['Entregadores ao vivo',live+' / '+D.couriers.length]];
 return`<div class="grid">${cards.map(([a,b])=>`<div class="card"><div class="mu">${a}</div><div class="k">${b}</div></div>`).join('')}</div>
<h2>Alertas</h2>${low.map(p=>`<div class="warn">${D.stock[p.id].f<0?'Estoque NEGATIVO':'Estoque baixo'}: ${p.n} (${D.stock[p.id].f} cheios, mínimo ${mnOf(p)})</div>`).join('')}${pend.length?`<div class="warn">${pend.length} pedido(s) aguardando atendimento</div>`:''}${sem.length?`<div class="warn">${sem.length} pedido(s) sem entregador atribuído</div>`:''}${!low.length&&!pend.length&&!sem.length?'<span class="mu">Nenhum alerta.</span>':''}
<div class="grid"><div><h2>Pedidos de hoje por status</h2><div class="card">${Object.entries(st).map(([k,n])=>`${k}: <b>${n}</b>`).join('<br>')||'<span class="mu">Nenhum pedido hoje.</span>'}</div></div>
<div><h2>Mais vendidos</h2><div class="card">${Object.entries(top).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`${prod(k)?prod(k).n:k}: <b>${n}</b>`).join('<br>')||'<span class="mu">Sem vendas concluídas ainda.</span>'}</div></div></div>
<h2>Últimos pedidos</h2><div class="wrap"><table>${[...D.orders].reverse().slice(0,6).map(o=>`<tr><td>#${o.id}<br><span class="mu">${fd(o.ts)}</span></td><td>${E(o.name)}</td><td>${o.qty}x ${prod(o.pid).n}</td><td>${R(o.total)}</td><td><span class="badge">${o.status}</span></td></tr>`).join('')||'<tr><td class="mu">Nenhum pedido ainda.</td></tr>'}</table></div>`}
function waO(id){const o=D.orders.find(x=>x.id===id),m={'Saiu para entrega':'saiu para entrega e já está a caminho','Em preparação':'está sendo preparado','Entregue':'foi entregue. Obrigado pela preferência!','Cancelado':'foi cancelado'}[o.status]||'foi recebido';wa(o.phone,'Olá, '+String(o.name).split(' ')[0]+'! Aqui é da Sávio Gás. Seu pedido #'+o.id+' '+m+'.')}
function Pedidos(){const q=OF.q.toLowerCase(),L=[...D.orders].reverse().filter(o=>(!OF.s||o.status===OF.s)&&(!q||(o.name+' '+o.phone+' '+o.addr+' '+o.id).toLowerCase().includes(q)));
 return`<details ${PF.id||PF.n?'open':''} class="card" style="margin-bottom:12px"><summary><b>+ Novo pedido (telefone / balcão)</b></summary>${FORM(1)}</details>
<div class="card" style="margin-bottom:12px"><div class="grid"><div><label>Status</label><select onchange="OF.s=this.value;render()"><option value="">Todos</option>${ST.map(s=>`<option ${s===OF.s?'selected':''}>${s}</option>`).join('')}</select></div><div><label>Buscar (nome, telefone, endereço, nº)</label><input value="${E(OF.q)}" onchange="OF.q=this.value.trim();render()"></div></div><span class="mu">${L.length} pedido(s)</span></div>
<div class="wrap"><table><tr><th>#</th><th>Cliente</th><th>Pedido</th><th>Pagamento</th><th>Status</th><th>Entregador</th></tr>${L.map(o=>`<tr><td>${o.id}<br><span class="mu">${fd(o.ts)}</span></td><td>${E(o.name)}<br><span class="mu"><a href="tel:${dg(o.phone)}">${E(o.phone)}</a><br>${E(o.addr)}${o.ref?'<br>Ref.: '+E(o.ref):''}${o.notes?'<br>Obs.: '+E(o.notes):''}</span><br><button class="sm g" onclick="waO(${o.id})">WhatsApp</button></td><td>${o.qty}x ${prod(o.pid).n}<br><b>${R(o.total)}</b></td><td>${E(o.pay)}${o.change?'<br>troco p/ '+R(o.change)+'<br><span class="mu">levar '+R(o.change-o.total)+'</span>':''}</td><td><select onchange="setSt(${o.id},this.value)">${ST.map(s=>`<option ${s===o.status?'selected':''}>${s}</option>`).join('')}</select></td><td><select onchange="setCo(${o.id},this.value)"><option value="">—</option>${D.couriers.map(c=>`<option value="${c.id}" ${o.courier==c.id?'selected':''}>${E(c.n)}</option>`).join('')}</select>${nearest(o)}</td></tr>`).join('')||'<tr><td colspan=6 class="mu">Nenhum pedido encontrado.</td></tr>'}</table></div>`}
function setCo(id,c){const o=D.orders.find(x=>x.id===id);o.courier=c?+c:null;if(c&&['Novo pedido','Aguardando atendimento','Aguardando entregador'].includes(o.status))o.status='Em preparação';putOrder(o);render()}
function setSt(id,s){const o=D.orders.find(x=>x.id===id);if(o.status===s)return;o.status=s;putOrder(o);render()}
function mv(pid,f,why,e){const s=D.stock[pid];s.f+=f;s.e+=e||0;D.moves.push({ts:Date.now(),pid,f,e:e||0,why})}
function drawMap(){const el=$('map');if(!el||!window.L)return;if(MAP){MAP.remove();MAP=null}
 try{
 MAP=L.map(el).setView(MV?MV.c:[-26.4857,-49.0666],MV?MV.z:12);
 const T=[['https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',{maxZoom:19,attribution:'Tiles © Esri — Source: Esri, HERE, Garmin, OpenStreetMap contributors'}],['https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png',{subdomains:'abc',maxZoom:19,attribution:'© OpenStreetMap France'}],['https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}]];
 let ti=0,errs=0;
 const addT=()=>{const t=L.tileLayer(T[ti][0],T[ti][1]).addTo(MAP);t.on('tileerror',()=>{if(++errs>=4&&ti<T.length-1){errs=0;MAP.removeLayer(t);ti++;addT()}})};
 addT();
 const st=m=>{const e=$('mapst');if(e)e.textContent=m};
 setTimeout(()=>{const pn=el.querySelector('.leaflet-pane');if(pn&&getComputedStyle(pn).position!=='absolute')st('⚠️ O estilo do mapa (leaflet.css) não carregou. Verifique se cdn.jsdelivr.net está bloqueado.')},500);
 MAP.eachLayer(l=>{if(l.on&&l.getTileUrl){l.on('tileload',()=>st(''))}});
 setTimeout(()=>{if(!el.querySelector('.leaflet-tile-loaded')&&!(($('mapst')||{}).textContent))st('⚠️ Não foi possível baixar as imagens do mapa (ruas). Verifique a internet ou bloqueio aos servidores de mapa (Esri/OpenStreetMap).')},6000);
 MAP._byId={};const pts=[];D.couriers.forEach(c=>{const l=LOC[c.id];if(!l||l.lat==null)return;const m=(Date.now()-Date.parse(l.ts))/6e4,live=m<3,ll=[+l.lat,+l.lng];if(!isFinite(ll[0])||!isFinite(ll[1]))return;pts.push(ll);
  const icon=L.divIcon({className:'courier-pin-wrap',html:`<span class="courier-pin ${live?'live':'stale'}"></span>`,iconSize:[24,24],iconAnchor:[12,12]});
  const mk=L.marker(ll,{icon,title:c.n}).addTo(MAP);
  mk.bindTooltip(E(c.n)+(live?' · ao vivo':' · há '+Math.round(m)+' min'),{direction:'top',offset:[0,-12],opacity:.95});
  mk.bindPopup(`<b>${E(c.n)}</b><br><span style="color:${live?'#15803d':'#64748b'};font-weight:700">${live?'🟢 Ao vivo':'⚪ Última posição há '+Math.round(m)+' min'}</span><br><a target="_blank" rel="noopener" href="https://www.google.com/maps?q=${ll[0]},${ll[1]}">Abrir no Google Maps →</a>`);
  MAP._byId[c.id]=mk});
 if(!MV&&pts.length)MAP.fitBounds(pts,{padding:[50,50],maxZoom:16});
 MAP.on('moveend',()=>{const c=MAP.getCenter();MV={c:[c.lat,c.lng],z:MAP.getZoom()}});
 setTimeout(()=>{if(MAP)MAP.invalidateSize()},250);
 }catch(e){el.innerHTML='<p class="warn">Erro ao desenhar o mapa: '+E(String(e.message||e))+'</p>'}}
function focusCourier(id){const l=LOC[id];if(!l||l.lat==null){toast('Este entregador não está compartilhando localização');return}const me=$('map');if(me)me.scrollIntoView({behavior:'smooth',block:'center'});if(MAP&&window.L){MAP.flyTo([+l.lat,+l.lng],Math.max(MAP.getZoom(),15),{duration:.7});setTimeout(()=>{const mk=MAP._byId&&MAP._byId[id];if(mk)mk.openPopup()},750)}else window.open('https://www.google.com/maps?q='+ +l.lat+','+ +l.lng,'_blank')}
function Entregadores(){const any=D.couriers.some(c=>LOC[c.id]);
 return`<div class="card"><div class="grid"><div><label>Nome</label><input id="cn"><label>Telefone</label><input id="ct"></div><div><label>E-mail de acesso do entregador</label><input id="ce" type="email"><details class="mu"><summary><b>Liberar o acesso dele (só na primeira vez)</b></summary><ol style="margin:6px 0;padding-left:18px"><li>No Supabase, crie um usuário com esse e-mail e uma senha.</li><li>Ele entra com esse e-mail e senha.</li></ol></details></div></div><button onclick="addC()">Adicionar entregador</button></div>
<h2>Mapa dos entregadores</h2><div class="card"><div id="map" style="height:380px;border-radius:12px;z-index:0"></div><p id="mapst" class="mu">${window.L?'':'⚠️ A biblioteca do mapa (Leaflet) não carregou. Verifique a internet, bloqueador de anúncios ou firewall que bloqueie cdn.jsdelivr.net e unpkg.com.'}</p>${any?'':'<p class="mu">Nenhum entregador compartilhando localização ainda. Eles ativam em #entregador → “Compartilhar localização”.</p>'}<p class="mu">Verde = ao vivo (últimos 3 min). Cinza = última posição conhecida.</p></div>
<h2>Equipe</h2><div class="grid">${D.couriers.map(c=>{const mine=D.orders.filter(o=>o.courier==c.id);return`<div class="card"><b>${E(c.n)}</b><div class="mu">${E(c.tel||'sem telefone')}<br>${E(c.email||'')}</div>${locLine(c)}<p class="mu">💵 Dinheiro a acertar hoje: <b>${R(mine.filter(o=>o.status==='Entregue'&&day(o.ts)===day(Date.now())&&o.pay==='Dinheiro').reduce((t,o)=>t+o.total,0))}</b></p><p>${mine.filter(o=>!['Entregue','Cancelado'].includes(o.status)).length} ativa(s) · ${mine.filter(o=>o.status==='Entregue'&&day(o.ts)===day(Date.now())).length} entregue(s) hoje</p>${LOC[c.id]&&LOC[c.id].lat!=null?`<button class="sm s" onclick="focusCourier(${c.id})">📍 Ver no mapa</button> `:''}<button class="sm ${c.on?'g':'s'}" onclick="tg(${c.id})">${c.on?'Disponível':'Indisponível'}</button> ${dg(c.tel)?`<a class="btn sm s" href="tel:${dg(c.tel)}">Ligar</a> `:''}<button class="sm r" onclick="delC(${c.id})">Remover</button></div>`}).join('')||'<span class="mu">Nenhum entregador cadastrado.</span>'}</div>`}
async function tg(id){const c=D.couriers.find(x=>x.id===id);await sb.from('couriers').update({on_duty:!c.on}).eq('id',id);await loadAll();render()}
function custs(){const m={};(D.customers||[]).forEach(c=>{m[dg(c.phone)||'id'+c.id]={...c,reg:1,os:[]}});
 D.orders.forEach(o=>{const k=dg(o.phone)||'o'+o.id,c=m[k]=m[k]||{name:o.name,phone:o.phone,addr:o.addr,ref:o.ref,os:[]};c.os.push(o);if(!c.reg){c.addr=o.addr;c.ref=o.ref}});
 return Object.values(m).map(c=>{const ok=c.os.filter(o=>o.status==='Entregue').sort((a,b)=>a.ts-b.ts);let iv=30;if(ok.length>1)iv=Math.round((ok[ok.length-1].ts-ok[0].ts)/864e5/(ok.length-1))||30;
  const last=ok.length?ok[ok.length-1].ts:(c.os.length?c.os[c.os.length-1].ts:(c.created_at?Date.parse(c.created_at):Date.now()));
  return{...c,n:c.os.length,tot:ok.reduce((s,o)=>s+o.total,0),iv,since:Math.floor((Date.now()-last)/864e5)}}).sort((a,b)=>String(a.name).localeCompare(String(b.name)))}
function pedC(i){const c=CL[i];PF={id:c.reg?c.id:null,n:c.name,t:c.phone,a:c.addr,r:c.ref,o:c.notes};tab='Pedidos';render()}
function editC(i){const c=CL[i];CF={id:c.reg?c.id:null,name:c.name,phone:c.phone,addr:c.addr,ref:c.ref,notes:c.notes};render()}
/* ===== Lembretes de recompra (WhatsApp) ===== */
const MES=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
const notifMk=()=>{D.notif=D.notif||{};const m=MES();if(D.notif.mes!==m){D.notif={mes:m,c:{}}};return D.notif.c};
const foiAvisado=ph=>!!notifMk()[dg(ph)];
function marcarAvisado(ph){notifMk()[dg(ph)]=Date.now();save()}
function desmarcar(ph){delete notifMk()[dg(ph)];save();render()}
const LMSG=()=>{const el=$('lmsg');return(el?el.value:LMSG_TXT)||'Olá, {nome}! Aqui é da Sávio Gás. Já faz um tempinho desde sua última compra — precisa de gás? Responda que a gente leva até você.'};
function lembreteLista(){const el=$('lq'),q=(el?el.value:LQ_TXT||'').toLowerCase();
 return custs().filter(c=>dg(c.phone)&&c.n>0)
  .map(c=>({...c,due:c.n>=2&&c.since>=Math.max(7,c.iv-3)}))
  .filter(c=>LF==='todos'||(LF==='vencidos'?c.due:c.due&&c.since<c.iv))
  .filter(c=>q? (c.name+' '+c.phone).toLowerCase().includes(q):true)
  .sort((a,b)=>b.since-a.since)}
function Lembretes(){LQ=lembreteLista();const c=notifMk(),avisados=LQ.filter(x=>c[dg(x.phone)]).length;
 return`<div class="card" style="margin-bottom:12px"><h3 style="margin-top:0">Mensagem do lembrete</h3><p class="mu">Use <b>{nome}</b> para o primeiro nome do cliente. Cada conversa abre no WhatsApp com a mensagem preenchida.</p><textarea id="lmsg" rows="3" oninput="LMSG_TXT=this.value">${E(LMSG())}</textarea>
<div class="grid"><div><label>Mostrar</label><select id="lf" onchange="LF=this.value;render()">${[['vencendo','Perto do prazo'],['vencidos','Prazo já passou'],['todos','Todos que já compraram']].map(([k,n])=>`<option value="${k}" ${LF===k?'selected':''}>${n}</option>`).join('')}</select></div><div><label>Buscar cliente</label><input id="lq" value="${E(LQ_TXT||'')}" onchange="LQ_TXT=this.value;render()" placeholder="nome ou telefone"></div></div>
<p class="mu" style="margin:0">${LQ.length} cliente(s) · ${avisados} já avisado(s) em ${new Date().toLocaleDateString('pt-BR',{month:'long'})}.</p>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="g" onclick="openQueue()">Abrir fila no WhatsApp (${LQ.filter(x=>!c[dg(x.phone)]).length})</button><button class="s" onclick="limparAvisos()">Limpar avisos do mês</button></div></div>
<div class="card"><h3 style="margin-top:0">Quem avisar</h3><div class="wrap"><table><tr><th>Cliente</th><th>Compras</th><th>Última</th><th>Intervalo</th><th>Ação</th></tr>${LQ.map((x,i)=>{const av=c[dg(x.phone)];return`<tr><td><b>${E(x.name)}</b><br><span class="mu">${E(x.phone)}</span></td><td>${x.n}</td><td>há ${x.since} dia(s)${x.due?' <span class="badge b4">lembrar</span>':''}</td><td class="mu">a cada ~${x.iv} dias</td><td>${av?'<span class="badge b5">avisado</span> <button class="sm s" onclick="desmarcar(\''+x.phone+'\')">Desfazer</button>':'<button class="sm g" onclick="waL('+i+')">WhatsApp</button>'}</td></tr>`}).join('')||'<tr><td colspan=5 class="mu">Nenhum cliente nessa lista.</td></tr>'}</table></div>
<p class="mu">Só avise quem já comprou e aceita receber mensagens. Se o cliente pedir para não receber, use "Desfazer" e não envie de novo.</p></div>`}
function waL(i){const x=LQ[i];if(!x)return;const msg=LMSG().replace(/\{nome\}/g,String(x.name||'').split(' ')[0]);wa(x.phone,msg);marcarAvisado(x.phone);render()}
function openQueue(){const c=notifMk(),fila=LQ.filter(x=>!c[dg(x.phone)]);if(!fila.length){toast('Todos já foram avisados neste mês.');return}
 if(!confirm('Vamos abrir '+fila.length+' conversa(s) do WhatsApp, uma após a outra. O navegador pode bloquear várias janelas; se acontecer, permita pop-ups para este site. Continuar?'))return;
 fila.forEach((x,k)=>setTimeout(()=>{const msg=LMSG().replace(/\{nome\}/g,String(x.name||'').split(' ')[0]);wa(x.phone,msg);marcarAvisado(x.phone);if(k===fila.length-1)render()},k*900))}
function limparAvisos(){ask('Limpar os avisos deste mês? Todos os clientes voltam para a fila.',()=>{D.notif={mes:MES(),c:{}};save();render()})}
function waC(i){const c=CL[i];wa(c.phone,'Olá, '+String(c.name).split(' ')[0]+'! Aqui é da Sávio Gás.'+(c.n&&c.since>=7?' Já faz '+c.since+' dias da sua última compra. Quer que a gente leve um botijão hoje?':' Como podemos ajudar?'))}
function waCm(i){wa(CL[i].phone,v('cm'))}
async function saveC(){const r={name:cl(v('kn')),phone:cl(v('kt')),addr:cl(v('ka')),ref:cl(v('kr')),notes:cl(v('ko'))};
 if(r.name.length<2){toast('Informe o nome do cliente');return}
 const x=await(CF.id?sb.from('customers').update(r).eq('id',CF.id):sb.from('customers').insert(r));if(x.error){toast('Erro ao salvar: '+x.error.message);return}
 CF={};await loadAll();render()}
async function _delCu(c){const x=await sb.from('customers').delete().eq('id',c.id);if(x.error){toast(x.error.message);return}await loadAll();render()}
async function delCu(i){const c=CL[i];if(!c.reg)return;ask('Excluir o cadastro de '+E(c.name)+'? Os pedidos anteriores continuam salvos.',async()=>{await _delCu(c)});return;const x=await sb.from('customers').delete().eq('id',c.id);if(x.error){toast(x.error.message);return}await loadAll();render()}
function Clientes(){const q=CQ.toLowerCase();CL=custs().filter(c=>!q||(c.name+' '+c.phone+' '+(c.addr||'')).toLowerCase().includes(q));
 return`<details ${CF.name||CF.id?'open':''} class="card" style="margin-bottom:12px"><summary><b>${CF.id?'Editar cliente':'+ Cadastrar cliente'}</b></summary><div class="grid"><div><label>Nome</label><input id="kn" value="${E(CF.name)}"><label>Telefone / WhatsApp</label><input id="kt" inputmode="tel" value="${E(CF.phone)}"></div><div><label>Endereço</label><input id="ka" value="${E(CF.addr)}" placeholder="Rua, número, bairro"><label>Ponto de referência</label><input id="kr" value="${E(CF.ref)}" placeholder="Ex.: casa azul, perto da padaria"></div></div><label>Observações (ex.: idosa, tocar a campainha, portão verde)</label><textarea id="ko" rows="2">${E(CF.notes)}</textarea><button onclick="saveC()">Salvar cliente</button> ${CF.id||CF.name?'<button class="s" onclick="CF={};render()">Cancelar</button>':''}</details>
<div class="card" style="margin-bottom:12px"><label>Buscar cliente (nome, telefone, endereço)</label><input value="${E(CQ)}" onchange="CQ=this.value.trim();render()"><span class="mu">${CL.length} cliente(s)</span></div>
<div class="wrap"><table><tr><th>Cliente</th><th>Compras</th><th>Total</th><th>Última</th><th>Ações</th></tr>${CL.map((c,i)=>{const due=c.n&&c.since>=c.iv-3&&c.since>=7;return`<tr><td><b>${E(c.name)}</b>${c.reg?' <span class="badge">cadastrado</span>':''}<br><span class="mu">${E(c.phone||'sem telefone')}<br>${E(c.addr||'')}${c.ref?'<br>Ref.: '+E(c.ref):''}${c.notes?'<br>Obs.: '+E(c.notes):''}</span></td><td>${c.n}${c.n>=3?' <span class="badge">frequente</span>':''}</td><td>${R(c.tot)}</td><td>${c.n?'há '+c.since+' dia(s)':'—'}${due?'<br><span class="badge" style="background:var(--ac);color:#fff">lembrar</span>':''}</td><td><button class="sm" onclick="pedC(${i})">Novo pedido</button> ${dg(c.phone)?`<button class="sm g" onclick="waC(${i})">WhatsApp</button> `:''}<button class="sm s" onclick="editC(${i})">${c.reg?'Editar':'Cadastrar'}</button>${c.reg?` <button class="sm r" onclick="delCu(${i})">Excluir</button>`:''}</td></tr>`}).join('')||'<tr><td colspan=5 class="mu">Nenhum cliente encontrado.</td></tr>'}</table></div><p class="mu">Clientes que só fizeram pedido pelo site aparecem aqui sem a etiqueta “cadastrado”; use “Cadastrar” para guardar endereço, referência e observações. Lembrete: sugerido quando o intervalo médio de compra do cliente (30 dias se ele tem só uma compra) está próximo.</p>`}
function Marketing(){return`<div class="card"><div class="grid"><div><label>Produto</label><select id="mp">${D.prods.map(x=>`<option value="${x.id}">${x.n}</option>`).join('')}</select><label>Promoção / oferta</label><input id="mo" placeholder="Ex.: entrega grátis hoje"></div><div><label>Ocasião</label><select id="mc"><option>Dia a dia</option><option>Dia das Mães</option><option>Natal</option><option>Inverno</option><option>Fim de semana</option></select><label>Preço promocional (opcional)</label><input id="mv" type="number"></div></div><button onclick="gen()">Gerar textos</button></div><div id="out"></div>
<h2>Campanha para clientes</h2><div class="card"><label>Mensagem</label><textarea id="cm" rows="3">Olá! Aqui é da Sávio Gás. Temos uma oferta especial para você. Peça pelo WhatsApp!</textarea><div id="cl">${(CL=custs().filter(c=>dg(c.phone))).map((c,i)=>`<button class="sm s" onclick="waCm(${i})">${E(c.name)}</button> `).join('')||'<span class="mu">Sem clientes cadastrados.</span>'}</div><p class="mu">O WhatsApp abre uma conversa por vez; o envio em massa automático exige a API oficial.</p></div>`}
function gen(){const x=prod(v('mp')),o=v('mo'),oc=v('mc'),pr=R(+v('mv')||x.p),s=oc==='Dia a dia'?'':` ${oc}:`;
 const T=[`🔥${s} ${x.n} por apenas ${pr}!${o?' '+o+'.':''} Peça agora pelo WhatsApp e receba rapidinho. Sávio Gás: confiança na entrega.`,`Acabou o gás? A Sávio Gás leva até você! ${x.n} a ${pr}.${o?' 🎁 '+o+'.':''} Chame no WhatsApp.`,`📣 Post Instagram/Facebook:${s}\n${x.n} | ${pr}\n${o||'Entrega rápida e segura'}\nPeça pelo link da bio. #SavioGas #GasDeCozinha #Entrega`];
 $('out').innerHTML=T.map((t,i)=>`<div class="card" style="margin-top:10px"><pre style="white-space:pre-wrap;font:inherit;margin:0" id="t${i}">${t}</pre><button class="sm s" onclick="navigator.clipboard&&navigator.clipboard.writeText($('t${i}').textContent)">Copiar</button> <button class="sm g" onclick="wa(D.phone,$('t${i}').textContent)">WhatsApp</button></div>`).join('')}
function Financeiro(){const dn=done(D.orders),inR=(l,d)=>l.filter(o=>Date.now()-o.ts<d*864e5);
 const sum=d=>{const l=inR(dn,d),pc=(D.cs||[]).filter(x=>Date.now()-x.ts<d*864e5),rp=csR(pc),r=l.reduce((s,o)=>s+o.total,0)+rp,c=l.reduce((s,o)=>s+prod(o.pid).c*o.qty,0)+pc.reduce((s,x)=>s+x.cost*x.qty,0),e=D.exp.filter(x=>Date.now()-x.ts<d*864e5).reduce((s,x)=>s+x.v,0);return{r,rp,c,e,l:r-c-e,q:l.reduce((s,o)=>s+o.qty,0)+pc.reduce((s,x)=>s+x.qty,0)}};
 const pay={};dn.forEach(o=>pay[o.pay]=(pay[o.pay]||0)+o.total);(D.cs||[]).forEach(x=>pay[x.pay]=(pay[x.pay]||0)+x.price*x.qty);
 const b=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*864e5);return[d.getDate()+'/'+(d.getMonth()+1),dn.filter(o=>day(o.ts)===d.toDateString()).reduce((s,o)=>s+o.total,0)+csR((D.cs||[]).filter(x=>day(x.ts)===d.toDateString()))]}),mx=Math.max(1,...b.map(x=>x[1]));
 return`<div class="wrap"><table><tr><th>Período</th><th>Faturamento</th><th>Venda no balcão</th><th>Custo produtos</th><th>Despesas</th><th>Lucro estimado</th><th>Unidades</th></tr>${[['Hoje',1],['7 dias',7],['30 dias',30],['Mês atual',new Date().getDate()]].map(([n,d])=>{const s=sum(d);return`<tr><td>${n}</td><td>${R(s.r)}</td><td>${R(s.rp)}</td><td>${R(s.c)}</td><td>${R(s.e)}</td><td><b>${R(s.l)}</b></td><td>${s.q}</td></tr>`}).join('')}</table></div>
<p><button class="sm" onclick="csv()">Exportar faturamento (CSV)</button></p><h2>Faturamento — últimos 7 dias</h2><div class="card"><div class="bar" style="margin-bottom:22px">${b.map(([l,x])=>`<div style="height:${x/mx*100}%" title="${R(x)}"><span>${l}</span></div>`).join('')}</div></div>
<h2>Formas de pagamento</h2><div class="card">${Object.entries(pay).map(([k,x])=>`${k}: <b>${R(x)}</b>`).join('<br>')||'<span class="mu">Sem vendas.</span>'}</div>
${EXPH()}<p class="mu">Faturamento = entregas concluídas + vendas da portaria. Lucro = faturamento − custo dos produtos (editável em Preços e ajustes) − despesas.</p>`}
const SKG=[['Entrada',[['in','Compra — com troca de vazio'],['in_new','Compra — sem troca'],['emp_in','Vazios recebidos'],['ret','Devolução de cliente']]],['Saída',[['emp_out','Vazios ao fornecedor']]],['Ajuste',[['loss','Perda / vazamento / quebra']]]];
async function movS(){const r=await sb.rpc('stock_move',{p_pid:v('sp'),p_kind:v('st'),p_qty:Math.floor(+v('sq')),p_note:cl(v('sn'))||null});if(r.error){toast(r.error.message);return}await loadAll();render()}
async function setS(){for(const p of D.prods){const f=Math.floor(+v('cf_'+p.id)),e=Math.floor(+v('ce_'+p.id));if(f!==D.stock[p.id].f||e!==D.stock[p.id].e){const r=await sb.rpc('stock_set',{p_pid:p.id,p_f:f,p_e:e,p_note:cl(v('cn2'))||null});if(r.error){toast(r.error.message);return}}}await loadAll();render()}
function setMin(id,n){D.min=D.min||{};D.min[id]=Math.max(0,Math.floor(+n)||0);save();render()}
function Estoque(){const S=p=>D.stock[p.id],mv2=[...D.moves].reverse().filter(m=>!SF||m.pid===SF).slice(0,40),sum=k=>D.prods.reduce((s,p)=>s+S(p)[k],0);
 return`<div class="grid"><div class="card"><div class="mu">Botijões cheios</div><div class="k">${sum('f')}</div></div><div class="card"><div class="mu">Botijões vazios</div><div class="k">${sum('e')}</div></div><div class="card"><div class="mu">Valor dos cheios (custo)</div><div class="k">${R(D.prods.reduce((s,p)=>s+S(p).f*p.c,0))}</div></div></div>
<h2>Situação por produto</h2><div class="wrap"><table><tr><th>Produto</th><th>Cheios</th><th>Vazios</th><th>Mínimo (alerta)</th><th>Situação</th></tr>${D.prods.map(p=>{const f=S(p).f,b=f<0?['negativo','var(--er)']:f<=mnOf(p)?['baixo','var(--er)']:['ok','var(--ok)'];return`<tr><td>${p.n}</td><td><b>${f}</b></td><td>${S(p).e}</td><td><input type="number" min="0" style="width:80px;margin:0" value="${mnOf(p)}" onchange="setMin('${p.id}',this.value)"></td><td><span class="badge" style="background:${b[1]};color:#fff">${b[0]}</span></td></tr>`}).join('')}</table></div>
<h2>Registrar movimentação</h2><div class="card"><div class="grid"><div><label>Produto</label><select id="sp">${D.prods.map(x=>`<option value="${x.id}">${x.n}</option>`).join('')}</select></div><div><label for="st">Tipo</label><select id="st">${SKG.map(([g,opts])=>`<optgroup label="${g}">${opts.map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</optgroup>`).join('')}</select></div><div><label>Quantidade</label><input id="sq" type="number" min="1" value="1"></div><div><label>Observação (nota, fornecedor…)</label><input id="sn"></div></div><button onclick="movS()">Registrar</button><p class="mu">Vendas entregues baixam o estoque automaticamente. Se um pedido entregue for reaberto ou cancelado, o estoque é devolvido.</p></div>
<details class="card" style="margin-top:12px"><summary><b>Contagem de inventário</b> <span class="mu">(corrige o estoque para o que você contou)</span></summary><div class="wrap"><table><tr><th>Produto</th><th>Cheios contados</th><th>Vazios contados</th></tr>${D.prods.map(p=>`<tr><td>${p.n}</td><td><input id="cf_${p.id}" type="number" min="0" value="${S(p).f<0?0:S(p).f}" style="margin:0"></td><td><input id="ce_${p.id}" type="number" min="0" value="${S(p).e<0?0:S(p).e}" style="margin:0"></td></tr>`).join('')}</table></div><label>Observação</label><input id="cn2" placeholder="Ex.: contagem de sexta"><button onclick="ask('Ajustar o estoque para a contagem informada?',()=>setS())">Aplicar contagem</button></details>
<h2>Histórico</h2><div class="card" style="margin-bottom:10px"><label>Filtrar por produto</label><select onchange="SF=this.value;render()"><option value="">Todos</option>${D.prods.map(p=>`<option value="${p.id}" ${SF===p.id?'selected':''}>${p.n}</option>`).join('')}</select></div><div class="wrap"><table>${mv2.map(m=>`<tr><td>${fd(m.ts)}</td><td>${prod(m.pid)?prod(m.pid).n:E(m.pid)}</td><td>${m.f>0?'+':''}${m.f} cheios / ${m.e>0?'+':''}${m.e} vazios</td><td>${E(m.why)}${m.by?'<br><span class="mu">'+E(m.by)+'</span>':''}</td></tr>`).join('')||'<tr><td class="mu">Sem movimentações.</td></tr>'}</table></div>`}
const EC=['Compra de gás','Combustível','Salários','Manutenção','Outros'];
function EXPH(){const m={};D.exp.forEach(x=>{const k=x.c||'Outros';m[k]=(m[k]||0)+x.v});
 return`<h2>Despesas</h2><div class="card"><div class="grid"><div><label>Descrição</label><input id="ed"></div><div><label>Categoria</label><select id="ec">${EC.map(c=>`<option>${c}</option>`).join('')}</select></div><div><label>Valor</label><input id="ev" type="number" step="0.01"></div></div><button onclick="addE()">Registrar despesa</button>${Object.keys(m).length?'<p class="mu">Total por categoria: '+Object.entries(m).map(([k,x])=>E(k)+' '+R(x)).join(' · ')+'</p>':''}<table>${[...D.exp].reverse().slice(0,15).map(x=>`<tr><td>${fd(x.ts)}</td><td>${E(x.d)}<br><span class="mu">${E(x.c||'Outros')}</span></td><td>${R(x.v)}</td><td><button class="sm s" onclick="delE(${x.ts})">Excluir</button></td></tr>`).join('')}</table></div>`}
function addE(){if(!cl(v('ed'))||!(+v('ev')>0)){toast('Informe descrição e valor');return}D.exp.push({ts:Date.now(),d:cl(v('ed')),c:v('ec'),v:+v('ev')});save();render()}
async function delE(ts){ask('Excluir esta despesa?',()=>{D.exp=D.exp.filter(x=>x.ts!==ts);save();render()})}
const PI=[['p05','Gás P05'],['p08','Gás P08'],['p08c','Gás P08 completo'],['p13','Gás P13'],['p13c','Gás P13 completo'],['p20','Gás P20'],['p20c','Gás P20 completo'],['p45','Gás P45'],['valal','Válvula Aliança'],['valimar','Válvula Imar Gás'],['mang','Mangueira de gás'],['brac','Braçadeira'],['a10','Água 10 L'],['a20','Água 20 L'],['ou','Outros']];
const PAYP=['Dinheiro','Pix','Cartão'];
const piName=id=>(PI.find(x=>x[0]===id)||[0,id])[1];
const piPrice=id=>prod(id)?prod(id).p:(((D.pt||{})[id])||{}).p||0;
const piCost=id=>prod(id)?prod(id).c:(((D.pt||{})[id])||{}).c||0;
const csR=l=>l.reduce((s,x)=>s+x.price*x.qty,0);
const td=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let PD=td();
const csToday=()=>(D.cs||[]).filter(x=>day(x.ts)===day(Date.now()));
async function addP(){const pid=v('pi'),q=Math.floor(+v('pq')),pr=+v('pp'),d=v('pd')||td();
 if(!(q>=1)||!(pr>0)){toast('Informe a quantidade e o preço');return}
 const ts=d===td()?new Date():new Date(d+'T12:00:00');
 const r=await sb.from('counter_sales').insert({pid,qty:q,price:pr,cost:piCost(pid),pay:v('py'),note:cl(v('pn'))||null,ts:ts.toISOString()});
 if(r.error){toast('Erro ao registrar: '+r.error.message);return}PD=d;await loadAll();render()}
async function delP(id){ask('Excluir este lançamento? Se for gás, o estoque é devolvido.',async()=>{const r=await sb.from('counter_sales').delete().eq('id',id);if(r.error){toast(r.error.message);return}await loadAll();render()})}
function savePt(){D.pt=D.pt||{};['a10','a20','ou'].forEach(id=>{D.pt[id]={p:+v('ptp_'+id)||0,c:+v('ptc_'+id)||0}});save();toast('Salvo');render()}
function Portaria(){const sel=day(new Date(PD+'T12:00:00')),L=(D.cs||[]).filter(x=>day(x.ts)===sel).sort((a,b)=>b.id-a.id),dt=new Date(PD+'T12:00:00'),
 mo=(D.cs||[]).filter(x=>{const y=new Date(x.ts);return y.getMonth()===dt.getMonth()&&y.getFullYear()===dt.getFullYear()});
 const sm=PI.map(([id,n])=>{const l=L.filter(x=>x.pid===id);return{n,q:l.reduce((s,x)=>s+x.qty,0),r:csR(l)}});
 return`<div class="card"><h3 style="margin-top:0">Registrar venda no balcão</h3><div class="grid"><div><label>Item</label><select id="pi" onchange="$('pp').value=piPrice(this.value)">${PI.map(([id,n])=>`<option value="${id}">${n}</option>`).join('')}</select><label>Quantidade</label><input id="pq" type="number" min="1" value="1"></div><div><label>Preço unitário (R$)</label><input id="pp" type="number" step="0.01" value="${piPrice('p13')}"><label>Pagamento</label><select id="py">${PAYP.map(x=>`<option>${x}</option>`).join('')}</select></div><div><label>Data</label><input id="pd" type="date" value="${PD}" max="${td()}"><label>Observação (opcional)</label><input id="pn" placeholder="Ex.: nome do cliente"></div></div><button onclick="addP()">Registrar</button><p class="mu">Gás P13, P13 completo e P45 baixam o estoque automaticamente. Água e outros só entram no financeiro.</p></div>
<h2>Resumo do dia</h2><div class="card" style="margin-bottom:10px"><label>Ver outro dia</label><input type="date" value="${PD}" max="${td()}" onchange="PD=this.value||td();render()"></div><div class="wrap"><table><tr><th>Item</th><th>Quantidade</th><th>Total</th></tr>${sm.map(x=>`<tr><td>${x.n}</td><td>${x.q}</td><td>${R(x.r)}</td></tr>`).join('')}<tr><td><b>Total do dia</b></td><td><b>${L.reduce((s,x)=>s+x.qty,0)}</b></td><td><b>${R(csR(L))}</b></td></tr></table></div><p class="mu">Total do mês no balcão: <b>${mo.reduce((s,x)=>s+x.qty,0)}</b> un · <b>${R(csR(mo))}</b></p>
<h2>Lançamentos do dia</h2><div class="wrap"><table>${L.map(x=>`<tr><td>${fd(x.ts)}</td><td>${x.qty}x ${piName(x.pid)}${x.note?'<br><span class="mu">'+E(x.note)+'</span>':''}</td><td>${R(x.price*x.qty)}<br><span class="mu">${x.pay}</span></td><td><button class="sm s" onclick="delP(${x.id})">Excluir</button></td></tr>`).join('')||'<tr><td class="mu">Nenhuma venda lançada neste dia.</td></tr>'}</table></div>
<details class="card" style="margin-top:12px"><summary><b>Preços e custos da venda no balcão</b> <span class="mu">(água e outros)</span></summary><div class="wrap"><table><tr><th>Item</th><th>Preço</th><th>Custo (opcional)</th></tr>${['a10','a20','ou'].map(id=>`<tr><td>${piName(id)}</td><td><input id="ptp_${id}" type="number" step="0.01" value="${piPrice(id)}" style="margin:0"></td><td><input id="ptc_${id}" type="number" step="0.01" value="${piCost(id)}" style="margin:0"></td></tr>`).join('')}</table></div><p class="mu">Os preços e custos de P13, P13 completo e P45 vêm da aba Config. O custo entra no cálculo do lucro.</p><button onclick="savePt()">Salvar</button></details>`}
function Config(){return`<div class="card"><label>WhatsApp da empresa (com DDI)</label><input id="cw" value="${D.phone}"><h3>Preços e custos</h3>${D.prods.map(p=>`<b>${p.n}</b><div class="grid"><div><label>Preço</label><input id="pp_${p.id}" type="number" value="${p.p}"></div><div><label>Custo</label><input id="pc_${p.id}" type="number" value="${p.c}"></div></div>`).join('')}<button onclick="cfg()">Salvar</button></div>`}
function cfg(){D.phone=v('cw');D.prods.forEach(p=>{p.p=+v('pp_'+p.id)||p.p;p.c=+v('pc_'+p.id)||p.c});save();toast('Salvo');render()}
/* ---------- AVISOS (som, vibração, notificação) ---------- */
let AC=null,KNOWN=null,MYKNOWN=null,TT=null,LN=null,NID=1,NPERM=false,OWN=0;
async function askNotif(){try{if(NATIVE){LN=LN||Capacitor.registerPlugin('LocalNotifications');const p=await LN.requestPermissions();NPERM=p.display==='granted';if(NPERM)await LN.createChannel({id:'pedidos',name:'Pedidos e entregas',importance:5,vibration:true,visibility:1})}else if('Notification' in window&&Notification.permission==='default'){await Notification.requestPermission()}}catch(e){}}
function unlockAudio(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}}
['click','touchstart'].forEach(ev=>document.addEventListener(ev,()=>{unlockAudio()},{passive:true}));
document.addEventListener('click',()=>{if(!window.__asked&&ME){window.__asked=1;askNotif()}});
function beep(n=3){try{if(!AC)return;if(AC.state==='suspended')AC.resume();const t=AC.currentTime;for(let i=0;i<n;i++){[880,1175].forEach((f,j)=>{const o=AC.createOscillator(),g=AC.createGain(),st=t+i*0.7+j*0.22;o.type='sine';o.frequency.value=f;o.connect(g);g.connect(AC.destination);g.gain.setValueAtTime(0.0001,st);g.gain.exponentialRampToValueAtTime(0.5,st+0.02);g.gain.exponentialRampToValueAtTime(0.0001,st+0.2);o.start(st);o.stop(st+0.22)})}}catch(e){}}
function toast(t,b){let e=$('toast');if(!e){e=document.createElement('div');e.id='toast';e.className='toast';e.onclick=()=>e.remove();document.body.appendChild(e)}
 e.innerHTML='🔔 '+E(t)+(b?'<div style="font-weight:400;font-size:14px">'+E(b)+'</div>':'')+'<div style="font-weight:400;font-size:12px;opacity:.85">Toque para fechar</div>';clearTimeout(TT);TT=setTimeout(()=>{const x=$('toast');if(x)x.remove()},60000)}
async function sysNotify(t,b){try{if(NATIVE){if(!LN||!NPERM)return;await LN.schedule({notifications:[{id:NID++,title:t,body:b,channelId:'pedidos'}]})}
 else if('Notification' in window&&Notification.permission==='granted'){const r=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();if(r&&r.showNotification)r.showNotification(t,{body:b,icon:'icon-192.png',vibrate:[300,150,300],tag:'savio'});else new Notification(t,{body:b})}}catch(e){}}
function avisar(t,b){beep();try{navigator.vibrate&&navigator.vibrate([300,150,300,150,300])}catch(e){}toast(t,b);if(NATIVE||document.visibilityState!=='visible')sysNotify(t,b)}
const FIM=['Entregue','Cancelado'];
function checkNew(){
 if(STAFF){const ids=D.orders.map(o=>o.id);
  if(KNOWN===null){KNOWN=new Set(ids)}else{const nu=D.orders.filter(o=>!KNOWN.has(o.id)&&!FIM.includes(o.status));ids.forEach(i=>KNOWN.add(i));
   if(nu.length&&Date.now()-OWN>8000){const o=nu[nu.length-1];avisar(nu.length>1?nu.length+' novos pedidos':'Novo pedido #'+o.id,nu.length>1?'Veja a aba Pedidos.':o.name+' · '+o.qty+'x '+(prod(o.pid)?prod(o.pid).n:'')+' · '+R(o.total)+' · '+o.addr)}}}
 else if(MYC){const mine=D.orders.filter(o=>o.courier==MYC.id&&!FIM.includes(o.status)).map(o=>o.id);
  if(MYKNOWN===null){MYKNOWN=new Set(mine)}else{const nu=mine.filter(i=>!MYKNOWN.has(i));mine.forEach(i=>MYKNOWN.add(i));
   if(nu.length){const o=D.orders.find(x=>x.id===nu[0]);avisar(nu.length>1?nu.length+' novas entregas':'Nova entrega #'+o.id,nu.length>1?'Veja suas entregas.':o.name+' · '+o.addr)}}}}

/* ---------- ENDEREÇO -> MAPA (entregador mais próximo) ---------- */
const GEO={};let GQ=[],GRUN=false;
const fullAddr=o=>{const a=String(o.addr||'');return /jaragu|\bsc\b|guaramirim|schroeder|corup|massaranduba|santa catarina/i.test(a)?a:a+', Jaraguá do Sul - SC'};
function geoGet(o){const k=fullAddr(o);if(GEO[k]!==undefined)return GEO[k];
 try{const c=localStorage.getItem('g:'+k);if(c){GEO[k]=JSON.parse(c);return GEO[k]}}catch(e){}
 GEO[k]='q';GQ.push(k);geoRun();return 'q'}
async function geoRun(){if(GRUN)return;GRUN=true;
 while(GQ.length){const k=GQ.shift();let r=null;
  try{const j=await (await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&accept-language=pt-BR&viewbox=-49.5,-26.1,-48.7,-26.8&q='+encodeURIComponent(k))).json();if(j&&j[0])r={lat:+j[0].lat,lng:+j[0].lon}}catch(e){r='err'}
  GEO[k]=r;if(r!=='err'){try{localStorage.setItem('g:'+k,JSON.stringify(r))}catch(e){}}
  soft();await new Promise(z=>setTimeout(z,1100))}
 GRUN=false}
const hav=(a,b)=>{const r=Math.PI/180,x=(b.lat-a.lat)*r,y=(b.lng-a.lng)*r,h=Math.sin(x/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(y/2)**2;return 12742*Math.asin(Math.sqrt(h))};
function nearest(o){if(o.courier||FIM.includes(o.status))return '';
 const g=geoGet(o);
 if(g==='q')return '<div class="mu" style="margin-top:6px">📍 localizando o endereço…</div>';
 if(!g||g==='err')return '<div class="mu" style="margin-top:6px">📍 endereço não localizado no mapa</div>';
 const L=D.couriers.filter(c=>c.on&&LOC[c.id]&&LOC[c.id].lat!=null&&(Date.now()-Date.parse(LOC[c.id].ts))<10*6e4).map(c=>({c,d:hav(g,{lat:+LOC[c.id].lat,lng:+LOC[c.id].lng}),n:D.orders.filter(x=>x.courier==c.id&&!FIM.includes(x.status)).length})).sort((a,b)=>a.d-b.d);
 if(!L.length)return '<div class="mu" style="margin-top:6px">📍 nenhum entregador disponível com localização recente</div>';
 const b=L[0];return `<div style="margin-top:6px">📍 Mais próximo: <b>${E(b.c.n)}</b><br><span class="mu">${b.d.toFixed(1).replace('.',',')} km em linha reta · ${b.n} entrega(s) ativa(s)</span><br><button class="sm g" onclick="setCo(${o.id},${b.c.id})">Atribuir a ${E(b.c.n)}</button></div>`}

/* ---------- ENTREGADOR ---------- */
function entreg(){if(!ME)return loginForm('Área do entregador');
 if(!MYC)return`<div class="card" style="max-width:420px;margin:30px auto"><p>Esta conta não está cadastrada como entregador.</p><button class="sm s" onclick="out()">Sair</button></div>`;
 const c=MYC,mine=D.orders.filter(o=>o.courier==c.id),L=mine.filter(o=>!FIM.includes(o.status)),hoje=mine.filter(o=>o.status==='Entregue'&&day(o.ts)===day(Date.now())),on=gpsId!==null,
  soma=p=>hoje.filter(o=>o.pay===p).reduce((t,o)=>t+o.total,0),tot=hoje.reduce((t,o)=>t+o.total,0);
 return`<h2 style="margin-top:0">Olá, ${E(c.n)}</h2><div class="grid"><div class="card"><div class="mu">Entregas ativas</div><div class="k">${L.length}</div></div><div class="card"><div class="mu">Entregues hoje</div><div class="k">${hoje.length}</div></div><div class="card"><b>Minha localização</b><div class="mu">${on?'compartilhando com a empresa':'desligada'}</div><button class="sm ${on?'s':'g'}" onclick="gps(${c.id})">${on?'Parar':'Compartilhar localização'}</button></div></div>
<h2>Minhas entregas</h2>${L.map(o=>{const q=encodeURIComponent(fullAddr(o)),pg=(o.pay==='Dinheiro'?'💵 ':o.pay==='Pix'?'⚡ ':'💳 ')+o.pay;return`<div class="card" style="margin-bottom:10px"><b>#${o.id} — ${o.qty}x ${prod(o.pid)?prod(o.pid).n:''}</b> <span class="badge">${o.status}</span><p>${E(o.name)}<br>${E(o.addr)}${o.ref?'<br>Ref.: '+E(o.ref):''}${o.notes?'<br>Obs.: '+E(o.notes):''}<br><b>${R(o.total)}</b> · ${pg}${o.change>o.total?'<br>Levar troco de <b>'+R(o.change-o.total)+'</b>':''}</p>
<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px"><a class="btn sm s" href="tel:${dg(o.phone)}">📞 Ligar</a><button class="sm s" onclick="waE(${o.id})">💬 WhatsApp</button><a class="btn sm s" target="_blank" rel="noopener" href="https://waze.com/ul?q=${q}&navigate=yes">🚗 Waze</a><a class="btn sm s" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${q}">🗺️ Google Maps</a></div>
${o.status!=='Saiu para entrega'?`<button onclick="setSt(${o.id},'Saiu para entrega')">Saí para entrega</button>`:`<button class="g" onclick="confirmEntrega(${o.id})">✔ Entreguei</button>`}</div>`}).join('')||'<div class="card mu">Nenhuma entrega atribuída no momento.</div>'}
<h2>Acerto de hoje</h2><div class="card"><div class="grid"><div><div class="mu">💵 Dinheiro a repassar</div><div class="k">${R(soma('Dinheiro'))}</div></div><div><div class="mu">⚡ Pix</div><div class="k">${R(soma('Pix'))}</div></div><div><div class="mu">💳 Cartão</div><div class="k">${R(soma('Cartão na entrega'))}</div></div></div><p class="mu">${hoje.length} entrega(s) · total ${R(tot)}. O dinheiro a repassar é o valor dos pedidos pagos em dinheiro (o troco já volta para o cliente).</p></div>`}
function waE(id){const o=D.orders.find(x=>x.id===id);if(o)wa(o.phone,'Olá, '+String(o.name).split(' ')[0]+'! Sou o entregador da Sávio Gás e estou a caminho com o seu pedido #'+o.id+'.')}
function confirmEntrega(id){const o=D.orders.find(x=>x.id===id);if(!o)return;const d=document.createElement('div');d.id='dlg';d.className='ov';
 d.innerHTML=`<div class="card" style="max-width:420px;width:100%"><h3 style="margin-top:0">Entrega #${o.id}</h3><p>Receber: <b>${R(o.total)}</b>${o.change>o.total?'<br>Troco de <b>'+R(o.change-o.total)+'</b>':''}</p><label>Como o cliente pagou?</label><select id="dpay">${PAY.map(p=>`<option ${p===o.pay?'selected':''}>${p}</option>`).join('')}</select><button class="g" onclick="doEntrega(${o.id})">Confirmar entrega</button> <button class="s" onclick="$('dlg').remove()">Voltar</button></div>`;document.body.appendChild(d)}
async function doEntrega(id){const o=D.orders.find(x=>x.id===id),p=$('dpay').value;$('dlg').remove();if(!o)return;o.status='Entregue';o.pay=p;await putOrder(o,true)}
render();init();
if('serviceWorker' in navigator&&!NATIVE)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
