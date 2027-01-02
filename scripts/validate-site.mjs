import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const app = readFileSync("app.js", "utf8");
const html = readFileSync("index.html", "utf8");

function readArray(name) {
  const match = app.match(new RegExp("const " + name + "=\\[(.*?)\\];", "s"));
  assert.ok(match, `No se encontró el arreglo ${name}`);
  return JSON.parse(`[${match[1]}]`);
}

const oldBooks = readArray("oldBooks");
const newBooks = readArray("newBooks");
const chapterCounts = readArray("chapterCounts");
const allBooks = [...oldBooks, ...newBooks];

assert.equal(oldBooks.length, 39, "El Antiguo Testamento debe contener 39 libros");
assert.equal(newBooks.length, 27, "El Nuevo Testamento debe contener 27 libros");
assert.equal(allBooks.length, 66, "El canon debe contener 66 libros");
assert.equal(new Set(allBooks).size, 66, "Hay nombres de libros duplicados");
assert.equal(chapterCounts.length, 66, "Cada libro debe tener un número de capítulos");
assert.ok(chapterCounts.every(n => Number.isInteger(n) && n > 0), "Hay cantidades de capítulos inválidas");

for (const id of ["bookGrid", "emptyState", "bookReader", "readerTitle", "readerStatus", "chapterGrid", "closeReader", "bookSearch", "themeToggle"]) {
  assert.ok(html.includes(`id="${id}"`), `Falta el elemento #${id} en index.html`);
  if (id !== "emptyState") assert.ok(app.includes(`#${id}`), `app.js no conecta con #${id}`);
}

assert.ok(app.includes('showBook(btn.dataset.book)'), "La selección de libros no abre el lector");
assert.ok(app.includes('data-chapter'), "No se generan botones de capítulos");
console.log("Validación correcta: 66 libros, 66 cantidades de capítulos y controles del lector presentes.");

const genesis = readFileSync("genesis-1.html", "utf8");
assert.match(genesis, /GÉNESIS · CAPÍTULO 1/, "No se encuentra la página de Génesis 1");
assert.equal((genesis.match(/class="verse"/g) || []).length, 31, "Génesis 1 debe contener 31 versículos");
assert.ok(app.includes("publishedGenesis.has(number)") && app.includes('window.location.href="genesis-"+number+".html"'), "Los capítulos publicados de Génesis deben estar conectados dinámicamente al lector");
console.log("Validación correcta: Génesis 1 publicado con 31 versículos y acceso desde la biblioteca.");

