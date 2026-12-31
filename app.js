const STORAGE_KEY = "serviceDeskLab.v1";
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const now = () => new Date().toISOString();
const ago = (days, hours=0) => new Date(Date.now() - (days*86400000 + hours*3600000)).toISOString();
const seedTickets = [
 {id:"INC1001001",type:"Incident",short:"Unable to connect to office Wi-Fi",requester:"Priya Sharma",category:"Network",subcategory:"Wireless",impact:2,urgency:1,priority:"High",status:"New",assignee:"Unassigned",description:"User cannot connect to the corporate Wi-Fi network from the second floor. Other users in the area are also reporting intermittent connectivity.",created:ago(0,2),updated:ago(0,2),activities:[{text:"Ticket created and logged.",by:"Alex Analyst",at:ago(0,2)}]},
 {id:"INC1001002",type:"Incident",short:"Outlook is not syncing new emails",requester:"Rohan Mehta",category:"Email",subcategory:"Outlook",impact:2,urgency:2,priority:"Medium",status:"In Progress",assignee:"Jordan Lee",description:"Outlook desktop client has stopped synchronizing. Webmail is accessible. User has restarted Outlook with no improvement.",created:ago(0,5),updated:ago(0,1),activities:[{text:"Ticket created and logged.",by:"Alex Analyst",at:ago(0,5)},{text:"Assigned to Jordan Lee. Initial checks in progress.",by:"Alex Analyst",at:ago(0,1)}]},
 {id:"INC1001003",type:"Incident",short:"Laptop overheating and shutting down",requester:"Ananya Rao",category:"Hardware",subcategory:"Laptop",impact:1,urgency:1,priority:"Critical",status:"L2 Escalation",assignee:"Workplace Team (L2)",description:"Laptop becomes unusually hot and powers off during normal use. L1 diagnostics indicate a possible hardware fault.",created:ago(1),updated:ago(0,3),activities:[{text:"Ticket created and logged.",by:"Alex Analyst",at:ago(1)},{text:"Escalated to Workplace Team (L2) for hardware diagnostics.",by:"Alex Analyst",at:ago(0,3)}]},
 {id:"INC1001004",type:"Service Request",short:"Request access to shared Finance folder",requester:"Vikram Singh",category:"Access",subcategory:"File permissions",impact:2,urgency:3,priority:"Low",status:"In Progress",assignee:"Sam Patel",description:"New team member requires read access to the Finance shared folder. Manager approval has been received.",created:ago(1,3),updated:ago(0,6),activities:[{text:"Service request submitted.",by:"Alex Analyst",at:ago(1,3)},{text:"Assigned to Sam Patel; approval verified.",by:"Alex Analyst",at:ago(0,6)}]},
 {id:"INC1001005",type:"Incident",short:"VPN connection fails outside office",requester:"Neha Kapoor",category:"Network",subcategory:"VPN",impact:2,urgency:1,priority:"High",status:"Resolved",assignee:"Jordan Lee",description:"VPN client was failing authentication for a remote user. Credentials were valid and MFA was enabled.",created:ago(2),updated:ago(0,8),resolution:"Cleared cached VPN profile and re-registered MFA. User confirmed successful connection.",activities:[{text:"Ticket created and logged.",by:"Alex Analyst",at:ago(2)},{text:"VPN profile refreshed and MFA re-registered. User confirmed service restored.",by:"Jordan Lee",at:ago(0,8)}]},
 {id:"INC1001006",type:"Incident",short:"Printer not responding on floor 3",requester:"Arjun Das",category:"Hardware",subcategory:"Printer",impact:3,urgency:2,priority:"Low",status:"Closed",assignee:"Taylor Morgan",description:"Shared printer was not responding to print jobs from multiple workstations.",created:ago(4),updated:ago(1),resolution:"Restarted print spooler and reconnected the printer to the network. Test page printed successfully.",activities:[{text:"Ticket created and logged.",by:"Alex Analyst",at:ago(4)},{text:"Print spooler restarted; test page successful.",by:"Taylor Morgan",at:ago(1)},{text:"Requester confirmed resolution. Ticket closed.",by:"Alex Analyst",at:ago(1)}]},
 {id:"INC1001007",type:"Incident",short:"Password reset required for employee portal",requester:"Meera Iyer",category:"Access",subcategory:"Password",impact:3,urgency:1,priority:"Medium",status:"New",assignee:"Unassigned",description:"User is locked out of the employee portal after multiple unsuccessful login attempts.",created:ago(0,1),updated:ago(0,1),activities:[{text:"Ticket created and logged.",by:"Alex Analyst",at:ago(0,1)}]},
 {id:"INC1001008",type:"Service Request",short:"Install approved PDF reader",requester:"Karan Joshi",category:"Software",subcategory:"Application install",impact:3,urgency:3,priority:"Low",status:"New",assignee:"Unassigned",description:"Request to install the organization-approved PDF reader on a managed laptop.",created:ago(0,4),updated:ago(0,4),activities:[{text:"Service request submitted.",by:"Alex Analyst",at:ago(0,4)}]},
 {id:"INC1001009",type:"Incident",short:"Teams microphone not detected",requester:"Ishita Bose",category:"Software",subcategory:"Microsoft Teams",impact:2,urgency:2,priority:"Medium",status:"In Progress",assignee:"Taylor Morgan",description:"Microphone is not detected in Teams meetings although it works in the operating system sound settings.",created:ago(1,5),updated:ago(0,2),activities:[{text:"Ticket created and logged.",by:"Alex Analyst",at:ago(1,5)},{text:"Checking Teams device permissions and application settings.",by:"Taylor Morgan",at:ago(0,2)}]},
 {id:"INC1001010",type:"Incident",short:"Internet access unavailable in meeting room",requester:"Office Admin",category:"Network",subcategory:"LAN",impact:1,urgency:2,priority:"High",status:"L2 Escalation",assignee:"Network Team (L2)",description:"Wired network connection in the main meeting room is unavailable. Multiple meetings are affected.",created:ago(0,7),updated:ago(0,1),activities:[{text:"Ticket created and logged.",by:"Alex Analyst",at:ago(0,7)},{text:"Escalated to Network Team (L2) to investigate switch port and connectivity.",by:"Alex Analyst",at:ago(0,1)}]}
];
const seedArticles = [
 {id:"KB1001",title:"How to reset an employee account password",category:"Account & Access",body:"1. Verify the employee's identity using the approved verification process.\\n2. Open the identity management portal and locate the user account.\\n3. Initiate a password reset and issue the temporary credential through the approved secure channel.\\n4. Ask the user to sign in and create a new password.\\n5. Confirm that the account is no longer locked and document the action in the ticket.",created:ago(12)},
 {id:"KB1002",title:"Troubleshoot Outlook email synchronization",category:"Email",body:"1. Confirm that the user has network connectivity and can access webmail.\\n2. Check whether Outlook is working offline.\\n3. Restart Outlook and allow time for synchronization.\\n4. Review mailbox storage and account connection status.\\n5. If the issue persists, collect the error message and escalate to the messaging support team.",created:ago(9)},
 {id:"KB1003",title:"Basic checks for office internet connectivity",category:"Network",body:"1. Check whether the issue affects one user or multiple users.\\n2. Confirm Wi-Fi or Ethernet connection status.\\n3. Ask the user to reconnect to the approved network.\\n4. Check for a known service outage or network maintenance notice.\\n5. Record the affected location, device and test results. Escalate widespread or unresolved issues to the Network Team (L2).",created:ago(6)}
];
let state = loadState();
let activeTicketId = null;
let toastTimer;
function loadState(){try{const s=JSON.parse(localStorage.getItem(STORAGE_KEY));if(s&&Array.isArray(s.tickets)&&Array.isArray(s.articles))return s;}catch(e){}return {tickets:seedTickets,articles:seedArticles,nextNumber:1011};}
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}
function escapeHtml(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function priorityFrom(impact,urgency){const score=Number(impact)+Number(urgency);return score<=2?"Critical":score<=3?"High":score<=4?"Medium":"Low";}
function slug(s){return s.toLowerCase().replace(/\s+/g,"-");}
function fmtDate(iso){return new Date(iso).toLocaleDateString(undefined,{month:"short",day:"numeric"});}
function fmtTime(iso){return new Date(iso).toLocaleString(undefined,{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2600);}
function ticketRow(t,full=false){return `<tr class="clickable" data-ticket="${t.id}"><td><span class="ticket-id">${t.id}</span></td><td><div class="ticket-desc" title="${escapeHtml(t.short)}">${escapeHtml(t.short)}</div></td>${full?`<td>${escapeHtml(t.requester)}</td><td>${escapeHtml(t.category)}</td>`:""}<td><span class="priority priority-${slug(t.priority)}">${t.priority}</span></td><td><span class="status status-${slug(t.status)}">${t.status}</span></td>${full?"":""}<td>${escapeHtml(t.assignee)}</td>${full?`<td>${fmtDate(t.updated)}</td>`:""}</tr>`;}
function renderDashboard(){
 const ts=state.tickets,open=ts.filter(t=>!["Closed","Resolved"].includes(t.status)).length;
 $("#stat-open").textContent=open;$("#stat-progress").textContent=ts.filter(t=>t.status==="In Progress").length;
 $("#stat-escalated").textContent=ts.filter(t=>t.status==="L2 Escalation").length;
 $("#stat-resolved").textContent=ts.filter(t=>["Resolved","Closed"].includes(t.status)).length;
 $("#nav-ticket-count").textContent=ts.length;$("#queue-total").textContent=ts.length;
 $("#recent-tickets").innerHTML=[...ts].sort((a,b)=>b.updated.localeCompare(a.updated)).slice(0,5).map(t=>ticketRow(t)).join("");
 const counts=["Critical","High","Medium","Low"].map(p=>[p,ts.filter(t=>t.priority===p).length]);
 $("#priority-breakdown").innerHTML=counts.map(([p,n])=>`<div class="breakdown-row"><span>${p}</span><div class="bar"><span class="bar-${slug(p)}" style="width:${ts.length?n/ts.length*100:0}%"></span></div><b>${n}</b></div>`).join("");
}
function renderTickets(){
 const q=$("#ticket-search").value.toLowerCase(),status=$("#status-filter").value,priority=$("#priority-filter").value,type=$("#type-filter").value;
 const filtered=state.tickets.filter(t=>(!q||[t.id,t.short,t.requester,t.assignee,t.category].join(" ").toLowerCase().includes(q))&&(!status||t.status===status)&&(!priority||t.priority===priority)&&(!type||t.type===type)).sort((a,b)=>b.updated.localeCompare(a.updated));
 $("#all-tickets").innerHTML=filtered.length?filtered.map(t=>ticketRow(t,true)).join(""):`<tr><td colspan="8" style="text-align:center;padding:35px;color:#9299a5">No tickets match your filters.</td></tr>`;
 $("#ticket-result-count").textContent=`Showing ${filtered.length} of ${state.tickets.length} tickets`;
}
function renderKnowledge(){ $("#knowledge-grid").innerHTML=state.articles.map(a=>`<article class="knowledge-card"><div class="knowledge-icon">▧</div><p class="category">${escapeHtml(a.category)} · ${a.id}</p><h3>${escapeHtml(a.title)}</h3><p>${escapeHtml(a.body.slice(0,190))}${a.body.length>190?"…":""}</p><div class="article-actions"><small>Added ${fmtDate(a.created)}</small><button data-article="${a.id}">Read article →</button></div></article>`).join("");}
function render(){renderDashboard();renderTickets();renderKnowledge();}
function showView(name){$$(".view").forEach(v=>v.classList.toggle("active",v.id===`view-${name}`));$$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===name));$("#breadcrumb-current").textContent=name==="dashboard"?"Overview":name==="tickets"?"All tickets":"Knowledge base";$("#sidebar").classList.remove("open");}
function openTicketModal(ticket=null){
 $("#ticket-form").reset();$("#edit-ticket-id").value=ticket?.id||"";
 $("#ticket-modal-title").textContent=ticket?"Edit ticket":"Create a ticket";
 $("#save-ticket-btn").textContent=ticket?"Save changes":"Create ticket";
 if(ticket){$("#f-short").value=ticket.short;$("#f-type").value=ticket.type;$("#f-requester").value=ticket.requester;$("#f-category").value=ticket.category;$("#f-subcategory").value=ticket.subcategory||"";$("#f-impact").value=ticket.impact;$("#f-urgency").value=ticket.urgency;$("#f-assignee").value=ticket.assignee;$("#f-description").value=ticket.description||"";}
 $("#ticket-modal").hidden=false;$("#f-short").focus();
}
function closeModal(id){$("#"+id).hidden=true;}
function openDrawer(id){const t=state.tickets.find(x=>x.id===id);if(!t)return;activeTicketId=id;$("#drawer-ticket-id").textContent=t.id;$("#drawer-title").textContent=t.short;renderDrawer(t);$("#detail-backdrop").hidden=false;}
function renderDrawer(t){
 const next=t.status==="New"?"In Progress":t.status==="In Progress"?"L2 Escalation":t.status==="L2 Escalation"?"Resolved":t.status==="Resolved"?"Closed":null;
 const actionLabel=t.status==="New"?"Start work":t.status==="In Progress"?"Escalate to L2":t.status==="L2 Escalation"?"Mark resolved":t.status==="Resolved"?"Close ticket":"Ticket closed";
 $("#drawer-content").innerHTML=`
 <div class="drawer-section"><div style="display:flex;gap:8px;flex-wrap:wrap"><span class="priority priority-${slug(t.priority)}">${t.priority} priority</span><span class="status status-${slug(t.status)}">${t.status}</span><span class="pill neutral-pill">${t.type}</span></div><p class="drawer-description">${escapeHtml(t.description||"No additional description provided.")}</p></div>
 <div class="drawer-section"><h3>Ticket information</h3><div class="detail-meta">
 <div class="meta-item"><small>Requester</small><strong>${escapeHtml(t.requester)}</strong></div><div class="meta-item"><small>Assigned to</small><strong>${escapeHtml(t.assignee)}</strong></div>
 <div class="meta-item"><small>Category</small><strong>${escapeHtml(t.category)}${t.subcategory?" / "+escapeHtml(t.subcategory):""}</strong></div><div class="meta-item"><small>Impact / Urgency</small><strong>${t.impact} / ${t.urgency}</strong></div>
 <div class="meta-item"><small>Created</small><strong>${fmtTime(t.created)}</strong></div><div class="meta-item"><small>Last updated</small><strong>${fmtTime(t.updated)}</strong></div></div>
 <div class="drawer-actions"><button data-edit="${t.id}">Edit record</button><button class="action-primary" data-next="${t.id}" ${!next?"disabled":""}>${actionLabel}${next?" →":""}</button>${t.status==="Closed"?`<button data-reopen="${t.id}">Reopen</button>`:""}</div></div>
 <div class="drawer-section"><h3>Work notes & resolution</h3><form class="update-form" id="worknote-form"><label>Work note<textarea id="work-note" rows="2" placeholder="Record checks performed, findings or handover notes…"></textarea></label>${t.status==="L2 Escalation"?`<label>Assign escalation group<select id="l2-assignee"><option ${t.assignee==="Network Team (L2)"?"selected":""}>Network Team (L2)</option><option ${t.assignee==="Workplace Team (L2)"?"selected":""}>Workplace Team (L2)</option></select></label>`:""}${t.status==="L2 Escalation"||t.status==="In Progress"?`<label>Assign to<select id="drawer-assignee"><option ${t.assignee==="Unassigned"?"selected":""}>Unassigned</option><option ${t.assignee==="Alex Analyst"?"selected":""}>Alex Analyst</option><option ${t.assignee==="Jordan Lee"?"selected":""}>Jordan Lee</option><option ${t.assignee==="Sam Patel"?"selected":""}>Sam Patel</option><option ${t.assignee==="Taylor Morgan"?"selected":""}>Taylor Morgan</option><option>Network Team (L2)</option><option>Workplace Team (L2)</option></select></label>`:""}${t.status==="L2 Escalation"?`<label>Resolution notes<textarea id="resolution-note" rows="2" placeholder="Document the fix before resolving…">${escapeHtml(t.resolution||"")}</textarea></label>`:""}<button class="secondary-btn" type="submit">＋ Add work note</button></form></div>
 <div class="drawer-section"><h3>Activity history (${t.activities.length})</h3><div class="activity-list">${[...t.activities].reverse().map(a=>`<div class="activity"><strong>${escapeHtml(a.text)}</strong><p>By ${escapeHtml(a.by)}</p><time>${fmtTime(a.at)}</time></div>`).join("")}</div></div>`;
}
function addActivity(t,text,by="Alex Analyst"){t.activities.push({text,by,at:now()});t.updated=now();}
function transition(id,status){const t=state.tickets.find(x=>x.id===id);if(!t)return;
 if(status==="L2 Escalation"&&t.status!=="In Progress"){toast("Start work before escalating this ticket.");return;}
 if(status==="Resolved"){const note=$("#resolution-note")?.value.trim()||t.resolution||"";if(!note){toast("Add resolution notes before resolving.");$("#resolution-note")?.focus();return;}t.resolution=note;}
 if(status==="Closed"&&!t.resolution){toast("Add resolution notes before closing.");return;}
 const old=t.status;t.status=status;
 if(status==="L2 Escalation"){t.assignee=$("#l2-assignee")?.value||"Network Team (L2)";}
 addActivity(t,`Status changed: ${old} → ${status}.`);
 save();render();renderDrawer(t);toast(`${t.id} moved to ${status}.`);
}
function saveTicket(e){e.preventDefault();const id=$("#edit-ticket-id").value;const data={short:$("#f-short").value.trim(),type:$("#f-type").value,requester:$("#f-requester").value.trim(),category:$("#f-category").value,subcategory:$("#f-subcategory").value.trim(),impact:Number($("#f-impact").value),urgency:Number($("#f-urgency").value),assignee:$("#f-assignee").value,description:$("#f-description").value.trim()};
 if(id){const t=state.tickets.find(x=>x.id===id);Object.assign(t,data,{priority:priorityFrom(data.impact,data.urgency)});addActivity(t,"Ticket details updated.");toast(`${id} updated.`);}
 else{const num=state.nextNumber++;const ticket={id:`INC${num}`, ...data,priority:priorityFrom(data.impact,data.urgency),status:"New",created:now(),updated:now(),activities:[{text:"Ticket created and logged.",by:"Alex Analyst",at:now()}]};state.tickets.push(ticket);toast(`${ticket.id} created successfully.`);}
 save();closeModal("ticket-modal");render();if(activeTicketId){const t=state.tickets.find(x=>x.id===activeTicketId);if(t)renderDrawer(t);}
}
function exportCsv(){const cols=["id","type","short","requester","category","subcategory","impact","urgency","priority","status","assignee","description","resolution","created","updated"];const csv=[cols.join(","),...state.tickets.map(t=>cols.map(k=>`"${String(t[k]??"").replace(/"/g,'""')}"`).join(","))].join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="service-desk-tickets.csv";a.click();URL.revokeObjectURL(a.href);toast("Ticket data exported to CSV.");}
function bind(){
 $$("[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
 $$("[data-go]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.go)));
 ["#new-ticket-top","#new-ticket-main","#new-ticket-list"].forEach(s=>$(s).addEventListener("click",()=>openTicketModal()));
 $$("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal(b.dataset.close)));
 $$(".modal-backdrop").forEach(b=>b.addEventListener("click",e=>{if(e.target===b)b.hidden=true;}));
 $("#ticket-form").addEventListener("submit",saveTicket);
 ["#ticket-search","#status-filter","#priority-filter","#type-filter"].forEach(s=>$(s).addEventListener("input",renderTickets));
 $("#export-csv").addEventListener("click",exportCsv);
 $("#all-tickets").addEventListener("click",e=>{const tr=e.target.closest("[data-ticket]");if(tr)openDrawer(tr.dataset.ticket);});
 $("#recent-tickets").addEventListener("click",e=>{const tr=e.target.closest("[data-ticket]");if(tr){showView("tickets");openDrawer(tr.dataset.ticket);}});
 $("#close-drawer").addEventListener("click",()=>$("#detail-backdrop").hidden=true);
 $("#detail-backdrop").addEventListener("click",e=>{if(e.target.id==="detail-backdrop")e.currentTarget.hidden=true;});
 $("#drawer-content").addEventListener("click",e=>{
  const edit=e.target.closest("[data-edit]");if(edit){const t=state.tickets.find(x=>x.id===edit.dataset.edit);$("#detail-backdrop").hidden=true;openTicketModal(t);return;}
  const next=e.target.closest("[data-next]");if(next){const t=state.tickets.find(x=>x.id===next.dataset.next);const n={"New":"In Progress","In Progress":"L2 Escalation","L2 Escalation":"Resolved","Resolved":"Closed"}[t.status];if(n)transition(t.id,n);return;}
  const reopen=e.target.closest("[data-reopen]");if(reopen){const t=state.tickets.find(x=>x.id===reopen.dataset.reopen);t.status="In Progress";addActivity(t,"Ticket reopened and returned to In Progress.");save();render();renderDrawer(t);toast(`${t.id} reopened.`);}
 });
 $("#drawer-content").addEventListener("submit",e=>{if(e.target.id!=="worknote-form")return;e.preventDefault();const t=state.tickets.find(x=>x.id===activeTicketId);const note=$("#work-note").value.trim();const assignee=$("#drawer-assignee")?.value;if(assignee&&assignee!==t.assignee){t.assignee=assignee;addActivity(t,`Assigned to ${assignee}.`);}if(note)addActivity(t,`Work note: ${note}`);if(!note&&!assignee){toast("Enter a work note or change the assignee.");return;}save();render();renderDrawer(t);toast("Ticket activity updated.");});
 $("#new-article").addEventListener("click",()=>{$("#article-form").reset();$("#article-modal").hidden=false;});
 $("#article-form").addEventListener("submit",e=>{e.preventDefault();const n=state.articles.length+1001;state.articles.push({id:`KB${n}`,title:$("#article-title").value.trim(),category:$("#article-category").value,body:$("#article-body").value.trim(),created:now()});save();renderKnowledge();closeModal("article-modal");toast("Knowledge article saved.");});
 $("#knowledge-grid").addEventListener("click",e=>{const b=e.target.closest("[data-article]");if(!b)return;const a=state.articles.find(x=>x.id===b.dataset.article);alert(`${a.id} · ${a.title}\n\n${a.body}`);});
 $("#mobile-menu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
 document.addEventListener("keydown",e=>{if(e.key==="Escape"){$("#ticket-modal").hidden=true;$("#article-modal").hidden=true;$("#detail-backdrop").hidden=true;$("#sidebar").classList.remove("open");}});
}
bind();render();save();
