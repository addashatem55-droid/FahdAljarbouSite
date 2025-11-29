// ==== اللغة ====
let currentLang = localStorage.getItem('lang') || 'ar';
const translations = {
  ar:{home:"الرئيسية", youtube:"المقاطع", fatwa:"الفتاوى", pdf:"ملفات PDF", searchPlaceholder:"ابحث هنا..."},
  en:{home:"Home", youtube:"Videos", fatwa:"Fatwas", pdf:"PDF Files", searchPlaceholder:"Search here..."}
};
function toggleLang(){
  currentLang = currentLang==='ar'?'en':'ar';
  localStorage.setItem('lang',currentLang);
  updateLanguage();
}
function updateLanguage(){
  document.getElementById('navHome').innerText = translations[currentLang].home;
  document.getElementById('navYoutube').innerText = translations[currentLang].youtube;
  document.getElementById('navFatwa').innerText = translations[currentLang].fatwa;
  document.getElementById('navPDF').innerText = translations[currentLang].pdf;
  document.getElementById('langBtn').innerText = currentLang==='ar'?'EN':'AR';
  document.getElementById('searchInput').placeholder = translations[currentLang].searchPlaceholder;
}

// ==== الوضع الليلي ====
let darkMode = localStorage.getItem('darkMode')==='true';
function toggleTheme(){darkMode=!darkMode; localStorage.setItem('darkMode',darkMode); applyTheme();}
function applyTheme(){if(darkMode) document.body.classList.add('dark'); else document.body.classList.remove('dark');}
applyTheme();

// ==== تبديل الصفحات ====
function showPage(id){
  document.querySelectorAll("main section").forEach(s=>s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// ==== المقالات ====
function loadArticles(){
  const articles = JSON.parse(localStorage.getItem('articles'))||[];
  displayArticles(articles);
}
function displayArticles(articles){
  const container = document.getElementById('articlesContainer'); container.innerHTML='';
  articles.forEach(a=>{
    container.innerHTML += `<div class="card"><h3>${a.title}</h3><p>${a.content}</p></div>`;
  });
}

// ==== الفتاوى ====
function loadFatwas(){
  const fatwas = JSON.parse(localStorage.getItem('fatwas'))||[];
  const container = document.getElementById('fatwaContainer'); container.innerHTML='';
  fatwas.forEach(f=>{
    container.innerHTML += `<div class="card"><h3>السؤال:</h3><p>${f.question}</p><h3>الجواب:</h3><p>${f.answer}</p></div>`;
  });
}

// ==== ملفات PDF ====
function loadPDFs(){
  const pdfs = JSON.parse(localStorage.getItem('pdfs'))||[];
  const container = document.getElementById('pdfList'); container.innerHTML='';
  pdfs.forEach(p=>{container.innerHTML += `<a href="${p.url}" target="_blank">${p.name}</a><br>`;});
}

// ==== فيديوهات يوتيوب ====
function loadVideos(){
  const videos = JSON.parse(localStorage.getItem('videos'))||[];
  const container = document.getElementById('videoContainer'); container.innerHTML='';
  videos.forEach(v=>{container.innerHTML += `<div class="card"><iframe src="https://www.youtube.com/embed/${v.video_id}" allowfullscreen></iframe><p>${v.title}</p></div>`;});
}

// ==== البحث ====
function searchContent(){
  const query = document.getElementById('searchInput').value.toLowerCase();
  const articles = JSON.parse(localStorage.getItem('articles'))||[];
  const filtered = articles.filter(a=>a.title.toLowerCase().includes(query)||a.content.toLowerCase().includes(query));
  displayArticles(filtered);
}

// ==== التحميل الأولي ====
updateLanguage(); loadArticles(); loadFatwas(); loadPDFs(); loadVideos();
