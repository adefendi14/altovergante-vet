import { asset } from './lib/assets'

export const company = {
  name: 'Clinica Alto Vergante',
  legalName: 'Clinica Veterinaria Alto Vergante',
  tagline: 'Clinica veterinaria',
  director: 'Dott. Luca Giometti',
  address: 'Via Circonvallazione 28',
  city: '28010 Pisano (NO)',
  phone: '+39 342 170 5983',
  phoneWhatsApp: true,
  email: 'altovergante.vet@gmail.com',
  website: 'www.altovergantevet.it',
  mapEmbed:
    'https://maps.google.com/maps?q=Via%20Circonvallazione%2028%2C%2028010%20Pisano%20NO&z=16&output=embed',
}

export const openingHours = [
  { days: 'Lunedì — Venerdì', hours: '09:00 – 13:00 / 15:00 – 19:00' },
  { days: 'Sabato', hours: '09:00 – 12:30 / 15:30 – 17:30' },
]

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/la-clinica', label: 'La Clinica' },
  { href: '/staff', label: 'Staff' },
  { href: '/servizi', label: 'Servizi' },
  { href: '/degenza', label: 'Degenza' },
  { href: '/prevenzione', label: 'Prevenzione' },
  { href: '/contatti', label: 'Contatti' },
]

export const specialties = [
  { id: 'medicina-interna', name: 'Medicina interna' },
  { id: 'comportamento', name: 'Medicina comportamentale' },
  { id: 'radiologia', name: 'Radiologia' },
  { id: 'ecografia', name: 'Ecografia' },
  { id: 'ecocardiografia', name: 'Ecocardiografia' },
  { id: 'laboratorio', name: 'Laboratorio interno' },
  { id: 'chirurgia-molli', name: 'Chirurgia tessuti molli' },
  { id: 'chirurgia-duri', name: 'Chirurgia tessuti duri' },
  { id: 'laparoscopia', name: 'Laparoscopia' },
  { id: 'endoscopia', name: 'Endoscopia' },
  { id: 'odontostomatologia', name: 'Odontostomatologia' },
  { id: 'oncologia', name: 'Oncologia' },
  { id: 'neurologia', name: 'Neurologia' },
  { id: 'degenza', name: 'Degenza' },
  { id: 'visite-domicilio', name: 'Visite a domicilio' },
  { id: 'oftalmologia', name: 'Oftalmologia' },
  { id: 'cardiologia', name: 'Cardiologia' },
  { id: 'nutrizione', name: 'Nutrizione' },
]

