/* Catene professionali Weissenfels e ramponi Hettec: schede e utilizzi.
   Fonti: weissenfels.com (catalogo 2025/26, listino 2026/27), hettec.com e catalogo Hettec 03-2025. */
const FOTO = "../../comune/catene-professionali/foto/";
const LINEE = {
  ASX: {nome: "Alaska Extreme", foto: FOTO + "asx.jpg", frase: "Per lo sgombero neve intensivo e gravoso. Rete ultra chiusa fino alla spalla, con maglie di rinforzo.", uso: "Pale, trattori, mezzi speciali"},
  ASP: {nome: "Alaska Pro", foto: FOTO + "asp.jpg", frase: "Rete a nido d'ape chiuso con maglie di rinforzo: massima trazione e durata. Si usa su entrambi i lati.", uso: "Trattori, pale gommate, mezzi speciali"},
  ASK: {nome: "Alaska", foto: FOTO + "ask.jpg", frase: "Rete a nido d'ape chiuso, copertura uniforme del pneumatico. Versatile, si usa su entrambi i lati.", uso: "Trattori, camion, mezzi speciali"},
  AGR: {nome: "Agro", foto: FOTO + "agr.jpg", frase: "Rete rettangolare con maglie di rinforzo: comfort di guida e ottima tenuta laterale.", uso: "Trattori"},
  APP: {nome: "Alpina Pro", foto: FOTO + "app.jpg", frase: "Maglie di rinforzo mobili: trazione eccellente e più superficie di usura.", uso: "Camion, pick-up, mezzi speciali"},
  ALP: {nome: "Alpina", foto: FOTO + "alp.jpg", frase: "Leggera e maneggevole: il miglior rapporto tra prestazioni, robustezza e praticità.", uso: "Camion, autobus, piccoli mezzi"},
  APT: {nome: "Alpitruck", foto: FOTO + "apt.jpg", frase: "Catena frontale: si monta senza toccare l'interno della ruota, sistema brevettato.", uso: "Camion e autobus"},
  TST: {nome: "Transport T", foto: FOTO + "tst.jpg", frase: "Catena leggera per usi non frequenti, maglie a sezione «D» da 6,5 mm.", uso: "Camion e autobus"},
  SPR: {nome: "Settori Pro", foto: FOTO + "spr.jpg", frase: "Montaggio rapido con nastro e cricchetto, battistrada a rete, ricambi singoli.", uso: "Camion e autobus"},
  S25: {nome: "Settori", foto: FOTO + "s25.jpg", frase: "Per usi occasionali su fondi poco innevati: settori a perno e bullone, facili da montare.", uso: "Camion e autobus"},
  RTR: {nome: "REX TR", foto: FOTO + "rtr.jpg", frase: "Montaggio rapido con prestazioni professionali, chiusura autobloccante. Compatibile ABS ed ESP.", uso: "Furgoni, minibus, camper, pick-up, 4x4"}
};

/* utilizzo → linee in ordine di consiglio (le altre compatibili si mostrano sotto) */
const UTILIZZI = [
  {id: "camion", ico: "🚛", nome: "Camion e autobus", tipo: "gomma", linee: ["TST", "ALP", "APP", "APT", "SPR", "S25", "ASK"]},
  {id: "furgoni", ico: "🚐", nome: "Furgoni, 4x4, pick-up, camper", tipo: "gomma", linee: ["RTR", "APP", "ALP"]},
  {id: "trattori", ico: "🚜", nome: "Trattori e mezzi agricoli", tipo: "gomma", linee: ["AGR", "ASK", "ASP"]},
  {id: "pale", ico: "🏗️", nome: "Pale gommate, terne, cantiere", tipo: "gomma", linee: ["ASP", "ASX", "ASK"]},
  {id: "neve", ico: "❄️", nome: "Sgombero neve e mezzi comunali", tipo: "gomma", linee: ["ASX", "ASP", "ASK", "APP"]},
  {id: "muletti", ico: "📦", nome: "Muletti e piccoli mezzi", tipo: "gomma", linee: ["ALP", "ASK", "ASP"]},
  {id: "gomma", ico: "⛏️", nome: "Cingoli in gomma", sub: "miniescavatori, minipale", tipo: "cingolo-gomma"},
  {id: "acciaio", ico: "🦾", nome: "Cingoli in acciaio", sub: "escavatori, forestali", tipo: "cingolo-acciaio"}
];

/* Hettec (distribuito in Italia da Weissenfels) */
const RAMPONI = {
  EGRIP: {nome: "ElastoGrip", foto: FOTO + "eg.jpg", novita: true, frase: "Barre di trazione che si infilano nelle scanalature del cingolo in gomma, unite da una catena. Nessuna modifica al cingolo, si toglie quando vuoi.", dett: "Macchine da 3 a 10 t · 3 misure: S, M, L · montaggio circa 50 minuti per i due lati · neve, ghiaccio, terreno morbido e duro", peso: [3, 10]},
  PRIME: {nome: "Elasto Prime", foto: FOTO + "ep.jpg", frase: "Ramponi in fusione ad alta resistenza fissati sul cingolo in gomma con ganasce e viti.", dett: "Escavatori compatti 7–10 t · cingolo da 400 o 450 mm · ghiaccio, neve, bosco, terreno ripido", peso: [7, 10]},
  APEX: {nome: "Elasto Apex", foto: FOTO + "ea.jpg", frase: "Come Elasto Prime, con due artigli in più per la tenuta laterale.", dett: "Escavatori compatti 7–10 t · cingolo da 400 o 450 mm · anche pendenze laterali e terreno ghiacciato", peso: [7, 10]},
  GC: {nome: "GEKKO Compact", foto: FOTO + "gc.jpg", frase: "Ramponi da 35 mm avvitati sulle suole del cingolo in acciaio: massima aderenza per le macchine compatte.", dett: "Fino a 10 t · suole da 400 a 700 mm · fango, neve, terreno ripido", peso: [0, 10], larg: [400, 700]},
  GCP: {nome: "GEKKO Compact Pro", foto: FOTO + "gcp.jpg", frase: "Come GEKKO Compact, con artigli da ghiaccio e piastre laterali dentate per la tenuta di fianco.", dett: "Fino a 10 t · suole da 400 a 700 mm · neve, ghiaccio, terreno ripido", peso: [0, 10], larg: [400, 700]},
  GF: {nome: "GEKKO Forest", foto: FOTO + "gf.jpg", frase: "Rampone basso da 32 mm: trazione sulle strade forestali ghiacciate e minimo danno al terreno.", dett: "Da 10 a 40 t · suole da 500 a 800 mm", peso: [10, 40], larg: [500, 800]},
  GS: {nome: "GEKKO Supreme", foto: FOTO + "gs.jpg", frase: "Rampone da 50 mm, il tuttofare: tenuta su quasi ogni fondo. Anche per suole a due costole.", dett: "Da 10 a 40 t · suole da 500 a 800 mm · neve, ghiaccio, terreno ripido", peso: [10, 40], larg: [500, 800]},
  GX: {nome: "GEKKO Extreme", foto: FOTO + "gx.jpg", frase: "Rampone da 50 mm più artigli da 20 mm e piastre laterali: per ghiaccio e pendenze di fianco.", dett: "Da 10 a 40 t · suole da 500 a 800 mm · fango, neve, ghiaccio, terreno ripido", peso: [10, 40], larg: [500, 800]}
};
