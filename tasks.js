// Test di usabilità "Onboarding digitale – Inbank web" (in presenza, su smartphone)
// Unico file da modificare: testi della pagina iniziale e del task.

// Pagina iniziale
const PAGINA_INIZIALE = {
  prodotto: 'su <strong>Inbank</strong>',     // con la preposizione
  dispositivo: 'lo smartphone',
  ambiente: 'test'                              // 'test' oppure 'prototipo'
};

// Punti dell'elenco "Alcune informazioni utili da sapere"
const ISTRUZIONI = [
  'Ricordati di <strong>commentare ad alta voce</strong> tutti i passaggi che fai.',
  'Il <strong>test si svolge su ambiente di test</strong>: ti verranno richiesti i tuoi dati personali ma non preoccuparti poiché servono solo per portare a termine il task e non verranno in alcun modo conservati.',
  'Tieni a portata di mano il tuo <strong>smartphone</strong> e <strong>almeno due</strong> di questi documenti: <strong>CIE</strong>, <strong>passaporto + tessera sanitaria</strong>, <strong>patente + tessera sanitaria</strong>.',
  'Puoi rileggere le <strong>istruzioni del task</strong> in qualsiasi momento, anche mentre lo stai svolgendo.'
];

// Questionario usato quando un task non ha "survey"
const QUESTIONARIO_URL = '';

// Solo per le prove: non usato in questo test (il task si svolge sullo smartphone). Va lasciato vuoto.
const OVERRIDE_URL = '';

const TASKS = {
  1: {
    url: '',   // vuoto: niente "Inizia il task" né sito da aprire, il partecipante lavora sullo smartphone
    counter: '1/1',
    title: 'Task 1',
    scenario: 'Immagina di voler aprire un nuovo conto corrente con la tua banca e di volerlo fare da casa, senza andare in filiale.',
    activities: [
      '<p>Apri un conto corrente online usando i <strong>tuoi dati</strong> e la tua <strong>carta d\'identità elettronica</strong>, fino alla <strong>firma del contratto</strong>.</p>' +
      '<p style="margin-top:1.65rem">Compila inserendo <strong>tutti i tuoi dati</strong>, ad eccezione di:</p>' +
      '<ul>' +
        '<li>Indirizzo di residenza: <strong>Via Trento 1, 25128, Brescia</strong></li>' +
        '<li>Indirizzo email: <strong>florinda.sgobba@consulenti.allitude.it</strong></li>' +
      '</ul>'
    ],
    survey: 'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=d8jb2eQpc0SYVdPbeK5DG6kiaE3bgCdJs4KiMns9EDNURTVZQUhEN0NHM0hOM0NURlY4VFZQSEkwVyQlQCN0PWcu'
  }
};
