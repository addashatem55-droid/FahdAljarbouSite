function addArticle(){
  const title=document.getElementById('articleTitle').value;
  const content=document.getElementById('articleContent').value;
  if(!title||!content)return alert('املأ جميع الحقول');
  const articles=JSON.parse(localStorage.getItem('articles'))||[];
  articles.push({title,content});
  localStorage.setItem('articles',JSON.stringify(articles));
  alert('تم حفظ المقال!'); document.getElementById('articleTitle').value=''; document.getElementById('articleContent').value='';
}

function addFatwa(){
  const question=document.getElementById('fatwaQuestion').value;
  const answer=document.getElementById('fatwaAnswer').value;
  if(!question||!answer)return alert('املأ جميع الحقول');
  const fatwas=JSON.parse(localStorage.getItem('fatwas'))||[];
  fatwas.push({question,answer});
  localStorage.setItem('fatwas',JSON.stringify(fatwas));
  alert('تم حفظ الفتوى!'); document.getElementById('fatwaQuestion').value=''; document.getElementById('fatwaAnswer').value='';
}

function addPDF(){
  const name=document.getElementById('pdfName').value;
  const url=document.getElementById('pdfURL').value;
  if(!name||!url)return alert('املأ جميع الحقول');
  const pdfs=JSON.parse(localStorage.getItem('pdfs'))||[];
  pdfs.push({name,url});
  localStorage.setItem('pdfs',JSON.stringify(pdfs));
  alert('تم حفظ PDF!'); document.getElementById('pdfName').value=''; document.getElementById('pdfURL').value='';
}

function addVideo(){
  const title=document.getElementById('videoTitle').value;
  const video_id=document.getElementById('videoID').value;
  if(!title||!video_id)return alert('املأ جميع الحقول');
  const videos=JSON.parse(localStorage.getItem('videos'))||[];
  videos.push({title,video_id});
  localStorage.setItem('videos',JSON.stringify(videos));
  alert('تم حفظ الفيديو!'); document.getElementById('videoTitle').value=''; document.getElementById('videoID').value='';
}
