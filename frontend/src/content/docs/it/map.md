---
title: Mappa
description: 'Vedere sulla mappa i luoghi di scatto, cercare file per area della mappa e impostare la posizione per i file che ne sono privi.'
---

# Mappa

Passando a **Mappa** nella barra di stato, foto e video dotati di dati sulla posizione vengono mostrati nel punto in cui sono stati acquisiti.

## Dati sulla posizione

- Le coordinate vengono lette dai metadati (dati GPS) del file durante la registrazione.
- Le immagini della mappa vengono caricate da OpenStreetMap.
- Per i file privi di coordinate è possibile impostare la posizione manualmente (vedere “Impostare una posizione” più sotto).

## Esplorare la mappa

- I file vicini vengono raggruppati in un unico segnaposto (cluster) che si suddivide ingrandendo la mappa.
- Le condizioni di ricerca e i filtri correnti si applicano anche alla mappa: ad esempio, selezionando l'album “Viaggi/2024” vengono mostrate solo le foto di quel viaggio.

::: figure docs-map
alt: Vista mappa con segnaposto fotografici raggruppati per posizione
items:
  - Cluster (il numero indica il conteggio degli elementi)
  - 'Mostra quest''area in elenco'
:::

## Mostra quest'area in elenco

Spostando la mappa e selezionando **Mostra quest'area in elenco**, nella barra di ricerca viene aggiunta la condizione “Area della mappa” relativa alla zona visibile e si passa alla vista griglia. Rimuovendo la condizione si torna indietro.

## Impostare una posizione

È possibile assegnare una posizione ai file che non ne hanno una oppure correggerne una errata.

- Selezionare uno o più file, fare clic con il pulsante destro del mouse sulla mappa e scegliere **Imposta qui la posizione di N elementi selezionati**.
- In alternativa, trascinare i file sulla mappa e rilasciarli su **Imposta qui la posizione** (ad esempio trascinandoli dalla griglia in un'altra finestra).

::: figure docs-map-set-location
alt: Menu contestuale della mappa con la voce “Imposta qui la posizione di 3 elementi selezionati”
:::

::: note
La posizione impostata manualmente viene salvata solo nella raccolta di MediaDeck; i file originali non vengono modificati. Il dato resta invariato anche quando si aggiornano i metadati.
:::
