const oldBooks=["Génesis","Éxodo","Levítico","Números","Deuteronomio","Josué","Jueces","Rut","1 Samuel","2 Samuel","1 Reyes","2 Reyes","1 Crónicas","2 Crónicas","Esdras","Nehemías","Ester","Job","Salmos","Proverbios","Eclesiastés","Cantares","Isaías","Jeremías","Lamentaciones","Ezequiel","Daniel","Oseas","Joel","Amós","Abdías","Jonás","Miqueas","Nahúm","Habacuc","Sofonías","Hageo","Zacarías","Malaquías"];
const newBooks=["Mateo","Marcos","Lucas","Juan","Hechos","Romanos","1 Corintios","2 Corintios","Gálatas","Efesios","Filipenses","Colosenses","1 Tesalonicenses","2 Tesalonicenses","1 Timoteo","2 Timoteo","Tito","Filemón","Hebreos","Santiago","1 Pedro","2 Pedro","1 Juan","2 Juan","3 Juan","Judas","Apocalipsis"];
const chapterCounts=[50,40,27,36,34,24,21,4,31,24,22,25,29,36,10,13,10,42,150,31,12,8,66,52,5,48,12,14,3,9,1,4,7,3,3,3,2,14,4,28,16,24,21,28,16,16,13,6,6,4,4,5,3,6,4,3,1,13,5,5,3,5,1,1,1,22];
const chapters=Object.fromEntries([...oldBooks,...newBooks].map((book,i)=>[book,chapterCounts[i]]));
const publishedPages=new Set(["1-corintios-1","1-corintios-2","1-corintios-3","1-corintios-4","1-corintios-5","1-corintios-6","1-pedro-1","1-pedro-2","1-pedro-3","1-pedro-4","1-pedro-5","apocalipsis-1","apocalipsis-2","apocalipsis-3","apocalipsis-4","apocalipsis-5","colosenses-1","colosenses-2","colosenses-3","colosenses-4","deuteronomio-1","deuteronomio-2","deuteronomio-3","deuteronomio-4","deuteronomio-5","deuteronomio-6","efesios-1","efesios-2","efesios-3","efesios-4","efesios-5","efesios-6","exodo-1","exodo-10","exodo-11","exodo-12","exodo-13","exodo-14","exodo-15","exodo-16","exodo-17","exodo-18","exodo-19","exodo-2","exodo-20","exodo-21","exodo-22","exodo-23","exodo-24","exodo-25","exodo-26","exodo-27","exodo-28","exodo-29","exodo-3","exodo-30","exodo-31","exodo-32","exodo-33","exodo-34","exodo-35","exodo-36","exodo-37","exodo-38","exodo-39","exodo-4","exodo-40","exodo-5","exodo-6","exodo-7","exodo-8","exodo-9","filipenses-1","filipenses-2","filipenses-3","filipenses-4","galatas-1","galatas-2","galatas-3","galatas-4","galatas-5","genesis-1","genesis-10","genesis-11","genesis-12","genesis-13","genesis-14","genesis-15","genesis-16","genesis-17","genesis-18","genesis-19","genesis-2","genesis-20","genesis-21","genesis-22","genesis-23","genesis-24","genesis-25","genesis-26","genesis-27","genesis-28","genesis-29","genesis-3","genesis-30","genesis-31","genesis-32","genesis-33","genesis-34","genesis-35","genesis-36","genesis-37","genesis-38","genesis-39","genesis-4","genesis-40","genesis-41","genesis-42","genesis-43","genesis-44","genesis-45","genesis-46","genesis-47","genesis-48","genesis-49","genesis-5","genesis-50","genesis-6","genesis-7","genesis-8","genesis-9","hebreos-1","hebreos-2","hebreos-3","hebreos-4","hebreos-5","hebreos-6","hechos-1","hechos-2","hechos-3","hechos-4","hechos-5","hechos-6","isaias-1","isaias-2","isaias-3","isaias-4","isaias-5","isaias-6","juan-1","juan-2","juan-3","juan-4","juan-5","juan-6","levitico-1","levitico-10","levitico-11","levitico-12","levitico-13","levitico-14","levitico-15","levitico-16","levitico-17","levitico-18","levitico-19","levitico-2","levitico-20","levitico-21","levitico-22","levitico-23","levitico-24","levitico-25","levitico-26","levitico-27","levitico-3","levitico-4","levitico-5","levitico-6","levitico-7","levitico-8","levitico-9","lucas-1","lucas-2","lucas-3","lucas-4","lucas-5","lucas-6","marcos-1","marcos-2","marcos-3","marcos-4","marcos-5","mateo-1","mateo-2","mateo-3","mateo-4","mateo-5","mateo-6","numeros-1","numeros-10","numeros-11","numeros-12","numeros-13","numeros-14","numeros-15","numeros-16","numeros-17","numeros-18","numeros-19","numeros-2","numeros-20","numeros-21","numeros-22","numeros-23","numeros-24","numeros-25","numeros-26","numeros-27","numeros-28","numeros-29","numeros-3","numeros-30","numeros-31","numeros-32","numeros-33","numeros-34","numeros-35","numeros-36","numeros-4","numeros-5","numeros-6","numeros-7","numeros-8","numeros-9","proverbios-1","proverbios-2","proverbios-3","proverbios-4","proverbios-5","romanos-1","romanos-2","romanos-3","romanos-4","romanos-5","romanos-6","salmos-1","salmos-2","salmos-3","salmos-4","salmos-5","salmos-6","santiago-1","santiago-2","santiago-3","santiago-4","santiago-5"]);
let testament="old";
const grid=document.querySelector("#bookGrid");
const search=document.querySelector("#bookSearch");
const reader=document.querySelector("#bookReader");
const readerTitle=document.querySelector("#readerTitle");
const chapterGrid=document.querySelector("#chapterGrid");
const readerStatus=document.querySelector("#readerStatus");
const tabs=document.querySelector(".tabs");
const sectionHeading=document.querySelector(".section-heading");
const slugify=value=>value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g,"-");
function renderBooks(){
 const books=testament==="old"?oldBooks:newBooks;
 const query=search.value.trim().toLocaleLowerCase("es");
 const filtered=books.filter(book=>book.toLocaleLowerCase("es").includes(query));
 grid.innerHTML=filtered.map(book=>'<button class="book" type="button" data-book="'+book.replaceAll('"',"&quot;")+'" aria-controls="bookReader"><span>'+book+'</span><small>'+chapters[book]+' cap.</small></button>').join("");
 document.querySelector("#emptyState").hidden=filtered.length>0;
 grid.querySelectorAll("[data-book]").forEach(button=>button.addEventListener("click",()=>showBook(button.dataset.book)));
}
function showBook(book){
 grid.hidden=true;
 tabs.hidden=true;
 search.hidden=true;
 sectionHeading.classList.add("reader-mode");
 reader.hidden=false;
 readerTitle.textContent=book;
 const slug=slugify(book);
 const available=[];
 for(let n=1;n<=chapters[book];n++) if(publishedPages.has(slug+"-"+n)) available.push(n);
 readerStatus.textContent=available.length
  ? available.length+" de "+chapters[book]+" capítulos tienen página de lectura publicada. La disponibilidad no implica certificación crítica definitiva."
  : "Este libro todavía no tiene capítulos publicados para lectura. La investigación y traducción continúan.";
 chapterGrid.innerHTML=Array.from({length:chapters[book]},(_,i)=>{
  const n=i+1,href=slug+"-"+n+".html",isPublished=publishedPages.has(slug+"-"+n);
  return isPublished
   ? '<a class="chapter available" href="'+href+'" aria-label="Leer '+book+', capítulo '+n+'">'+n+'</a>'
   : '<span class="chapter pending" aria-label="Capítulo '+n+': pendiente" aria-disabled="true">'+n+'</span>';
 }).join("");
}
document.querySelectorAll(".tab").forEach(button=>button.addEventListener("click",()=>{
 testament=button.dataset.testament;
 document.querySelectorAll(".tab").forEach(tab=>{
  const active=tab===button;
  tab.classList.toggle("active",active);
  tab.setAttribute("aria-selected",String(active));
 });
 reader.hidden=true;grid.hidden=false;search.hidden=false;sectionHeading.classList.remove("reader-mode");renderBooks();
}));
search.addEventListener("input",renderBooks);
document.querySelector("#closeReader").addEventListener("click",()=>{
 reader.hidden=true;grid.hidden=false;tabs.hidden=false;search.hidden=false;sectionHeading.classList.remove("reader-mode");
});
const themeToggle=document.querySelector("#themeToggle");
function setTheme(theme){
 document.body.classList.toggle("light",theme==="light");
 themeToggle.setAttribute("aria-pressed",String(theme==="light"));
 themeToggle.setAttribute("aria-label",theme==="light"?"Activar tema oscuro":"Activar tema claro");
 try{localStorage.setItem("bta-theme",theme);}catch(_error){}
}
let savedTheme="dark";
try{savedTheme=localStorage.getItem("bta-theme")||"dark";}catch(_error){}
setTheme(savedTheme==="light"?"light":"dark");
themeToggle.addEventListener("click",()=>setTheme(document.body.classList.contains("light")?"dark":"light"));
renderBooks();