export const aboutGallery = [
  {
    src: asset('images/gallery/accoglienza.jpg'),
    alt: 'Reception e accoglienza della clinica',
    caption: 'Accoglienza',
    description: 'Reception moderna con area dedicata all’accoglienza di cani e gatti.',
  },
  {
    src: asset('images/gallery/sala-visita-cani.jpg'),
    alt: 'Sala visita cani',
    caption: 'Sala visita cani',
    description:
      'Ambiente ampio e luminoso, accesso diretto al giardino, tavolo elettrico per sollevare anche i cani di taglia gigante.',
  },
  {
    src: asset('images/gallery/sala-visita-gatti.jpg'),
    alt: 'Sala visita gatti',
    caption: 'Sala visita gatti',
    description: 'Spazi pensati per i gatti, sereni e separati dall’area cani.',
  },
  {
    src: asset('images/gallery/laboratorio.jpg'),
    alt: 'Laboratorio interno',
    caption: 'Laboratorio',
    description: 'Analisi in sede con strumentazione diagnostica di ultima generazione.',
  },
  {
    src: asset('images/gallery/ecografia.jpg'),
    alt: 'Sala ecografia',
    caption: 'Sala eco',
    description: 'Locale dedicato allo svolgimento di ecografia con strumenti innovativi.',
  },
  {
    src: asset('images/gallery/radiologia.jpg'),
    alt: 'Sala di radiologia',
    caption: 'Radiologia',
    description: 'Diagnostica per immagini digitale a supporto della clinica.',
  },
  {
    src: asset('images/gallery/pre-chirurgia.jpg'),
    alt: 'Area pre chirurgia',
    caption: 'Pre chirurgia',
    description: 'Preparazione dei pazienti prima degli interventi in sala operatoria.',
  },
  {
    src: asset('images/gallery/sterilizzazione.jpg'),
    alt: 'Locale sterilizzazione',
    caption: 'Sterilizzazione',
    description: 'Locale dedicato alla sterilizzazione dello strumentario.',
  },
  {
    src: asset('images/gallery/sala-chirurgia.jpg'),
    alt: 'Sala chirurgica',
    caption: 'Chirurgia',
    description:
      'Ampio spazio attrezzato al meglio per gestire anestesia, interventi chirurgici con macchinari di nuova generazione.',
  },
  {
    src: asset('images/gallery/degenza.jpg'),
    alt: 'Gabbie degenza cani',
    caption: 'Degenza cani',
    description:
      'Locale dedicato alla degenza cani. Gabbie su misura studiate per ricoverare al meglio cani di ogni taglia. Accesso diretto al giardino.',
  },
  {
    src: asset('images/gallery/degenza-gatti.jpg'),
    alt: 'Gabbie degenza gatti',
    caption: 'Degenza gatti',
    description: 'Degenza separata per i gatti, con gabbie dedicate per comfort e tranquillità.',
  },
  {
    src: asset('images/gallery/vasca-degenza.jpg'),
    alt: 'Vasca di lavaggio in acciaio inox',
    caption: 'Vasca di lavaggio',
    description:
      'In entrambe le degenze è presente una vasca inox per lavaggi medicati e per mantenere i pazienti puliti durante il ricovero.',
  },
  {
    src: asset('images/gallery/cucina-degenza.jpg'),
    alt: 'Punto ristoro con vetrate sulle degenze',
    caption: 'Punto ristoro',
    description: 'Area relax per lo staff dotata di vetrate sulle degenze.',
  },
  {
    src: asset('images/gallery/ingresso.jpg'),
    alt: 'Parcheggio e giardino della clinica',
    caption: 'Parcheggio e giardino',
    description:
      'Ampio parcheggio fronte clinica. Ampio giardino a misura di amici a 4 zampe.',
  },
]

export const companyStats = [
  { label: 'Dal', value: '2013' },
  { label: 'Direzione sanitaria', value: 'Dr. Giometti' },
  { label: 'Aree cliniche', value: '18+' },
]

export const strengths = [
  {
    id: 'spazi',
    title: 'Spazi dedicati',
    description:
      'Divisione spazi per cani e gatti dalla reception, passando per le sale da visita fino alla degenza.',
  },
  {
    id: 'tecnologia',
    title: 'Tecnologia aggiornata',
    description: 'Macchinari di ultima generazione e due ventilazioni meccaniche controllate.',
  },
  {
    id: 'famiglia',
    title: 'Rapporto di famiglia',
    description:
      'Professionalità unita a un’accoglienza calda: trattiamo i vostri animali come se fossero i nostri.',
  },
  {
    id: 'giardino',
    title: 'Parcheggio e giardino',
    description:
      'Ampio parcheggio fronte clinica. Ampio giardino a misura di amici a 4 zampe.',
  },
]

export const clinicSpaces = [
  {
    title: 'Accoglienza',
    description:
      'Reception moderna divisa in zona cani e zona gatti, con ampio parcheggio fronte clinica.',
  },
  {
    title: 'Sale visita',
    description:
      'Sale visita tutte dotate di porta-finestra sul giardino, lungo un corridoio che dà accesso diretto a ogni stanza.',
  },
  {
    title: 'Diagnostica e chirurgia',
    description:
      'Locali dedicati a ecografia, laboratorio interno, pre-chirurgia, sterilizzazione e sala chirurgica.',
  },
  {
    title: 'Degenza e servizi',
    description:
      'Degenze separate per cani e gatti, spogliatoio, punto ristoro, magazzini e ufficio.',
  },
]

