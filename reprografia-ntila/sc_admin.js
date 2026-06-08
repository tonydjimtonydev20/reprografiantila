

// ── DATA (localStorage) ──
const KEYS = { services:'ntila_services', messages:'ntila_messages', goals:'ntila_goals', stats:'ntila_stats' };

function load(k){ try{ return JSON.parse(localStorage.getItem(k))||null; }catch(e){ return null; } }
function save(k,v){ localStorage.setItem(k,JSON.stringify(v)); }

// DEFAULT DATA
function initData(){
  if(!load(KEYS.services)){  
    save(KEYS.services,[
      {id:1,icon:'🖨️',name:'Impressão',desc:'Impressão a cores e a preto e branco de documentos.',badge:'Popular',active:true},
      {id:2,icon:'💻',name:'Digitação',desc:'Digitação profissional de textos e documentos oficiais.',badge:'',active:true},
      {id:3,icon:'📷',name:'Scanner',desc:'Digitalização de documentos com alta resolução.',badge:'',active:true},
      {id:4,icon:'🎨',name:'Design Gráfico',desc:'Criação de logos, cartazes e identidade visual.',badge:'Novo',active:true},
      {id:5,icon:'📋',name:'Fotocópia',desc:'Cópias rápidas e nítidas em vários formatos.',badge:'',active:true},
      {id:6,icon:'🗂️',name:'Encadernação',desc:'Encadernação a espiral, térmica e capa dura.',badge:'',active:true},
      {id:7,icon:'📊',name:'Apresentações',desc:'Criação de apresentações PowerPoint profissionais.',badge:'',active:true},
      {id:8,icon:'🌐',name:'Serviços Online',desc:'Envio de documentos e formulários online.',badge:'',active:false},
    ]); 
  }
  if(!load(KEYS.messages)){
    save(KEYS.messages,[
      {id:1,name:'Ana Joaquim',contact:'ana@email.com',service:'Design Gráfico',msg:'Preciso de um logótipo para a minha empresa. Podem fazer orçamento?',time:'Hoje, 09:14',status:'unread'},
      {id:2,name:'Carlos Mabunda',contact:'+258 84 111 2233',service:'Impressão',msg:'Quero imprimir 200 folhas frente e verso urgente para amanhã.',time:'Hoje, 08:32',status:'unread'},
      {id:3,name:'Fátima Nhambi',contact:'fatima.n@gmail.com',service:'Digitação',msg:'Tenho uma tese para digitar, são 80 páginas. Qual o preço?',time:'Ontem, 17:55',status:'replied'},
      {id:4,name:'Jorge Tembe',contact:'+258 87 999 0011',service:'Encadernação',msg:'Preciso encadernar 5 relatórios com capa dura para sexta.',time:'Ontem, 14:20',status:'unread'},
      {id:5,name:'Lúcia Cossa',contact:'lucia@email.com',service:'Scanner',msg:'Tenho documentos antigos para digitalizar, qual o prazo?',time:'22 Mai',status:'archived'},
    ]);
  }
  if(!load(KEYS.goals)){
    save(KEYS.goals,[
      {id:1,text:'Atingir 100 clientes satisfeitos',date:'2025-06-30',done:false},
      {id:2,text:'Lançar serviço de fotografia',date:'2025-07-15',done:false},
      {id:3,text:'Configurar presença nas redes sociais',date:'2025-05-31',done:true},
      {id:4,text:'Comprar nova impressora A3',date:'2025-08-01',done:false},
      {id:5,text:'Criar tabela de preços actualizada',date:'2025-05-25',done:true},
    ]);
  }
  if(!load(KEYS.stats)){
    save(KEYS.stats,{ monthly:[12,18,9,24,31,15,28,20,35,22,18,40] });
  }
}

// ── LOGIN ──
function doLogin(){
  const u = document.getElementById('loginUser').value.trim();
  const p = document.getElementById('loginPass').value;
  if(u==='admin' && p==='ntila2025'){
    document.getElementById('loginScreen').style.display='none';
    document.getElementById('app').style.display='block';
    initData(); renderAll();
    startClock();
  } else {
    document.getElementById('loginErr').textContent='Utilizador ou senha incorrectos.';
    document.getElementById('loginPass').value='';
  }
}
document.getElementById('loginPass').addEventListener('keydown',e=>{ if(e.key==='Enter') doLogin(); });
document.getElementById('loginUser').addEventListener('keydown',e=>{ if(e.key==='Enter') doLogin(); });

