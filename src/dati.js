// Gruppo QPM · i dati di tutte le strutture (una sola fonte per anteprima e siti veri).
// Fatti presi dalle descrizioni 2026 della chiavetta, dai siti attuali e da Dario.
(function (W) {
const QPM_SRLS = { nome: 'QPM S.r.l.s.', esteso: 'QPM Società a responsabilità limitata semplificata', piva: '02444630681', cf: '02444630681', sede: 'Via Valeria Tiburtina 132, 65128 Pescara (PE)' };
const ALTRA = QPM_SRLS; // Dario, 24/11: tutte le strutture sono di QPM S.r.l.s.
const TEL1 = { tel: '+39 389 949 0945', wa: '393899490945' }, TEL2 = { tel: '+39 393 984 0276', wa: '393939840276' }; // numero provvisorio per tutte tranne Residenza Michetti (5/12)
const EMAIL = 'centroprenotazioniabruzzo@gmail.com';
const S = [
 { id: 'michetti', nome: 'Residenza Michetti', citta: 'Francavilla al Mare', breve: 'Francavilla al Mare · 3 appartamenti', tipo: 'Appartamenti',
   titolo: ["La tua casa", "sull'Adriatico"], frase: 'A 300 metri dal mare e di fronte alla stazione: tre appartamenti con cucina per coppie e famiglie fino a 5 persone.',
   numeri: [['300 m', 'dal mare'], ['5 min', 'a piedi dalla spiaggia'], ['Stazione', 'di fronte'], ['H24', 'self check-in']],
   intro: 'Tre appartamenti con cucina, biancheria inclusa e self check-in a ogni ora. Ampio parcheggio adiacente.',
   unita: [{ n: "Spirale d'Abruzzo", e: 'Soppalco', d: 'Letto matrimoniale sul soppalco con scala a chiocciola, divano letto, TV 40" e 32"', s: 'scala', f: '02' },
           { n: 'Appartamento Large', e: 'Per la famiglia', d: '2 letti matrimoniali con scala a chiocciola, divano letto, TV 40" e 32"', s: 'soggiorno', f: '04' },
           { n: 'Appartamento Basic', e: 'Accessibile', d: '1 letto matrimoniale, bagno per disabili, TV', s: 'camera', f: '06' }],
   foto: [['01', 'Il soggiorno con la scala a chiocciola'], ['02', "Spirale d'Abruzzo: il soggiorno"], ['03', 'La camera matrimoniale'], ['04', 'Appartamento Large: il soggiorno'], ['05', 'Appartamento Large: la camera'], ['06', 'Appartamento Basic: la camera'], ['07', "L'angolo cottura"], ['08', 'Il bagno'], ['09', 'La scala, con le opere alle pareti'], ['10', 'Biancheria inclusa']],
   logo: 'img/michetti/logo.svg', carosello: true,
   incl: ['Lenzuola e asciugamani', 'Saponi', 'Pulizia settimanale con cambio biancheria', 'Cucina con frigo', 'Riscaldamento e aria condizionata', 'Wi-Fi gratuito', 'Self check-in h24', 'Parcheggio adiacente'],
   luoghi: [['Francavilla al Mare', 'Spiagge, trabocchi e la pineta di Santa Maria.', 'fpiazzetta'], ['Pescara', 'Lungomare, cultura e centro storico.', 'ponte3'], ['Chieti', 'Centro medievale, Teatro Romano e panorami.', 'chieti'], ['Costa dei Trabocchi in e-bike', 'Francavilla – San Vito Chietino, 18 km; Ortona – Fossacesia, 12 km; Punta Aderci.', 'trabocco']],
   arrivo: [['Di fronte', 'la stazione'], ['5 minuti', 'a piedi dal mare'], ['300 m', 'dal Pontile Sirena']],
   orari: 'Check-in dalle 15:00 · check-out entro le 11:00', ind: 'Via Nazionale Adriatica 150, 66023 Francavilla al Mare (CH)', ...TEL1, soc: QPM_SRLS, cin: 'IT069035B46CT8V5W9', cir: '069035CAV0013' },
 { id: 'fabrizi79', nome: 'Fabrizi79', citta: 'Pescara', breve: 'Pescara centro · appartamento per 2', tipo: 'Appartamento',
   titolo: ['A pochi metri', 'dal mare'], frase: 'Vivere Pescara da protagonista: un bilocale in pieno centro, a due passi dal mare, da Piazza Salotto e dalla via dello shopping.',
   numeri: [['35 mq', 'due ambienti e bagno'], ['2', 'ospiti'], ['1° piano', 'con ascensore'], ['2 km', 'ospedale e aeroporto']],
   intro: 'Al primo piano con ascensore, in via Nicola Fabrizi: la città appena fuori dal portone. Ideale per una coppia o per chi viaggia per lavoro.',
   spazi: ['Soggiorno con divano e angolo cottura', 'Camera matrimoniale', 'Bagno con doccia', 'Posto auto su richiesta (a pagamento)'], s: 'soggiorno',
   incl: ['Lenzuola e asciugamani', 'Set cortesia bagno', 'Set cortesia cucina', 'Aria condizionata', 'Wi-Fi', '2 TV', 'Caffè a cialde', 'Bollitore', 'Phon'],
   foto: [['01', 'Il soggiorno con divano'], ['02', 'La camera matrimoniale'], ['03', 'Angolo cottura e soggiorno'], ['04', 'Il bagno con doccia'], ['05', 'Il soggiorno'], ['06', 'La colazione di benvenuto']],
   luoghi: [['Spiagge dell\'Adriatico', 'A pochi passi, per il relax e gli sport d\'acqua.', 'lung2'], ['Casa natale di D\'Annunzio', 'Il museo dedicato al poeta pescarese.', 'dannunzio'], ['Museo delle Genti d\'Abruzzo', 'Storia e tradizioni della regione.', 'genti'], ['Corso Umberto I', 'Shopping, caffè e la vita della città.', 'corso'], ['Pineta Dannunziana', 'La riserva per passeggiare all\'ombra.', 'pineta']],
   ind: 'Via Nicola Fabrizi 79, 65122 Pescara (PE)', ...TEL2, soc: ALTRA, cin: 'IT068028C24EGZK98D', cir: '068028CVP0527' },
 { id: 'matteotti9', nome: 'Matteotti Nove', citta: 'Pescara', breve: 'Pescara, lungomare · appartamento per 3', tipo: 'Appartamento',
   titolo: ['Sul lungomare', 'di Pescara'], frase: 'Svegliarsi a due passi dal mare, con la città a portata di mano: un bilocale con terrazzino al quarto piano, sul Lungomare Matteotti.',
   numeri: [['37 mq', 'con terrazzino'], ['3', 'ospiti'], ['4° piano', 'con ascensore'], ['Posto auto', 'nella corte']],
   intro: 'Un bilocale al quarto piano con ascensore, sul Lungomare Matteotti: negozi, locali e spiaggia a piedi, posto auto nella corte condominiale.',
   spazi: ['Ingresso', 'Cucina abitabile', 'Camera matrimoniale, letto singolo aggiuntivo su richiesta', 'Terrazzino', 'Bagno'], s: 'soggiorno',
   incl: ['Lenzuola e asciugamani', 'Saponi per bagno e cucina', 'Aria condizionata', 'Wi-Fi', 'TV', 'Lavatrice', 'Caffè a cialde', 'Posto auto nella corte'],
   foto: [['01', 'La camera matrimoniale con TV'], ['02', 'La cucina abitabile'], ['03', 'Il terrazzino'], ['04', 'Il bagno'], ['05', 'La camera'], ['06', 'Caffè e colazione di cortesia']],
   luoghi: [['Spiaggia di Pescara', 'Il lungo litorale sabbioso, davanti a casa.', 'lung3'], ['Ponte del Mare', 'Il grande ponte ciclopedonale con vista su mare e città.', 'ponte3'], ['Museo Vittoria Colonna', 'Arte moderna e contemporanea sul lungomare.', 'colonna'], ['Piazza Salotto', 'Il cuore della città: caffè, negozi, eventi.', 'salotto'], ['Marina di Pescara', 'Il porto turistico, con ristoranti e locali.', 'ponte1']],
   ind: 'Lungomare Matteotti 9, 65121 Pescara (PE)', ...TEL2, soc: ALTRA, cin: 'IT068028C29VPBH3WS', cir: '068028CVP0087' },
 { id: 'terrazza', nome: 'Terrazza sul Mare', citta: 'Francavilla al Mare', breve: 'Francavilla al Mare · terrazzo, fino a 4', tipo: 'Appartamento',
   titolo: ['Il mare', 'dal terrazzo'], frase: 'Qui il mare è davanti alla porta: piano rialzato con ingresso indipendente e un ampio terrazzo sulla spiaggia, a 20 passi dall\'acqua.',
   numeri: [['20 passi', 'dal mare'], ['4', 'ospiti'], ['44 mq', 'con terrazzo'], ['Ingresso', 'indipendente']],
   intro: 'Al piano rialzato, con ingresso indipendente, direttamente sul lungomare e in posizione centrale: negozi e servizi a portata di passeggiata.',
   spazi: ['Soggiorno con angolo cottura e divano letto matrimoniale', 'Ampio terrazzo sul mare', 'Camera matrimoniale, letto singolo aggiuntivo su richiesta', 'Bagno con doccia e lavatrice'], s: 'soggiorno',
   incl: ['Lenzuola e asciugamani', 'Set cortesia bagno e cucina', '1 pulizia a settimana con cambio biancheria', 'Aria condizionata', 'Wi-Fi', 'Phon', 'Lavatrice'],
   foto: [['01', 'Il terrazzo sul mare'], ['02', 'La vista dal terrazzo'], ['03', 'Il soggiorno con angolo cottura'], ['04', 'La camera matrimoniale'], ['05', 'Il bagno con doccia e lavatrice'], ['06', 'La colazione di benvenuto']],
   luoghi: [['Spiagge di Francavilla', 'Ampie spiagge di sabbia sull\'Adriatico.', 'fspiaggia'], ['Museo Michetti', 'Il MuMi, dedicato a Francesco Paolo Michetti.', 'fmichetti'], ['Lido Sirena', 'Stabilimenti, ristoranti e bar sul lungomare.', 'fpiazzetta']],
   ind: 'Via Feltrino 2, 66023 Francavilla al Mare (CH)', ...TEL2, soc: ALTRA, cin: 'IT069035C2WF5PEKI9', cir: '069035CVP0170' },
 { id: 'acquacorrente', nome: 'Acquacorrente Rooms', citta: 'Pescara', breve: 'Pescara nord · 4 camere e un bilocale', tipo: 'Affittacamere',
   titolo: ['A 250 metri', 'dal mare'], frase: 'Camere e un bilocale nuovi a Pescara nord, curati nei dettagli: il mare a pochi passi, il centro a pochi minuti.',
   numeri: [['250 m', 'dalla spiaggia'], ['4 + 1', 'camere e un bilocale'], ['150 m', 'strada parco e filobus'], ['Parcheggio', 'pubblico vicino']],
   intro: 'Al primo piano tre camere matrimoniali e una doppia con letto a castello, tutte con bagno privato. Al secondo piano, per chi vuole l\'indipendenza, un bilocale.',
   unita: [{ n: 'Sagittario', e: 'Camera', d: 'Matrimoniale con bagno privato, letto singolo aggiuntivo su richiesta', s: 'camera', f: '02' },
           { n: 'Tirino', e: 'Camera', d: 'Matrimoniale con bagno privato e balcone', s: 'camera', f: '03' },
           { n: 'Giovenco', e: 'Camera', d: 'Matrimoniale con bagno privato e balcone', s: 'camera', f: '01' },
           { n: 'Twin', e: 'Camera', d: 'Doppia con letto a castello e bagno privato, per amici e ragazzi', s: 'camera', f: '04' },
           { n: 'Il Bilocale', e: 'Appartamento', d: 'Secondo piano senza ascensore: soggiorno con angolo cottura, camera matrimoniale, bagno con doccia e terrazzino', s: 'soggiorno', f: '08' }],
   incl: ['Bagno privato con doccia', 'Aria condizionata', 'Wi-Fi', 'Scrivania', 'Macchina del caffè a cialde', 'Frigo bar', 'Smart TV', 'Asciugacapelli', 'Parcheggio pubblico vicino'],
   foto: [['01', 'Camera Giovenco'], ['02', 'Camera Sagittario'], ['03', 'Camera Tirino'], ['04', 'Camera Twin con letto a castello'], ['05', 'Un bagno privato'], ['06', 'Il balcone'], ['07', 'Il corridoio delle camere'], ['08', 'Il bilocale: soggiorno'], ['09', 'Il bilocale: camera']],
   luoghi: [['Pineta di Santa Filomena', 'La riserva all\'ombra, a piedi fino alla spiaggia.', 'filomena'], ['Riviera Nord', 'Spiagge lunghe tra Pescara e Montesilvano.', 'lung1'], ['Lidi e locali', 'Stabilimenti e locali sul mare, aperti anche la sera.', 'lung4'], ['Centro di Pescara', 'A 3 km: negozi, ristoranti, Ponte del Mare.', 'corso2']],
   arrivo: [['250 m', 'a piedi dalla spiaggia'], ['150 m', 'strada parco, filobus per il centro'], ['4 km', 'Stazione Centrale'], ['9 km', 'Aeroporto d\'Abruzzo']],
   ind: 'Via Acquacorrente 9, 65123 Pescara (PE)', ...TEL2, soc: ALTRA, cin: 'IT068028B4H5CYBKMM', cir: '068028CVP0813' },
 { id: 'acquaroom', nome: 'Acqua Room', citta: 'Città Sant\'Angelo', breve: 'Città Sant\'Angelo Marina · Water Room', tipo: 'Suite',
   titolo: ['Il relax che', 'stavi cercando'], frase: 'Un appartamento al terzo piano a 5 minuti a piedi dal mare. E, su richiesta, la Water Room: jacuzzi idromassaggio e cromoterapia, solo per voi.',
   numeri: [['5 min', 'a piedi dal mare'], ['King Size', 'il letto'], ['3° piano', 'con ascensore'], ['2 min', 'uscita A14 Pescara Nord']],
   intro: 'Ambienti ampi e comfort da boutique hotel, con parquet e posti auto sotto la palazzina. Al terzo piano con ascensore, con i servizi vicini.',
   unita: [{ n: 'Water Room', e: 'Su richiesta', d: 'Jacuzzi idromassaggio e cromoterapia, per un momento di relax in coppia', s: 'vasca', f: '04' },
           { n: 'Soggiorno', e: 'Lo spazio', d: 'Ampio soggiorno con angolo cottura e divano letto', s: 'soggiorno', f: '02' },
           { n: 'Camera', e: 'Il riposo', d: 'Matrimoniale con letto King Size', s: 'camera', f: '03' },
           { n: 'Bagno', e: 'Il bagno', d: 'Bagno con doccia', s: 'bagno', f: '06' }],
   esperienze: [['Water Room', 'L\'esperienza benessere con jacuzzi e cromoterapia.'], ['Only Sleep', 'La formula essenziale: un letto comodo e ben posizionato.']],
   incl: ['Biancheria', 'Set cortesia bagno e cucina', 'Aria condizionata', 'Wi-Fi', '2 TV', 'Parquet', 'Posti auto sotto la palazzina'],
   video: 'vasca',
   foto: [['01', 'La Water Room con jacuzzi'], ['02', 'Il soggiorno con angolo cottura'], ['03', 'La camera con letto King Size'], ['04', 'La jacuzzi e la parete verde'], ['05', 'La cucina'], ['06', 'Il bagno con doccia'], ['07', 'La jacuzzi idromassaggio'], ['08', 'La Water Room con la cromoterapia blu'], ['09', 'La Water Room con la cromoterapia rossa'], ['10', 'Relax nella jacuzzi'], ['11', 'Il risveglio in camera'], ['12', 'La camera con letto King Size'], ['13', 'Il caffè del mattino'], ['14', 'Un momento di calma']],
   luoghi: [['Il mare', 'La spiaggia di Città Sant\'Angelo Marina, 5 minuti a piedi.'], ['Borgo di Città Sant\'Angelo', 'Il centro storico sulla collina.', 'csa'], ['Gran Sasso e Campo Imperatore', 'Circa un\'ora.', 'campo']],
   arrivo: [['5 min', 'a piedi dal mare'], ['2 min', 'uscita A14 Pescara Nord'], ['Posti auto', 'sotto la palazzina'], ['Ascensore', 'fino al terzo piano']],
   ind: 'Viale Matrino 27, 65013 Città Sant\'Angelo Marina (PE)', ...TEL2, soc: ALTRA, cin: 'IT068012B4QGUTBEBC', cir: '068012CVP0095' },
 { id: 'alcione', landing: true, nome: 'Alcione 233', citta: 'Francavilla al Mare', breve: 'Francavilla, vista mare', tipo: 'Appartamento',
   titolo: ['Il mare', 'dal balcone'], frase: 'Un appartamento spazioso con ampio balcone vista mare, a due passi da Pescara ma con la tranquillità di Francavilla. Per famiglie e piccoli gruppi.',
   numeri: [['Vista mare', 'dal balcone'], ['2', 'camere'], ['1° piano', 'senza ascensore'], ['2 minuti', "dall'Asse attrezzato"]],
   intro: 'Al confine con Pescara, con un panorama da cartolina dal balcone.',
   spazi: ['Ampio soggiorno, per stare insieme', 'Cucinotto funzionale', 'Camera matrimoniale', 'Cameretta, per bambini o un ospite in più', 'Ampio balcone vista mare'], s: 'soggiorno',
   incl: ['Lenzuola e asciugamani', 'Aria condizionata', 'Wi-Fi', 'Lavatrice', 'Lavastoviglie', 'Caffè a cialde'],
   sapere: ['Primo piano, senza ascensore', 'Posto auto non esclusivo, nella corte condominiale'],
   foto: [['01', 'Il balcone vista mare'], ['02', 'Il soggiorno'], ['03', 'La camera matrimoniale'], ['04', 'La cameretta con letto a castello'], ['05', 'Il cucinotto'], ['06', 'Il bagno']],
   ind: 'Viale Alcione 233, 66023 Francavilla al Mare (CH)', ...TEL2, soc: ALTRA, cin: '', cir: '' },
 { id: 'borsi', landing: true, nome: 'Borsi 44', citta: 'Pescara', breve: 'Pescara, ristrutturato', tipo: 'Appartamento',
   titolo: ['Nuovo,', 'a 10 minuti dal mare'], frase: 'Un appartamento ristrutturato e arredato a nuovo, per famiglie e gruppi di amici: mare, servizi e collegamenti a portata di mano.',
   numeri: [['10 min', 'a piedi dal mare'], ['2', 'camere + divano letto'], ['15 min', 'in filobus dal centro'], ['5 min', 'a piedi dai negozi']],
   intro: 'Il mare a 10 minuti a piedi lungo la strada parco; supermercati, centro commerciale e tabaccheria a 5 minuti.',
   spazi: ['Soggiorno luminoso con angolo cottura e divano letto matrimoniale', 'Camera matrimoniale', 'Cameretta, per bambini o un ospite in più', 'Bagno con doccia', 'Balcone perimetrale'], s: 'soggiorno',
   incl: ['Lenzuola e asciugamani', 'Saponi per bagno e cucina', 'Aria condizionata', 'Lavatrice'],
   sapere: ['Secondo piano, senza ascensore'],
   foto: [['01', 'Il soggiorno con angolo cottura'], ['02', 'Il divano letto'], ['03', 'La camera matrimoniale'], ['04', 'La cameretta'], ['05', 'Il bagno con doccia'], ['06', 'Il balcone']],
   ind: 'Via Giosuè Borsi 44, Pescara (PE)', ...TEL2, soc: ALTRA, cin: 'IT068028C2Z5TMRZCQ', cir: '068028CVP1288' },
 { id: 'lavino', landing: true, nome: 'Lavino', citta: 'Montesilvano', breve: 'Montesilvano, sul mare', tipo: 'Appartamento',
   titolo: ['A pochi metri', 'dal mare'], frase: 'Un appartamento ristrutturato, con il mare a due passi e Pescara appena oltre il confine. Per famiglie con bambini e coppie.',
   numeri: [['Pochi metri', 'dal mare'], ['2', 'camere'], ['1° piano', 'con ascensore'], ['Pescara', 'appena oltre il confine']],
   intro: 'Una vacanza semplice, pratica e senza pensieri: il primo piano con ascensore è comodo anche con valigie e passeggini.',
   spazi: ['Soggiorno con angolo cottura', 'Camera matrimoniale', 'Cameretta, perfetta per i più piccoli', 'Bagno con doccia'], s: 'soggiorno',
   incl: ['Lenzuola e asciugamani', 'Lavatrice', 'Asciugatrice'],
   sapere: ['Nessun balcone'],
   foto: [['01', 'Il soggiorno con angolo cottura'], ['02', 'La camera matrimoniale'], ['03', 'La cameretta'], ['04', 'Il bagno']],
   ind: 'Via Lavino, Montesilvano (PE)', ...TEL2, soc: ALTRA, cin: '', cir: '' },
 { id: 'livenza', landing: true, nome: 'Livenza', citta: 'Montesilvano', breve: 'Montesilvano, zona Naiadi', tipo: 'Monolocale',
   titolo: ['A due passi', 'dal mare'], frase: 'Un ampio monolocale nella tranquilla zona Naiadi di Montesilvano, pensato per farti sentire a casa dal primo minuto.',
   numeri: [['Monolocale', 'ampio e luminoso'], ['Matrimoniale', 'il letto'], ['1° piano', 'senza ascensore'], ['Naiadi', 'zona tranquilla']],
   intro: 'Una soluzione pratica e ben attrezzata, per una vacanza al mare in totale libertà.',
   spazi: ['Ambiente luminoso con angolo relax', 'Letto matrimoniale', 'Cucinotto funzionale', 'Bagno con doccia'], s: 'camera',
   incl: ['Lenzuola e asciugamani', 'Saponi per bagno e cucina', 'Caffè a cialde', 'Aria condizionata'],
   sapere: ['Primo piano, senza ascensore', 'Nessun balcone', 'Posto auto non esclusivo, nella corte condominiale'],
   foto: [['01', 'Il letto matrimoniale'], ['02', "L'angolo relax"], ['03', 'Il cucinotto'], ['04', 'Il bagno']],
   ind: 'Via Livenza 6, Montesilvano (PE)', ...TEL2, soc: ALTRA, cin: '', cir: '' },
 { id: 'theplace', landing: true, nome: 'Piano9 The Place', citta: 'Pescara', breve: 'Pescara, nono piano', tipo: 'Appartamento',
   titolo: ['Pescara', 'dal nono piano'], frase: 'Al nono piano di una palazzina nuova: una terrazza vista mare, due bagni e tutta Pescara ai tuoi piedi.',
   numeri: [['9° piano', 'con ascensore'], ['2', 'bagni'], ['Terrazza', 'vista mare'], ['Posto auto', 'esclusivo']],
   intro: 'Supermercato h24, farmacia, banca, pub e ristoranti vicino. Il mare e il centro sono a 20 minuti a piedi.',
   spazi: ['Soggiorno con angolo cottura', 'Terrazza vista mare', 'Camera matrimoniale', 'Cameretta, per bambini o un ospite in più', 'Bagno principale e bagno di servizio'], s: 'soggiorno',
   incl: ['Lenzuola e asciugamani', 'Wi-Fi', 'Aria condizionata', 'Lavastoviglie', 'Posto auto esclusivo nella corte'],
   sapere: ['Ingresso da Via Italica 101 – Via Misticoni', '20 minuti a piedi dal mare e dal centro'],
   foto: [['01', 'La vista dalla terrazza'], ['02', 'Il soggiorno con angolo cottura'], ['03', 'La cucina'], ['04', 'La camera matrimoniale'], ['05', 'La cameretta'], ['06', 'Il bagno'], ['07', 'La terrazza']],
   ind: 'Via Italica 101 – Via Misticoni, Pescara (PE)', ...TEL2, soc: ALTRA, cin: 'IT068028C2CEYWSFC7', cir: '068028CVP1287' },
 { id: 'demetra', landing: true, nome: 'Demetra', citta: 'Montesilvano', breve: 'Montesilvano, residence nuovo', tipo: 'Appartamento',
   titolo: ['Nuovo,', 'vicino al mare'], frase: 'Un appartamento moderno al primo piano, in un residence di recente costruzione, a pochi minuti dal mare.',
   numeri: [['Pochi minuti', 'dal mare'], ['1° piano', 'con ascensore'], ['Terrazzino', 'abitabile'], ['Posto auto', 'esclusivo']],
   intro: 'Zona ben servita, con tutto il necessario a portata di mano. Ideale per una coppia.',
   spazi: ['Ampio soggiorno con angolo cottura', 'Terrazzino abitabile', 'Camera matrimoniale', 'Bagno con doccia'], s: 'soggiorno',
   incl: ['Lenzuola e asciugamani', 'Saponi per bagno e cucina', 'Aria condizionata', '2 TV', 'Lavastoviglie', 'Lavatrice', 'Posto auto esclusivo nella corte'],
   foto: [['01', 'Il soggiorno'], ['02', "L'angolo cottura"], ['03', 'La camera matrimoniale'], ['04', 'La camera'], ['05', 'Il bagno'], ['06', 'Il terrazzino']],
   ind: 'Via Grecia 2, Montesilvano (PE)', ...TEL2, soc: ALTRA, cin: '', cir: '' }
];
const CRED = {"lung1": ["Freegiampi", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Pescara_Lungomare_e_Pineta_Nord0001.JPG"], "lung2": ["Freegiampi", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Pescara_Lungomare_e_Pineta_Nord0002.JPG"], "lung3": ["Freegiampi", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Pescara_Lungomare_e_Pineta_Nord0003.JPG"], "lung4": ["Freegiampi", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Pescara_Lungomare_e_Pineta_Nord0004.JPG"], "ponte1": ["Exephyo", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Ponte_del_Mare_di_Pescara_2011.jpg"], "ponte3": ["Gianni o O", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Ponte_del_mare_Pescara_03.JPG"], "colonna": ["Freegiampi", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Pescara_Museo_d%27Arte_Moderna_Vittoria_Colonna0002.JPG"], "salotto": ["Luca Aless", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Pescara_-_Piazza_della_Rinascita.JPG"], "dannunzio": ["Raboe001", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Pescara_2007_-Casa_natale_di_Gabriele_D%27Annunzio-_by-RaBoe_01.jpg"], "genti": ["Pietro", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Pescara_-_Ingresso_Museo_delle_Genti_d%27Abruzzo_02.jpg"], "corso": ["Luca Aless", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Pescara_-_Corso_Umberto_I.jpg"], "corso2": ["Alan & Flora Botting", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Corso_Umberto_Pescara.jpg"], "pineta": ["Raboe001", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Pescara_2005_-la_pineta_dannunziana-_by_Raboe_001.jpg"], "filomena": ["Freegiampi", "CC BY-SA 2.5", "https://commons.wikimedia.org/wiki/File:Pescara_Riserva_naturale_Pineta_di_Santa_Filomena03.JPG"], "fspiaggia": ["Valentina Pierantoni", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Spiaggia_pontile.jpg"], "fpiazzetta": ["maury3001", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:La_Piazzetta_sul_Lungomare_-_panoramio.jpg"], "fmichetti": ["maury3001", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Piazza_Michetti_-_panoramio.jpg"], "chieti": ["Zitumassin", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Teatro_Marrucino_Chieti.jpg"], "trabocco": ["Xylon", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Trabocco_San_Vito_01.JPG"], "csa": ["Luca Aless", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Citt%C3%A0_Sant%27Angelo_panorama.JPG"], "campo": ["Bouke ten Cate", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Campo_Imperatore_-_Gran_Sasso.jpg"]};
const DIR = { alcione: 'alcione', borsi: 'borsi', lavino: 'lavino', livenza: 'livenza', theplace: 'theplace', demetra: 'demetra', michetti: 'michetti', fabrizi79: 'fabrizi', matteotti9: 'matteotti', terrazza: 'terrazza', acquacorrente: 'acquacorrente', acquaroom: 'acquaroom' };

const DA_DEFINIRE = slug => `https://${slug}.DOMINIO-DA-SCEGLIERE.it`;
const EXTRA = {
  michetti: { dominio: 'https://www.residenzamichetti.it', ga: 'G-NJPZSQKJJ3', ospiti: 5, dove: 'A circa 300 metri dal mare (5 minuti a piedi) e di fronte alla stazione, con un ampio parcheggio adiacente.', auto: 'Sì, c\'è un ampio parcheggio adiacente.',
    faqExtra: [['Che appartamenti ci sono?', "Tre: Spirale d'Abruzzo, con il letto matrimoniale sul soppalco; Appartamento Large, con due letti matrimoniali, per le famiglie; Appartamento Basic, con un letto matrimoniale e il bagno per disabili."], ['Posso arrivare a qualsiasi ora?', 'Sì: il self check-in è disponibile 24 ore su 24. Il check-in è dalle 15:00 e il check-out entro le 11:00.']] },
  fabrizi79: { dominio: 'https://www.fabrizi79pescara.it', ga: 'G-MY0YYKWCXV', ospiti: 2, dove: 'Nel centro di Pescara, a pochi metri dal mare, vicino a Piazza Salotto e alla via dello shopping.', piano: 'Al primo piano, con ascensore.', auto: 'Sì, un posto auto su richiesta, a pagamento.' },
  matteotti9: { dominio: 'https://www.matteottinovepescara.it', ga: 'G-WY75KDQ2H6', ospiti: 3, dove: 'Sul Lungomare Matteotti, a pochi passi dalla spiaggia e dal centro di Pescara.', piano: 'Al quarto piano, con ascensore.', auto: 'Sì, un posto auto nella corte condominiale.' },
  terrazza: { dominio: 'https://www.terrazzasulmarefrancavilla.it', ga: 'G-V7R0RQD7W7', ospiti: 4, dove: 'Direttamente sul lungomare di Francavilla al Mare, a 20 passi dal mare, in posizione centrale.', piano: 'Al piano rialzato, con ingresso indipendente.',
    faqExtra: [['Le pulizie sono incluse?', 'Sì: una pulizia a settimana con cambio di lenzuola e asciugamani.']] },
  acquacorrente: { dominio: 'https://www.acquacorrenterooms.it', ga: 'G-GQQ0QJBPNZ', dove: 'A Pescara nord, a 250 metri dalla spiaggia e a 150 metri dalla strada parco, con il filobus per il centro.', piano: 'Le camere sono al primo piano; il bilocale è al secondo piano, senza ascensore.', auto: 'C\'è un ampio parcheggio pubblico nelle immediate vicinanze.',
    faqExtra: [['Le camere hanno il bagno privato?', 'Sì: tutte e quattro le camere hanno il bagno privato con doccia, aria condizionata, Wi-Fi, scrivania, macchina del caffè e frigo bar.'], ['C\'è anche un appartamento?', 'Sì: un bilocale al secondo piano (senza ascensore) con soggiorno e angolo cottura, camera matrimoniale, bagno con doccia e terrazzino.']] },
  acquaroom: { dominio: 'https://www.acquaroompescara.it', ga: 'G-06J4C1E8X6', dove: 'A Città Sant\'Angelo Marina, a 5 minuti a piedi dal mare e a 2 minuti dall\'uscita A14 Pescara Nord.', piano: 'Al terzo piano, con ascensore.', auto: 'Sì, ci sono posti auto sotto la palazzina.',
    faqExtra: [['Cos\'è la Water Room?', 'Una jacuzzi idromassaggio con cromoterapia, disponibile su richiesta: un momento di relax per due. Per prezzo e disponibilità scriveteci su WhatsApp.'], ['Che pacchetti ci sono?', 'Water Room, l\'esperienza benessere con jacuzzi e cromoterapia, e Only Sleep, la formula essenziale per chi cerca solo un letto comodo e ben posizionato.']] },
  alcione: { dominio: DA_DEFINIRE('alcione-233'), dove: 'A Francavilla al Mare, al confine con Pescara, con vista mare dall\'ampio balcone.', piano: 'Al primo piano, senza ascensore.', auto: 'Sì, un posto auto non esclusivo nella corte condominiale.' },
  borsi: { dominio: DA_DEFINIRE('borsi-44'), dove: 'A Pescara, a 10 minuti a piedi dal mare lungo la strada parco; il filobus porta in centro in circa 15 minuti.', piano: 'Al secondo piano, senza ascensore.' },
  lavino: { dominio: DA_DEFINIRE('lavino'), dove: 'A Montesilvano, a pochi metri dal mare e al confine con Pescara.', piano: 'Al primo piano, con ascensore.' },
  livenza: { dominio: DA_DEFINIRE('livenza'), dove: 'A Montesilvano, nella tranquilla zona Naiadi, a due passi dal mare.', piano: 'Al primo piano, senza ascensore.', auto: 'Sì, un posto auto non esclusivo nell\'ampia corte condominiale.' },
  theplace: { dominio: DA_DEFINIRE('piano9-the-place'), dove: 'A Pescara, al nono piano di una palazzina nuova, a 20 minuti a piedi dal mare e dal centro.', piano: 'Al nono piano, con ascensore.', auto: 'Sì, un posto auto esclusivo nella corte condominiale.' },
  demetra: { dominio: DA_DEFINIRE('demetra'), dove: 'A Montesilvano, in un residence di recente costruzione, a pochi minuti dal mare.', piano: 'Al primo piano, con ascensore.', auto: 'Sì, un posto auto esclusivo nella corte condominiale.' }
};
S.forEach(s => Object.assign(s, EXTRA[s.id]));

// Domande frequenti: solo fatti già presenti nei dati, niente di inventato.
function faqDi(s) {
  const q = [];
  q.push([`Dove si trova ${s.nome}?`, `Indirizzo: ${s.ind}. ${s.dove}`]);
  if (s.ospiti) q.push(['Quante persone può ospitare?', s.id === 'michetti' ? 'Gli appartamenti ospitano coppie e famiglie fino a 5 persone.' : `Fino a ${s.ospiti} persone.`]);
  q.push(['Cosa è incluso nel soggiorno?', s.incl.join(', ') + '.']);
  (s.faqExtra || []).forEach(x => q.push(x));
  if (s.piano) q.push(['A che piano si trova? C\'è l\'ascensore?', s.piano]);
  if (s.auto) q.push(['C\'è il parcheggio?', s.auto]);
  if (s.orari && s.id !== 'michetti') q.push(['A che ora sono il check-in e il check-out?', s.orari.replace(' · ', ', ') + '.']);
  q.push(['Come si prenota?', `Scriveteci su WhatsApp al ${s.tel} o all'email ${EMAIL}, con le date e il numero di persone: vi rispondiamo con disponibilità e prezzo.`]);
  if (s.cin) q.push(['Qual è il codice identificativo della struttura?', `CIN ${s.cin}, CIR ${s.cir}.`]);
  return q;
}

// Informativa privacy e cookie, in bozza: da far verificare al consulente prima di pubblicare.
function privacyDi(s) {
  const tit = `${s.soc.esteso} (${s.soc.nome}), ${s.soc.sede}, partita IVA e codice fiscale ${s.soc.piva}`;
  return [
    ['Titolare del trattamento.', [`${tit}. Struttura: ${s.nome}, ${s.ind}.`, `Contatti per la privacy: ${EMAIL} · WhatsApp ${s.tel}.`]],
    ['Quali dati trattiamo.', ['I dati che ci date per prenotare o chiederci informazioni: nome, cognome, contatti, date del soggiorno, numero di ospiti, richieste particolari. I dati dei documenti d\'identità all\'arrivo, come richiesto dalla legge.']],
    ['Perché e per quanto.', ['Per rispondere alle richieste, gestire la prenotazione e il soggiorno e rispettare gli obblighi di legge (fiscali e di pubblica sicurezza).', 'Per quanto tempo li teniamo: le richieste di informazioni che non diventano una prenotazione, fino a 24 mesi; i dati del soggiorno, delle ricevute e delle fatture, 10 anni, come prevede la legge sulle scritture contabili; le ricevute della comunicazione degli ospiti alla Questura (Alloggiati Web), 5 anni. I documenti d\'identità non vengono copiati né conservati dopo la comunicazione.', 'Per mandarvi offerte solo se ci date il consenso, e potete toglierlo quando volete: in ogni caso, per le offerte usiamo i vostri dati al massimo per 24 mesi.']],
    ['Come ci scrivete.', ['Se ci scrivete su WhatsApp, il messaggio passa da WhatsApp Ireland Ltd., con la sua informativa. Se ci scrivete via email, la riceviamo sulla casella del gruppo.']],
    ['Cookie.', [...(s.ga ? ['Il sito usa cookie tecnici, necessari a farlo funzionare, e non usa cookie di profilazione né di pubblicità.', 'Solo se premete «Accetta» nel banner si attiva Google Analytics 4 (Google Ireland Ltd.), per statistiche in forma aggregata sull\'uso del sito: quante visite, da dove arrivano, quali pulsanti vengono usati (Prenota, WhatsApp, email, mappa). Analytics usa i cookie _ga, che durano fino a 2 anni. Con «Rifiuta» non si carica nulla. [Impostazioni di conservazione da verificare nella proprietà Analytics]', 'La scelta resta salvata nel browser per 6 mesi. Potete cambiarla quando volete da «Preferenze cookie» in fondo a ogni pagina: se rifiutate dopo aver accettato, cancelliamo i cookie di Analytics.'] : ['Il sito non usa cookie di profilazione, pubblicità né strumenti di statistica, e non serve un banner per i cookie.']), 'I caratteri tipografici sono caricati da Google Fonts (Google Ireland Ltd.), che per mostrarli riceve l\'indirizzo IP del visitatore.', 'I pulsanti «Apri in Google Maps» e WhatsApp aprono servizi esterni solo quando li premete; da lì valgono le loro informative.', 'Alcune foto dei dintorni vengono da Wikimedia Commons: sono salvate sul nostro sito e non caricano nulla da altri server.']],
    ['I vostri diritti.', [`Potete chiedere di vedere, correggere o cancellare i vostri dati, limitarne l'uso o opporvi, scrivendo a ${EMAIL}. Potete anche rivolgervi al Garante per la protezione dei dati personali (garanteprivacy.it).`]]
  ];
}

W.QPM = { S, CRED, DIR, EMAIL, TEL1, faqDi, privacyDi, DA_DEFINIRE };
})(typeof window !== 'undefined' ? window : globalThis);