export const services = [
  {
    id: 'medicina-interna',
    title: 'Medicina interna',
    description:
      'Visite di medicina interna per la diagnosi e la gestione delle patologie mediche, con un approccio attento e il giusto tempo dedicato al caso clinico.',
    highlights: ['Visite su appuntamento', 'Follow-up clinico', 'Tempo dedicato al caso'],
    image: asset('images/services/medicina-interna.jpg'),
  },
  {
    id: 'diagnostica',
    title: 'Diagnostica per immagini',
    description:
      'Radiologia, ecografia, ecocardiografia e video-endoscopia per approfondimenti diagnostici rapidi e mirati, in collaborazione con specialisti interni.',
    highlights: ['Radiologia', 'Ecografia', 'Ecocardiografia', 'Video-endoscopia'],
    image: asset('images/services/diagnostica.jpg'),
  },
  {
    id: 'laboratorio',
    title: 'Laboratorio',
    description:
      'Macchinari nuovi di ultima generazione per analisi ematiche complete, urine, feci, citologia, microscopio ad IA.',
    highlights: ['Risultati immediati', 'Collaborazione con i migliori laboratori esterni', 'IA diagnostica'],
    image: asset('images/services/laboratorio.jpg'),
  },
  {
    id: 'chirurgia',
    title: 'Chirurgia',
    description:
      'Locali chirurgici ampi e strutturati per garantire la massima sterilità durante le procedure con ventilazione meccanica controllata e strumenti innovativi.',
    highlights: ['Tessuti molli', 'Tessuti duri', 'Laparoscopia'],
    image: asset('images/services/chirurgia.jpg'),
  },
  {
    id: 'degenza-cani',
    title: 'Degenza cani',
    description:
      'Locale dedicato alla degenza cani, con gabbie su misura per ogni taglia, vasca di lavaggio in acciaio inox e accesso diretto al giardino. Day hospital e assistenza dedicata quando serve.',
    highlights: ['Gabbie su misura', 'Vasca inox', 'Accesso al giardino', 'Day hospital'],
    image: asset('images/services/degenza-cani/01-gabbie.jpg'),
    images: [
      asset('images/services/degenza-cani/01-gabbie.jpg'),
      asset('images/services/degenza-cani/02-vasca.jpg'),
      asset('images/services/degenza-cani/03-ingresso.jpg'),
    ],
  },
  {
    id: 'degenza-gatti',
    title: 'Degenza gatti',
    description:
      'Degenza separata per i gatti, con gabbie dedicate e vasca inox per lavaggi medicati, pensata per comfort, igiene e un ambiente più sereno.',
    highlights: ['Area separata', 'Gabbie dedicate', 'Vasca inox', 'Day hospital'],
    image: asset('images/services/degenza-gatti/01-gabbie.jpg'),
    images: [
      asset('images/services/degenza-gatti/01-gabbie.jpg'),
      asset('images/services/degenza-gatti/02-vasca.jpg'),
      asset('images/services/degenza-gatti/03-ingresso.jpg'),
    ],
  },
  {
    id: 'odontostomatologia',
    title: 'Odontostomatologia',
    description:
      'Cure odontoiatriche e stomatologiche per igiene orale, prevenzione e interventi dedicati alla salute della bocca.',
    highlights: ['Igiene orale', 'Prevenzione', 'Interventi specialistici'],
    image: asset('images/services/odontostomatologia.jpg'),
  },
  {
    id: 'comportamento',
    title: 'Medicina comportamentale',
    description:
      'Specialisti in comportamento animale per supportare cuccioli, adulti e situazioni di disagio, con attenzione alla relazione e alla socializzazione.',
    highlights: ['Comportamento', 'Cuccioli', 'Supporto al proprietario'],
    image: asset('images/services/comportamento.jpg'),
  },
  {
    id: 'rete',
    title: 'Rete di collaborazioni',
    description:
      'Stretta collaborazione con educatori cinofili, pensioni e asili per animali, toelettature e dog/cat sitter selezionati negli anni.',
    highlights: ['Educatori', 'Pensioni e asili', 'Dog/cat sitter'],
    image: asset('images/services/rete.jpg'),
    imageRatio: '16 / 9',
  },
]