function doLogout(){
  document.getElementById('app').style.display='none';
  document.getElementById('loginScreen').style.display='flex';
  document.getElementById('loginUser').value='';
  document.getElementById('loginPass').value='';
  document.getElementById('loginErr').textContent='';
}

// ── CLOCK ──
function startClock(){
  function tick(){
    const now=new Date();
    document.getElementById('clockDisplay').textContent=
      now.toLocaleTimeString('pt',{hour:'2-digit',minute:'2-digit'});
  }
  tick(); setInterval(tick,1000);
}

// ── NAVIGATION ──
function showPage(id, btn){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+id).classList.add('active');
  if(btn){ document.querySelectorAll('.nav-item button').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); }
  const titles={dashboard:'Dashboard',servicos:'Gestão de Serviços',mensagens:'Mensagens',progresso:'Progresso'};
  document.getElementById('topbarTitle').textContent=titles[id]||id;
  closeSidebar();
  if(id==='servicos') renderServicesTable();
  if(id==='mensagens') renderMessages('all');
  if(id==='progresso') renderProgress();
}

function openSidebar(){ document.getElementById('sidebar').classList.add('open'); document.getElementById('sideOverlay').classList.add('open'); }
function closeSidebar(){ document.getElementById('sidebar').classList.remove('open'); document.getElementById('sideOverlay').classList.remove('open'); }

// ── TOAST ──
function showToast(msg, err=false){
  const t=document.getElementById('toast');
  t.textContent=msg; t.className='toast'+(err?' error':'');
  setTimeout(()=>t.classList.add('show'),10);
  setTimeout(()=>t.classList.remove('show'),2800);
}

// ── RENDER ALL ──
function renderAll(){
  renderDashboard();
}

// ── DASHBOARD ──
function renderDashboard(){
  const msgs = load(KEYS.messages)||[];
  const svcs = load(KEYS.services)||[];
  const goals = load(KEYS.goals)||[];
  const stats = load(KEYS.stats)||{monthly:[]};

  const unread = msgs.filter(m=>m.status==='unread').length;
  const activeS = svcs.filter(s=>s.active).length;
  const doneTasks = goals.filter(g=>g.done).length;
  const metaPct = goals.length ? Math.round((doneTasks/goals.length)*100) : 0;

  document.getElementById('statMsgs').textContent = unread;
  document.getElementById('statServs').textContent = activeS;
  document.getElementById('statMeta').textContent = metaPct+'%';
  document.getElementById('statTasks').textContent = doneTasks;
  document.getElementById('statTasksTotal').textContent = goals.length;

  // Badge notif
  const badge = document.getElementById('msgBadge');
  badge.textContent = unread > 0 ? unread : '';
  document.getElementById('notifDot').style.display = unread>0 ? 'block' : 'none';

  // Bar chart
  const months=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
  const data = stats.monthly;
  const max = Math.max(...data);
  const barChart = document.getElementById('barChart');
  const barLabels = document.getElementById('barLabels');
  barChart.innerHTML=''; barLabels.innerHTML='';
  data.forEach((v,i)=>{
    const grp = document.createElement('div'); grp.className='bar-group';
    const bar = document.createElement('div'); bar.className='bar';
    bar.style.height='0px';
    bar.title=`${months[i]}: ${v} mensagens`;
    grp.appendChild(bar);
    barChart.appendChild(grp);
    const lbl=document.createElement('div'); lbl.className='bar-lbl'; lbl.style.flex='1'; lbl.style.textAlign='center'; lbl.style.fontSize='0.65rem'; lbl.style.color='var(--subtext)'; lbl.textContent=months[i];
    barLabels.appendChild(lbl);
    setTimeout(()=>{ bar.style.height=Math.round((v/max)*130)+'px'; },100+i*60);
  });

  // Recent messages
  const rm = document.getElementById('recentMsgs');
  rm.innerHTML='';
  msgs.slice(0,4).forEach(m=>{
    rm.innerHTML+=`<div class="msg-item">
      <div class="msg-dot" style="${m.status==='unread'?'':'background:var(--border)'}"></div>
      <div class="msg-avatar">${m.name.charAt(0)}</div>
      <div style="flex:1;min-width:0">
        <div class="msg-name">${m.name}</div>
        <div class="msg-service">${m.service}</div>
        <div class="msg-preview">${m.msg}</div>
      </div>
      <div class="msg-time">${m.time}</div>
    </div>`;
  });

  // Dashboard progress
  const dp = document.getElementById('dashProgress');
  dp.innerHTML='';
  const progData=[
    {name:'Impressão',pct:78,color:'#c8392b'},
    {name:'Design Gráfico',pct:55,color:'#d4a832'},
    {name:'Digitação',pct:90,color:'#1db954'},
    {name:'Scanner',pct:40,color:'#2563eb'},
  ];
  progData.forEach(p=>{
    dp.innerHTML+=`<div class="prog-item">
      <div class="prog-header"><span class="prog-name">${p.name}</span><span class="prog-pct">${p.pct}%</span></div>
      <div class="prog-bar-bg"><div class="prog-bar-fill" style="width:0;background:${p.color}" data-w="${p.pct}%"></div></div>
    </div>`;
  });
  setTimeout(()=>{ dp.querySelectorAll('.prog-bar-fill').forEach(b=>{ b.style.width=b.dataset.w; }); },200);
}

