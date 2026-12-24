const el = id => document.getElementById(id);
const projects={
drive:['EV Cloud Simulation Platform','How much energy does extra payload cost?','A 1,500 kg EV follows the same 30-minute city drive up a 2° incline. Only the payload changes.','ev-cloud-simulation-platform',[['Payload in kg',[0,100,200,250,350,500],200]]],
risk:['EV Risk Advisor','What happens when the risk threshold falls?','A Random Forest scores 300 simulated drives, half labeled high risk. Every scenario still goes through the simulator.','ev-risk-advisor',[['Flag a drive at or above',[0.2,0.35,0.5,0.65,0.8],0.5]]],
ledger:['ReconcileIQ','Which payments can be matched automatically?','The same synthetic ledger contains 4,995 unique payments and 5,049 expected invoice allocations.','reconcileiq-invoice-reconciliation',[['Matching method',['Exact','Enhanced'],'Enhanced']]],
leads:['LeadWise','Which customers rise to the top of the list?','A logistic model ranks 8,238 later records from the UCI bank marketing dataset. Change how much of the ranked list you examine.','leadwise-bank-marketing',[['Share of records (%)',[5,10,20,30,50,100],10]]],
cash:['CapitalFlow','Can a business end the year with cash and still face a shortfall?','Change payment terms for a fictional business over 12 months. All other inputs keep their baseline values.','capitalflow-working-capital',[['Customer collection days',[30,45,60,75],60],['Supplier payment days',[15,30,45],30]]]
};
const bars=(list,max)=>list.map(([label,n,suffix=''])=>'<div class="label"><span>'+label+'</span><b>'+n+suffix+'</b></div><div class="bar"><div style="width:'+100*n/max+'%"></div></div>').join('');
function trend(v){
const line=(data,color)=>'<polyline points="'+data.map((y,x)=>(42+x*6.7)+','+(163-30*y)).join(' ')+'" fill="none" stroke="'+color+'" stroke-width="3" stroke-linejoin="round"/>';
return '<svg role="img" aria-label="Cumulative energy in kilowatt hours over 30 minutes" viewBox="0 0 465 192" fill="#b9d2ce" font-size="12">'+[0,1,2,3,4,5].map(y=>'<path d="M42 '+(163-y*30)+'h402" stroke="#375459"/><text x="22" y="'+(167-y*30)+'">'+y+'</text>').join('')+line(samples.drive[0][2],'#ffc279')+line(v,'#82edd0')+'<text x="42" y="184">0 min</text><text x="402" y="184">30 min</text></svg><div class="label"><span style="color:#82edd0">Selected · kWh</span><span style="color:#ffc279">0 kg baseline</span></div>';
}
function show(a,b,chart,finding){
el('metrics').innerHTML=[a,b].map(([name,value])=>'<div><span>'+name+'</span><strong>'+value+'</strong></div>').join('');
el('chart').innerHTML=chart;
el('finding').textContent=finding;
}
let active,values;
function render(){
const [a,b]=values;
if(active==='drive'){
 const [k,temp,curve]=samples.drive[a];
 show(['Energy used',k.toFixed(3)+' kWh'],['Peak temperature',temp.toFixed(2)+' °C'],trend(curve),'The route stays at 15.144 km. At '+a+' kg the model uses '+(k-samples.drive[0][0]).toFixed(3)+' kWh more than the empty vehicle.');
}else if(active==='risk'){
 const [,miss,fp]=samples.risk.find(r=>r[0]===a);
 show(['High-risk drives missed',miss+' / 150'],['False alarms',fp+' / 150'],bars([['Missed high',miss],['False alarms',fp]],60),'At this threshold, '+(150-miss)+' high-risk drives are flagged. Moving from 0.50 to 0.35 catches four more but adds 15 false alarms. These are synthetic labels.');
}else if(active==='ledger'){
 const exact=a==='Exact',n=exact?1983:4361;
 show(['Allocation recall',(n/5049*100).toFixed(2)+'%'],['Correct allocations',n.toLocaleString('en-US')],bars([['Recovered',n],['Still unmatched',5049-n]],5049),exact?'The exact rule requires a matching reference and balance. A payment covering several invoices can fall through.':'The enhanced rules recover 2,378 additional allocations. Of the unique payments, 759 still require a reviewer.');
}else if(active==='leads'){
 const [n,h]=samples.leads[a],rate=100*h/n,base=100*2540/8238;
 show(['Subscriptions',h+' / '+n],['Lift over all records',(rate/base).toFixed(2)+'×'],bars([['Selected group',+rate.toFixed(2),'%'],['All records',+base.toFixed(2),'%']],100),'These are historical outcomes among the top '+a+'% of records. They cannot establish how many subscriptions the calls caused.');
}else{
 const [, ,gap,end]=samples.gaps.find(row=>row[0]===a&&row[1]===b);
 show(['Peak gap · ₹ lakh',gap.toFixed(2)],['Closing cash · ₹ lakh',end.toFixed(2)],bars(samples.gaps.filter(r=>r[1]===b).map(([delay,,g])=>[delay+' days to collect',g,' lakh']),40),gap?'The peak deficit occurs in '+(a===30?'April':a===45?'October':'November')+'. The year-end balance alone would understate the cash needed during the year.':'All monthly closing balances stay nonnegative in this scenario. The chart compares collection times at the selected supplier terms.');
}}
function openProject(){
 const key=location.hash.slice(1);active=Object.hasOwn(projects,key)?key:'drive';
 const [name,title,setup,slug,fields]=projects[active];
 values=fields.map(f=>f[2]);
 document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 el('tag').textContent=name;el('question').textContent=title;el('setup').textContent=setup;
 el('source').href='https://github.com/Eswar-Sai-Penubadi/'+slug;
 el('controls').replaceChildren();
 fields.forEach(([title,options,start],i)=>{
  const group=document.createElement('fieldset'),legend=document.createElement('legend');legend.textContent=title;group.append(legend);
  options.forEach(option=>{const btn=document.createElement('button');btn.textContent=option;btn.setAttribute('aria-pressed',option===start);btn.onclick=()=>{group.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===btn));values[i]=option;render()};group.append(btn)});
  el('controls').append(group)
 });
 render();
}
addEventListener('hashchange',openProject);
openProject();