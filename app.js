const agents = [
  ["NOVA CORE","✦","Coordena solicitações e distribui tarefas."],
  ["NOVA RESEARCH","⌕","Pesquisa, compara informações e verifica fontes."],
  ["NOVA CLAUDE","✳","Perfil preparado para integração com Anthropic."],
  ["NOVA GPT","◎","Perfil preparado para integração com OpenAI."],
  ["NOVA CREATIVE","✧","Cria ideias, roteiros e materiais para YouTube."],
  ["NOVA ANALYST","◈","Analisa qualidade e identifica problemas."]
];
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
let tasks = JSON.parse(localStorage.getItem("nova_tasks") || "[]");
let messages = JSON.parse(localStorage.getItem("nova_messages") || "[]");
function toast(t){const el=$("#toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400)}
function save(){localStorage.setItem("nova_tasks",JSON.stringify(tasks));localStorage.setItem("nova_messages",JSON.stringify(messages));}
function renderAgents(){
  $("#miniAgents").innerHTML=agents.slice(1).map(a=>`<div class="mini-agent"><span class="mini-symbol">${a[1]}</span><div><b>${a[0]}</b><small>${a[2]}</small></div><span class="tag off">PREPARADO</span></div>`).join("");
  $("#agentGrid").innerHTML=agents.map(a=>`<article class="agent-card"><div class="symbol">${a[1]}</div><h3>${a[0]}</h3><p>${a[2]}</p><span class="tag off">${a[0]==="NOVA CORE"?"LOCAL":"AGUARDANDO CONEXÃO"}</span></article>`).join("");
}
function renderTasks(){
  $("#taskCount").textContent=tasks.length;
  $("#taskList").innerHTML=tasks.map((t,i)=>`<div class="task-item"><span>▤</span><div><b>${escapeHtml(t.title)}</b><small>${escapeHtml(t.agent)} · ${new Date(t.created).toLocaleString("pt-BR")}</small></div><button data-remove="${i}">Excluir</button></div>`).join("");
  $("#emptyTasks").style.display=tasks.length?"none":"block";
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function appendMessage(role,text,saveIt=true){
  const el=document.createElement("div");el.className="message "+role;
  const b=document.createElement("b");b.textContent=role==="user"?"VOCÊ":"NOVA CORE";
  const p=document.createElement("p");p.textContent=text;el.append(b,p);$("#chatLog").append(el);$("#chatLog").scrollTop=$("#chatLog").scrollHeight;
  if(saveIt){messages.push({role,text});save();}
}
function renderMessages(){messages.forEach(m=>appendMessage(m.role,m.text,false));}
function respond(text){
  const t=text.toLowerCase();
  if(/criar tarefa|nova tarefa|adicionar tarefa/.test(t)){showView("tasks");toast("Preencha o título e toque em Adicionar.");return "Abri o painel de tarefas. Escreva o título, escolha o agente responsável e toque em Adicionar.";}
  if(/youtube|vídeo|video|roteiro/.test(t)){return "Posso organizar um projeto de vídeo. Nesta versão local ainda não gero roteiro com IA externa. Primeiro conectaremos um modelo com segurança; por enquanto, você pode registrar a produção como tarefa.";}
  if(/claude|chatgpt|openai|anthropic|conectar/.test(t)){showView("settings");return "Abri Conexões. As APIs ainda não estão conectadas. A próxima etapa será configurar um backend seguro, sem expor chaves no aplicativo.";}
  if(/agentes|equipe/.test(t)){showView("agents");return "Abri a equipe de agentes. Os perfis estão configurados, mas os modelos externos aguardam conexão.";}
  if(/autoriza|segurança|seguranca|permiss/.test(t)){showView("security");return "Abri as regras de segurança. Nenhuma ação externa é executada nesta versão.";}
  return "Recebi sua solicitação e posso registrá-la como tarefa. Para raciocinar com um modelo de IA real, precisamos conectar uma API por um servidor seguro. Não vou fingir que uma integração está ativa.";
}
$("#chatForm").addEventListener("submit",e=>{
  e.preventDefault();const input=$("#chatInput"),v=input.value.trim();if(!v)return;
  appendMessage("user",v);input.value="";const r=respond(v);setTimeout(()=>appendMessage("assistant",r),180);
});
function showView(id){
  $$(".view").forEach(v=>v.classList.toggle("active",v.id===id));
  $$(".nav").forEach(n=>n.classList.toggle("active",n.dataset.view===id));
  const titles={home:"Visão geral",agents:"Agentes",tasks:"Tarefas",security:"Autorizações",settings:"Conexões"};
  $("#pageTitle").textContent=titles[id]||"NOVA IA";$("#sidebar").classList.remove("open");window.scrollTo(0,0);
}
$$(".nav").forEach(n=>n.addEventListener("click",()=>showView(n.dataset.view)));
$$("[data-goto]").forEach(n=>n.addEventListener("click",()=>showView(n.dataset.goto)));
$("#menuBtn").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
function openNewTask(){showView("tasks");$("#taskTitle").focus();}
$("#newTaskBtn").addEventListener("click",openNewTask);$("#newTaskBtn2").addEventListener("click",openNewTask);
$("#saveTask").addEventListener("click",()=>{
  const title=$("#taskTitle").value.trim();if(!title){toast("Digite o título da tarefa.");return;}
  tasks.unshift({title,agent:$("#taskAgent").value,created:Date.now()});save();renderTasks();$("#taskTitle").value="";toast("Tarefa salva neste aparelho.");
});
$("#taskList").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(!b)return;tasks.splice(Number(b.dataset.remove),1);save();renderTasks();});
const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
$("#micBtn").addEventListener("click",()=>{
  if(!SpeechRecognition){toast("Reconhecimento de voz não disponível neste navegador. Tente Chrome.");return;}
  const rec=new SpeechRecognition();rec.lang="pt-BR";rec.interimResults=false;rec.maxAlternatives=1;
  $("#voiceHint").textContent="Ouvindo... fale seu comando.";
  rec.onresult=e=>{$("#chatInput").value=e.results[0][0].transcript;$("#voiceHint").textContent="Voz convertida em texto. Revise e envie.";};
  rec.onerror=()=>{$("#voiceHint").textContent="Não foi possível reconhecer a voz. Verifique a permissão do microfone.";};
  rec.onend=()=>{if($("#voiceHint").textContent==="Ouvindo... fale seu comando.")$("#voiceHint").textContent="Enter para enviar · microfone depende do suporte do navegador";};
  try{rec.start();}catch(e){toast("Não foi possível iniciar o microfone.");}
});
renderAgents();renderTasks();renderMessages();
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
