# Sorgenti di IrpiniaVerse

Il sito nella cartella principale è generato da qui. Il gioco viene messo dentro `index.html`; `main.js` è lo stesso gioco per chi riceve ancora una pagina vecchia: aggiunge da solo i pezzi mancanti. **Non modificare `main.js`, `sala.js`, `conta.js`, `conto.js`, `admin.js`, `index.html` nella cartella principale: vengono sovrascritti.**

```
cd sorgenti
npm install
node costruisci.mjs
cd .. && python3 -m http.server 8000   # prova su http://localhost:8000
```

Quando va bene: `git add -A`, `git commit`, `git push`. GitHub Pages aggiorna il sito in 2 o 3 minuti.

| File | Che cosa contiene |
|---|---|
| `gioco/01-mondo.js` | terreno, strade, case, monumenti, luci, comandi |
| `gioco/01b-effetti.js` | resa finale: ombra negli angoli, ombre di contatto, bagliori, raggi di sole, foschia, riflessi sul bagnato, colore. Si spegne da sola se il telefono rallenta |
| `gioco/02-persone.js` | personaggi, camminata, persone collegate, chat e cerchi |
| `gioco/03-vita-e-meteo.js` | meteo, passanti, auto, animali |
| `gioco/03b-gente-viva.js` | che cosa fanno i passanti: stati (`vive`), frasi (`FRASI`), tavolini (`TAV`), pallone, spazzino |
| `gioco/04-soldi.js` | portafoglio, monete, consegne, asini, maxischermo |
| `gioco/05-ippodromo.js` | pista, Palio dei Paesi, cavalli |
| `gioco/06-negozi.js` | negozi (elenco `NEG`), lavori, cibo e vita, caffè volante, obiettivi |
| `gioco/07-diario.js` | la finestra con le schede |
| `gioco/07b-festa-e-suoni.js` | suoni generati, Capodanno, fuochi, Volo dell'Angelo, gesti, foto, inviti |
| `gioco/07c-guida.js` | motorini, motocarro e auto: elenco `VEI`, posti di noleggio `STA` |
| `gioco/07d-carte.js` | scopa e briscola: regole, avversario, disegno delle carte, sfide fra amici |
| `gioco/07e-pallone.js` | partita al campo sportivo: squadre (`SQUADRE`), difficoltà (`LIVC`), regole, giocatori del computer, coppa, partite fra amici |
| `gioco/07k-paesi.js` | IrpiniaVerse: elenco `PAESIV`, uscite con il paese in fondo alla strada, viaggio, caciocavalli di Villamaina |
| `gioco/07l-casa.js` | casa tua: elenco `CASE` (prezzi, misure, porta nel paese), mobili `MOB`, arredamento, inviti. Le stanze stanno fra x 2000 e 6000 (`inC`) |
| `gioco/07m-eventi.js` | eventi a orario `EVE` (festa, tombola, gara di motorini, acchiapparella), uguali per tutti perché calcolati sull'ora di Roma |
| `villamaina/paese.js`, `../villamaina.json` | Villamaina: diventa `../villamaina.js`, caricato solo quando serve |
| `gioco/08-regole.js`, `09-avvio.js` | ciclo del gioco e avvio |
| `index.html` | pagina, stile, testi, crediti |
| `sala.js` | collegamento fra i giocatori |
| `../sw.js`, `../manifest.webmanifest` | installazione sul telefono e copia salvata: si modificano direttamente, senza costruire |
| `adm/` | account, conteggio visite, area admin |

I file di `gioco/` vengono uniti in ordine di nome in un solo modulo: condividono le variabili e non funzionano da soli. Dati, modelli e immagini stanno nella cartella principale (`town.json`, `m/`). I modelli in `m/` sono file `.glb` compressi con glTF-Transform e meshopt.

## Esempi