assert.ok(app.includes("grid.hidden=true"), "El lector debe reemplazar la biblioteca sin desplazar la página");
assert.ok(!app.includes("reader.scrollIntoView"), "El lector no debe forzar desplazamiento automático");
assert.ok(genesis.includes('data-panel="panel-text"') && genesis.includes('data-panel="panel-notes"') && genesis.includes('data-panel="panel-research"'), "Génesis 1 debe separar texto, notas y fuentes en apartados");
assert.equal((genesis.match(/class="chapter-panel/g) || []).length, 3, "Génesis 1 debe tener tres paneles independientes");
console.log("Validación correcta: lector en el mismo lugar y apartados independientes para texto, notas y fuentes.");


const genesis2 = readFileSync("genesis-2.html", "utf8");
assert.match(genesis2, /GÉNESIS · CAPÍTULO 2/, "No se encuentra la página de Génesis 2");
assert.equal((genesis2.match(/class="verse"/g) || []).length, 25, "Génesis 2 debe contener 25 versículos");
assert.ok(app.includes("publishedGenesis.has(number)") && app.includes('window.location.href="genesis-"+number+".html"'), "Los capítulos publicados de Génesis deben estar conectados dinámicamente al lector");
assert.ok(genesis2.includes('data-panel="panel-text"') && genesis2.includes('data-panel="panel-notes"') && genesis2.includes('data-panel="panel-research"'), "Génesis 2 debe separar texto, notas y fuentes");
assert.equal((genesis2.match(/class="chapter-panel/g) || []).length, 3, "Génesis 2 debe tener tres paneles independientes");
console.log("Validación correcta: Génesis 2 publicado con 25 versículos, tres apartados y acceso desde la biblioteca.");


const genesis3 = readFileSync("genesis-3.html", "utf8");
assert.match(genesis3, /GÉNESIS · CAPÍTULO 3/, "No se encuentra la página de Génesis 3");
assert.equal((genesis3.match(/class="verse"/g) || []).length, 24, "Génesis 3 debe contener 24 versículos");
assert.ok(app.includes("publishedGenesis.has(number)") && app.includes('window.location.href="genesis-"+number+".html"'), "Los capítulos publicados de Génesis deben estar conectados dinámicamente al lector");
assert.ok(genesis3.includes('data-panel="panel-text"') && genesis3.includes('data-panel="panel-notes"') && genesis3.includes('data-panel="panel-research"'), "Génesis 3 debe separar texto, notas y fuentes");
assert.equal((genesis3.match(/class="chapter-panel/g) || []).length, 3, "Génesis 3 debe tener tres paneles independientes");
assert.ok(genesis3.includes("La descendencia de ella te herirá"), "Génesis 3:15 debe aclarar el referente colectivo de descendencia");
console.log("Validación correcta: Génesis 3 publicado con 24 versículos, tres apartados y acceso desde la biblioteca.");


const genesis4 = readFileSync("genesis-4.html", "utf8");
assert.match(genesis4, /GÉNESIS · CAPÍTULO 4/, "No se encuentra la página de Génesis 4");
assert.equal((genesis4.match(/class="verse"/g) || []).length, 26, "Génesis 4 debe contener 26 versículos");
assert.ok(app.includes("publishedGenesis.has(number)") && app.includes('window.location.href="genesis-"+number+".html"'), "Los capítulos publicados de Génesis deben estar conectados dinámicamente al lector");
assert.ok(genesis4.includes('data-panel="panel-text"') && genesis4.includes('data-panel="panel-notes"') && genesis4.includes('data-panel="panel-research"'), "Génesis 4 debe separar texto, notas y fuentes");
assert.equal((genesis4.match(/class="chapter-panel/g) || []).length, 3, "Génesis 4 debe tener tres paneles independientes");
assert.ok(genesis4.includes("Por eso, cualquiera que mate a Caín"), "Génesis 4:15 debe seguir la lectura masorética");
console.log("Validación correcta: Génesis 4 publicado con 26 versículos, tres apartados y acceso desde la biblioteca.");


const genesis5 = readFileSync("genesis-5.html", "utf8");
assert.ok(genesis5.includes("GÉNESIS · CAPÍTULO 5"), "No se encuentra la página de Génesis 5");
assert.equal((genesis5.match(/class="verse"/g) || []).length, 32, "Génesis 5 debe contener 32 versículos");
assert.ok(app.includes("publishedGenesis.has(number)") && app.includes('window.location.href="genesis-"+number+".html"'), "Los capítulos publicados de Génesis deben estar conectados dinámicamente al lector");
assert.ok(genesis5.includes('data-panel="panel-text"') && genesis5.includes('data-panel="panel-notes"') && genesis5.includes('data-panel="panel-research"'), "Génesis 5 debe separar texto, notas y fuentes");
assert.equal((genesis5.match(/class="chapter-panel/g) || []).length, 3, "Génesis 5 debe tener tres paneles independientes");
assert.ok(genesis5.includes("El total de los días de Enoc fue de trescientos sesenta y cinco años"), "Génesis 5 debe conservar el total de Enoc");
console.log("Validación correcta: Génesis 5 publicado con 32 versículos, tres apartados y acceso desde la biblioteca.");


const genesis6 = readFileSync("genesis-6.html", "utf8");
assert.ok(genesis6.includes("GÉNESIS · CAPÍTULO 6"), "No se encuentra la página de Génesis 6");
assert.equal((genesis6.match(/class="verse"/g) || []).length, 22, "Génesis 6 debe contener 22 versículos");
assert.ok(app.includes("publishedGenesis.has(number)") && app.includes('window.location.href="genesis-"+number+".html"'), "Los capítulos publicados de Génesis deben estar conectados dinámicamente al lector");
assert.ok(genesis6.includes('data-panel="panel-text"') && genesis6.includes('data-panel="panel-notes"') && genesis6.includes('data-panel="panel-research"'), "Génesis 6 debe separar texto, notas y fuentes");
assert.equal((genesis6.match(/class="chapter-panel/g) || []).length, 3, "Génesis 6 debe tener tres paneles independientes");
assert.ok(genesis6.includes("hijos de Dios") && genesis6.includes("nefilim"), "Génesis 6 debe conservar las expresiones de debate");
console.log("Validación correcta: Génesis 6 publicado con 22 versículos, tres apartados y acceso desde la biblioteca.");


const genesis7 = readFileSync("genesis-7.html", "utf8");
assert.ok(genesis7.includes("GÉNESIS · CAPÍTULO 7"), "No se encuentra la página de Génesis 7");
assert.equal((genesis7.match(/class="verse"/g) || []).length, 24, "Génesis 7 debe contener 24 versículos");
assert.ok(app.includes("publishedGenesis.has(number)") && app.includes('window.location.href="genesis-"+number+".html"'), "Los capítulos publicados de Génesis deben estar conectados dinámicamente al lector");
assert.ok(genesis7.includes('data-panel="panel-text"') && genesis7.includes('data-panel="panel-notes"') && genesis7.includes('data-panel="panel-research"'), "Génesis 7 debe separar texto, notas y fuentes");
assert.equal((genesis7.match(/class="chapter-panel/g) || []).length, 3, "Génesis 7 debe tener tres paneles independientes");
assert.ok(genesis7.includes("ciento cincuenta días"), "Génesis 7 debe conservar la duración de 150 días");
console.log("Validación correcta: Génesis 7 publicado con 24 versículos, tres apartados y acceso desde la biblioteca.");


const eventSections = {
  1: 6, 2: 4, 3: 4, 4: 5, 5: 4, 6: 4, 7: 4
};
for (const [chapter, expected] of Object.entries(eventSections)) {
  const html = readFileSync(`genesis-${chapter}.html`, "utf8");
  const headings = html.match(/class="event-heading"/g) || [];
  assert.equal(headings.length, expected, `Génesis ${chapter} debe separar sus acontecimientos con ${expected} títulos`);
  assert.ok(html.includes("Versículos "), `Génesis ${chapter} debe mostrar los rangos de versículos de cada acontecimiento`);
}
console.log("Validación correcta: los capítulos 1–7 incluyen títulos de acontecimientos y rangos de versículos.");


const additionalGenesis = {
  8: { verses: 22, sections: 4 },
  9: { verses: 29, sections: 4 },
  10: { verses: 32, sections: 5 }
};
for (const [chapter, expected] of Object.entries(additionalGenesis)) {
  const page = readFileSync(`genesis-${chapter}.html`, "utf8");
  const verseCount = (page.match(/class="verse"/g) || []).length;
  const sectionCount = (page.match(/class="event-heading"/g) || []).length;
  assert.equal(verseCount, expected.verses, `Génesis ${chapter}: número de versículos incorrecto`);
  assert.equal(sectionCount, expected.sections, `Génesis ${chapter}: divisiones por acontecimientos incorrectas`);
  assert.ok(page.includes("panel-notes") && page.includes("panel-research"), `Génesis ${chapter}: faltan apartados independientes`);
  assert.ok(page.includes(`research/GENESIS-${chapter}.md`), `Génesis ${chapter}: falta el expediente de investigación`);
}


const laterGenesis = {
  11: { verses: 32, sections: 4 },
  12: { verses: 20, sections: 4 },
  13: { verses: 18, sections: 3 }
};
for (const [chapter, expected] of Object.entries(laterGenesis)) {
  const page = readFileSync(`genesis-${chapter}.html`, "utf8");
  assert.equal((page.match(/class="verse"/g) || []).length, expected.verses, `Génesis ${chapter}: número de versículos incorrecto`);
  assert.equal((page.match(/class="event-heading"/g) || []).length, expected.sections, `Génesis ${chapter}: secciones incorrectas`);
  assert.ok(page.includes("panel-notes") && page.includes("panel-research"), `Génesis ${chapter}: faltan pestañas`);
  assert.ok(page.includes(`research/GENESIS-${chapter}.md`), `Génesis ${chapter}: falta expediente`);
}


const finalBatch = {
  14: { verses: 24, sections: 4 },
  15: { verses: 21, sections: 4 },
  16: { verses: 16, sections: 3 },
  17: { verses: 27, sections: 4 }
};
for (const [chapter, expected] of Object.entries(finalBatch)) {
  const page = readFileSync(`genesis-${chapter}.html`, "utf8");
  assert.equal((page.match(/class="verse"/g) || []).length, expected.verses, `Génesis ${chapter}: número de versículos incorrecto`);
  assert.equal((page.match(/class="event-heading"/g) || []).length, expected.sections, `Génesis ${chapter}: secciones incorrectas`);
  assert.ok(page.includes("panel-notes") && page.includes("panel-research"), `Génesis ${chapter}: faltan pestañas`);
  assert.ok(page.includes(`research/GENESIS-${chapter}.md`), `Génesis ${chapter}: falta expediente`);
}

for (let chapter = 1; chapter <= 17; chapter++) {
  const page = readFileSync(`genesis-${chapter}.html`, "utf8");
  assert.ok(page.includes('class="chapter-navigation"'), `Génesis ${chapter}: falta navegación de capítulos`);
  if (chapter > 1) assert.ok(page.includes(`href="genesis-${chapter-1}.html"`), `Génesis ${chapter}: falta enlace al capítulo anterior`);
  if (chapter < 50) assert.ok(page.includes(`href="genesis-${chapter+1}.html"`), `Génesis ${chapter}: falta enlace al capítulo siguiente`);
  else assert.ok(page.includes("aria-disabled=\"true\""), "El último capítulo publicado debe deshabilitar el botón siguiente");
}


const batch18to20 = { 18: { verses: 33, sections: 4 }, 19: { verses: 38, sections: 5 }, 20: { verses: 18, sections: 3 } };
for (const [chapter, expected] of Object.entries(batch18to20)) {
  const page = readFileSync(`genesis-${chapter}.html`, "utf8");
  assert.equal((page.match(/class="verse"/g) || []).length, expected.verses, `Génesis ${chapter}: número de versículos incorrecto`);
  assert.equal((page.match(/class="event-heading"/g) || []).length, expected.sections, `Génesis ${chapter}: secciones incorrectas`);
  assert.equal((page.match(/class="chapter-panel/g) || []).length, 3, `Génesis ${chapter}: deben existir tres apartados`);
  assert.ok(page.includes(`research/GENESIS-${chapter}.md`), `Génesis ${chapter}: falta expediente`);
  assert.ok(page.includes(`href="genesis-${Number(chapter)-1}.html"`), `Génesis ${chapter}: falta capítulo anterior`);
  if (Number(chapter) < 50) assert.ok(page.includes(`href="genesis-${Number(chapter)+1}.html"`), `Génesis ${chapter}: falta capítulo siguiente`);
}
assert.ok(app.includes("publishedGenesis") && app.includes("Array.from({length:50"), "La biblioteca debe conectar Génesis 1–50");
console.log("Validación correcta: Génesis 18–20 completos en estructura, con 89 versículos, notas, expedientes y navegación.");


const batch21to23 = { 21: { verses: 34, sections: 4 }, 22: { verses: 24, sections: 4 }, 23: { verses: 20, sections: 4 } };
for (const [chapter, expected] of Object.entries(batch21to23)) {
  const page = readFileSync(`genesis-${chapter}.html`, "utf8");
  const verses = [...page.matchAll(/class="verse"><sup class="n">(\d+)<\/sup>/g)].map(match => Number(match[1]));
  assert.equal(verses.length, expected.verses, `Génesis ${chapter}: número de versículos incorrecto`);
  assert.ok(verses.every((verse, index) => verse === index + 1), `Génesis ${chapter}: numeración de versículos discontinua`);
  assert.equal((page.match(/class="event-heading"/g) || []).length, expected.sections, `Génesis ${chapter}: secciones incorrectas`);
  assert.equal((page.match(/class="chapter-panel/g) || []).length, 3, `Génesis ${chapter}: deben existir tres apartados`);
  assert.ok(page.includes(`research/GENESIS-${chapter}.md`), `Génesis ${chapter}: falta expediente`);
  assert.ok(page.includes(`href="genesis-${Number(chapter)-1}.html"`), `Génesis ${chapter}: falta capítulo anterior`);
  if (Number(chapter) < 50) assert.ok(page.includes(`href="genesis-${Number(chapter)+1}.html"`), `Génesis ${chapter}: falta capítulo siguiente`);
  assert.ok(page.indexOf("event-heading") < page.indexOf('class="verse"'), `Génesis ${chapter}: los títulos deben preceder al texto`);
}
assert.ok(app.includes("Array.from({length:50"), "La biblioteca debe conectar Génesis 1–50");
console.log("Validación correcta: Génesis 21–23, 78 versículos, apartados, notas, expedientes y navegación.");


const batch24to26 = { 24: { verses: 67, sections: 5 }, 25: { verses: 34, sections: 4 }, 26: { verses: 35, sections: 5 } };
for (const [chapter, expected] of Object.entries(batch24to26)) {
  const page = readFileSync("genesis-" + chapter + ".html", "utf8");
  const verses = [...page.matchAll(/class="verse"><sup class="n">(\d+)<\/sup>/g)].map(match => Number(match[1]));
  assert.equal(verses.length, expected.verses, "Génesis " + chapter + ": número de versículos incorrecto");
  assert.ok(verses.every((verse, index) => verse === index + 1), "Génesis " + chapter + ": numeración discontinua");
  assert.equal((page.match(/class="event-heading"/g) || []).length, expected.sections, "Génesis " + chapter + ": secciones incorrectas");
  assert.equal((page.match(/class="chapter-panel/g) || []).length, 3, "Génesis " + chapter + ": deben existir tres apartados");
  assert.ok(page.includes("research/GENESIS-" + chapter + ".md"), "Génesis " + chapter + ": falta enlace al expediente");
  assert.ok(readFileSync("research/GENESIS-" + chapter + ".md", "utf8").length > 100, "Génesis " + chapter + ": expediente vacío o ausente");
  assert.ok(page.includes("href=\"genesis-" + (Number(chapter)-1) + ".html\""), "Génesis " + chapter + ": falta capítulo anterior");
  if (Number(chapter) < 50) assert.ok(page.includes("href=\"genesis-" + (Number(chapter)+1) + ".html\""), "Génesis " + chapter + ": falta capítulo siguiente");
  assert.ok(page.indexOf("event-heading") < page.indexOf("class=\"verse\""), "Génesis " + chapter + ": títulos fuera de orden");
}
assert.ok(app.includes("Array.from({length:50"), "La biblioteca debe conectar Génesis 1–50");
console.log("Validación correcta: Génesis 24–26, 136 versículos, notas, expedientes y navegación.");


const batch27to30 = { 27: { verses: 46, sections: 4 }, 28: { verses: 22, sections: 4 }, 29: { verses: 35, sections: 4 }, 30: { verses: 43, sections: 6 } };
for (const [chapter, expected] of Object.entries(batch27to30)) {
  const page = readFileSync("genesis-" + chapter + ".html", "utf8");
  const verses = [...page.matchAll(/class="verse"><sup class="n">(\d+)<\/sup>/g)].map(match => Number(match[1]));
  assert.equal(verses.length, expected.verses, "Génesis " + chapter + ": número de versículos incorrecto");
  assert.ok(verses.every((verse, index) => verse === index + 1), "Génesis " + chapter + ": numeración discontinua");
  assert.equal((page.match(/class="event-heading"/g) || []).length, expected.sections, "Génesis " + chapter + ": secciones incorrectas");
  assert.equal((page.match(/class="chapter-panel/g) || []).length, 3, "Génesis " + chapter + ": deben existir tres apartados");
  assert.ok(page.includes("research/GENESIS-" + chapter + ".md"), "Génesis " + chapter + ": falta enlace al expediente");
  assert.ok(readFileSync("research/GENESIS-" + chapter + ".md", "utf8").length > 100, "Génesis " + chapter + ": expediente vacío o ausente");
  assert.ok(page.includes("href=\"genesis-" + (Number(chapter)-1) + ".html\""), "Génesis " + chapter + ": falta capítulo anterior");
  if (Number(chapter) < 50) assert.ok(page.includes("href=\"genesis-" + (Number(chapter)+1) + ".html\""), "Génesis " + chapter + ": falta capítulo siguiente");
  assert.ok(page.indexOf("event-heading") < page.indexOf('class="verse"'), "Génesis " + chapter + ": títulos fuera de orden");
}
assert.ok(app.includes("Array.from({length:50"), "La biblioteca debe conectar Génesis 1–50");
console.log("Validación correcta: Génesis 27–30, 146 versículos, notas, expedientes y navegación.");


const batch31to35 = {
  31: { verses: 55, sections: 5 },
  32: { verses: 32, sections: 5 },
  33: { verses: 20, sections: 3 },
  34: { verses: 31, sections: 4 },
  35: { verses: 29, sections: 5 }
};
for (const [chapter, expected] of Object.entries(batch31to35)) {
  const page = readFileSync("genesis-" + chapter + ".html", "utf8");
  const verses = [...page.matchAll(/class="verse"><sup class="n">(\d+)<\/sup>/g)].map(match => Number(match[1]));
  assert.equal(verses.length, expected.verses, "Génesis " + chapter + ": número de versículos incorrecto");
  assert.ok(verses.every((verse, index) => verse === index + 1), "Génesis " + chapter + ": numeración discontinua");
  assert.equal((page.match(/class="event-heading"/g) || []).length, expected.sections, "Génesis " + chapter + ": secciones incorrectas");
  assert.equal((page.match(/class="chapter-panel/g) || []).length, 3, "Génesis " + chapter + ": deben existir tres apartados");
  assert.ok(page.includes("research/GENESIS-" + chapter + ".md"), "Génesis " + chapter + ": falta enlace al expediente");
  assert.ok(readFileSync("research/GENESIS-" + chapter + ".md", "utf8").length > 100, "Génesis " + chapter + ": expediente vacío o ausente");
  assert.ok(page.includes('data-panel="panel-text"') && page.includes('data-panel="panel-notes"') && page.includes('data-panel="panel-research"'), "Génesis " + chapter + ": faltan paneles independientes");
  assert.ok(page.includes('class="chapter-navigation"'), "Génesis " + chapter + ": falta navegación");
  assert.ok(page.includes('href="genesis-' + (Number(chapter)-1) + '.html"'), "Génesis " + chapter + ": falta capítulo anterior");
  if (Number(chapter) < 50) assert.ok(page.includes('href="genesis-' + (Number(chapter)+1) + '.html"'), "Génesis " + chapter + ": falta capítulo siguiente");
  else assert.ok(page.includes('aria-disabled="true"'), "Génesis 35 debe deshabilitar el siguiente capítulo");
  assert.ok(page.indexOf("event-heading") < page.indexOf('class="verse"'), "Génesis " + chapter + ": títulos fuera de orden");
}
assert.ok(app.includes("Array.from({length:50"), "La biblioteca debe conectar Génesis 1–50");
console.log("Validación correcta: Génesis 31–35, 167 versículos, numeración, secciones, expedientes y navegación.");


const batch36to40 = {
  36: { verses: 43, sections: 6 },
  37: { verses: 36, sections: 5 },
  38: { verses: 30, sections: 4 },
  39: { verses: 23, sections: 3 },
  40: { verses: 23, sections: 3 }
};
for (const [chapter, expected] of Object.entries(batch36to40)) {
  const page = readFileSync("genesis-" + chapter + ".html", "utf8");
  const verses = [...page.matchAll(/class="verse"><sup class="n">(\d+)<\/sup>/g)].map(match => Number(match[1]));
  assert.equal(verses.length, expected.verses, "Génesis " + chapter + ": número de versículos incorrecto");
  assert.ok(verses.every((verse, index) => verse === index + 1), "Génesis " + chapter + ": numeración discontinua");
  assert.equal((page.match(/class="event-heading"/g) || []).length, expected.sections, "Génesis " + chapter + ": secciones incorrectas");
  assert.equal((page.match(/class="chapter-panel/g) || []).length, 3, "Génesis " + chapter + ": deben existir tres apartados");
  assert.ok(page.includes("research/GENESIS-" + chapter + ".md"), "Génesis " + chapter + ": falta enlace al expediente");
  assert.ok(readFileSync("research/GENESIS-" + chapter + ".md", "utf8").length > 100, "Génesis " + chapter + ": expediente vacío o ausente");
  assert.ok(page.includes('data-panel="panel-text"') && page.includes('data-panel="panel-notes"') && page.includes('data-panel="panel-research"'), "Génesis " + chapter + ": faltan paneles independientes");
  assert.ok(page.includes('class="chapter-navigation"'), "Génesis " + chapter + ": falta navegación");
  assert.ok(page.includes('href="genesis-' + (Number(chapter)-1) + '.html"'), "Génesis " + chapter + ": falta capítulo anterior");
  if (Number(chapter) < 50) assert.ok(page.includes('href="genesis-' + (Number(chapter)+1) + '.html"'), "Génesis " + chapter + ": falta capítulo siguiente");
  else assert.ok(page.includes('aria-disabled="true"'), "Génesis 40 debe deshabilitar el siguiente capítulo");
  assert.ok(page.indexOf("event-heading") < page.indexOf('class="verse"'), "Génesis " + chapter + ": títulos fuera de orden");
}
assert.ok(app.includes("Array.from({length:50"), "La biblioteca debe conectar Génesis 1–50");
console.log("Validación correcta: Génesis 36–40, 155 versículos, numeración, secciones, expedientes y navegación.");


const batch41to45 = {
  41: { verses: 57, sections: 7 },
  42: { verses: 38, sections: 6 },
  43: { verses: 34, sections: 4 },
  44: { verses: 34, sections: 4 },
  45: { verses: 28, sections: 3 }
};
for (const [chapter, expected] of Object.entries(batch41to45)) {
  const page = readFileSync("genesis-" + chapter + ".html", "utf8");
  const verses = [...page.matchAll(/class="verse"><sup class="n">(\d+)<\/sup>/g)].map(match => Number(match[1]));
  assert.equal(verses.length, expected.verses, "Génesis " + chapter + ": número de versículos incorrecto");
  assert.ok(verses.every((verse, index) => verse === index + 1), "Génesis " + chapter + ": numeración discontinua");
  assert.equal((page.match(/class="event-heading"/g) || []).length, expected.sections, "Génesis " + chapter + ": secciones incorrectas");
  assert.equal((page.match(/class="chapter-panel/g) || []).length, 3, "Génesis " + chapter + ": deben existir tres apartados");
  assert.ok(page.includes("research/GENESIS-" + chapter + ".md"), "Génesis " + chapter + ": falta expediente");
  assert.ok(readFileSync("research/GENESIS-" + chapter + ".md", "utf8").length > 100, "Génesis " + chapter + ": expediente vacío");
  assert.ok(page.includes('data-panel="panel-text"') && page.includes('data-panel="panel-notes"') && page.includes('data-panel="panel-research"'), "Génesis " + chapter + ": faltan paneles");
  assert.ok(page.includes('class="chapter-navigation"'), "Génesis " + chapter + ": falta navegación");
  assert.ok(page.includes('href="genesis-' + (Number(chapter)-1) + '.html"'), "Génesis " + chapter + ": falta capítulo anterior");
  assert.ok(page.includes('href="genesis-' + (Number(chapter)+1) + '.html"'), "Génesis " + chapter + ": falta capítulo siguiente");
  assert.ok(page.indexOf("event-heading") < page.indexOf('class="verse"'), "Génesis " + chapter + ": títulos fuera de orden");
}
assert.ok(app.includes("Array.from({length:50"), "La biblioteca debe conectar Génesis 1–50");
console.log("Validación correcta: Génesis 41–45, 191 versículos, numeración, secciones, expedientes y navegación.");


const batch46to50 = {
  46: { verses: 34, sections: 5 },
  47: { verses: 31, sections: 4 },
  48: { verses: 22, sections: 4 },
  49: { verses: 33, sections: 6 },
  50: { verses: 26, sections: 3 }
};
for (const [chapter, expected] of Object.entries(batch46to50)) {
  const page = readFileSync("genesis-" + chapter + ".html", "utf8");
  const verses = [...page.matchAll(/class="verse"><sup class="n">(\d+)<\/sup>/g)].map(match => Number(match[1]));
  assert.equal(verses.length, expected.verses, "Génesis " + chapter + ": número de versículos incorrecto");
  assert.ok(verses.every((verse, index) => verse === index + 1), "Génesis " + chapter + ": numeración discontinua");
  assert.equal((page.match(/class="event-heading"/g) || []).length, expected.sections, "Génesis " + chapter + ": secciones incorrectas");
  assert.equal((page.match(/class="chapter-panel/g) || []).length, 3, "Génesis " + chapter + ": deben existir tres paneles");
  assert.ok(page.includes('data-panel="panel-text"') && page.includes('data-panel="panel-notes"') && page.includes('data-panel="panel-research"'), "Génesis " + chapter + ": faltan apartados");
  assert.ok(page.includes("research/GENESIS-" + chapter + ".md"), "Génesis " + chapter + ": falta expediente");
  assert.ok(readFileSync("research/GENESIS-" + chapter + ".md", "utf8").length > 300, "Génesis " + chapter + ": expediente incompleto");
  assert.ok(page.includes('class="chapter-navigation"'), "Génesis " + chapter + ": falta navegación");
  assert.ok(page.includes('href="genesis-' + (Number(chapter)-1) + '.html"'), "Génesis " + chapter + ": falta capítulo anterior");
  if (Number(chapter) < 50) assert.ok(page.includes('href="genesis-' + (Number(chapter)+1) + '.html"'), "Génesis " + chapter + ": falta capítulo siguiente");
  else assert.ok(page.includes('href="exodo-1.html"'), "Génesis 50 debe enlazar con Éxodo 1");
  assert.ok(page.indexOf("event-heading") < page.indexOf('class="verse"'), "Génesis " + chapter + ": títulos fuera de orden");
}
assert.ok(app.includes("Array.from({length:50"), "La biblioteca debe conectar Génesis 1–50");
console.log("Validación correcta: Génesis 46–50, 146 versículos, 22 secciones, expedientes y navegación.");


// Auditoría consolidada de los 50 capítulos de Génesis.
const genesisVerseCounts = [
  31,25,24,26,32,22,24,22,29,32,
  32,20,18,24,21,16,27,33,38,18,
  34,24,20,67,34,35,46,22,35,43,
  55,32,20,31,29,43,36,30,23,23,
  57,38,34,34,28,34,31,22,33,26
];
let genesisTotalVerses = 0;
let genesisTotalSections = 0;
for (let chapter = 1; chapter <= 50; chapter++) {
  const page = readFileSync(`genesis-${chapter}.html`, "utf8");
  const dossier = readFileSync(`research/GENESIS-${chapter}.md`, "utf8");
  const expectedVerses = genesisVerseCounts[chapter - 1];
  const verseNumbers = [...page.matchAll(/class="verse"><sup class="n">(\d+)<\/sup>/g)]
    .map(match => Number(match[1]));
  const headings = [...page.matchAll(/class="event-heading"[\s\S]*?<span>Versículos\s+(\d+)\s*[–-]\s*(\d+)<\/span>/g)]
    .map(match => [Number(match[1]), Number(match[2])]);

  assert.equal(verseNumbers.length, expectedVerses, `Génesis ${chapter}: cantidad de versículos incorrecta`);
  assert.ok(verseNumbers.every((number, index) => number === index + 1), `Génesis ${chapter}: numeración incompleta o repetida`);
  assert.ok(headings.length > 0, `Génesis ${chapter}: faltan títulos de acontecimientos con rangos`);
  let expectedStart = 1;
  for (const [start, end] of headings) {
    assert.equal(start, expectedStart, `Génesis ${chapter}: hay un salto o solapamiento entre secciones`);
    assert.ok(end >= start, `Génesis ${chapter}: rango narrativo invertido`);
    expectedStart = end + 1;
  }
  assert.equal(expectedStart - 1, expectedVerses, `Génesis ${chapter}: los rangos narrativos no cubren todo el capítulo`);
  assert.equal((page.match(/class="chapter-panel/g) || []).length, 3, `Génesis ${chapter}: deben existir exactamente tres apartados`);
  for (const panel of ["panel-text", "panel-notes", "panel-research"]) {
    assert.ok(page.includes(`id="${panel}"`), `Génesis ${chapter}: falta ${panel}`);
  }
  assert.ok(page.includes("Texto bíblico") && page.includes("Notas de traducción") && page.includes("Fuentes y estado"), `Génesis ${chapter}: pestañas incompletas`);
  assert.ok(page.includes(`research/GENESIS-${chapter}.md`), `Génesis ${chapter}: falta enlace al expediente`);
  assert.ok(dossier.trim().length >= 100, `Génesis ${chapter}: expediente vacío o demasiado breve`);
  assert.ok(page.includes('class="chapter-navigation"'), `Génesis ${chapter}: falta navegación`);
  if (chapter > 1) assert.ok(page.includes(`href="genesis-${chapter - 1}.html"`), `Génesis ${chapter}: falta capítulo anterior`);
  if (chapter < 50) assert.ok(page.includes(`href="genesis-${chapter + 1}.html"`), `Génesis ${chapter}: falta capítulo siguiente`);
  else assert.ok(page.includes('href="exodo-1.html"'), "Génesis 50 debe enlazar con Éxodo 1");
  genesisTotalVerses += verseNumbers.length;
  genesisTotalSections += headings.length;
}
assert.equal(genesisVerseCounts.length, 50, "La tabla de control debe cubrir los 50 capítulos");
assert.ok(app.includes("Array.from({length:50"), "La biblioteca debe exponer los 50 capítulos");
console.log(`Auditoría integral correcta: 50 capítulos, ${genesisTotalVerses} versículos, ${genesisTotalSections} secciones narrativas, numeración continua, rangos completos, tres paneles, expedientes y navegación.`);

// Validación del primer capítulo de Salmos integrado en la biblioteca.
const psalms1 = readFileSync("salmos-1.html", "utf8");
const psalms1Dossier = readFileSync("research/PSALM-1-DRAFT.md", "utf8");
const psalms1Verses = [...psalms1.matchAll(/class="verse"><sup>(\d+)<\/sup>/g)]
  .map(match => Number(match[1]));
assert.equal(psalms1Verses.length, 6, "Salmos 1 debe contener seis versículos");
assert.ok(psalms1Verses.every((number, index) => number === index + 1), "Salmos 1: numeración incompleta o repetida");
assert.ok(app.includes('book==="Salmos"') && app.includes('window.location.href="salmos-1.html"'), "Salmos 1 debe estar conectado desde la biblioteca");
assert.ok(psalms1.includes("research/PSALM-1-DRAFT.md"), "Salmos 1 debe enlazar su expediente");
assert.ok(psalms1Dossier.includes("Westminster Leningrad Codex") && psalms1Dossier.includes("no certificada"), "El expediente debe identificar la base textual y el estado editorial");
assert.ok(psalms1.includes("traducción inicial") && psalms1.includes("siguen pendientes"), "Salmos 1 debe mostrar su estado editorial sin certificación");
console.log("Validación correcta: Salmos 1, seis versículos numerados, acceso desde la biblioteca, expediente y estado editorial.");


// Validación del capítulo 1 de Romanos integrado en la biblioteca.
const romans1 = readFileSync("romanos-1.html", "utf8");
const romans1Dossier = readFileSync("research/ROMANS-1-DRAFT.md", "utf8");
const romans1Verses = [...romans1.matchAll(/class="verse"><sup>(\d+)<\/sup>/g)]
  .map(match => Number(match[1]));
assert.equal(romans1Verses.length, 32, "Romanos 1 debe contener 32 versículos");
assert.ok(romans1Verses.every((number, index) => number === index + 1), "Romanos 1: numeración incompleta o repetida");
assert.ok(app.includes('book==="Romanos"') && app.includes('window.location.href="romanos-1.html"'), "Romanos 1 debe estar conectado desde la biblioteca");
assert.ok(romans1.includes("research/ROMANS-1-DRAFT.md"), "Romanos 1 debe enlazar su expediente");
assert.ok(romans1Dossier.includes("SBLGNT") && romans1Dossier.includes("no certificada"), "El expediente debe identificar la base griega y el estado editorial");
assert.ok(romans1.includes("traducción inicial") && romans1.includes("siguen pendientes"), "Romanos 1 debe mostrar su estado editorial sin certificación");
console.log("Validación correcta: Romanos 1, 32 versículos numerados, acceso desde la biblioteca, expediente y estado editorial.");


// Validación del capítulo 1 de Mateo integrado en la biblioteca.
const matthew1 = readFileSync("mateo-1.html", "utf8");
const matthew1Dossier = readFileSync("research/MATTHEW-1-DRAFT.md", "utf8");
const matthew1Verses = [...matthew1.matchAll(/class="verse"><sup>(\d+)<\/sup>/g)]
  .map(match => Number(match[1]));
assert.equal(matthew1Verses.length, 25, "Mateo 1 debe contener 25 versículos");
assert.ok(matthew1Verses.every((number, index) => number === index + 1), "Mateo 1: numeración incompleta o repetida");
assert.ok(app.includes('book==="Mateo"') && app.includes('window.location.href="mateo-1.html"'), "Mateo 1 debe estar conectado desde la biblioteca");
assert.ok(matthew1.includes("research/MATTHEW-1-DRAFT.md"), "Mateo 1 debe enlazar su expediente");
assert.ok(matthew1Dossier.includes("SBLGNT") && matthew1Dossier.includes("no certificada"), "El expediente debe identificar la base griega y el estado editorial");
assert.ok(matthew1.includes("traducción inicial") && matthew1.includes("siguen pendientes"), "Mateo 1 debe mostrar su estado editorial sin certificación");
console.log("Validación correcta: Mateo 1, 25 versículos numerados, acceso desde la biblioteca, expediente y estado editorial.");


// Validación del capítulo 1 de Hechos integrado en la biblioteca.
const acts1 = readFileSync("hechos-1.html", "utf8");
const acts1Dossier = readFileSync("research/ACTS-1-DRAFT.md", "utf8");
const acts1Verses = [...acts1.matchAll(/class="verse"><sup>(\d+)<\/sup>/g)]
  .map(match => Number(match[1]));
assert.equal(acts1Verses.length, 26, "Hechos 1 debe contener 26 versículos");
assert.ok(acts1Verses.every((number, index) => number === index + 1), "Hechos 1: numeración incompleta o repetida");
assert.ok(app.includes('book==="Hechos"') && app.includes('window.location.href="hechos-1.html"'), "Hechos 1 debe estar conectado desde la biblioteca");
assert.ok(acts1.includes("research/ACTS-1-DRAFT.md"), "Hechos 1 debe enlazar su expediente");
assert.ok(acts1Dossier.includes("SBLGNT") && acts1Dossier.includes("no certificada"), "El expediente debe identificar la base griega y el estado editorial");
assert.ok(acts1.includes("traducción inicial") && acts1.includes("siguen pendientes"), "Hechos 1 debe mostrar su estado editorial sin certificación");
console.log("Validación correcta: Hechos 1, 26 versículos numerados, acceso desde la biblioteca, expediente y estado editorial.");


// Validación del capítulo 1 de 1 Corintios integrado en la biblioteca.
const corinthians1 = readFileSync("1-corintios-1.html", "utf8");
const corinthians1Dossier = readFileSync("research/1CORINTHIANS-1-DRAFT.md", "utf8");
const corinthians1Verses = [...corinthians1.matchAll(/class="verse"><sup>(\d+)<\/sup>/g)]
  .map(match => Number(match[1]));
assert.equal(corinthians1Verses.length, 31, "1 Corintios 1 debe contener 31 versículos");
assert.ok(corinthians1Verses.every((number, index) => number === index + 1), "1 Corintios 1: numeración incompleta o repetida");
assert.ok(app.includes('book==="1 Corintios"') && app.includes('window.location.href="1-corintios-1.html"'), "1 Corintios 1 debe estar conectado desde la biblioteca");
assert.ok(corinthians1.includes("research/1CORINTHIANS-1-DRAFT.md"), "1 Corintios 1 debe enlazar su expediente");
assert.ok(corinthians1Dossier.includes("SBLGNT") && corinthians1Dossier.includes("no certificada"), "El expediente debe identificar la base griega y el estado editorial");
assert.ok(corinthians1.includes("traducción inicial") && corinthians1.includes("siguen pendientes"), "1 Corintios 1 debe mostrar su estado editorial sin certificación");
console.log("Validación correcta: 1 Corintios 1, 31 versículos numerados, acceso desde la biblioteca, expediente y estado editorial.");


// Validación del capítulo 1 de Lucas integrado en la biblioteca.
const luke1 = readFileSync("lucas-1.html", "utf8");
const luke1Dossier = readFileSync("research/LUKE-1-DRAFT.md", "utf8");
const luke1Verses = [...luke1.matchAll(/class="verse"><sup>(\d+)<\/sup>/g)]
  .map(match => Number(match[1]));
assert.equal(luke1Verses.length, 80, "Lucas 1 debe contener 80 versículos");
assert.ok(luke1Verses.every((number, index) => number === index + 1), "Lucas 1: numeración incompleta o repetida");
assert.ok(app.includes('book==="Lucas"') && app.includes('window.location.href="lucas-1.html"'), "Lucas 1 debe estar conectado desde la biblioteca");
assert.ok(luke1.includes("research/LUKE-1-DRAFT.md"), "Lucas 1 debe enlazar su expediente");
assert.ok(luke1Dossier.includes("SBLGNT") && luke1Dossier.includes("no certificada"), "El expediente debe identificar la base griega y el estado editorial");
assert.ok(luke1.includes("traducción inicial") && luke1.includes("siguen pendientes"), "Lucas 1 debe mostrar su estado editorial sin certificación");
assert.equal((luke1.match(/class="section-title"/g) || []).length, 5, "Lucas 1 debe tener cinco secciones de lectura");
assert.ok(luke1.includes(".text-card{background:#1a2735") && luke1.includes(".chapter-page{background:#f7f5f0"), "Lucas 1 debe limitar el tema oscuro al cuerpo del capítulo");
console.log("Validación correcta: Lucas 1, 80 versículos numerados, acceso desde la biblioteca, expediente, cinco secciones y tema oscuro limitado al texto.");


// Validación del capítulo 1 de Hebreos integrado en la biblioteca.
const hebrews1 = readFileSync("hebreos-1.html", "utf8");
const hebrews1Dossier = readFileSync("research/HEBREWS-1-DRAFT.md", "utf8");
const hebrews1Verses = [...hebrews1.matchAll(/class="verse"><sup>(\\d+)<\\/sup>/g)]
  .map(match => Number(match[1]));
assert.equal(hebrews1Verses.length, 14, "Hebreos 1 debe contener 14 versículos");
assert.ok(hebrews1Verses.every((number, index) => number === index + 1), "Hebreos 1: numeración incompleta o repetida");
assert.ok(app.includes('book==="Hebreos"') && app.includes('window.location.href="hebreos-1.html"'), "Hebreos 1 debe estar conectado desde la biblioteca");
assert.ok(hebrews1.includes("research/HEBREWS-1-DRAFT.md"), "Hebreos 1 debe enlazar su expediente");
assert.ok(hebrews1Dossier.includes("SBLGNT") && hebrews1Dossier.includes("no certificada"), "El expediente debe identificar la base griega y el estado editorial");
assert.ok(hebrews1.includes("traducción inicial") && hebrews1.includes("siguen pendientes"), "Hebreos 1 debe mostrar su estado editorial sin certificación");
assert.equal((hebrews1.match(/class="section-title"/g) || []).length, 2, "Hebreos 1 debe tener dos secciones de lectura");
assert.ok(hebrews1.includes(".text-card{background:#1a2735") && hebrews1.includes(".chapter-page{background:#f7f5f0"), "Hebreos 1 debe limitar el tema oscuro al cuerpo del capítulo");
console.log("Validación correcta: Hebreos 1, 14 versículos numerados, acceso desde la biblioteca, expediente, dos secciones y tema oscuro limitado al texto.");

// Validación de Isaías 1.
const isaiah1 = readFileSync("isaias-1.html", "utf8");
const isaiah1Dossier = readFileSync("research/ISAIAH-1-DRAFT.md", "utf8");
const isaiah1Verses = [...isaiah1.matchAll(/class="verse"><sup>(\d+)<\/sup>/g)].map(m=>Number(m[1]));
assert.equal(isaiah1Verses.length,31,"Isaías 1 debe contener 31 versículos");
assert.ok(isaiah1Verses.every((n,i)=>n===i+1),"Isaías 1: numeración incorrecta");
assert.ok(app.includes('book==="Isaías"&&number===1') && app.includes('window.location.href="isaias-1.html"'),"Falta ruta de Isaías 1");
assert.ok(isaiah1.includes("research/ISAIAH-1-DRAFT.md") && isaiah1Dossier.includes("Westminster Leningrad Codex") && isaiah1Dossier.includes("no certificada"),"Falta expediente o estado");
assert.ok(isaiah1.includes("traducción inicial") && isaiah1.includes("siguen pendientes"),"Falta estado editorial");
assert.equal((isaiah1.match(/class="section-title"/g)||[]).length,5,"Isaías 1: secciones incorrectas");
assert.ok(isaiah1.includes(".text-card{background:#1a2735") && isaiah1.includes(".chapter-page{background:#f7f5f0"),"Tema oscuro fuera del cuerpo");
console.log("Isaías 1: 31 versículos, ruta, expediente y tema validados.");
