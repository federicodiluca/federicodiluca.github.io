---
title: "Luci di Natale: animazioni per una rete LED 16×64"
description: "Come ho disegnato con Python un catalogo di animazioni natalizie per la rete LED sulla facciata di casa."
draft: true
---

<!-- BOZZA da completare con i tuoi ricordi: i punti segnati con [da completare] sono da scrivere. -->

## Da dove è nato

Per Natale 2026, con mio padre, abbiamo appeso sulla facciata del condominio una rete di LED da
16×64 punti, comandata da un'app via Bluetooth. [da completare: com'è nata l'idea, cosa offriva
l'app di serie e perché non bastava]

## Le scelte che ho fatto

**Disegnare in verticale, salvare in orizzontale.** La rete è appesa in verticale, ma l'app la
vede come una striscia orizzontale: ogni animazione è disegnata 16×64 e salvata già ruotata di
90 gradi, 64×16.

**Rispettare i limiti dell'app.** L'app accetta al massimo 50 fotogrammi: le animazioni ne usano
al massimo 48, ognuno a schermo intero, con una sola tavolozza di colori e mai due fotogrammi
uguali di fila.

**Animazioni generate da codice.** Ogni animazione è uno script Python con Pillow: alberi che
crescono, Babbo Natale che saluta, fuochi e conto alla rovescia per Capodanno, la Befana,
candele e decorazioni. Il catalogo conta 57 GIF divise per categoria.

**Un sito per scegliere.** Uno script genera le anteprime dritte, con i LED disegnati a puntini
come appaiono davvero, e la pagina con il catalogo e i codici da cercare nell'app.

## Cosa non ha funzionato al primo colpo

[da completare]

## Cosa ho imparato

[da completare]