// ── SERVICES TABLE ──
function renderServicesTable(){
  const svcs=load(KEYS.services)||[];
  const tbody=document.getElementById('servicesTableBody');
  tbody.innerHTML='';
  svcs.forEach(s=>{
    tbody.innerHTML+=`<tr>
      <td style="font-size:1.4rem">${s.icon}</td>
      <td style="font-weight:600;color:var(--white)">${s.name}</td>
      <td style="color:var(--subtext);font-size:0.82rem;max-width:220px">${s.desc}</td>
      <td><span class="tag ${s.active?'tag-active':'tag-off'}">${s.active?'Activo':'Inactivo'}</span></td>
      <td>${s.badge?`<span class="tag tag-pop">${s.badge}</span>`:'-'}</td>
      <td><div class="action-btns">
        <button class="btn-sm btn-edit" onclick="editService(${s.id})">✏️ Editar</button>
        <button class="btn-sm btn-tog" onclick="toggleService(${s.id})">${s.active?'⏸ Pausar':'▶ Activar'}</button>
        <button class="btn-sm btn-del" onclick="deleteService(${s.id})">🗑 Remover</button>
      </div></td>
    </tr>`;
  });
}

let editingSvcId=null;
function openServiceModal(){ editingSvcId=null; document.getElementById('serviceModalTitle').textContent='Adicionar Serviço'; ['svcIcon','svcName','svcDesc'].forEach(i=>document.getElementById(i).value=''); document.getElementById('svcBadge').value=''; document.getElementById('svcActive').value='1'; document.getElementById('serviceModal').classList.add('open'); }
function closeServiceModal(){ document.getElementById('serviceModal').classList.remove('open'); }
function editService(id){
  const svcs=load(KEYS.services)||[];
  const s=svcs.find(x=>x.id===id); if(!s) return;
  editingSvcId=id;
  document.getElementById('serviceModalTitle').textContent='Editar Serviço';
  document.getElementById('svcIcon').value=s.icon;
  document.getElementById('svcName').value=s.name;
  document.getElementById('svcDesc').value=s.desc;
  document.getElementById('svcBadge').value=s.badge||'';
  document.getElementById('svcActive').value=s.active?'1':'0';
  document.getElementById('serviceModal').classList.add('open');
}
function saveService(){
  const icon=document.getElementById('svcIcon').value.trim()||'📄';
  const name=document.getElementById('svcName').value.trim();
  const desc=document.getElementById('svcDesc').value.trim();
  const badge=document.getElementById('svcBadge').value;
  const active=document.getElementById('svcActive').value==='1';
  if(!name){ showToast('Por favor insira o nome do serviço.',true); return; }
  let svcs=load(KEYS.services)||[];
  if(editingSvcId){
    svcs=svcs.map(s=>s.id===editingSvcId?{...s,icon,name,desc,badge,active}:s);
    showToast('✅ Serviço actualizado com sucesso!');
  } else {
    const newId=svcs.length?Math.max(...svcs.map(s=>s.id))+1:1;
    svcs.push({id:newId,icon,name,desc,badge,active});
    showToast('✅ Serviço adicionado com sucesso!');
  }
  save(KEYS.services,svcs);
  closeServiceModal(); renderServicesTable(); renderDashboard();
}
function toggleService(id){
  let svcs=load(KEYS.services)||[];
  svcs=svcs.map(s=>s.id===id?{...s,active:!s.active}:s);
  save(KEYS.services,svcs); renderServicesTable(); renderDashboard();
  showToast('✅ Estado do serviço actualizado!');
}
function deleteService(id){
  if(!confirm('Tem a certeza que quer remover este serviço?')) return;
  let svcs=(load(KEYS.services)||[]).filter(s=>s.id!==id);
  save(KEYS.services,svcs); renderServicesTable(); renderDashboard();
  showToast('🗑️ Serviço removido.');
}

