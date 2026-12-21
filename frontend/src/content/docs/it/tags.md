---
title: Tag
description: 'Come assegnare tag ai file, gestire categorie, pronuncia, alias e tag padre, e usare l''elenco dei tag nella barra laterale.'
---

# Tag

Ogni tag può avere una pronuncia e degli alias (nomi alternativi), così cercando “Mt. Fuji”, “Fujisan” o “富士山” si trova sempre lo stesso tag. È inoltre possibile organizzarli in categorie e gerarchie padre/figlio.

## Assegnare tag ai file

1. Selezionare uno o più file per applicare i tag anche in blocco.
2. Digitare in **Aggiungi tag...** nel riquadro dei dettagli: vengono suggeriti i tag corrispondenti per nome, pronuncia o alias. Selezionare un suggerimento per aggiungerlo.
3. Confermando un nome ancora inesistente si apre **Crea nuovo tag**, dove è possibile specificare pronuncia, categoria, descrizione e alias del tag, oltre a creare direttamente una nuova categoria.

Facendo clic con il pulsante destro del mouse su un tag nel riquadro dei dettagli si può scegliere **Copia nome tag**, **Apri Gestione tag** o **Rimuovi**.

::: figure docs-tag-input
alt: Suggerimenti dei tag nella casella di inserimento del riquadro dei dettagli
:::

## Elenco dei tag nella barra laterale

- Nella scheda **Tag** del riquadro sinistro compare l'elenco completo dei tag. È possibile ordinare per numero di utilizzi o nome, filtrare per nome e saltare rapidamente a una categoria.
- Facendo clic su un tag si mostrano i relativi file. Con <kbd>Ctrl</kbd>+clic il tag viene aggiunto in AND alle condizioni correnti.
- Trascinare uno o più file su un tag per assegnarlo.

## Gestione tag

Aprire **Menu** &gt; **Gestione tag** per organizzare tutti i tag.

::: figure docs-tag-manager
alt: 'Finestra Gestione tag: categorie a sinistra, elenco dei tag al centro e dettagli del tag selezionato a destra'
items:
  - Categoria tag
  - 'Elenco dei tag (se il tag padre è in un''altra categoria, il suo nome compare sopra il tag)'
  - Nome tag e pronuncia
  - Tag padre
  - Alias del tag
:::

| Campo               | Descrizione                                                                                               |
| ------------------- | --------------------------------------------------------------------------------------------------------- |
| **Categoria tag**   | Classificazioni come “Persone” o “Luoghi”. Eliminando una categoria, i suoi tag passano in “Nessuna categoria” |
| **Nome tag**        | Deve essere univoco (non possono esistere due tag con lo stesso nome)                                     |
| **Pronuncia**       | Lettura del tag, utilizzabile anche per la ricerca                                                        |
| **Tag padre**       | Vedere la sezione “Tag padre” più sotto                                                                   |
| **Descrizione**     | Nota libera                                                                                               |
| **Alias del tag**   | Nomi alternativi (anche con pronuncia propria), utilizzabili nella ricerca                                |

**Elimina tag** rimuove il tag da tutti i file. L'operazione non può essere annullata.

## Tag padre

È possibile creare gerarchie di tag, ad esempio “Gatto” e “Cane” sotto “Animale”. Cercando o filtrando per il tag padre vengono inclusi anche i file contrassegnati con i tag figli.

- Nell'elenco di Gestione tag, trascinare un tag sopra un altro per renderlo suo figlio; rilasciarlo in un'area vuota per rimuovere il tag padre.
- In alternativa, cercare e selezionare un tag nel campo **Tag padre**.
- Eliminando un tag che possiede figli, questi ultimi vengono collegati al tag padre di quello eliminato.
