const en = {
  path: "/",
  title: "Spezio: split expenses, even offline",
  description:
    "Spezio keeps your group's expenses on your phone and syncs them with everyone in real time. Open source, no ads, no tracking.",
  otherLanguage: "Français",
  hero: {
    title: "Split expenses.",
    marked: "Even offline.",
    promises: ["Open source", "No ads", "No tracking"],
    text: "Spezio keeps your group's expenses on your phone, then syncs them with everyone in real time.",
    install: "Download on the App Store",
    soon: "Coming soon to the App Store",
    source: "See the code",
    groupAlt: "A group in Spezio: you are owed €269.17, followed by the list of expenses",
    receiptAlt: "A scanned receipt in Spezio, each item assigned to the people who share it",
  },
  demo: {
    title: "Cut the network.",
    marked: "Keep going.",
    text: "Try it: Emma is on a plane and adds an expense. It's there right away, and reaches Jack as soon as the network is back.",
    phones: { Emma: "Emma's phone", Jack: "Jack's phone" },
    network: "Emma's network",
    add: "Add an expense",
    restart: "Start over",
    waitingOne: "1 change is waiting for the network",
    waitingMany: "{count} changes are waiting for the network",
    sending: "Syncing…",
    synced: "Both phones are up to date",
    group: "Lisbon weekend",
    owed: "You are owed",
    owe: "You owe",
    paidBy: "Paid by {name}",
    paidByYou: "Paid by you",
    expenses: {
      dinner: "Dinner in Alfama",
      tram: "Tram tickets",
      groceries: "Groceries",
      museum: "Museum",
      taxi: "Taxi",
      pastries: "Custard tarts",
    },
  },
  strengths: [
    {
      title: "Local first",
      text: "Your expenses live in a database on your phone. Opening a group or adding an expense never waits for a server.",
    },
    {
      title: "A modern sync engine",
      text: "Every change joins a queue and leaves when the network allows. Your phone then downloads only what's new.",
    },
    {
      title: "Real time",
      text: "An expense added by someone else shows up on your screen by itself. Everyone looks at the same numbers.",
    },
  ],
  features: {
    receipt: {
      title: "Scan the receipt, split it item by item",
      text: "Take a photo and the items and prices fill themselves in. All that's left is to tap who had what.",
      note: "The photo is read by Google Gemini, with your consent. Spezio doesn't keep it.",
    },
    balance: {
      title: "See who owes what",
      text: "Split equally, by percentage or by amount. Spezio works out the reimbursements, and you mark them as settled.",
      alt: "Balances of a group in Spezio and the reimbursements that settle them",
    },
  },
  privacy: {
    title: "Who owes what is nobody else's",
    marked: "business.",
    text: "Spezio doesn't track what you do and doesn't sell your data.",
    link: "Read the privacy policy",
  },
  source: {
    title: "Check for yourself",
    text: "The code of the app and its server is public, under the MPL 2.0 license. Read it, question it, improve it.",
    repository: "Spezio on GitHub",
    syncEngine: "Read the sync engine",
  },
  footer: {
    site: "This site uses no cookies and no analytics.",
    privacy: "Privacy",
    license: "License",
  },
};

export type Translations = typeof en;

const fr: Translations = {
  path: "/fr/",
  title: "Spezio : partagez vos dépenses, même hors ligne",
  description:
    "Spezio garde les dépenses du groupe sur votre téléphone et les synchronise avec tout le monde en temps réel. Open source, sans pub, sans traceur.",
  otherLanguage: "English",
  hero: {
    title: "Partagez vos dépenses.",
    marked: "Même hors ligne.",
    promises: ["Open source", "Sans pub", "Sans traceur"],
    text: "Spezio garde les dépenses du groupe sur votre téléphone, puis les synchronise avec tout le monde en temps réel.",
    install: "Télécharger sur l'App Store",
    soon: "Bientôt sur l'App Store",
    source: "Voir le code",
    groupAlt: "Un groupe dans Spezio : on vous doit 269,17 €, suivi de la liste des dépenses",
    receiptAlt: "Un ticket scanné dans Spezio, chaque article attribué aux personnes qui le partagent",
  },
  demo: {
    title: "Coupez le réseau.",
    marked: "Continuez.",
    text: "Essayez : Emma est dans l'avion et ajoute une dépense. Elle s'affiche tout de suite, et arrive chez Jack dès que le réseau revient.",
    phones: { Emma: "Téléphone d'Emma", Jack: "Téléphone de Jack" },
    network: "Réseau d'Emma",
    add: "Ajouter une dépense",
    restart: "Recommencer",
    waitingOne: "1 modification attend le réseau",
    waitingMany: "{count} modifications attendent le réseau",
    sending: "Synchronisation…",
    synced: "Les deux téléphones sont à jour",
    group: "Week-end à Lisbonne",
    owed: "On vous doit",
    owe: "Vous devez",
    paidBy: "Payé par {name}",
    paidByYou: "Payé par vous",
    expenses: {
      dinner: "Dîner à Alfama",
      tram: "Tickets de tram",
      groceries: "Courses",
      museum: "Musée",
      taxi: "Taxi",
      pastries: "Pastéis de nata",
    },
  },
  strengths: [
    {
      title: "Local first",
      text: "Vos dépenses vivent dans une base de données sur votre téléphone. Ouvrir un groupe ou ajouter une dépense n'attend jamais un serveur.",
    },
    {
      title: "Un moteur de synchro moderne",
      text: "Chaque modification rejoint une file et part dès que le réseau le permet. Votre téléphone ne télécharge ensuite que les nouveautés.",
    },
    {
      title: "Temps réel",
      text: "Une dépense ajoutée par quelqu'un d'autre apparaît toute seule sur votre écran. Tout le monde voit les mêmes chiffres.",
    },
  ],
  features: {
    receipt: {
      title: "Scannez le ticket, partagez-le article par article",
      text: "Prenez une photo : les articles et les prix se remplissent tout seuls. Il ne reste qu'à toucher qui a pris quoi.",
      note: "La photo est lue par Google Gemini, avec votre accord. Spezio ne la conserve pas.",
    },
    balance: {
      title: "Voyez qui doit quoi",
      text: "Partagez à parts égales, en pourcentage ou par montant. Spezio calcule les remboursements, et vous les marquez comme réglés.",
      alt: "La balance d'un groupe dans Spezio et les remboursements qui la règlent",
    },
  },
  privacy: {
    title: "Vos comptes ne regardent",
    marked: "que vous.",
    text: "Spezio ne suit pas ce que vous faites et ne vend pas vos données.",
    link: "Lire la page de confidentialité",
  },
  source: {
    title: "Vérifiez par vous-même",
    text: "Le code de l'app et de son serveur est public, sous licence MPL 2.0. Lisez-le, questionnez-le, améliorez-le.",
    repository: "Spezio sur GitHub",
    syncEngine: "Lire le moteur de synchro",
  },
  footer: {
    site: "Ce site n'utilise ni cookies ni mesure d'audience.",
    privacy: "Confidentialité",
    license: "Licence",
  },
};

export const translations = { en, fr };

export type Language = keyof typeof translations;
