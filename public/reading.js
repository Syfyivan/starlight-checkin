import {textChapters} from './book-text.js';
export function readingUI({getState,canAct,api,refresh,render,esc,field,textarea,actions,openDialog,toast}){
  let scope='',library=null,opened=null,search=[],external=[],quark=[],searchRequest=0,sourceMessage='',searchTerm='',chapter=0,readStyle='paper',simplify,appearance={size:18};
  try{const saved=JSON.parse(localStorage.getItem('starlight-reader-appearance')||'{}');if(Number.isInteger(saved.size)&&saved.size>=16&&saved.size<=26)appearance.size=saved.size;}catch{}
  const display=text=>simplify(String(text));
  const current=()=>getState(),query=()=>'?space_id='+encodeURIComponent(current().space.id);
  async function load(page){
    const key=current().user.id+':'+current().space.id;if(key!==scope){scope=key;library=null;opened=null;search=[];external=[];quark=[];searchRequest++;sourceMessage='';searchTerm='';chapter=0;}
    if(page!=='reading')return;if(!simplify)({simplify}=await import('./vendor/book-display.js'));library=await api('reading/library'+query());if(opened)opened=await api('reading/book'+query()+'&book_id='+encodeURIComponent(opened.book.id)+'&chapter='+chapter);
  }
  const link=()=>'<button class="text-btn" data-page="reading">▤ 阅读小屋</button>';
  const ruleText=r=>r.enabled?`读完一本 +${r.finish} 币 · 每条笔记 +${r.note} 币（每本前 ${r.noteLimit} 条）`:'暂未开启阅读奖励，阅读进度与笔记照常保存。';
  function rules(){const r=library.rules;openDialog('阅读奖励规则',`<p>${esc(ruleText(r))}</p><p class="subtext">读完所有章节并写下至少 40 字读后小结后可领整本奖励；单条笔记至少 20 字，相同内容不重复计奖。少于 1,000 字的短文不发币，阅读奖励不占每日任务上限。</p><p class="subtext">进度、笔记和小结对本小屋可见；本人导入的正文仅自己可读。</p>${library.canConfigure&&current().space.status==='active'?`<form id="reading-rules-form" data-version="${r.version}"><label class="check-label"><input name="enabled" type="checkbox" ${r.enabled?'checked':''}> 开启阅读奖励</label><div class="form-row mt">${field('读完一本奖励（币）','finish','number',r.finish,'required min="0" max="10000"')}${field('每条笔记奖励（币）','note','number',r.note,'required min="0" max="100"')}</div>${field('每本有奖笔记上限（条）','noteLimit','number',r.noteLimit,'required min="0" max="20"')}${actions('保存规则')}</form>`:'<button class="btn" data-action="close">知道了</button>'}`);}
  async function findBooks(term){
    const request=++searchRequest;
    const r=await api('reading/search?q='+encodeURIComponent(term),undefined,{timeout:25000});
    if(request!==searchRequest)return;
    searchTerm=term;search=r.books;external=r.external||[];quark=r.quark||[];sourceMessage=r.message;render();
  }
  function publisherResults(){
    if(!external.length)return '';
    return '<div class="book-search-results publisher-results">'+external.map(b=>`<article><div><strong>${esc(b.title)}</strong><p>${esc(display(b.author))}</p><small>外站试读 · 豆瓣阅读 · 简体文字，全本按平台规则获取</small></div><a class="btn secondary sm" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">试读简体文字 ↗</a></article>`).join('')+'</div>';
  }
  function stationResults(books){
    return books.length?`<div class="book-search-results">${books.map(b=>`<article><span class="book-mini" aria-hidden="true">▤</span><div><strong>${esc(display(b.title))}</strong><p>${esc(display(b.author||'作者未标注'))}</p><small>站内全文 · ${esc(b.language||'')} · ${esc(b.provider||'古腾堡')} · ${esc(b.format||'文字版')}</small></div><button class="btn secondary sm" data-action="reading-get" data-id="${esc(b.id)}">加入并阅读</button></article>`).join('')}</div>`:'';
  }
  function quarkResults(){
    if(!quark.length)return '';
    return '<section><h3>夸克网盘文件</h3><p class="field-help">在夸克下载后，回这里点“导入我的书”。</p><div class="book-search-results">'+quark.map(b=>{
      const size=b.size<1024*1024?Math.ceil(b.size/1024)+' KB':(b.size/1024/1024).toFixed(1)+' MB';
      if(b.fileLink)return `<article><div><strong><a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${esc(display(b.name))} ↗</a></strong><p>夸克单本分享 · ${esc(b.format)} · ${size}</p></div></article>`;
      return `<article><div><strong>${esc(display(b.name))}</strong><p>${esc(display(b.folder))}</p><small>外站文件 · ${esc(b.format)} · ${size}${b.note?" · "+esc(b.note):""}</small> <button class="text-btn" data-action="reading-copy-name" data-name="${esc(b.name)}">复制文件名</button></div><a class="btn secondary sm" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${b.folderLink?"打开所在目录":"打开合集"} ↗</a></article>`;
    }).join('')+'</div></section>';
  }
  function page(){
    if(!library)return '<p role="status">正在加载书架…</p>';
    if(opened)return reader();
    return `<section class="reading-home"><div class="compact-heading"><div><h1>${library.isSelf?'阅读小屋':'伙伴的书架'}</h1><p class="subtext">${esc(ruleText(library.rules))}</p></div><button class="text-btn" data-action="reading-rules">阅读规则</button></div>
    ${canAct()?`<div class="reading-find"><form id="reading-search-form"><label class="sr-only" for="book-search">搜索书名</label><input id="book-search" name="search" value="${esc(searchTerm)}" maxlength="100" placeholder="搜索中文书名或作者"><button class="btn" type="submit">搜索</button></form><button class="btn secondary" data-action="reading-import">导入电子书</button></div><p class="field-help">常见分类：<button class="text-btn" data-action="reading-browse" data-term="儿童故事">儿童故事</button> · <button class="text-btn" data-action="reading-browse" data-term="古诗文">古诗文</button></p>${sourceMessage?'<p class="reading-source-status" role="status">'+esc(sourceMessage)+(searchTerm.trim()?' <a href="https://read.douban.com/search?q='+encodeURIComponent(searchTerm)+'" target="_blank" rel="noopener noreferrer">在豆瓣阅读搜索 ↗</a>':'')+'</p>':''}${stationResults(search)}${publisherResults()}${quarkResults()}`:''}
    <div class="reading-shelf-head"><h2>${library.isSelf?'我的书架':'阅读进展'}</h2><small>${library.books.length} 本</small></div><div class="book-shelf">${library.books.length?library.books.map((b,i)=>`<button class="shelf-book" data-action="reading-open" data-id="${b.id}"><span class="book-cover book-color-${i%4}"><small>${esc(b.author||'佚名')}</small><strong>${esc(display(b.title))}</strong><span>${b.chapter_count} 节</span></span><span class="book-progress"><strong>${b.finished?'已读完':Math.round(b.readCount/b.chapter_count*100)+'%'} <span>· ${b.notes} 条笔记</span></strong><progress max="${b.chapter_count}" value="${b.readCount}"></progress><small>${b.finished?'查看笔记':library.isSelf?'继续阅读 →':'查看进度 →'}</small></span></button>`).join(''):'<div class="reading-empty"><span aria-hidden="true"><svg class="icon" viewBox="0 0 24 24"><path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Zm0 0v15"/></svg></span><h3>书架还是空的</h3><p>搜索一本中文书，或导入手边的 EPUB / TXT。</p></div>'}</div></section>`;
  }
  function reader(){const d=opened,b=d.book,self=d.content!==null,done=d.readChapters.includes(chapter),complete=d.readChapters.length===d.chapters.length,earns=d.rules.enabled&&b.characters>=1000;
    return `<section class="book-reader reading-${readStyle}"><div class="reader-toolbar"><button class="text-btn" data-action="reading-back">← 书架</button><strong>${esc(display(b.title))}</strong><button class="text-btn" data-action="reading-rules">阅读规则</button></div><div class="reader-meta">${esc(display(b.author))} · ${d.readChapters.length}/${d.chapters.length} 节已读 ${d.finished?'· 已读完':''}</div>
    ${self?`<div class="reader-controls"><label>目录 <select id="reading-chapter">${d.chapters.map(c=>`<option value="${c.ordinal}" ${chapter===c.ordinal?'selected':''}>${c.ordinal+1}. ${esc(display(c.title))}</option>`).join('')}</select></label><button class="text-btn" data-action="reading-appearance">排版</button><button class="text-btn" data-action="reading-style">${readStyle==='paper'?'夜读':'纸色'}</button></div><article class="reader-text reader-size-${appearance.size}"><h2>${esc(display(d.chapters[chapter].title))}</h2>${d.content.split('\n').filter(p=>p.trim()).filter((p,i)=>i!==0||p.trim()!==d.chapters[chapter].title).map(p=>`<p>${esc(display(p))}</p>`).join('')}</article><div class="reader-bottom"><button class="btn secondary" data-action="reading-chapter" data-index="${chapter-1}" ${chapter===0?'disabled':''}>上一节</button>${canAct()?`<button class="btn" data-action="reading-done" ${done?'disabled':''}>${done?'本节已读':'标记本节已读'}</button>`:''}<button class="btn secondary" data-action="reading-chapter" data-index="${chapter+1}" ${chapter===d.chapters.length-1?'disabled':''}>下一节</button></div>`:'<div class="notice soft">当前仅展示伙伴的阅读进度与笔记；本人导入的电子书正文不对外公开。</div>'}
    <section class="reading-notes"><div class="reading-shelf-head"><h2>阅读笔记</h2>${canAct()?'<button class="btn secondary sm" data-action="reading-note">写笔记</button>':''}</div>${d.finished?`<article class="book-reflection"><h3>读后小结 · +${d.finishCoins} 币</h3><p>${esc(d.review)}</p></article>`:canAct()?`<button class="btn" data-action="reading-finish" ${complete?'':'disabled'}>写读后小结并完结</button><p class="field-help">${!earns?'可正常记笔记与小结，本次阅读不发放学习币。':complete?'写完读后小结后可领取整本奖励。':'读完所有章节后，可写小结领取整本奖励。'}</p>`:''}${d.notes.map(n=>`<article class="reading-note"><small>第 ${n.chapter+1} 节 · ${esc(new Date(n.created).toLocaleDateString('zh-CN'))} · +${n.coins} 币</small><p>${esc(n.text)}</p></article>`).join('')||'<p class="subtext mt">还没有笔记。</p>'}</section><footer class="reader-source">${b.source_url?`书源：<a href="${esc(b.source_url)}" target="_blank" rel="noopener noreferrer">${esc(b.source_name)}</a>`:'书源：本地导入'}</footer></section>`;
  }
  async function open(id,index){opened=await api('reading/book'+query()+'&book_id='+encodeURIComponent(id)+(index===undefined?'':'&chapter='+index));chapter=opened.position;
    render();scrollTo({top:0});
  }
  async function click(action,el){
    if(!action.startsWith('reading-'))return false;
    if(action==='reading-copy-name'){
      const name=el.dataset.name;
      try{await navigator.clipboard.writeText(name);toast('已复制完整文件名');}
      catch{openDialog('复制完整文件名',`<input class="full-width" id="reading-copy-name" readonly value="${esc(name)}"><p class="field-help">选中文件名后复制。</p>`);document.querySelector('#reading-copy-name')?.select();}
    }
    if(action==='reading-rules')rules();
    if(action==='reading-browse')await findBooks(el.dataset.term);
    if(action==='reading-back'){opened=null;render();scrollTo({top:0});}
    if(action==='reading-open')await open(el.dataset.id);
    if(action==='reading-appearance')openDialog('阅读排版',`<form id="reading-appearance-form">${field('字号（px）','size','number',appearance.size,'min="16" max="26" required')}${actions('应用')}</form>`);
    if(action==='reading-style'){readStyle=readStyle==='paper'?'night':'paper';render();}
    if(action==='reading-chapter'){await move(Number(el.dataset.index));}
    if(action==='reading-import'&&canAct())openDialog('导入电子书',`<form id="reading-import-form"><label class="field">选择文件<input name="file" type="file" accept=".epub,.mobi,.txt,.md,.markdown" required></label>${field('TXT / Markdown 书名','title','text','','maxlength="160" placeholder="留空则使用文件名"')}<p class="field-help">支持未加密 EPUB / MOBI（10 MB 内）及 TXT / Markdown（2 MB 内），均在本机解析并仅保存正文。</p>${actions('解析并加入书架')}</form>`);
    if(action==='reading-get'&&canAct()){el.disabled=true;el.textContent='正在获取…';try{const r=await api('reading/download',{source_id:/^(ws|oa|ed):/.test(el.dataset.id)?el.dataset.id:Number(el.dataset.id)},{timeout:70000});await load('reading');await open(r.book_id);}finally{if(el.isConnected){el.disabled=false;el.textContent='加入并阅读';}}}
    if(action==='reading-done'&&canAct()){await api('reading/position',{book_id:opened.book.id,chapter,done:true});await open(opened.book.id,chapter);toast('本节已标记完成');}
    if(['reading-note','reading-finish'].includes(action)&&canAct()){const finish=action==='reading-finish';openDialog(finish?'读后小结':'写阅读笔记',`<form id="${finish?'reading-finish-form':'reading-note-form'}" data-id="${opened.book.id}" data-chapter="${chapter}" data-version="${opened.rules.version}"><p>${esc(opened.book.title)} · ${finish?'整本小结':'第 '+(chapter+1)+' 节'}</p>${textarea(finish?'读后小结':'本节笔记',finish?'review':'text','','required minlength="'+(finish?40:20)+'" maxlength="2000" rows="6"')}<p class="field-help">${finish?'至少 40 字，整本奖励限领一次。':'至少 20 字，相同笔记不重复计奖。'}</p>${actions(finish?'提交小结并完结':'保存笔记')}</form>`);}
    return true;
  }
  async function move(index){if(!opened||index<0||index>=opened.chapters.length)return;if(canAct())await api('reading/position',{book_id:opened.book.id,chapter:index});await open(opened.book.id,index);}
  document.addEventListener('change',e=>{if(e.target.id==='reading-chapter')move(Number(e.target.value)).catch(e=>toast(e.message));});
  async function parseFile(file,title){
    if(/\.(epub|mobi)$/i.test(file.name)){
      if(file.size>10*1024*1024)throw new Error('EPUB 和 MOBI 最大 10 MB，请选择小一点的文件');
      const buffer=await file.arrayBuffer();return new Promise((resolve,reject)=>{const worker=new Worker(new URL('./ebook-worker.js',import.meta.url)),timer=setTimeout(()=>{worker.terminate();reject(new Error('这本书解析时间太长，请换成 TXT 试试'));},20000);const close=()=>{clearTimeout(timer);worker.terminate();};worker.onmessage=e=>{close();e.data.error?reject(new Error(e.data.error)):resolve(e.data.book);};worker.onerror=()=>{close();reject(new Error('解析器没有正常启动，请刷新后再试'));};worker.postMessage({buffer,name:file.name},[buffer]);});
    }
    if(!/\.(txt|md|markdown)$/i.test(file.name))throw new Error('请选择 EPUB、MOBI、TXT 或 Markdown');
    if(file.size>2*1024*1024)throw new Error('请选择 2 MB 以内的 TXT 或 Markdown');
    const data=await file.arrayBuffer();let text;try{text=new TextDecoder('utf-8',{fatal:true}).decode(data);}catch{text=new TextDecoder('gb18030',{fatal:true}).decode(data);}
    return {title:title||file.name.replace(/\.[^.]+$/,''),chapters:textChapters(text)};
  }
  async function submit(form,data,formData,key){
    if(!form.id.startsWith('reading-'))return false;
    if(form.id==='reading-search-form'){await findBooks(data.search);return true;}
    if(form.id==='reading-appearance-form'){appearance={size:Math.round(Math.max(16,Math.min(26,Number(data.size)||18)))};try{localStorage.setItem('starlight-reader-appearance',JSON.stringify(appearance));}catch{}document.querySelector('#dialog').close();render();return true;}
    if(form.id==='reading-rules-form'){await api('reading/rules',{enabled:formData.has('enabled'),finish:Number(data.finish),note:Number(data.note),noteLimit:Number(data.noteLimit),version:form.dataset.version},{key});document.querySelector('#dialog').close();await load('reading');render();toast('阅读规则已保存');return true;}
    if(!canAct())throw new Error('这项阅读记录由领奖人自己完成');
    if(form.id==='reading-import-form'){const file=formData.get('file');if(!file?.size)throw new Error('请选择一个文件');const button=form.querySelector('[type="submit"]');button.textContent='正在本机解析…';const book=await parseFile(file,data.title);button.textContent='正在保存正文…';const r=await api('reading/import',{book},{key});document.querySelector('#dialog').close();await load('reading');await open(r.book_id);toast(r.existing?'已恢复阅读进度':'已加入书架');return true;}
    const finish=form.id==='reading-finish-form';const r=await api(finish?'reading/finish':'reading/note',{book_id:form.dataset.id,chapter:Number(form.dataset.chapter),version:form.dataset.version,...(finish?{review:data.review}:{text:data.text})},{key});document.querySelector('#dialog').close();await refresh();toast(r.coins?'已保存，+'+r.coins+' 币':'已保存');return true;
  }
  return {load,page,link,click,submit};
}
