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
 readerStatus.textContent="Texto en investigación. No hay capítulos traducidos publicados todavía.";
 chapterGrid.innerHTML=Array.from({length:chapters[book]},(_,i)=>'<button type="button" class="chapter" data-chapter="'+(i+1)+'" aria-label="Capítulo '+(i+1)+'">'+(i+1)+'</button>').join("");
 chapterGrid.querySelectorAll("[data-chapter]").forEach(btn=>btn.addEventListener("click",()=>{if(book==="Génesis" && btn.dataset.chapter==="1"){window.location.href="genesis-1.html";return;} if(book==="Génesis" && btn.dataset.chapter==="2"){window.location.href="genesis-2.html";return;} if(book==="Génesis" && btn.dataset.chapter==="3"){window.location.href="genesis-3.html";return;} if(book==="Génesis" && btn.dataset.chapter==="4"){window.location.href="genesis-4.html";return;} if(book==="Génesis" && btn.dataset.chapter==="5"){window.location.href="genesis-5.html";return;} if(book==="Génesis" && btn.dataset.chapter==="6"){window.location.href="genesis-6.html";return;} if(book==="Génesis" && btn.dataset.chapter==="7"){window.location.href="genesis-7.html";return;} if(book==="Génesis" && btn.dataset.chapter==="8"){window.location.href="genesis-8.html";return;} if(book==="Génesis" && btn.dataset.chapter==="9"){window.location.href="genesis-9.html";return;} if(book==="Génesis" && btn.dataset.chapter==="10"){window.location.href="genesis-10.html";return;} if(book==="Génesis" && btn.dataset.chapter==="11"){window.location.href="genesis-11.html";return;} if(book==="Génesis" && btn.dataset.chapter==="12"){window.location.href="genesis-12.html";return;} if(book==="Génesis" && btn.dataset.chapter==="13"){window.location.href="genesis-13.html";return;} readerStatus.textContent=book+" "+btn.dataset.chapter+": pendiente de investigación textual y revisión lingüística.";chapterGrid.querySelectorAll(".chapter").forEach(c=>c.classList.toggle("selected",c===btn));}));

}
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{testament=btn.dataset.testament;document.querySelectorAll(".tab").forEach(t=>{const active=t===btn;t.classList.toggle("active",active);t.setAttribute("aria-selected",String(active));});reader.hidden=true;grid.hidden=false;search.hidden=false;document.querySelector(".section-heading").classList.remove("reader-mode");render();}));
search.addEventListener("input",render);
document.querySelector("#themeToggle").addEventListener("click",()=>{const dark=document.body.classList.toggle("dark");document.querySelector("#themeToggle").setAttribute("aria-pressed",String(dark));});
document.querySelector("#closeReader").addEventListener("click",()=>{reader.hidden=true;grid.hidden=false;document.querySelector(".tabs").hidden=false;search.hidden=false;document.querySelector(".section-heading").classList.remove("reader-mode");});
render();