// ── MESSAGES ──
let currentFilter='all';
function filterMsgs(f, btn){
  currentFilter=f;
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  renderMessages(f);
}
function renderMessages(filter){
  const msgs=load(KEYS.messages)||[];
  let filtered=msgs;
  if(filter==='unread') filtered=msgs.filter(m=>m.status==='unread');
  else if(filter==='replied') filtered=msgs.filter(m=>m.status==='replied');
  else if(filter==='archived') filtered=msgs.filter(m=>m.status==='archived');

  document.getElementById('msgCount').textContent=`${filtered.length} mensagem(ns)`;
  const list=document.getElementById('messagesList');
  list.innerHTML='';
  if(!filtered.length){ list.innerHTML='<div style="color:var(--subtext);padding:2rem;text-align:center;">Nenhuma mensagem nesta categoria.</div>'; return; }
  filtered.forEach(m=>{
    const statusLabel={unread:'🔴 Não lida',replied:'🟢 Respondida',archived:'⬜ Arquivada'}[m.status]||m.status;
    list.innerHTML+=`<div class="msg-card ${m.status}" id="msgcard-${m.id}">
      <div class="msg-card-header">
        <div>
          <div class="msg-card-name">${m.name}</div>
          <div class="msg-card-contact">📞 ${m.contact}</div>
        </div>
        <div class="msg-card-meta">
          <span class="tag ${m.status==='replied'?'tag-active':m.status==='archived'?'':'tag-off'}">${statusLabel}</span>
        </div>
      </div>
      <div class="msg-card-body">
        <span style="color:var(--gold);font-size:0.8rem;">🛠 ${m.service}</span><br/>
        ${m.msg}
      </div>
      <div class="msg-card-footer">
        ${m.status!=='replied'?`<button class="btn-reply" onclick="replyMsg(${m.id})">✅ Marcar como Respondida</button>`:''}
        ${m.status!=='archived'?`<button class="btn-archive" onclick="archiveMsg(${m.id})">📁 Arquivar</button>`:''}
        <button class="btn-archive" onclick="deleteMsg(${m.id})" style="color:#f87171;">🗑 Remover</button>
        <span class="msg-card-time">🕐 ${m.time}</span>
      </div>
    </div>`;
  });
}
function replyMsg(id){
  let msgs=load(KEYS.messages)||[];
  msgs=msgs.map(m=>m.id===id?{...m,status:'replied'}:m);
  save(KEYS.messages,msgs); renderMessages(currentFilter); renderDashboard();
  showToast('✅ Mensagem marcada como respondida!');
}
function archiveMsg(id){
  let msgs=load(KEYS.messages)||[];
  msgs=msgs.map(m=>m.id===id?{...m,status:'archived'}:m);
  save(KEYS.messages,msgs); renderMessages(currentFilter); renderDashboard();
  showToast('📁 Mensagem arquivada.');
}
function deleteMsg(id){
  if(!confirm('Remover esta mensagem?')) return;
  let msgs=(load(KEYS.messages)||[]).filter(m=>m.id!==id);
  save(KEYS.messages,msgs); renderMessages(currentFilter); renderDashboard();
  showToast('🗑️ Mensagem removida.');
}

