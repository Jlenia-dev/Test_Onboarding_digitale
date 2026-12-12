/* CONTENUTI DEL TEST — è l'unico file da modificare.
   Per ogni test si compilano PAGINA_INIZIALE e TASKS.
   Lo leggono index.html (introduzione e una tessera per ogni task)
   e task-tabs.html. */

/* PAGINA INIZIALE — completa la frase di apertura:
   "Oggi ti chiederemo di compiere alcuni task " + prodotto + ", usando " + dispositivo + "." */
const PAGINA_INIZIALE = {
  prodotto: "sul <strong>[nome del prodotto]</strong>", // es. "sul <strong>portale Ourbank</strong>", "sull'<strong>app Inbank</strong>"
  dispositivo: "[dispositivo]",                         // es. "mouse e tastiera", "lo smartphone"
  ambiente: "test"                                      // "test" oppure "prototipo"
};

/* TASK — url / counter / title / scenario / activities / survey.
   Utenza e password vanno sempre nella prima attività del task 1.

   Nel testo si può usare:
   <strong>…</strong>            grassetto
   <span class="caps">…</span>   maiuscolo (per le voci che sul sito
                                 compaiono in maiuscolo: Password, Utente…)

   activities accetta una sola attività o un elenco: con una sola
   l'etichetta è "ATTIVITÀ", con due o più vengono numerate.

   Per aggiungere un task copia un blocco, dagli il numero successivo
   e aggiorna counter in tutti i task (1/3, 2/3, 3/3…). */

const TASKS = {
  1: {
    url: "[indirizzo dell'ambiente]",
    counter: "1/2",
    title: "[Titolo del task]",
    scenario: "Immagina di [scenario].",
    activities: [
      "Accedi con <span class=\"caps\">Utenza</span> <strong>[utenza]</strong> e <span class=\"caps\">Password</span> <strong>[password]</strong>.",
      "[attività, con i dati in <strong>grassetto</strong>]"
    ],
    survey: "[link al questionario]"
  },

  2: {
    url: "[indirizzo dell'ambiente]",
    counter: "2/2",
    title: "[Titolo del task]",
    scenario: "Immagina di [scenario].",
    activities: [
      "[attività, con i dati in <strong>grassetto</strong>]"
    ],
    survey: "[link al questionario]"
  }
};

/* QUESTIONARIO — fallback se un task non ha la voce survey.
   Si apre in una scheda accanto quando si apre un task.
   Stringa vuota per non aprire nessun questionario. */
const QUESTIONARIO_URL = "";

/* PROVA — sostituisce l'indirizzo di tutti i task.
   Rimetti la stringa vuota prima del test con i partecipanti. */
const OVERRIDE_URL = "";
