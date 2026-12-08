// ============================================================================
//  TEMPLATE 7 — "COSTIERA D'AMORE"
//  Edit your details here. Save, then refresh the page.
//  Tip: add ?open to the address to skip the envelope while editing.
// ============================================================================

const CONFIG = {
  bride: "Diana",
  groom: "Richard",

  wedding: {
    start: "2027-07-27T17:00:00+02:00", // countdown + calendar file
    hours: 9,
    venue: "Sa Tafona",
    locality: "Son Bunyola",
    location: "Son Bunyola, Mallorca",
    map: "Son Bunyola Mallorca",
    ceremonyTime: "5:30 PM",
  },

  // Your own photos: put them in assets/ and change the names here.
  photos: {
    couple: "assets/couple.jpg",
    gallery: [
      "assets/aisle.jpg",
      "assets/photo2.jpg",
      "assets/photo1.jpg",
      "assets/photo3.jpg",
      "assets/photo5.jpg",
      "assets/photo4.jpg",
    ],
  },

  // Programme ("The Day"). icon: toast, arch, cocktail, dinner, cake, dance, disco, moon
  timeline: [
    { time: "17:00", icon: "toast", en: "Guests Arrival &\nWelcome Drinks", de: "Ankunft &\nWillkommensdrinks" },
    { time: "17:30", icon: "arch", en: "Ceremony", de: "Trauung" },
    { time: "19:15", icon: "cocktail", en: "Cocktail Hour", de: "Cocktailstunde" },
    { time: "20:30", icon: "dinner", en: "Dinner", de: "Abendessen" },
    { time: "22:30", icon: "cake", en: "Cake & Toasts", de: "Torte & Reden" },
    { time: "23:00", icon: "dance", en: "First Dance", de: "Eröffnungstanz" },
    { time: "23:15", icon: "disco", en: "Dancing under\nthe Stars", de: "Tanz unter\nden Sternen" },
    { time: "02:00", icon: "moon", en: "Goodnight", de: "Gute Nacht" },
  ],

  // Optional: country code + number, digits only (e.g. "919812345678").
  // When set, each reply also opens WhatsApp so it actually reaches you.
  rsvpWhatsApp: "",

  // Text for the two languages of the EN / DE switch
  copy: {
    en: {
      tapOpen: "Tap to open",
      invite: "We invite you to\ncelebrate our wedding",
      month: "July",
      weekday: "Tuesday",
      heldAt: "To be held at",
      countdown: "Countdown",
      until: "Until 27 July 2027",
      days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds",
      storyTitle: "Our Story",
      story: [
        "Some of the best love stories begin unexpectedly, and ours was no different.",
        "What started as a chance encounter soon became endless conversations, spontaneous adventures, and countless memories together.",
        "Somewhere along the way, we found our favorite place: by each other’s side.",
        "And now, we’re ready for our greatest adventure yet – a lifetime together.",
      ],
      and: "and",
      celebration: "The Celebration",
      ceremony: "Ceremony & Dinner",
      celebrationText: "A ceremony in the gardens at sunset behind the Tramuntana, followed by dinner and dancing.",
      celebrationDate: "Tuesday, 27 July 2027",
      map: "View on map",
      calendar: "Add to calendar",
      dayTitle: "The Day",
      program: "Program · Tuesday 27 July",
      daySub: "Our wedding day, from sunset drinks to the last dance.",
      coupleTitle: "The Couple",
      coupleSub: "A few moments we love",
      rsvpTitle: "Kindly Reply",
      rsvpSub: "Please respond by 1 June 2027",
      name: "Your full name",
      accept: "Joyfully accepts",
      decline: "Regretfully declines",
      guests: "Guests",
      note: "Dietary notes or favorite song",
      send: "Send reply",
      saved: "Thank you. Your reply is noted.",
      change: "Change reply",
      replay: "Replay envelope",
    },
    de: {
      tapOpen: "Zum Öffnen tippen",
      invite: "Wir laden euch ein,\nunsere Hochzeit zu feiern",
      month: "Juli",
      weekday: "Dienstag",
      heldAt: "Gefeiert wird in",
      countdown: "Countdown",
      until: "Bis zum 27. Juli 2027",
      days: "Tage", hours: "Stunden", minutes: "Minuten", seconds: "Sekunden",
      storyTitle: "Unsere Geschichte",
      story: [
        "Manche der schönsten Liebesgeschichten beginnen unerwartet, so auch unsere.",
        "Aus einer zufälligen Begegnung wurden bald endlose Gespräche, spontane Abenteuer und unzählige gemeinsame Erinnerungen.",
        "Irgendwo auf dem Weg fanden wir unseren Lieblingsplatz: an der Seite des anderen.",
        "Und nun sind wir bereit für unser größtes Abenteuer – ein gemeinsames Leben.",
      ],
      and: "und",
      celebration: "Die Feier",
      ceremony: "Trauung & Dinner",
      celebrationText: "Eine Trauung in den Gärten bei Sonnenuntergang hinter der Tramuntana, danach Abendessen und Tanz.",
      celebrationDate: "Dienstag, 27. Juli 2027",
      map: "Karte öffnen",
      calendar: "In den Kalender",
      dayTitle: "Der Tag",
      program: "Programm · Dienstag 27. Juli",
      daySub: "Unser Hochzeitstag, vom Aperitif bis zum letzten Tanz.",
      coupleTitle: "Das Brautpaar",
      coupleSub: "Ein paar Lieblingsmomente",
      rsvpTitle: "Zusage",
      rsvpSub: "Bitte antwortet bis zum 1. Juni 2027",
      name: "Vor- und Nachname",
      accept: "Ich komme gern",
      decline: "Leider nicht",
      guests: "Gäste",
      note: "Essenswünsche oder Lieblingslied",
      send: "Antwort senden",
      saved: "Danke, eure Antwort ist vermerkt.",
      change: "Antwort ändern",
      replay: "Umschlag erneut öffnen",
    },
  },
};