// ── PROGRESSO ──
function renderProgress(){
  const goals=load(KEYS.goals)||[];
  const svcs=load(KEYS.services)||[];
  const done=goals.filter(g=>g.done).length;
  const metaPct=goals.length?Math.round((done/goals.length)*100):0;

  // Cards
  const cards=[
    {title:'Metas Concluídas',val:`${done}/${goals.length}`,sub:'objectivos alcançados',pct:metaPct,color:'#c8392b',cls:'c1'},
    {title:'Serviços Activos',val:svcs.filter(s=>s.active).length,sub:'de '+svcs.length+' serviços',pct:Math.round(svcs.filter(s=>s.active).length/Math.max(svcs.length,1)*100),color:'#d4a832',cls:'c2'},
    {title:'Progresso Geral',val:metaPct+'%',sub:'concluído este mês',pct:metaPct,color:'#1db954',cls:'c3'},
    {title:'Pendentes',val:goals.filter(g=>!g.done).length,sub:'metas em aberto',pct:100-metaPct,color:'#2563eb',cls:'c4'},
  ];
  const pc=document.getElementById('progressCards');
  pc.innerHTML='';
  cards.forEach(c=>{
    pc.innerHTML+=`<div class="prog-card ${c.cls}">
      <div class="prog-card-title">${c.title}</div>
      <div class="prog-card-val">${c.val}</div>
      <div class="prog-card-sub">${c.sub}</div>
      <div class="prog-big-bar"><div class="prog-big-fill" style="width:0;background:${c.color}" data-w="${c.pct}%"></div></div>
    </div>`;
  });
  setTimeout(()=>{ pc.querySelectorAll('.prog-big-fill').forEach(b=>b.style.width=b.dataset.w); },100);

  // Goals list
  const gl=document.getElementById('goalsList');
  gl.innerHTML='';
  goals.forEach(g=>{
    gl.innerHTML+=`<div class="goal-item">
      <div class="goal-check ${g.done?'done':''}" onclick="toggleGoal(${g.id})">${g.done?'✓':''}</div>
      <div class="goal-text ${g.done?'done':''}">${g.text}</div>
      <div class="goal-date">${g.date}</div>
      <button class="btn-sm btn-del" onclick="deleteGoal(${g.id})" style="margin-left:0.5rem;">🗑</button>
    </div>`;
  });
  if(!goals.length) gl.innerHTML='<div style="color:var(--subtext);padding:1rem;">Nenhuma meta adicionada ainda.</div>';

  // Service progress
  const sp=document.getElementById('serviceProgress');
  sp.innerHTML='';
  const progData=[
    {name:'Impressão',pct:78,color:'#c8392b'},
    {name:'Digitação',pct:90,color:'#1db954'},
    {name:'Design Gráfico',pct:55,color:'#d4a832'},
    {name:'Scanner',pct:40,color:'#2563eb'},
    {name:'Fotocópia',pct:65,color:'#7c3aed'},
    {name:'Encadernação',pct:30,color:'#0891b2'},
  ];
  progData.forEach(p=>{
    sp.innerHTML+=`<div class="prog-item">
      <div class="prog-header"><span class="prog-name">${p.name}</span><span class="prog-pct">${p.pct}%</span></div>
      <div class="prog-bar-bg"><div class="prog-bar-fill" style="width:0;background:${p.color}" data-w="${p.pct}%"></div></div>
    </div>`;
  });
  setTimeout(()=>{ sp.querySelectorAll('.prog-bar-fill').forEach(b=>b.style.width=b.dataset.w); },200);
}

function toggleGoal(id){
  let goals=load(KEYS.goals)||[];
  goals=goals.map(g=>g.id===id?{...g,done:!g.done}:g);
  save(KEYS.goals,goals); renderProgress(); renderDashboard();
  showToast('🎯 Meta actualizada!');
}
function deleteGoal(id){
  if(!confirm('Remover esta meta?')) return;
  let goals=(load(KEYS.goals)||[]).filter(g=>g.id!==id);
  save(KEYS.goals,goals); renderProgress(); renderDashboard();
  showToast('🗑️ Meta removida.');
}

function openGoalModal(){ document.getElementById('goalText').value=''; document.getElementById('goalDate').value=''; document.getElementById('goalModal').classList.add('open'); }
function closeGoalModal(){ document.getElementById('goalModal').classList.remove('open'); }
function saveGoal(){
  const text=document.getElementById('goalText').value.trim();
  const date=document.getElementById('goalDate').value;
  if(!text){ showToast('Por favor insira a descrição da meta.',true); return; }
  let goals=load(KEYS.goals)||[];
  const newId=goals.length?Math.max(...goals.map(g=>g.id))+1:1;
  goals.push({id:newId,text,date:date||'Sem prazo',done:false});
  save(KEYS.goals,goals);
  closeGoalModal(); renderProgress(); renderDashboard();
  showToast('✅ Meta adicionada!');
}

// Close modals on overlay click
document.querySelectorAll('.modal-overlay').forEach(o=>{
  o.addEventListener('click',e=>{ if(e.target===o) o.classList.remove('open'); });
});
