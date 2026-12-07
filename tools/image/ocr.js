/* UzDevTools OCR module. Runs in the browser using Tesseract.js. */
async function ocrTool(container){
  const file=document.createElement('input'); file.type='file'; file.accept='image/png,image/jpeg,image/webp,image/bmp'; file.className='input';
  const langLabel=document.createElement('label'); langLabel.className='field';
  const langTitle=document.createElement('span'); langTitle.textContent=t('ocrLanguage');
  const langSelect=document.createElement('select'); langSelect.className='input';
  const options=lang==='ru'?[['rus','Русский'],['eng','English'],['uzb','O‘zbekcha']]:lang==='uz'?[['uzb','O‘zbekcha'],['rus','Русский'],['eng','English']]:[['eng','English'],['rus','Russian'],['uzb','Uzbek']];
  options.forEach(([v,n])=>{const o=document.createElement('option');o.value=v;o.textContent=n;langSelect.append(o)});
  langLabel.append(langTitle,langSelect);
  const preview=document.createElement('img'); preview.className='preview'; preview.style.display='none'; preview.style.maxHeight='360px'; preview.style.objectFit='contain';
  const run=document.createElement('button'); run.className='primary'; run.textContent=t('ocrRun');
  const output=document.createElement('textarea'); output.className='output'; output.rows=12; output.placeholder=t('result');
  const progress=document.createElement('div'); progress.className='status';
  const hint=document.createElement('p'); hint.className='note'; hint.textContent=t('ocrHint');
  const copy=button(t('ocrCopy'),()=>copyText(output.value));
  const download=button(t('ocrDownload'),()=>{const blob=new Blob([output.value],{type:'text/plain;charset=utf-8'});downloadBlob(blob,'recognized-text.txt')});
  let imageUrl=null;
  file.onchange=()=>{const f=file.files&&file.files[0];if(!f)return;if(imageUrl)URL.revokeObjectURL(imageUrl);imageUrl=URL.createObjectURL(f);preview.src=imageUrl;preview.style.display='block';output.value='';progress.textContent=''};
  run.onclick=async()=>{
    const f=file.files&&file.files[0];if(!f){progress.textContent=t('ocrEmpty');return}
    run.disabled=true;output.value='';progress.textContent=t('ocrWorking');
    try{
      if(!window.Tesseract){await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';s.onload=resolve;s.onerror=()=>reject(new Error('Tesseract.js CDN could not be loaded. Check your internet connection.'));document.head.append(s)})}
      const result=await Tesseract.recognize(f,langSelect.value,{logger:m=>{if(m.status){const pct=typeof m.progress==='number'?` ${Math.round(m.progress*100)}%`:'';progress.textContent=m.status+pct}}});
      output.value=(result.data&&result.data.text||'').trim();progress.textContent=t('ocrReady')+(result.data&&result.data.confidence!=null?` · ${Math.round(result.data.confidence)}%`:'' );
    }catch(e){progress.textContent=t('ocrFailed')+(e.message||e)}finally{run.disabled=false}
  };
  container.append(file,langLabel,preview,run,progress,output,copy,download,hint);
}
