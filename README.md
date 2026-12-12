# Modello per i test di usabilità

Pagine statiche per condurre un test di usabilità moderato su un sito
esistente. Nessuna dipendenza, nessuna build.

## File

| File | A cosa serve |
| --- | --- |
| `index.html` | Pagina iniziale: introduzione e una tessera per ogni task |
| `task-tabs.html` | Istruzioni di un task; "Inizia il task" apre il sito in una scheda accanto |
| `tasks.js` | Contenuti del test: introduzione della pagina iniziale e task |

Per ogni test si cambia **solo `tasks.js`**, dove si compilano:

- **`PAGINA_INIZIALE`**: `prodotto` (con la preposizione e il nome in
  grassetto, es. `sull'<strong>app …</strong>`), `dispositivo`
  (es. `mouse e tastiera`) e `ambiente` (`"test"` oppure `"prototipo"`).
  Completano la frase di apertura e scelgono la frase sull'ambiente.
- **`TASKS`**: un blocco per task. Le tessere della pagina iniziale
  nascono da qui, quindi sono sempre tante quanti i task.

Utenza e password vanno sempre nella **prima attività del task 1**.
Le istruzioni per compilare il file sono in cima al file stesso.

## Creare il repository di un test

1. Su GitHub apri questo repository e premi **Use this template →
   Create a new repository**. Scegli il nome del test e la visibilità
   **Public** (GitHub Pages gratuito funziona solo su repository pubblici).
2. Nel nuovo repository compila `PAGINA_INIZIALE` e `TASKS` in `tasks.js`.
3. Settings → Pages → Source: **Deploy from a branch**, ramo `main`,
   cartella `/ (root)`. Dopo un minuto la pagina è su
   `https://<utente>.github.io/<repository>/`.

Le pagine non finiscono nei motori di ricerca (`noindex`), ma **sono
leggibili da chiunque abbia l'indirizzo**, `tasks.js` compreso.

## A fine test

1. Settings → Pages → **Unpublish site** (disattiva Pages).
2. Settings → General → Danger Zone → **Change visibility → Private**.

Controlla poi che l'indirizzo della pagina risponda "404".
