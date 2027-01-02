const oldBooks=["Génesis","Éxodo","Levítico","Números","Deuteronomio","Josué","Jueces","Rut","1 Samuel","2 Samuel","1 Reyes","2 Reyes","1 Crónicas","2 Crónicas","Esdras","Nehemías","Ester","Job","Salmos","Proverbios","Eclesiastés","Cantares","Isaías","Jeremías","Lamentaciones","Ezequiel","Daniel","Oseas","Joel","Amós","Abdías","Jonás","Miqueas","Nahúm","Habacuc","Sofonías","Hageo","Zacarías","Malaquías"];
const newBooks=["Mateo","Marcos","Lucas","Juan","Hechos","Romanos","1 Corintios","2 Corintios","Gálatas","Efesios","Filipenses","Colosenses","1 Tesalonicenses","2 Tesalonicenses","1 Timoteo","2 Timoteo","Tito","Filemón","Hebreos","Santiago","1 Pedro","2 Pedro","1 Juan","2 Juan","3 Juan","Judas","Apocalipsis"];
const chapterCounts=[50,40,27,36,34,24,21,4,31,24,22,25,29,36,10,13,10,42,150,31,12,8,66,52,5,48,12,14,3,9,1,4,7,3,3,3,2,14,4,28,16,24,21,28,16,16,13,6,6,4,4,5,3,6,4,3,1,13,5,5,3,5,1,1,1,22];
const chapters={};
[...oldBooks,...newBooks].forEach((book,i)=>chapters[book]=chapterCounts[i]);
let testament="old";
const grid=document.querySelector("#bookGrid"),search=document.querySelector("#bookSearch");
const reader=document.querySelector("#bookReader"),readerTitle=document.querySelector("#readerTitle"),chapterGrid=document.querySelector("#chapterGrid"),readerStatus=document.querySelector("#readerStatus");
function render(){
 const books=testament==="old"?oldBooks:newBooks,q=search.value.trim().toLocaleLowerCase("es"),filtered=books.filter(b=>b.toLocaleLowerCase("es").includes(q));
 grid.innerHTML=filtered.map((b)=>'<button class="book" type="button" data-book="'+b.replaceAll('"','&quot;')+'" aria-controls="bookReader"><span>'+b+'</span><small>'+chapters[b]+' cap.</small></button>').join("");
 document.querySelector("#emptyState").hidden=filtered.length!==0;
 grid.querySelectorAll("[data-book]").forEach(btn=>btn.addEventListener("click",()=>showBook(btn.dataset.book)));
}
function showBook(book){
 grid.hidden=true;document.querySelector(".tabs").hidden=true;search.hidden=true;document.querySelector(".section-heading").classList.add("reader-mode");reader.hidden=false;readerTitle.textContent=book;
 const publishedGenesis=new Set(Array.from({length:50},(_,i)=>i+1));
 readerStatus.textContent=book==="Colosenses"||book==="Filipenses"?"Libro completo: sus cuatro capítulos están disponibles para lectura.":book==="Levítico"?"Libro completo: selecciona un capítulo publicado (1–27).":book==="Éxodo"?"Libro completo: selecciona un capítulo publicado (1–40).":book==="Génesis"?"Libro completo: selecciona uno de sus 50 capítulos.":book==="Números"?"Libro en desarrollo: libro completo: 36 capítulos publicados.":book==="Juan"?"Juan 1–5 están disponibles para lectura; los capítulos restantes están en preparación.":book==="Salmos"?"Salmos 1–5 están disponibles para lectura; los capítulos restantes están en preparación.":book==="Romanos"?"Romanos 1–5 están disponibles para lectura; los capítulos restantes están en preparación.":book==="Mateo"?"Mateo 1–5 están disponibles para lectura; los capítulos restantes están en preparación.":book==="Hechos"?"Hechos 1–5 están disponibles para lectura; los capítulos restantes están en preparación.":book==="1 Corintios"?"1 Corintios 1–5 están disponibles para lectura; los capítulos restantes están en preparación.":book==="Lucas"?"Lucas 1–5 están disponibles para lectura; los capítulos restantes están en preparación.":book==="Isaías"?"Isaías 1–5 están disponibles para lectura; los capítulos restantes están en preparación.":book==="Colosenses"?"Colosenses 1–4 están disponibles para lectura; los capítulos restantes están en preparación.":book==="Apocalipsis"?"Apocalipsis 1–5 están disponibles para lectura; los capítulos restantes están en preparación.":book==="Gálatas"?"Gálatas 1–5 están disponibles para lectura; los capítulos restantes están en preparación.":book==="Deuteronomio"?"Deuteronomio 1–5 están disponibles para lectura; los capítulos restantes están en preparación.":book==="Efesios"?"Efesios 1–5 están disponibles para lectura; los capítulos restantes están en preparación.":book==="Hebreos"?"Hebreos 1–5 están disponibles para lectura; los capítulos restantes están en preparación.":book==="1 Pedro"?"1 Pedro 1–5 están disponibles para lectura; los capítulos restantes están en preparación.":book==="Santiago"?"Santiago 1–5 están disponibles para lectura; los capítulos restantes están en preparación.":book==="Proverbios"?"Proverbios 1–5 están disponibles para lectura; los capítulos restantes están en preparación.":book==="Marcos"?"Marcos 1–5 están disponibles para lectura; los capítulos restantes están en preparación.":book==="Filipenses"?"Filipenses 1–4 están disponibles para lectura; los capítulos restantes están en preparación.":"Texto en investigación. No hay capítulos traducidos publicados todavía.";
 chapterGrid.innerHTML=Array.from({length:chapters[book]},(_,i)=>'<button type="button" class="chapter" data-chapter="'+(i+1)+'" aria-label="Capítulo '+(i+1)+'">'+(i+1)+'</button>').join("");
 chapterGrid.querySelectorAll("[data-chapter]").forEach(btn=>btn.addEventListener("click",()=>{
   const number=Number(btn.dataset.chapter);
   if(book==="Levítico"&&number<=27){window.location.href="levitico-"+number+".html";return;}
   if(book==="Éxodo"&&number<=40){window.location.href="exodo-"+number+".html";return;}
   if(book==="Génesis"&&publishedGenesis.has(number)){window.location.href="genesis-"+number+".html";return;}
   if(book==="Números"&&number<=36){window.location.href="numeros-"+number+".html";return;}
   if(book==="Juan"&&number===1){window.location.href="juan-1.html";return;}
   if(book==="Juan"&&number===2){window.location.href="juan-2.html";return;}
   if(book==="Juan"&&number===3){window.location.href="juan-3.html";return;}
   if(book==="Salmos"&&number===1){window.location.href="salmos-1.html";return;}
   if(book==="Salmos"&&number===2){window.location.href="salmos-2.html";return;}
   if(book==="Salmos"&&number===3){window.location.href="salmos-3.html";return;}
   if(book==="Romanos"&&number===1){window.location.href="romanos-1.html";return;}
   if(book==="Romanos"&&number===2){window.location.href="romanos-2.html";return;}
   if(book==="Romanos"&&number===3){window.location.href="romanos-3.html";return;}
   if(book==="Mateo"&&number===1){window.location.href="mateo-1.html";return;}
   if(book==="Mateo"&&number===2){window.location.href="mateo-2.html";return;}
   if(book==="Mateo"&&number===3){window.location.href="mateo-3.html";return;}
   if(book==="Hechos"&&number===1){window.location.href="hechos-1.html";return;}
   if(book==="Hechos"&&number===2){window.location.href="hechos-2.html";return;}
   if(book==="Hechos"&&number===3){window.location.href="hechos-3.html";return;}
   if(book==="1 Corintios"&&number===1){window.location.href="1-corintios-1.html";return;}
   if(book==="1 Corintios"&&number===2){window.location.href="1-corintios-2.html";return;}
   if(book==="1 Corintios"&&number===3){window.location.href="1-corintios-3.html";return;}
   if(book==="Lucas"&&number===1){window.location.href="lucas-1.html";return;}
   if(book==="Lucas"&&number===2){window.location.href="lucas-2.html";return;}
   if(book==="Lucas"&&number===3){window.location.href="lucas-3.html";return;}
   if(book==="Isaías"&&number===1){window.location.href="isaias-1.html";return;}
   if(book==="Isaías"&&number===2){window.location.href="isaias-2.html";return;}
   if(book==="Isaías"&&number===3){window.location.href="isaias-3.html";return;}
   if(book==="Colosenses"&&number===1){window.location.href="colosenses-1.html";return;}
   if(book==="Colosenses"&&number===2){window.location.href="colosenses-2.html";return;}
   if(book==="Colosenses"&&number===3){window.location.href="colosenses-3.html";return;}
   if(book==="Apocalipsis"&&number===1){window.location.href="apocalipsis-1.html";return;}
   if(book==="Apocalipsis"&&number===2){window.location.href="apocalipsis-2.html";return;}
   if(book==="Apocalipsis"&&number===3){window.location.href="apocalipsis-3.html";return;}
   if(book==="Gálatas"&&number===1){window.location.href="galatas-1.html";return;}
   if(book==="Gálatas"&&number===2){window.location.href="galatas-2.html";return;}
   if(book==="Gálatas"&&number===3){window.location.href="galatas-3.html";return;}
   if(book==="Deuteronomio"&&number===1){window.location.href="deuteronomio-1.html";return;}
   if(book==="Deuteronomio"&&number===2){window.location.href="deuteronomio-2.html";return;}
   if(book==="Deuteronomio"&&number===3){window.location.href="deuteronomio-3.html";return;}
   if(book==="Efesios"&&number===1){window.location.href="efesios-1.html";return;}
   if(book==="Efesios"&&number===2){window.location.href="efesios-2.html";return;}
   if(book==="Efesios"&&number===3){window.location.href="efesios-3.html";return;}
   if(book==="Hebreos"&&number===1){window.location.href="hebreos-1.html";return;}
   if(book==="Hebreos"&&number===2){window.location.href="hebreos-2.html";return;}
   if(book==="Hebreos"&&number===3){window.location.href="hebreos-3.html";return;}
   if(book==="1 Pedro"&&number===1){window.location.href="1-pedro-1.html";return;}
   if(book==="1 Pedro"&&number===2){window.location.href="1-pedro-2.html";return;}
   if(book==="1 Pedro"&&number===3){window.location.href="1-pedro-3.html";return;}
   if(book==="Santiago"&&number===1){window.location.href="santiago-1.html";return;}
   if(book==="Santiago"&&number===2){window.location.href="santiago-2.html";return;}
   if(book==="Santiago"&&number===3){window.location.href="santiago-3.html";return;}
   if(book==="Proverbios"&&number===1){window.location.href="proverbios-1.html";return;}
   if(book==="Proverbios"&&number===2){window.location.href="proverbios-2.html";return;}
   if(book==="Proverbios"&&number===3){window.location.href="proverbios-3.html";return;}
   if(book==="Marcos"&&number===1){window.location.href="marcos-1.html";return;}
   if(book==="Marcos"&&number===2){window.location.href="marcos-2.html";return;}
   if(book==="Marcos"&&number===3){window.location.href="marcos-3.html";return;}
   if(book==="Filipenses"&&number===1){window.location.href="filipenses-1.html";return;}
   if(book==="Filipenses"&&number===2){window.location.href="filipenses-2.html";return;}
   if(book==="Filipenses"&&number===3){window.location.href="filipenses-3.html";return;}
   if(book==="Juan"&&number===4){window.location.href="juan-4.html";return;}
   if(book==="Salmos"&&number===4){window.location.href="salmos-4.html";return;}
   if(book==="Romanos"&&number===4){window.location.href="romanos-4.html";return;}
   if(book==="Mateo"&&number===4){window.location.href="mateo-4.html";return;}
   if(book==="Hechos"&&number===4){window.location.href="hechos-4.html";return;}
   if(book==="Génesis"&&number===4){window.location.href="genesis-4.html";return;}
   if(book==="1 Corintios"&&number===4){window.location.href="1-corintios-4.html";return;}
   if(book==="Lucas"&&number===4){window.location.href="lucas-4.html";return;}
   if(book==="Hebreos"&&number===4){window.location.href="hebreos-4.html";return;}
   if(book==="Isaías"&&number===4){window.location.href="isaias-4.html";return;}
   if(book==="Deuteronomio"&&number===4){window.location.href="deuteronomio-4.html";return;}
   if(book==="Apocalipsis"&&number===4){window.location.href="apocalipsis-4.html";return;}
   if(book==="Efesios"&&number===4){window.location.href="efesios-4.html";return;}
   if(book==="Gálatas"&&number===4){window.location.href="galatas-4.html";return;}
   if(book==="Colosenses"&&number===4){window.location.href="colosenses-4.html";return;}
   if(book==="1 Pedro"&&number===4){window.location.href="1-pedro-4.html";return;}
   if(book==="Santiago"&&number===4){window.location.href="santiago-4.html";return;}
   if(book==="Proverbios"&&number===4){window.location.href="proverbios-4.html";return;}
   if(book==="Marcos"&&number===4){window.location.href="marcos-4.html";return;}
   if(book==="Filipenses"&&number===4){window.location.href="filipenses-4.html";return;}
   if(book==="Juan"&&number===5){window.location.href="juan-5.html";return;}
   if(book==="Salmos"&&number===5){window.location.href="salmos-5.html";return;}
   if(book==="Romanos"&&number===5){window.location.href="romanos-5.html";return;}
   if(book==="Mateo"&&number===5){window.location.href="mateo-5.html";return;}
   if(book==="Hechos"&&number===5){window.location.href="hechos-5.html";return;}
   if(book==="Génesis"&&number===5){window.location.href="genesis-5.html";return;}
   if(book==="1 Corintios"&&number===5){window.location.href="1-corintios-5.html";return;}
   if(book==="Lucas"&&number===5){window.location.href="lucas-5.html";return;}
   if(book==="Hebreos"&&number===5){window.location.href="hebreos-5.html";return;}
   if(book==="Isaías"&&number===5){window.location.href="isaias-5.html";return;}
   if(book==="Efesios"&&number===5){window.location.href="efesios-5.html";return;}
   if(book==="Deuteronomio"&&number===5){window.location.href="deuteronomio-5.html";return;}
   if(book==="Gálatas"&&number===5){window.location.href="galatas-5.html";return;}
   if(book==="Apocalipsis"&&number===5){window.location.href="apocalipsis-5.html";return;}
   if(book==="1 Pedro"&&number===5){window.location.href="1-pedro-5.html";return;}
   if(book==="Santiago"&&number===5){window.location.href="santiago-5.html";return;}
   if(book==="Proverbios"&&number===5){window.location.href="proverbios-5.html";return;}
   if(book==="Marcos"&&number===5){window.location.href="marcos-5.html";return;}
   readerStatus.textContent=book+" "+number+": pendiente de investigación textual y revisión lingüística.";
   chapterGrid.querySelectorAll(".chapter").forEach(c=>c.classList.toggle("selected",c===btn));
 }));
}
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{testament=btn.dataset.testament;document.querySelectorAll(".tab").forEach(t=>{const active=t===btn;t.classList.toggle("active",active);t.setAttribute("aria-selected",String(active));});reader.hidden=true;grid.hidden=false;search.hidden=false;document.querySelector(".section-heading").classList.remove("reader-mode");render();}));
search.addEventListener("input",render);
document.querySelector("#themeToggle").addEventListener("click",()=>{const light=document.body.classList.toggle("light");document.querySelector("#themeToggle").setAttribute("aria-pressed",String(!light));});
document.querySelector("#closeReader").addEventListener("click",()=>{reader.hidden=true;grid.hidden=false;document.querySelector(".tabs").hidden=false;search.hidden=false;document.querySelector(".section-heading").classList.remove("reader-mode");});
render();
