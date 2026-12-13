import {postcardScene} from './travel-art.js';
const el=id=>document.getElementById(id);
const escape=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const catalog=await fetch('/api/review/atlas').then(r=>{if(!r.ok)throw Error('无法打开目录');return r.json();});
el('summary').textContent='共 '+catalog.length+' 处世界站点，点开可查看明信片、知识问答与出处。';
function render(){
 const q=el('search').value.trim(),theme=el('theme').value;
 const rows=catalog.filter(s=>(!theme||theme===s.theme)&&[s.place,s.stamp,s.fact,s.question,s.practice].join(' ').includes(q));
 el('count').textContent=rows.length+' 站';
 el('places').innerHTML=rows.map(s=>`<details><summary>${escape(s.place)} · ${escape(s.stamp)}</summary><article>${postcardScene(s.id)}<p>${escape(s.story)}</p><p><b>风物志</b>　${escape(s.fact)}</p><details><summary>${escape(s.question)}</summary><p>${s.choices.map(escape).join(' / ')}</p><p>答案　${escape(s.choices[s.answer])}</p></details><p><b>延伸练习</b>　${escape(s.practice)}</p><p><b>纪念物</b>　${escape(s.keepsake)}</p><a href="${escape(s.source)}" target="_blank" rel="noopener noreferrer">UNESCO 档案出处 ↗</a></article></details>`).join('');
}
render();el('search').oninput=render;el('theme').onchange=render;
el('poker').onclick=async()=>{
 const r=await fetch('/api/demo',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:'demo'})});
 if(r.ok)location.assign('/#review=poker');else el('count').textContent='示例小屋暂时打不开，请刷新再试。';
};