export const staff = [
  {
    id: 'luca-giometti',
    name: 'Dir. San. Dr. Luca Giometti',
    role: 'Direttore sanitario',
    image: asset('images/staff/luca-giometti.jpg'),
    areas: [
      'Chirurgia tessuti molli',
      'Chirurgia laparoscopica',
      'Odontostomatologia',
      'Endoscopia',
      'Medicina interna',
    ],
  },
  {
    id: 'giulia-cerino',
    name: 'Dr.ssa Giulia Cerino',
    role: 'Medico veterinario',
    image: null,
    areas: ['Comportamento animale', 'Medicina interna'],
  },
  {
    id: 'cecilia-pizzorni',
    name: 'Dr.ssa Cecilia Pizzorni',
    role: 'Medico veterinario',
    image: null,
    areas: ['Medicina interna', 'Ecografia'],
  },
  {
    id: 'bianca-caione',
    name: 'Dr.ssa Bianca Caione',
    role: 'Medico veterinario',
    image: null,
    areas: ['Comportamento animale', 'Medicina interna', 'Ecografia'],
  },
  {
    id: 'francesca-mussinelli',
    name: 'Dr.ssa Francesca Mussinelli',
    role: 'Medico veterinario',
    image: null,
    areas: ['Medicina interna'],
  },
  {
    id: 'elena-cristina',
    name: 'Elena Cristina',
    role: 'Assistente veterinario',
    image: null,
    areas: ['Assistenza in clinica'],
  },
  {
    id: 'giorgia-fortis',
    name: 'Giorgia Fortis',
    role: 'Tecnico veterinario',
    image: null,
    areas: ['Supporto tecnico'],
  },
  {
    id: 'tiziano-monti',
    name: 'Dr. Tiziano Monti',
    role: 'Specialista in oftalmologia',
    image: null,
    areas: ['Oftalmologia'],
  },
  {
    id: 'giulia-pizzamiglio',
    name: 'Dr.ssa Giulia Pizzamiglio',
    role: 'Specialista in cardiologia',
    image: null,
    areas: ['Cardiologia'],
  },
  {
    id: 'massimo-pavanelli',
    name: 'Dr. Massimo Pavanelli',
    role: 'Specialista in ortopedia',
    image: null,
    areas: ['Ortopedia'],
  },
  {
    id: 'stefano-caruso',
    name: 'Dr. Stefano Caruso',
    role: 'Specialista in ortopedia',
    image: asset('images/staff/stefano-caruso.jpg'),
    areas: ['Ortopedia'],
  },
  {
    id: 'emilio-maviglio',
    name: 'Dr. Emilio Maviglio',
    role: 'Specialista in endoscopia',
    image: null,
    areas: ['Endoscopia'],
  },
  {
    id: 'valentina-croci',
    name: 'Dr.ssa Valentina Croci',
    role: 'Nutrizionista animale',
    image: null,
    areas: ['Nutrizione'],
  },
  {
    id: 'kiwi',
    name: 'Kiwi',
    role: 'Assistente a 4 zampe',
    image: asset('images/staff/kiwi.jpg'),
    areas: ['Socializzazione', 'Accoglienza cuccioli'],
  },
]