- Aggiungere un cibo o cambiare un prezzo: `CIBI` in `04-soldi.js`.
- Aggiungere un negozio: una riga in `NEG` in `06-negozi.js`.
- Aggiungere una frase dei passanti: `FRASI` in `03b-gente-viva.js`. Un gesto nuovo: il nome in `GN` (`02-persone.js`), i file `a_m_*.glb` e `a_f_*.glb` in `m/`, il pulsante in `GESTI`.
- Aggiungere un mobile: una riga **in fondo** a `MOB` e il suo disegno in `mobile` (`07l-casa.js`). L'ordine non si cambia: le case salvate usano il numero.
- Cambiare gli obiettivi del giorno: `OBI` in `06-negozi.js`.

- Cambiare i colori di una squadra: `SQUADRE` in `07e-pallone.js` (nome, maglia, pantaloncini, calzettoni, portiere).

## Grafica

Tre livelli (`LIV` in `01-mondo.js`: 0 leggera, 1 media, 2 alta). La luce dei lampioni è una mappa sola (`mappaLuci`), calcolata all'avvio dai punti in `heads`: per aggiungere un lampione basta un punto in più. Il pezzo di shader che la legge è `luce` e vale per tutti i materiali.

Le colline sono disegnate da `CAMPI` (appezzamenti, siepi, uliveti, boschi) e popolate da alberi e case di fantasia. Le facciate hanno cornici (`fascia`), vetri con tende (`vetri`), colature e, solo sulle case del borgo non riconosciute nelle foto, intonaco caduto (`M.vecchio`). Due materiali che usano la stessa funzione con parametri diversi devono avere un `userData.tipo` diverso, altrimenti condividono lo shader.

## Aggiungere un paese

Gli altri paesi stanno nello stesso mondo di Gesualdo, molto lontano (Villamaina intorno a x 12000, y 12000), quindi chi gioca si vede anche li. Un paese nuovo ha un modulo come `villamaina/paese.js` che restituisce il gruppo di oggetti, `quota(x,y)`, `muro(x,y)`, `zona(x,y)`, `vicino(x,y)`, `carta`, `dove`, `ora`, `passo`. In `01-mondo.js` le funzioni `hgt`, `free`, `blocca` e le mappe chiedono al paese quando `inV(x)` e vero. In `PAESIV` si mette `ap:1`.

## Uscite e strade vere

Le uscite in `07k-paesi.js` sono state controllate sul tracciato di OpenStreetMap (router OSRM, 2 gennaio 2027): Via 4 Novembre (SS 428) per Villamaina, dove si arriva da nord; Via Dante Alighieri (SS 428) per Frigento e Sturno; SP 213 per Fontanarosa, Grottaminarda e Mirabella Eclano; la comunale a sud-ovest per Paternopoli.

Pavimentazioni: `ritaglia` taglia i quadretti lungo il bordo vero, da usare per ogni nuova superficie. Alberi e auto parcheggiate di Villamaina sono gli stessi modelli di Gesualdo (`trees`, `carL`).

githack tiene copie vecchie: la pagina controlla `versione.json` e, se serve, scrive al suo posto quella del sito principale (`AGG` in `costruisci.mjs`).

## Regole del progetto

- I carlini sono monete del gioco: niente acquisti o vincite in denaro vero.
- Gioco aperto anche ai ragazzi: niente droghe, niente contenuti per adulti.
- Niente foto, nomi o targhe di persone reali: anche nella squadra i calciatori hanno solo il numero, e lo scudetto è inventato. Niente immagini prese da Google Street View.
- Le password non vanno mai nel repository. In `adm/chiavi.json` ci sono solo chiavi pubbliche e una chiave cifrata.

## Foto aerea

Confronto fatto il 2 gennaio 2027 con Esri World Imagery (servizio pubblico, le immagini non sono nel sito: se ne sono ricavati solo dati). In `town.json`: `tt` tinta del tetto di ogni casa (4 caratteri, vedi `TINT`), `pv` pannelli solari (casa, x, y, metri quadri), `al` alberi e siepi (x, y, raggio). Le case assenti dai dati sono in `D.nuove` in `01-mondo.js`.

In `villamaina.json`: `t` dentro ogni casa è la tinta del tetto (1 se piano, poi i colori lineari), le case con `n:1` sono quelle a nord aggiunte dalla foto, `t2` sono gli alberi fuori dal riquadro della mappa.

