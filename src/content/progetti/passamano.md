---
title: "Passamano: giochi di gruppo con un solo telefono"
seoTitle: "Passamano: come sono nati i giochi"
description: "Perché ho costruito Passamano, giochi da serata con un telefono solo e anche offline, e come fa a collegare più telefoni senza un server."
published: 2026-12-19
updated: 2026-12-21
draft: false
---

## Da dove è nato

Alle serate con gli amici, o in autobus, finiamo spesso a giocare a giochi che non hanno
bisogno di niente: l'impostore, i lupi, gli enigmi da risolvere con domande sì o no. Ogni volta
però qualcuno deve fare il narratore a memoria, distribuire i ruoli su bigliettini o inventarsi
una storia sul momento. Passamano mette tutto in un telefono solo, che passa di mano in mano.

## Le scelte che ho fatto

**Un telefono, una carta alla volta.** Il cuore dell'app è un componente che mostra a ognuno la
sua carta privata: tra un giocatore e l'altro c'è sempre una schermata neutra con il nome di chi
deve prendere il telefono, così nessuno vede la carta di chi l'aveva prima.

**Il telefono fa da narratore.** In Lupi l'app non si limita a distribuire i ruoli: guida chi
conduce la partita notte dopo notte, dice cosa leggere ad alta voce, calcola chi muore all'alba
tenendo conto di guardia e strega e si accorge da sola di chi ha vinto. La partita resta salvata
anche se si ricarica la pagina.

**Contenuti originali.** Le meccaniche dei giochi di società sono di tutti, i nomi e i testi dei
giochi commerciali no. Per questo i giochi hanno nomi generici e gli enigmi di Cos'è successo? sono
scritti da zero, divisi per tema e difficoltà. Quando un enigma cita un fatto storico, c'è una
nota che dice se è vero o una leggenda.

**Più telefoni senza un server.** In Nomi, cose, città un telefono fa da arbitro e gli altri scrivono le
risposte sul proprio. Per avere le stesse categorie e le stesse lettere basta un codice di
cinque caratteri: tutto il resto si ricava dal codice in modo deterministico, quindi non serve
nessun server e funziona anche senza rete.

**Offline e senza account.** È una PWA: si installa sulla schermata Home, funziona senza
connessione e salva tutto solo nel browser. Una pagina permette di cancellare i dati di un gioco
o tutto quanto.

## Cosa non ha funzionato al primo colpo

La prima versione offline apriva sempre la home, qualunque gioco si cercasse di aprire. Il
service worker conosceva le pagine come `/impostore`, ma il sito le serviva come `/impostore/`:
la barra finale bastava a non farle riconoscere. Ho risolto generando le pagine come file e
usando indirizzi senza barra.

In Chi sono? la prima modalità pescava le parole da un mazzo, a tempo. Provandola, il gioco più
divertente si è rivelato un altro: un amico scrive di nascosto il nome e chi ha il telefono in
fronte indovina facendo domande. Ora è quella la modalità predefinita.

## Cosa ho imparato

In un'app di giochi il codice è la parte facile: il lavoro vero sono i contenuti, perché una
storia debole rovina la serata più di qualunque bug.