export const preventionPaths = [
  {
    id: 'cucciolo',
    title: 'Cucciolo e gattino',
    description:
      'La prima visita è il momento per costruire insieme il percorso: vaccinazioni secondo le linee guida WSAVA, profilassi antiparassitaria e consigli su educatori, asili, pensioni, toelettature e dog/cat sitter.',
    highlights: ['Prima visita', 'Vaccini WSAVA', 'Rete di collaborazioni'],
    image: asset('images/prevention/cucciolo.jpg'),
  },
  {
    id: 'adulto',
    title: 'Animale adulto',
    description:
      'Controlli periodici e percorsi di prevenzione costruiti sullo stile di vita del vostro animale, con spiegazioni semplici e tutto il tempo necessario.',
    highlights: ['Controlli periodici', 'Su misura', 'Educazione al proprietario'],
    image: asset('images/prevention/adulto.jpg'),
  },
  {
    id: 'senior',
    title: 'Animale senior',
    description:
      'In età geriatrica restiamo al vostro fianco con percorsi di prevenzione ed esami mirati, per accompagnarvi nelle fasi più delicate della vita insieme.',
    highlights: ['Check-up senior', 'Esami mirati', 'Accompagnamento'],
    image: asset('images/prevention/senior.jpg'),
  },
  {
    id: 'parassiti',
    title: 'Prevenzione antiparassitaria',
    description:
      'Percorsi contro parassiti esterni (pulci e zecche) e interni (vermi, coccidi e giardia), definiti insieme a voi in base alle abitudini quotidiane.',
    highlights: ['Pulci e zecche', 'Endoparassiti', 'Personalizzato'],
    image: asset('images/prevention/parassiti.jpg'),
  },
  {
    id: 'orale',
    title: 'Igiene orale',
    description:
      'Attenzione alla salute della bocca con odontostomatologia e consigli di prevenzione dentale lungo tutto l’arco di vita.',
    highlights: ['Salute dentale', 'Prevenzione', 'Odontostomatologia'],
    image: asset('images/prevention/orale.jpg'),
  },
  {
    id: 'alimentazione',
    title: 'Alimentazione e peso',
    description:
      'Supporto nutrizionale con specialista dedicato, per una dieta adeguata e la gestione del peso nelle diverse fasi di vita.',
    highlights: ['Nutrizione', 'Peso forma', 'Consulenza'],
    image: asset('images/prevention/alimentazione.jpg'),
  },
]
export const degenzaPoints = [
  {
    title: 'Due degenze separate',
    description: 'Una per i cani e una per i gatti, per garantire comfort, igiene e un ambiente più sereno.',
  },
  {
    title: 'Vasca in acciaio inox',
    description:
      'In entrambe le degenze è presente una vasca inox per lavaggi medicati prima delle chirurgie o per mantenere i pazienti puliti durante il ricovero.',
  },
  {
    title: 'Day hospital',
    description:
      'Siamo una clinica diurna e ci occupiamo prevalentemente di day hospital, con assistenza dedicata durante l’orario di apertura.',
  },
  {
    title: 'Assistenza notturna quando serve',
    description:
      'Per chirurgie complesse o urgenze da effettuare nel pomeriggio possiamo fermarci la notte e seguire al meglio il paziente che lo necessita.',
  },
  {
    title: 'Accesso diretto al giardino',
    description:
      'Le porte-finestre delle degenze consentono agli animali ricoverati di accedere al giardino: un’esigenza particolarmente importante per i cani.',
  },
]

export const companyValues = [
  {
    name: 'Accoglienza',
    description: 'Spazi pensati per cani e gatti, con giardino e ambienti che richiamano la natura.',
  },
  {
    name: 'Continuità',
    description: 'Dal 2013 al vostro fianco, dalla prima visita all’età senior.',
  },
  {
    name: 'Precisione',
    description: 'Diagnostica aggiornata, laboratorio interno e locali dedicati a ogni funzione.',
  },
  {
    name: 'Trasparenza',
    description: 'Disponibili al telefono per seguire i pazienti e indicare dove recarsi in caso di urgenza.',
  },
]


