---
title: 'Ordinamento, filtri e raggruppamento'
description: 'Come usare ordinamento, filtri e raggruppamento e gestire i preset.'
---

# Ordinamento, filtri e raggruppamento

I controlli **Ordinamento**, **Raggruppamento** e **Filtro** nella barra degli strumenti modificano l'ordine e la presentazione dei risultati. Tutte le scelte vengono salvate separatamente per ogni scheda e ciascun controllo può essere spostato nel riquadro sinistro da Impostazioni sotto **Interfaccia** &gt; **Barra degli strumenti**.

## Ordinamento

Scegliere un criterio dall'elenco. Sono disponibili:

Percorso file, data creazione, data modifica, data ultimo accesso, data aggiunta, data acquisizione, dimensioni file, durata, coordinate, classificazione, risoluzione, numero di utilizzi e casuale.

Aprendo **Gestione ordinamenti** da **Impostazioni di ordinamento...** si possono creare e nominare combinazioni di più campi (es.: classificazione decrescente → data acquisizione crescente). Ogni campo può essere crescente o decrescente ed è possibile riordinare anche le voci dell'elenco.

::: figure docs-sort-manager
alt: 'Finestra Gestione ordinamenti: elenco delle condizioni a sinistra e campi di ordinamento della condizione selezionata a destra'
:::

## Filtro

I filtri sono condizioni salvate con un nome e attivabili con un clic. Se ne possono applicare più di uno insieme: il pulsante nella barra degli strumenti indica quanti filtri sono attivi e **Cancella tutto** li rimuove.

Le condizioni si creano in **Gestione filtri**, accessibile da **Impostazioni dei filtri...**, combinando i seguenti criteri di filtro:

::: figure docs-filter-manager
alt: Finestra Gestione filtri
:::

| Criterio di filtro     | Descrizione                                                             |
| ---------------------- | ----------------------------------------------------------------------- |
| **Tag**                | Include o esclude un tag (compresi i tag figli)                         |
| **Percorso file**      | Il percorso contiene o non contiene il testo indicato                   |
| **Risoluzione**        | Confronto su larghezza, altezza o risoluzione (area)                    |
| **Classificazione**    | Confronto sulla classificazione                                         |
| **Tipo**               | Immagini, video, PDF, archivi compressi e altro                         |
| **Durata**             | Intervallo di durata                                                    |
| **Coordinate**         | Presenza o assenza di coordinate oppure area geografica                 |
| **Esistenza**          | Il file esiste oppure non è più presente                                |
| **Gruppo di cartelle** | Dentro o fuori da un gruppo di cartelle                                 |

## Raggruppamento

::: figure docs-grouping
alt: 'Griglia raggruppata per cartella con l''elenco dei gruppi a destra'
items:
  - Scelta del raggruppamento
  - Intestazione del gruppo
  - Elenco dei gruppi
:::

Suddivide i risultati sotto intestazioni dedicate. È possibile raggruppare per data creazione, data modifica, data aggiunta, data acquisizione, cartella, tipo di media, classificazione, dimensioni file, risoluzione, estensione e durata.

- Sulla destra compare un elenco comprimibile di gruppi per saltare subito al gruppo desiderato. Quando l'elenco è chiuso è disponibile il pulsante **Vai al gruppo**.
- Da **Impostazioni di raggruppamento...** si apre **Gestione raggruppamenti** per modificare l'ordine delle opzioni visualizzate.

Le modifiche effettuate nelle finestre di gestione hanno effetto immediato e vengono salvate alla chiusura della finestra.
