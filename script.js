/* =========================================================
   CONSTRUINDO SEU KIT FÍSICO — LUCAS LIMA / DESIGN GRÁFICO
   ========================================================= */
const CONFIG = { whatsappNumber: "5577981279726" };
const screens = [...document.querySelectorAll(".screen")];
const nextBtn = document.querySelector("#next");
const backBtn = document.querySelector("#back");
const restartBtn = document.querySelector("#restart");
const progressBar = document.querySelector("#progressBar");
const stepLabel = document.querySelector("#stepLabel");
const progressCount = document.querySelector("#progressCount");
const railNum = document.querySelector("#railNum");
const totalSteps = screens.length - 1;
let current = 0;
let deliveryMode = "same";

const $ = id => document.getElementById(id);
const value = id => ($(id)?.value || "").trim();
const or = v => v || "Não informado";

function updateUI(){
  screens.forEach((screen,i)=>screen.classList.toggle("active",i===current));
  const completed = Math.max(0,current);
  progressBar.style.width = `${(completed/totalSteps)*100}%`;
  stepLabel.textContent = screens[current].dataset.label;
  progressCount.textContent = `${String(completed).padStart(2,"0")} / 04`;
  railNum.textContent = String(completed).padStart(2,"0");
  backBtn.disabled = current===0;
  nextBtn.hidden = current===screens.length-1;
  document.querySelector("#controlsCenter").textContent = current===0 ? "UM KIT, UM DESTINO." : "PREENCHA COM ATENÇÃO.";
  window.scrollTo({top:0,behavior:"smooth"});
}
function showError(message){
  const error = $("errorMessage");
  if(error) error.textContent = message || "";
}
function validateCurrent(){
  const requiredIds = {
    1:["name","phone"],
    2:["street","number","district","cep","city","state"],
    3:deliveryMode==="other" ? ["dStreet","dNumber","dDistrict","dCep","dCity","dState"] : []
  }[current] || [];
  for(const id of requiredIds){
    const field = $(id);
    if(!field.value.trim()){
      field.focus();
      showError("Ainda falta preencher um dos campos obrigatórios.");
      return false;
    }
  }
  if(current===1){
    const digits=value("phone").replace(/\D/g,"");
    if(digits.length<10){$("phone").focus();showError("Confira o número de WhatsApp informado.");return false;}
    if(value("email") && !$("email").checkValidity()){$("email").focus();showError("Confira o e-mail informado.");return false;}
  }
  showError("");
  return true;
}
function makeAddress(prefix=""){
  const ids = prefix ? ["dStreet","dNumber","dComplement","dDistrict","dCity","dState","dCep"] : ["street","number","complement","district","city","state","cep"];
  const [street,number,complement,district,city,state,cep] = ids.map(value);
  return [street+(number?", "+number:""),complement,district,`${city} - ${state.toUpperCase()}`,`CEP ${cep}`].filter(Boolean).join(", ");
}
function deliveryAddress(){
  if(deliveryMode==="same") return makeAddress();
  return `${value("receiver") ? value("receiver")+" — " : ""}${makeAddress("delivery")}`;
}
function summaryRows(){
  return [
    ["Nome",value("name")],
    ["WhatsApp",value("phone")],
    ["E-mail",or(value("email"))],
    ["Endereço",makeAddress()],
    ["Local de entrega",deliveryAddress()],
    ["Orientações",or(value("instructions"))]
  ];
}
function escapeHTML(str){
  return String(str).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function renderSummary(){
  $("summary").innerHTML=summaryRows().map(([label,val])=>`<div class="summary-row"><dt>${escapeHTML(label)}</dt><dd>${escapeHTML(val)}</dd></div>`).join("");
}
function buildMessage(){
  const rows=summaryRows();
  return `*NOVO PEDIDO — CONSTRUINDO SEU KIT FÍSICO*

*01 · IDENTIFICAÇÃO*
Nome: ${or(value("name"))}
WhatsApp: ${or(value("phone"))}
E-mail: ${or(value("email"))}

*02 · ENDEREÇO DE REFERÊNCIA*
${makeAddress()}

*03 · LOCAL DE ENTREGA*
${deliveryAddress()}

Orientações: ${or(value("instructions"))}

— enviado pelo formulário Construindo seu Kit Físico`;
}
function openWhatsApp(){
  if(!CONFIG.whatsappNumber){showError("Configure o número de WhatsApp no início do script.js.");return;}
  const url=`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(buildMessage())}`;
  window.open(url,"_blank","noopener,noreferrer");
}
function setDeliveryMode(mode){
  deliveryMode=mode;
  document.querySelectorAll(".choice").forEach(button=>button.classList.toggle("selected",button.dataset.choice===mode));
  $("otherAddress").hidden=mode!=="other";
  ["dStreet","dNumber","dDistrict","dCep","dCity","dState"].forEach(id=>$(id).required=mode==="other");
}
document.querySelectorAll(".choice").forEach(button=>button.addEventListener("click",()=>setDeliveryMode(button.dataset.choice)));
$("start").addEventListener("click",()=>{current=1;updateUI()});
nextBtn.addEventListener("click",()=>{
  if(current===0){current=1;updateUI();return;}
  if(!validateCurrent()) return;
  current=Math.min(current+1,screens.length-1);
  if(current===screens.length-1) renderSummary();
  updateUI();
});
backBtn.addEventListener("click",()=>{current=Math.max(0,current-1);showError("");updateUI()});
restartBtn.addEventListener("click",()=>{
  if(!confirm("Quer apagar as informações desta página e recomeçar?")) return;
  document.querySelectorAll("input,textarea").forEach(field=>field.value="");
  setDeliveryMode("same");current=0;showError("");updateUI();
});
$("sendWhatsApp").addEventListener("click",()=>{
  if(!validateFinal()) return;
  openWhatsApp();
});
function validateFinal(){
  for(const id of ["name","phone","street","number","district","cep","city","state"]){
    if(!value(id)){current=id==="name"||id==="phone"?1:2;updateUI();$(id).focus();showError("Falta preencher um campo obrigatório.");return false;}
  }
  if(deliveryMode==="other"){
    for(const id of ["dStreet","dNumber","dDistrict","dCep","dCity","dState"]){
      if(!value(id)){current=3;updateUI();$("otherAddress").hidden=false;$(id).focus();showError("Complete o endereço de entrega.");return false;}
    }
  }
  return true;
}
function maskCEP(input){
  input.addEventListener("input",()=>{let v=input.value.replace(/\D/g,"").slice(0,8);input.value=v.length>5?v.slice(0,5)+"-"+v.slice(5):v;});
}
maskCEP($("cep"));maskCEP($("dCep"));
updateUI();