export const copy = {
  hero: {
    kicker: 'Pisano · Clinica veterinaria',
    title: 'Cura veterinaria completa, a misura di cane e gatto',
    lead: 'Medicina interna, diagnostica, chirurgia e degenza in una struttura moderna a Pisano, sull’Alto Vergante.',
    ctaProducts: 'Scopri i servizi',
    ctaQuote: 'Contattaci',
    imageAlt: 'Sala d’attesa della Clinica Veterinaria Alto Vergante a Pisano',
    imageSrc: asset('images/hero.jpg'),
  },
  about: {
    kicker: 'La Clinica',
    title: 'Un po’ di storia',
    paragraphs: [
      'Il mio percorso a Nebbiuno è iniziato nel 2013, quando a 27 anni ho aperto un piccolo ambulatorio. Con tanta passione e disponibilità, nel tempo, l’ambulatorio è cresciuto con nuovi medici veterinari e collaboratori e lo staff si è ulteriormente ampliato con assistenti e tecnici veterinari. Anche le attrezzature sono cambiate e aumentate, per poter essere sempre all’avanguardia.',
      'Nel tempo sempre più persone si sono affidate a noi per le cure dei propri animali, e per questo motivo, ho scelto di creare un ambiente spazioso e organizzato per poter dare ai nostri pazienti la miglior esperienza possibile; sappiamo infatti che per l’animale la visita veterinaria è un evento delicato e stressante e desideriamo accompagnarli in questo momento cercando di dargli lo spazio e il tempo di cui hanno bisogno.',
      'Ovviamente tutto questo è stato possibile grazie alle persone che hanno riposto la propria fiducia in noi: a loro va il nostro più sentito ringraziamento.',
    ],
    statsNote: '',
    imageAlt: 'Sala visita della Clinica Veterinaria Alto Vergante',
    imageSrc: asset('images/clinic.jpg'),
  },
  homeAbout: {
    kicker: 'Chi siamo',
    title: 'Una clinica per l’Alto Vergante',
  },
  specialties: {
    kicker: 'Aree cliniche',
    title: 'Dalla visita di base alle specializzazioni',
    lead: 'Medicina interna, chirurgia, diagnostica, oncologia, neurologia, visite a domicilio e prevenzione.',
    viewAll: 'Vedi tutti i servizi',
  },
  services: {
    kicker: 'Servizi',
    title: 'Servizi e specializzazioni',
    lead: 'Medicina interna, comportamento, diagnostica, laboratorio, chirurgia, odontostomatologia e rete di collaborazioni.',
    viewAll: 'Tutti i servizi',
  },
  staff: {
    kicker: 'Lo staff',
    title: 'Medici, tecnici e collaboratori',
    lead: 'Direzione sanitaria del Dott. Luca Giometti, con specialisti e un team dedicato all’accoglienza.',
    viewAll: 'Conosci lo staff',
  },
  strengths: {
    kicker: 'Perché qui',
    title: 'Spazi, tecnologia e relazione',
  },
  values: {
    kicker: 'Approccio',
    title: 'Come lavoriamo',
  },
  prevention: {
    kicker: 'Prevenzione',
    title: 'Percorsi di prevenzione',
    lead: 'Seguiamo le linee guida internazionali WSAVA e costruiamo insieme a voi i percorsi più adatti a ogni fase di vita.',
    viewAll: 'Scopri i percorsi',
  },
  degenza: {
    kicker: 'Degenza',
    title: 'Degenza e terapia intensiva',
    lead: 'Due degenze separate, day hospital e assistenza dedicata quando il paziente lo richiede.',
    viewAll: 'Scopri la degenza',
  },
  hours: {
    kicker: 'Orari',
    title: 'Orari',
    note: '',
  },
  cta: {
    title: 'Serve una visita o un parere?',
    lead: 'Chiamate o scrivete su WhatsApp: vi aiutiamo a fissare un appuntamento o a capire come procedere.',
    mail: 'Scrivi una email',
    quote: 'Contattaci',
  },
  contact: {
    kicker: 'Contatti',
    title: 'Come raggiungerci',
    lead: 'Chiamate, scrivete su WhatsApp o via email. Referente: Dott. Luca Giometti.',
    address: 'Sede',
    phones: 'Cellulare / WhatsApp',
    urgencyTitle: 'Urgenze',
    urgencyText:
      'Siamo disponibili telefonicamente per seguire i pazienti in cura e indicare la struttura più idonea in caso di urgenza. Non siamo una struttura con reperibilità H24 né pronto soccorso.',
    mapTitle: 'Clinica Veterinaria Alto Vergante — Via Circonvallazione 28, Pisano',
    mapLoad: 'Carica mappa Google',
    mapPrivacy:
      'La mappa è un servizio di Google: viene caricata solo dopo questo clic, per non installare cookie di terze parti in automatico.',
  },
  footer: {
    blurb:
      'Clinica veterinaria a Pisano, sull’Alto Vergante. Visite, diagnostica, chirurgia, degenza e percorsi di prevenzione.',
    legal: 'Informazioni',
    privacy: 'Privacy',
    cookie: 'Cookie policy',
    legalNotice: 'Note legali',
    contacts: 'Contatti',
    rights: 'Tutti i diritti riservati.',
  },
}

export const legalLinks = [
  { href: '/privacy', label: copy.footer.privacy },
  { href: '/cookie', label: copy.footer.cookie },
  { href: '/note-legali', label: copy.footer.legalNotice },
]