## Novità all'ingresso

La finestra delle novità è in `07m-eventi.js` (`NOV`). Si vede una volta: per farla ricomparire a tutti si cambia `NOVID`.

## Suoni

`../s/brevi.mp3` contiene i suoni brevi in fila (elenco `BREVI` in `07b-festa-e-suoni.js`: nome, inizio, durata), gli altri file sono cicli senza cucitura (`LUNGHI`, durata in secondi, con 0,25 s in più ai due capi). `campione(nome, volume, {p,e,f,r,t})` suona un suono breve, `giro(nome, volume)` regola un ciclo. Il motore è generato scoppio per scoppio in `07c-guida.js` (`scoppi`).

## Luce rimbalzata

`../gi-ges.webp` e `../gi-vil.webp` dicono, per ogni punto del paese, quanto cielo si vede verso i quattro lati (a 1 e a 7 metri) e quanto terreno al sole c'è intorno. Li legge `giMe` in `01-mondo.js`, per tutti i materiali. Se cambiano le case in modo evidente si rifanno: `strumenti/quote.mjs` salva le altezze viste dall'alto, `strumenti/luce.py` calcola le immagini (i percorsi dei file temporanei sono in cima ai due programmi). La grana fine dei muri è `granaS`.


## Strada fra Gesualdo e Villamaina

`gioco/07ka-strada.js`: una strada sola di 500 m costruita due volte uguale, una meta attaccata a ciascun paese. A meta percorso, dentro una trincea fra gli alberi, `salta()` sposta chi passa da una copia all'altra: le due copie devono restare identiche fra 125 e 375 m. Villamaina si carica a pezzetti (`respira`, `scalda` in `07k-paesi.js`) quando si e a meno di 380 m dall'uscita. Percorso in `AN` (direzioni) e `ZK` (pendenze).

## Viaggio nel tempo (`gioco/07p-epoche.js`)

- `EP` è l'epoca: 0 oggi, 1 il 1610, 2 il 1910, 3 il 1975, 4 il 2100.
- `ERAT` (in `01-mondo.js`) segna quello che si sta costruendo: 1 dal dopoguerra, 2 solo di oggi e del futuro, 3 solo di oggi, 4 dal 1688, 11-14 solo in quell'epoca. Vale per i muri che si vedono e per quelli che fermano chi cammina. Dopo averlo usato va rimesso a 0.
- Quello che esiste solo nel presente (auto, negozi, insegne, luci di Natale) va aggiunto a `MODE`, non a `scene`.
- Ogni giocatore manda la sua epoca (`ep`): chi è in un altro anno finisce in `ALTROVE`, non in `ALTRI`, quindi non si vede e non si sente.
- Case, oggetti e vestiti delle epoche sono immaginati; le date scritte nei racconti (`RACC`) no.

## Memoria sui telefoni

- Con `TEL` (telefono, grafica 0 o 1) le immagini vengono dalla cartella `l/` a metà misura e, dopo averle mandate alla scheda grafica, la copia nel telefono si libera (`liberaT`). Se cambi un'immagine dei muri, delle facciate o del cielo, rifai anche quella in `l/`.
- `CADUTO`: se Safari ha chiuso la pagina per mancanza di memoria, alla ripartenza il gioco scende di un livello di grafica e riparte dallo stesso posto.

- `Fila`: gli elenchi dei `Mesher` sono array tipizzati; dopo `geo()` il costruttore non si puo piu usare.
- Il meteo (`MVERO`) e quello vero di Gesualdo, da api.met.no; il pulsante Tempo nel menu lo cambia a mano.

## Ostacoli (`03-vita-e-meteo.js`)

- `ostacoli(t)` e l'elenco unico di auto, persone, mezzi fermi e palco; `OSTV` (fondo di `07p-epoche.js`) aggiunge le cose dei file successivi. Chi si muove lo usa: `futuro` per le auto, `scansa` per i passanti, `DINA` per il giocatore a piedi, `davanti` per chi guida.
- `corsie()` cerca per ogni strada uno scostamento senza muri ne auto in sosta: dove non c'e, le auto non passano.
