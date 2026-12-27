// Zero-Click Side-by-Side 1.0 vs 2.0 Overview + Guided Chapters + Open 25-Reforms Comparison Feed
(() => {
  "use strict";

  const CHAPTERS = [
    {
      id: "overview",
      num: "★",
      en: {
        nav: "★ 1.0 vs 2.0",
        title: "Belgium 1.0 vs. Belgium 2.0 — Instant Side-by-Side Comparison",
        lead: "Compare every broken system of Belgium 1.0 (left, red) directly against Belgium 2.0 (right, green) without clicking anything—or jump into any live simulator.",
        highlights: [
          { be1: "€2,831/mo net", be2: "€5,216/mo (incl. Vault)", lbl: "Mid-Engineer Paycheck" },
          { be1: "3.19M carry 5.69M", be2: "4.86M · 3.2× lighter load", lbl: "11.82M Who Pays Ratio" },
          { be1: "34,500 politicians", be2: "2,210 reps (-94%)", lbl: "6 Govts → 1 Council of 7" }
        ],
        tabs: [{ id: "instant", label: "Side-by-Side Master Table", target: "instant-compare" }]
      },
      fr: {
        nav: "★ 1.0 vs 2.0",
        title: "Belgique 1.0 vs. Belgique 2.0 — Tout Comparer Sans Cliquer",
        lead: "Comparez directement la Belgique 1.0 actuelle (à gauche, en rouge) et la Belgique 2.0 réinventée (à droite, en vert) d'un seul coup d'œil.",
        highlights: [
          { be1: "2 831 €/m net", be2: "5 216 €/m (avec Coffre)", lbl: "Salaire Ingénieur Confirmé" },
          { be1: "3,19 M portent 5,69 M", be2: "4,86 M · charge ÷3,2", lbl: "Ratio Qui Paie (11,82 M)" },
          { be1: "34 500 politiciens", be2: "2 210 élus (-94 %)", lbl: "6 Gouv. → 1 Conseil de 7" }
        ],
        tabs: [{ id: "instant", label: "Comparatif Côte-à-Côte", target: "instant-compare" }]
      },
      nl: {
        nav: "★ 1.0 vs 2.0",
        title: "België 1.0 vs. België 2.0 — Alles Naast Elkaar Zonder Klikken",
        lead: "Vergelijk elk systeem van België 1.0 vandaag (links, rood) rechtstreeks met België 2.0 (rechts, groen) in één oogopslag.",
        highlights: [
          { be1: "€2.831/m netto", be2: "€5.216/m (incl. Vault)", lbl: "Maandloon Ingenieur" },
          { be1: "3,19 mln draagt 5,69 mln", be2: "4,86 mln · 3,2× lichter", lbl: "Wie Betaalt (11,82 mln)" },
          { be1: "34.500 politici", be2: "2.210 mandaten (-94%)", lbl: "6 Regeringen → Raad van 7" }
        ],
        tabs: [{ id: "instant", label: "Volledig Overzicht", target: "instant-compare" }]
      }
    },
    {
      id: "money",
      num: "1",
      en: {
        nav: "1. Money & Work",
        title: "Your Money, Hiring & Daily Cost of Living",
        lead: "All calculators show Belgium 1.0 and Belgium 2.0 side-by-side simultaneously.",
        highlights: [
          { be1: "52.6% Wedge", be2: "21.3% (12% YOUR Vault)", lbl: "Taxation on Labor" },
          { be1: "13.92× + 25% ONSS", be2: "Pure 12× All-In", lbl: "Employer Hiring Cost" },
          { be1: "21% VAT · €3.6k Acct", be2: "15% VAT · €0 Acct", lbl: "Daily Bills & Freelancers" }
        ],
        tabs: [
          { id: "allmoney", label: "All 3 Calculators Together", targets: ["paycheck-workbench", "employer-workbench", "cost-freelance-lab"] },
          { id: "paycheck", label: "Employee Paycheck", target: "paycheck-workbench" },
          { id: "employer", label: "Employer Hiring", target: "employer-workbench" },
          { id: "costliving", label: "Bills & Freelancers", target: "cost-freelance-lab" }
        ]
      },
      fr: {
        nav: "1. Argent & Travail",
        title: "Votre Argent, Embauche & Coût de la Vie",
        lead: "Tous les simulateurs affichent simultanément la Belgique 1.0 à gauche et la Belgique 2.0 à droite.",
        highlights: [
          { be1: "52,6 % Ponction", be2: "21,3 % (12 % VOTRE Coffre)", lbl: "Taxation du Travail" },
          { be1: "13,92× + 25 % ONSS", be2: "12× Tout Compris", lbl: "Coût d'Embauche" },
          { be1: "TVA 21 % · 3,6k€ Compt.", be2: "TVA 15 % · 0 € Compt.", lbl: "Factures & Indépendants" }
        ],
        tabs: [
          { id: "allmoney", label: "Les 3 Simulateurs Ensemble", targets: ["paycheck-workbench", "employer-workbench", "cost-freelance-lab"] },
          { id: "paycheck", label: "Salaire Net", target: "paycheck-workbench" },
          { id: "employer", label: "Coût Employeur", target: "employer-workbench" },
          { id: "costliving", label: "Factures & Indépendants", target: "cost-freelance-lab" }
        ]
      },
      nl: {
        nav: "1. Geld & Werk",
        title: "Uw Geld, Aanwerven & Dagelijkse Facturen",
        lead: "Alle simulatoren tonen België 1.0 links en België 2.0 rechts tegelijk.",
        highlights: [
          { be1: "52,6% Wig", be2: "21,3% (12% UW Vault)", lbl: "Belasting op Arbeid" },
          { be1: "13,92× + 25% RSZ", be2: "Zuiver 12× All-In", lbl: "Werkgeverskost" },
          { be1: "21% Btw · €3,6k Boekh.", be2: "15% Btw · €0 Boekh.", lbl: "Facturen & Zelfstandigen" }
        ],
        tabs: [
          { id: "allmoney", label: "Alle 3 Simulatoren Samen", targets: ["paycheck-workbench", "employer-workbench", "cost-freelance-lab"] },
          { id: "paycheck", label: "Nettoloon", target: "paycheck-workbench" },
          { id: "employer", label: "Werkgeverskost", target: "employer-workbench" },
          { id: "costliving", label: "Facturen & Zelfstandigen", target: "cost-freelance-lab" }
        ]
      }
    },
    {
      id: "demography",
      num: "2",
      en: {
        nav: "2. 11.8M Who Pays",
        title: "11.82 Million Citizens: 1.0 vs. 2.0 Side-by-Side",
        lead: "All 4 plots compare Belgium 1.0 and Belgium 2.0 simultaneously: dual 100-citizen grids, paired cohort bars, dual fiscal wagons, and the 34,500 politicians breakdown.",
        highlights: [
          { be1: "3.19M (27%) Private", be2: "4.86M (41.1%) Private", lbl: "Unsubsidized Producers" },
          { be1: "1.78 Carried / Worker", be2: "0.55 Carried / Worker", lbl: "Fiscal Wagon Burden" },
          { be1: "34,500 (€1.15B/yr)", be2: "2,210 (€68M/yr)", lbl: "Paid Politicians & Mandates" }
        ],
        tabs: [{ id: "allplots", label: "All 4 Side-by-Side Plots", target: "demography-plots" }]
      },
      fr: {
        nav: "2. 11,8M Qui Paie",
        title: "11,82 Millions d'Habitants : 1.0 vs. 2.0 Côte à Côte",
        lead: "Les 4 graphiques comparent simultanément la Belgique 1.0 et la Belgique 2.0 sans clic : double grille de 100 citoyens, barres jumelées, double wagon fiscal et politiciens.",
        highlights: [
          { be1: "3,19 M (27 %) Privé", be2: "4,86 M (41,1 %) Privé", lbl: "Producteurs Non Subventionnés" },
          { be1: "1,78 Porté / Actif", be2: "0,55 Porté / Actif", lbl: "Charge du Wagon Fiscal" },
          { be1: "34 500 (1,15 Md€/an)", be2: "2 210 (68 M€/an)", lbl: "Politiciens & Mandataires" }
        ],
        tabs: [{ id: "allplots", label: "Les 4 Graphiques Côte à Côte", target: "demography-plots" }]
      },
      nl: {
        nav: "2. 11,8M Wie Betaalt",
        title: "11,82 Miljoen Inwoners: 1.0 vs. 2.0 Naast Elkaar",
        lead: "Alle 4 grafieken tonen België 1.0 en België 2.0 tegelijk zonder klikken: dubbel 100-burgerrooster, gepaarde balken, dubbele fiscale kar en 34.500 politici.",
        highlights: [
          { be1: "3,19 mln (27%) Privé", be2: "4,86 mln (41,1%) Privé", lbl: "Privé-Producenten" },
          { be1: "1,78 Gedragen / Werkende", be2: "0,55 Gedragen / Werkende", lbl: "Fiscale Kar-Ratio" },
          { be1: "34.500 (€1,15 mrd/jr)", be2: "2.210 (€68 mln/jr)", lbl: "Betaalde Politici & Postjes" }
        ],
        tabs: [{ id: "allplots", label: "Alle 4 Grafieken Samen", target: "demography-plots" }]
      }
    },
    {
      id: "maps",
      num: "3",
      en: {
        nav: "3. Maps & Grid",
        title: "Antwerp Dual Port Scanner, Nuclear Power Map & Prisons",
        lead: "Watch the 2-lane Port of Antwerp scanner run BE 1.0 (top) vs. BE 2.0 (bottom) simultaneously, alongside the 380 kV power grid and prison reforms.",
        highlights: [
          { be1: "8% Scan · Slips In", be2: "100% AI X-Ray · AGV", lbl: "Port of Antwerp Live Gate" },
          { be1: "€128/MWh · Deficit", be2: "€52/MWh · 19.2 GW", lbl: "Electricity & Nuclear Grid" },
          { be1: "116% Full · Unserved", be2: "68% Occ · 100% Served", lbl: "Prisons & 72h Courts" }
        ],
        tabs: [
          { id: "allmaps", label: "Port, Grid & Prisons Together", targets: ["territory-map", "energy-prisons"] },
          { id: "antwerp", label: "Cantons & Dual Port Scanner", target: "territory-map" },
          { id: "grid", label: "380 kV Power & Prisons", target: "energy-prisons" }
        ]
      },
      fr: {
        nav: "3. Cartes & Énergie",
        title: "Scanner Double Voie d'Anvers, Réseau 380 kV & Prisons",
        lead: "Observez en direct la voie Belgique 1.0 (en haut) face à la voie Belgique 2.0 (en bas) au port d'Anvers, le réseau nucléaire 19,2 GW et la réforme des prisons.",
        highlights: [
          { be1: "8 % Scannés · Fuites", be2: "100 % Rayons X IA", lbl: "Port d'Anvers en Direct" },
          { be1: "128 €/MWh · Déficit", be2: "52 €/MWh · 19,2 GW", lbl: "Électricité & Nucléaire" },
          { be1: "116 % Surpeuplé", be2: "68 % Occ. · 100 % Exécuté", lbl: "Prisons & Justice 72h" }
        ],
        tabs: [
          { id: "allmaps", label: "Tout Afficher (Port, Énergie & Prisons)", targets: ["territory-map", "energy-prisons"] },
          { id: "antwerp", label: "Cantons & Scanner Double Voie", target: "territory-map" },
          { id: "grid", label: "Carte Électrique & Prisons", target: "energy-prisons" }
        ]
      },
      nl: {
        nav: "3. Kaarten & Net",
        title: "Dubbele Haven-Scanner Antwerpen, 380 kV-Net & Gevangenissen",
        lead: "Bekijk live de België 1.0-baan (boven) tegenover de België 2.0-baan (onder) in de haven van Antwerpen, plus het kernstroomnet en gevangenissen.",
        highlights: [
          { be1: "8% Scan · Lekt Door", be2: "100% AI X-Ray · AGV", lbl: "Haven van Antwerpen" },
          { be1: "€128/MWh · Tekort", be2: "€52/MWh · 19,2 GW", lbl: "Stroomnet & Kernenergie" },
          { be1: "116% Overvol", be2: "68% Bezet · 100% Straf", lbl: "Gevangenissen & 72u-Recht" }
        ],
        tabs: [
          { id: "allmaps", label: "Alles Samen (Haven, Stroom & Cellen)", targets: ["territory-map", "energy-prisons"] },
          { id: "antwerp", label: "Kantons & Dubbele Scanner", target: "territory-map" },
          { id: "grid", label: "380 kV Stroomkaart & Gevangenissen", target: "energy-prisons" }
        ]
      }
    },
    {
      id: "economy",
      num: "4",
      en: {
        nav: "4. Economy & Debt",
        title: "Satellites, 1995–2035 Trends, Budget & €645B Debt",
        lead: "Compare Belgium 1.0's 136% debt spiral directly against Belgium 2.0's 13-year debt payoff, balanced 24.5% GDP ledger, and high-tech export boost.",
        highlights: [
          { be1: "54.8% GDP (-4.5% Def)", be2: "24.5% GDP (0.0% Def)", lbl: "National Public Budget" },
          { be1: "106% → 136% Debt", be2: "Debt-Free in Yr 13", lbl: "€645B Public Debt Curve" },
          { be1: "80% Inherit · TOB", be2: "0% Inherit · 0% TOB", lbl: "Capital & Talent Magnet" }
        ],
        tabs: [
          { id: "debt", label: "€645B Debt & Wealth Magnet", target: "debt-wealth-lab" },
          { id: "budget", label: "€610B Balanced Budget", target: "macro-budget" },
          { id: "benchmark", label: "Country Benchmark Table", target: "global-benchmark" },
          { id: "evolution", label: "1995–2035 Trends", target: "evolution-section" },
          { id: "champions", label: "Satellites & Champions", target: "champions-hub" }
        ]
      },
      fr: {
        nav: "4. Économie & Dette",
        title: "Dette de 645 Md€, Budget Équilibré, Tendances & Satellites",
        lead: "Comparez la spirale d'endettement Belgique 1.0 (136 % PIB) au désendettement total en 13 ans, au budget équilibré (24,5 % PIB) et aux pépites spatiales.",
        highlights: [
          { be1: "54,8 % PIB (-4,5 % Déf.)", be2: "24,5 % PIB (Équilibre)", lbl: "Budget Public National" },
          { be1: "106 % → 136 % Dette", be2: "0 € Dette dès l'An 13", lbl: "Trajectoire des 645 Md€" },
          { be1: "Succession 80 % · TOB", be2: "0 % Succession · 0 % TOB", lbl: "Attractivité des Capitaux" }
        ],
        tabs: [
          { id: "debt", label: "Dette 645 Md€ & Fortunes", target: "debt-wealth-lab" },
          { id: "budget", label: "Budget Équilibré 610 Md€", target: "macro-budget" },
          { id: "benchmark", label: "Tableau Comparatif Pays", target: "global-benchmark" },
          { id: "evolution", label: "Trajectoires 1995–2035", target: "evolution-section" },
          { id: "champions", label: "Satellites & Pépites", target: "champions-hub" }
        ]
      },
      nl: {
        nav: "4. Economie & Schuld",
        title: "€645 Mrd Schuld, Sluitende Begroting, Trends & Satellieten",
        lead: "Vergelijk het schuldpoor van België 1.0 (136% BBP) rechtstreeks met volledige schuldaflossing in 13 jaar, een 24,5% BBP-begroting en ruimtevaartgroei.",
        highlights: [
          { be1: "54,8% BBP (-4,5% Tek.)", be2: "24,5% BBP (Evenwicht)", lbl: "Overheidsbegroting" },
          { be1: "106% → 136% Schuld", be2: "Schuldvrij in Jaar 13", lbl: "€645 Mrd Staatsschuld" },
          { be1: "80% Erftaks · TOB", be2: "0% Erftaks · 0% TOB", lbl: "Kapitaal- & Talentmagneet" }
        ],
        tabs: [
          { id: "debt", label: "€645 Mrd Schuld & Kapitaal", target: "debt-wealth-lab" },
          { id: "budget", label: "Sluitende Begroting €610 mrd", target: "macro-budget" },
          { id: "benchmark", label: "Landenvergelijking", target: "global-benchmark" },
          { id: "evolution", label: "Trends 1995–2035", target: "evolution-section" },
          { id: "champions", label: "Satellieten & Topsectoren", target: "champions-hub" }
        ]
      }
    },
    {
      id: "reforms",
      num: "5",
      en: {
        nav: "5. All 25 Reforms",
        title: "All 25 National Reforms — Open Side-by-Side Comparison",
        lead: "All 25 domains are displayed open below—Belgium 1.0 on the left (red) vs. Belgium 2.0 on the right (green)—so you can read straight down without clicking tabs.",
        highlights: [
          { be1: "6 Govts · €43M King", be2: "1 Council of 7 · Referendum", lbl: "Politics & Monarchy" },
          { be1: "Hostage Strikes", be2: "Union Liability + 75% Service", lbl: "Labor Peace & Transport" },
          { be1: "3× EU Gold-Plating", be2: "Strict EU Minimum Only", lbl: "15% VAT & 0% Reinvested Tax" }
        ],
        tabs: [{ id: "pillars", label: "All 25 Reforms Open Side-by-Side", target: "six-pillars" }]
      },
      fr: {
        nav: "5. Les 25 Réformes",
        title: "Les 25 Réformes Nationales — Toutes Ouvertes Côte à Côte",
        lead: "Les 25 domaines sont tous affichés ouverts ci-dessous — Belgique 1.0 à gauche (rouge) face à Belgique 2.0 à droite (vert) — pour tout lire sans cliquer.",
        highlights: [
          { be1: "6 Gouv. · Roi 43 M€", be2: "1 Conseil de 7 · Référendum", lbl: "Politique & Monarchie" },
          { be1: "Grèves Otages", be2: "Syndicats Responsables + 75 %", lbl: "Paix du Travail & Trains" },
          { be1: "3× Sur-Normes UE", be2: "Minimum Légal UE Strict", lbl: "TVA 15 % & 0 % Réinvesti" }
        ],
        tabs: [{ id: "pillars", label: "Les 25 Réformes Côte à Côte", target: "six-pillars" }]
      },
      nl: {
        nav: "5. Alle 25 Hervormingen",
        title: "Alle 25 Hervormingen — Open Naast Elkaar (Zonder Klikken)",
        lead: "Alle 25 domeinen staan hieronder meteen open — België 1.0 links (rood) naast België 2.0 rechts (groen) — zodat u alles vlot onder elkaar leest.",
        highlights: [
          { be1: "6 Reg. · Kroon €43m", be2: "Raad van 7 · Referendum", lbl: "Politiek & Koningshuis" },
          { be1: "Gijzelstakingen", be2: "Aansprakelijkheid + 75% Dienst", lbl: "Arbeidsvrede & Spoor" },
          { be1: "3× EU Gold-Plating", be2: "Enkel Strikt EU-Minimum", lbl: "15% Btw & 0% Herinvestering" }
        ],
        tabs: [{ id: "pillars", label: "Alle 25 Hervormingen Open", target: "six-pillars" }]
      }
    },
    {
      id: "civic",
      num: "6",
      en: {
        nav: "6. Game & Tools",
        title: "5-Year Mandate Game, Talent Pass & Citizen Veto",
        lead: "Play the 5-year crisis simulation, test the 48h Talent Pass, sign a binding 50,000-citizen veto, and export your personal dossier.",
        highlights: [
          { be1: "541-Day Paralysis", be2: "5-Year KPI Turnaround", lbl: "Interactive Mandate Game" },
          { be1: "Months of Red Tape", be2: "48h Merit Talent Pass", lbl: "100-Point Immigration" },
          { be1: "Opaque Contracts", be2: "Live Ledger >€500 + Veto", lbl: "Direct Citizen Control" }
        ],
        tabs: [
          { id: "bothcivic", label: "Game & Civic Tools Together", targets: ["turnaround-game", "civic-tools"] },
          { id: "game", label: "5-Year Crisis Game", target: "turnaround-game" },
          { id: "tools", label: "Talent Pass & Veto", target: "civic-tools" }
        ]
      },
      fr: {
        nav: "6. Jeu & Outils",
        title: "Jeu du Mandat de 5 Ans, Talent Pass & Veto Citoyen",
        lead: "Jouez les 5 crises décisives au Conseil de 7, testez le Talent Pass 48h, signez un veto citoyen et téléchargez votre dossier.",
        highlights: [
          { be1: "541 Jours Sans Gouv.", be2: "Redressement en 5 Ans", lbl: "Jeu Interactif du Mandat" },
          { be1: "Mois de Paperasse", be2: "Talent Pass en 48h", lbl: "Immigration sur 100 Points" },
          { be1: "Marchés Opaques", be2: "Factures >500 € + Veto", lbl: "Contrôle Direct Citoyen" }
        ],
        tabs: [
          { id: "bothcivic", label: "Jeu & Outils Ensemble", targets: ["turnaround-game", "civic-tools"] },
          { id: "game", label: "Jeu du Mandat", target: "turnaround-game" },
          { id: "tools", label: "Talent Pass & Veto", target: "civic-tools" }
        ]
      },
      nl: {
        nav: "6. Spel & Tools",
        title: "5-Jarenmandaat, Talent Pass & Burgerveto",
        lead: "Speel de 5 crisisrondes in de Raad van 7, test de 48u Talent Pass, teken een burgerveto en download uw persoonlijk dossier.",
        highlights: [
          { be1: "541 Dagen Stilstand", be2: "Ommekeer in 5 Jaar", lbl: "Interactief Mandatenspel" },
          { be1: "Maanden Papierwerk", be2: "48u Talent Pass", lbl: "100-Puntenmigratie" },
          { be1: "Schimmige Deals", be2: "Open Facturen >€500 + Veto", lbl: "Directe Burgercontrole" }
        ],
        tabs: [
          { id: "bothcivic", label: "Spel & Burgertools Samen", targets: ["turnaround-game", "civic-tools"] },
          { id: "game", label: "5-Jarenmandaat", target: "turnaround-game" },
          { id: "tools", label: "Talent Pass & Veto", target: "civic-tools" }
        ]
      }
    }
  ];

  const PILLAR_ORDER = [
    "tax",
    "employer",
    "freelance",
    "costliving",
    "family",
    "unions",
    "civilservice",
    "debt",
    "wealth",
    "gov",
    "crown",
    "cartels",
    "minors",
    "prisons",
    "energy",
    "ai",
    "schools",
    "mobility",
    "housing",
    "social",
    "preventive",
    "water",
    "immigration",
    "eu",
    "defense"
  ];

  const PILLAR_CATEGORIES = {
    all: { pillars: null, en: "All 25 Side-by-Side", fr: "Les 25 Côte à Côte", nl: "Alle 25 Naast Elkaar" },
    work_life: {
      pillars: ["tax", "employer", "freelance", "costliving", "family", "unions", "civilservice"],
      en: "Work, Taxes & Bills (7)",
      fr: "Travail, Impôts & Factures (7)",
      nl: "Werk, Taks & Facturen (7)"
    },
    gov_debt: {
      pillars: ["gov", "crown", "eu", "debt", "wealth"],
      en: "Politics, Crown, EU & Debt (5)",
      fr: "Politique, Roi, UE & Dette (5)",
      nl: "Politiek, Kroon, EU & Schuld (5)"
    },
    safety: {
      pillars: ["cartels", "minors", "prisons", "defense"],
      en: "Borders, Cartels & Justice (4)",
      fr: "Frontières, Cartels & Justice (4)",
      nl: "Grenzen, Kartels & Justitie (4)"
    },
    infra_future: {
      pillars: ["energy", "ai", "schools", "mobility", "housing"],
      en: "Energy, AI, Schools & Housing (5)",
      fr: "Énergie, IA, Écoles & Logement (5)",
      nl: "Energie, AI, Scholen & Wonen (5)"
    },
    health_env: {
      pillars: ["social", "preventive", "water", "immigration"],
      en: "Health, Water & Migration (4)",
      fr: "Santé, Eau & Immigration (4)",
      nl: "Zorg, Water & Migratie (4)"
    }
  };

  const UI_EXTRA = {
    en: {
      modeChapters: "Guided View",
      modeFull: "Single Scroll",
      chooseToolLabel: "Filter view:",
      prevChapter: "Previous",
      nextChapter: "Next",
      searchPillarsPlaceholder: "Filter the 25 side-by-side cards (e.g. nuclear, crèche, notary, Antwerp)…",
      constitutionalDrawer: "Constitutional Articles",
      be1ColTag: "BELGIUM 1.0 (TODAY)",
      be2ColTag: "BELGIUM 2.0 (REINVENTED)"
    },
    fr: {
      modeChapters: "Vue Guidée",
      modeFull: "Page Unique",
      chooseToolLabel: "Affichage :",
      prevChapter: "Précédent",
      nextChapter: "Suivant",
      searchPillarsPlaceholder: "Filtrer les 25 comparatifs (ex. nucléaire, crèche, notaire, Anvers)…",
      constitutionalDrawer: "Articles Constitutionnels",
      be1ColTag: "BELGIQUE 1.0 (AUJOURD'HUI)",
      be2ColTag: "BELGIQUE 2.0 (RÉINVENTÉE)"
    },
    nl: {
      modeChapters: "Hoofdstukken",
      modeFull: "Alles Onder Elkaar",
      chooseToolLabel: "Weergave:",
      prevChapter: "Vorige",
      nextChapter: "Volgende",
      searchPillarsPlaceholder: "Filter de 25 vergelijkingen (bv. kernenergie, crèche, notaris, Antwerpen)…",
      constitutionalDrawer: "Grondwetsartikelen",
      be1ColTag: "BELGIË 1.0 (VANDAAG)",
      be2ColTag: "BELGIË 2.0 (HERUITGEVONDEN)"
    }
  };

  const ALL_SECTION_IDS = [
    "instant-compare",
    "paycheck-workbench",
    "employer-workbench",
    "cost-freelance-lab",
    "demography-plots",
    "territory-map",
    "turnaround-game",
    "energy-prisons",
    "champions-hub",
    "evolution-section",
    "global-benchmark",
    "macro-budget",
    "debt-wealth-lab",
    "six-pillars",
    "civic-tools"
  ];

  const readerState = {
    mode: "chapters",
    chapterIdx: 0, // Opens directly on ★ 1.0 vs 2.0 Master Side-by-Side Comparison!
    subTabIdx: 0,
    pillarCategory: "all",
    pillarQuery: ""
  };

  function getLang() {
    return document.documentElement.lang || "en";
  }

  function boldLeadClause(text) {
    const colonIdx = text.indexOf(":");
    if (colonIdx > 3 && colonIdx < 85) {
      return `<strong>${text.slice(0, colonIdx + 1)}</strong>${text.slice(colonIdx + 1)}`;
    }
    return text;
  }

  // Render Zero-Click Master Side-by-Side Comparison Board (#instant-compare)
  function renderInstantCompareBoard() {
    const sec = document.getElementById("instant-compare");
    if (!sec || !window.B2_INSTANT_COMPARE) return;
    const lang = getLang();
    const d = window.B2_INSTANT_COMPARE[lang] || window.B2_INSTANT_COMPARE.en;

    const groupsHtml = d.groups
      .map((g) => {
        const rowsHtml = g.rows
          .map(
            (r) => `
            <div class="ic-row">
              <div class="ic-cell-metric">
                <strong>${r.metric}</strong>
                <button type="button" class="ic-jump-link" data-jumptarget="${r.simTarget}">${d.trySimBtn}</button>
              </div>
              <div class="ic-cell-be1">
                <span class="ic-mobile-tag bad">${d.colBe1}</span>
                <span>${r.be1}</span>
              </div>
              <div class="ic-cell-be2">
                <span class="ic-mobile-tag good">${d.colBe2}</span>
                <span>${r.be2}</span>
              </div>
              <div class="ic-cell-delta">
                <span class="ic-delta-pill mono">${r.delta}</span>
              </div>
            </div>
          `
          )
          .join("");

        return `
          <div class="ic-group-card">
            <div class="ic-group-head">
              <h2>${g.title}</h2>
            </div>
            <div class="ic-col-headers" aria-hidden="true">
              <span>${d.colMetric}</span>
              <span class="bad">${d.colBe1}</span>
              <span class="good">${d.colBe2}</span>
              <span>${d.colDelta}</span>
            </div>
            <div class="ic-rows-list">
              ${rowsHtml}
            </div>
          </div>
        `;
      })
      .join("");

    sec.innerHTML = `<div class="ic-board-stack">${groupsHtml}</div>`;

    sec.querySelectorAll(".ic-jump-link").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.jumptarget;
        jumpToSectionTarget(target);
      });
    });
  }

  function jumpToSectionTarget(targetId) {
    for (let cIdx = 1; cIdx < CHAPTERS.length; cIdx += 1) {
      const tabs = CHAPTERS[cIdx].en.tabs;
      // Prefer single-tool sub-tab if one matches directly
      for (let sIdx = 0; sIdx < tabs.length; sIdx += 1) {
        if (tabs[sIdx].target === targetId) {
          readerState.chapterIdx = cIdx;
          readerState.subTabIdx = sIdx;
          renderChapterChrome();
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
      }
      for (let sIdx = 0; sIdx < tabs.length; sIdx += 1) {
        if (tabs[sIdx].targets && tabs[sIdx].targets.includes(targetId)) {
          readerState.chapterIdx = cIdx;
          readerState.subTabIdx = sIdx;
          renderChapterChrome();
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
      }
    }
  }

  // Render All 25 Reforms as an Open Side-by-Side 1.0 vs 2.0 Feed (Zero Sidebar Clicks!)
  function renderOpenReformsFeed() {
    const feed = document.getElementById("all-reforms-open-feed");
    if (!feed || !window.B2_DATA || !window.B2_DATA.pillars) return;
    const lang = getLang();
    const ux = UI_EXTRA[lang] || UI_EXTRA.en;
    const cat = PILLAR_CATEGORIES[readerState.pillarCategory] || PILLAR_CATEGORIES.all;
    const q = readerState.pillarQuery.trim().toLowerCase();

    const keys = PILLAR_ORDER.filter((k) => {
      if (!window.B2_DATA.pillars[k]) return false;
      if (cat.pillars && !cat.pillars.includes(k)) return false;
      if (!q) return true;
      const p = window.B2_DATA.pillars[k][lang] || window.B2_DATA.pillars[k].en;
      const hay = [p.title, p.inspiration, ...(p.oldList || []), ...(p.newList || [])].join(" ").toLowerCase();
      return hay.includes(q);
    });

    feed.innerHTML = keys
      .map((k, idx) => {
        const p = window.B2_DATA.pillars[k][lang] || window.B2_DATA.pillars[k].en;
        const articlesHtml = (p.articles || [])
          .map(
            (a) => `
            <div class="article-item">
              <h4>${a.head}</h4>
              <p>${a.body}</p>
            </div>
          `
          )
          .join("");

        return `
          <article class="open-reform-card">
            <div class="pillar-detail-head">
              <h3><span class="mono" style="color:var(--ink-muted);font-size:1rem;margin-right:0.35rem;">#${idx + 1}</span> ${p.title}</h3>
              <span class="inspiration-pill">${p.inspiration}</span>
            </div>
            <div class="before-after-split">
              <div class="ba-box old-be">
                <h4>${ux.be1ColTag}</h4>
                <ul>${p.oldList.map((item) => `<li>${boldLeadClause(item)}</li>`).join("")}</ul>
              </div>
              <div class="ba-box new-be">
                <h4>${ux.be2ColTag}</h4>
                <ul>${p.newList.map((item) => `<li>${boldLeadClause(item)}</li>`).join("")}</ul>
              </div>
            </div>
            <details class="articles-drawer">
              <summary class="articles-drawer-summary">${ux.constitutionalDrawer} (${(p.articles || []).length})</summary>
              <div class="articles-list">${articlesHtml}</div>
            </details>
          </article>
        `;
      })
      .join("");
  }

  function renderPillarCategoryFilter() {
    const lang = getLang();
    const ux = UI_EXTRA[lang] || UI_EXTRA.en;
    const bar = document.getElementById("pillar-filter-bar");
    if (!bar) return;

    const pillsHtml = Object.keys(PILLAR_CATEGORIES)
      .map((catKey) => {
        const cat = PILLAR_CATEGORIES[catKey];
        const active = catKey === readerState.pillarCategory ? "active" : "";
        return `<button type="button" class="cat-filter-pill ${active}" data-pcat="${catKey}">${cat[lang] || cat.en}</button>`;
      })
      .join("");

    bar.innerHTML = `
      <div class="cat-pills-wrap" role="group" aria-label="Filter reforms by theme">
        ${pillsHtml}
      </div>
      <div class="pillar-search-wrap">
        <input
          type="search"
          id="pillar-search-input"
          class="pillar-search-input"
          placeholder="${ux.searchPillarsPlaceholder}"
          value="${readerState.pillarQuery.replace(/"/g, "&quot;")}"
          aria-label="${ux.searchPillarsPlaceholder}"
        />
      </div>
    `;

    bar.querySelectorAll(".cat-filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        readerState.pillarCategory = btn.dataset.pcat;
        renderPillarCategoryFilter();
        renderOpenReformsFeed();
      });
    });

    const input = document.getElementById("pillar-search-input");
    if (input) {
      input.addEventListener("input", (ev) => {
        readerState.pillarQuery = ev.target.value || "";
        renderOpenReformsFeed();
      });
    }

    renderOpenReformsFeed();
  }

  function renderChapterChrome() {
    const lang = getLang();
    const ux = UI_EXTRA[lang] || UI_EXTRA.en;
    const isChapters = readerState.mode === "chapters";

    document.body.classList.toggle("guided-chapters-mode", isChapters);

    const modeChaptersBtn = document.getElementById("mode-chapters-btn");
    const modeFullBtn = document.getElementById("mode-full-btn");
    if (modeChaptersBtn && modeFullBtn) {
      modeChaptersBtn.textContent = ux.modeChapters;
      modeFullBtn.textContent = ux.modeFull;
      modeChaptersBtn.classList.toggle("active", isChapters);
      modeFullBtn.classList.toggle("active", !isChapters);
    }

    const navEl = document.getElementById("chapter-nav");
    if (navEl) {
      navEl.innerHTML = CHAPTERS.map((ch, idx) => {
        const loc = ch[lang] || ch.en;
        const active = isChapters && idx === readerState.chapterIdx ? "active" : "";
        return `<button type="button" class="chapter-tab-btn ${active}" data-chidx="${idx}">${loc.nav}</button>`;
      }).join("");

      navEl.querySelectorAll(".chapter-tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          readerState.mode = "chapters";
          readerState.chapterIdx = Number(btn.dataset.chidx);
          readerState.subTabIdx = 0;
          renderChapterChrome();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });
    }

    const stageBar = document.getElementById("chapter-stage-bar");
    const pagerBar = document.getElementById("chapter-pager");

    if (!isChapters) {
      if (stageBar) stageBar.hidden = true;
      if (pagerBar) pagerBar.hidden = true;
      ALL_SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.hidden = false;
      });
      return;
    }

    const curChapter = CHAPTERS[readerState.chapterIdx] || CHAPTERS[0];
    const loc = curChapter[lang] || curChapter.en;
    const tabs = loc.tabs;
    if (readerState.subTabIdx >= tabs.length) readerState.subTabIdx = 0;
    const activeSub = tabs[readerState.subTabIdx];
    const visibleTargets = activeSub.targets || [activeSub.target];

    if (stageBar) {
      stageBar.hidden = false;
      const highlightsHtml = loc.highlights
        .map(
          (h) => `
          <div class="ch-highlight-card">
            <span class="ch-hl-label">${h.lbl}</span>
            <div class="ch-hl-vs-row mono">
              <span class="hl-be1">${h.be1}</span>
              <span class="hl-arrow">→</span>
              <span class="hl-be2">${h.be2}</span>
            </div>
          </div>
        `
        )
        .join("");

      const subTabsHtml =
        tabs.length > 1
          ? `
          <div class="ch-subtabs-row">
            <span class="ch-subtabs-label">${ux.chooseToolLabel}</span>
            <div class="ch-subtabs-pills" role="tablist">
              ${tabs
                .map((st, sIdx) => {
                  const act = sIdx === readerState.subTabIdx ? "active" : "";
                  return `<button type="button" role="tab" aria-selected="${sIdx === readerState.subTabIdx}" class="ch-subtab-btn ${act}" data-subidx="${sIdx}">${st.label}</button>`;
                })
                .join("")}
            </div>
          </div>
        `
          : "";

      const showBannerHeader = !visibleTargets.includes("paycheck-workbench") || visibleTargets.length > 1;

      stageBar.innerHTML = `
        ${
          showBannerHeader
            ? `<div class="ch-banner-head">
                <h1 class="ch-banner-title">${loc.title}</h1>
                <p class="ch-banner-lead">${loc.lead}</p>
              </div>`
            : ""
        }
        <div class="ch-highlights-grid">
          ${highlightsHtml}
        </div>
        ${subTabsHtml}
      `;

      stageBar.querySelectorAll(".ch-subtab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          readerState.subTabIdx = Number(btn.dataset.subidx);
          renderChapterChrome();
        });
      });
    }

    ALL_SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.hidden = !visibleTargets.includes(id);
      }
    });

    if (pagerBar) {
      pagerBar.hidden = false;
      const prevCh = readerState.chapterIdx > 0 ? CHAPTERS[readerState.chapterIdx - 1] : null;
      const nextCh = readerState.chapterIdx < CHAPTERS.length - 1 ? CHAPTERS[readerState.chapterIdx + 1] : null;

      const prevBtnHtml = prevCh
        ? `<button type="button" class="pager-btn secondary" id="pager-prev-btn">← ${ux.prevChapter}: ${(prevCh[lang] || prevCh.en).nav}</button>`
        : `<span></span>`;
      const nextBtnHtml = nextCh
        ? `<button type="button" class="pager-btn primary" id="pager-next-ch-btn">${ux.nextChapter}: ${(nextCh[lang] || nextCh.en).nav} →</button>`
        : `<button type="button" class="pager-btn secondary" id="pager-restart-ch-btn">↺ ${(CHAPTERS[0][lang] || CHAPTERS[0].en).nav}</button>`;

      pagerBar.innerHTML = `
        ${prevBtnHtml}
        <span class="pager-step-indicator mono">${readerState.chapterIdx + 1} / ${CHAPTERS.length}</span>
        ${nextBtnHtml}
      `;

      const prevBtn = document.getElementById("pager-prev-btn");
      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          readerState.chapterIdx -= 1;
          readerState.subTabIdx = 0;
          renderChapterChrome();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }
      const nextChBtn = document.getElementById("pager-next-ch-btn");
      if (nextChBtn) {
        nextChBtn.addEventListener("click", () => {
          readerState.chapterIdx += 1;
          readerState.subTabIdx = 0;
          renderChapterChrome();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }
      const restartBtn = document.getElementById("pager-restart-ch-btn");
      if (restartBtn) {
        restartBtn.addEventListener("click", () => {
          readerState.chapterIdx = 0;
          readerState.subTabIdx = 0;
          renderChapterChrome();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }
    }
  }

  function routeFromHash() {
    const hash = (window.location.hash || "").replace(/^#/, "");
    if (!hash || hash === "top") return false;
    for (let cIdx = 0; cIdx < CHAPTERS.length; cIdx += 1) {
      const tabs = CHAPTERS[cIdx].en.tabs;
      for (let sIdx = 0; sIdx < tabs.length; sIdx += 1) {
        if (tabs[sIdx].target === hash) {
          readerState.chapterIdx = cIdx;
          readerState.subTabIdx = sIdx;
          return true;
        }
      }
    }
    return false;
  }

  function initChaptersUI() {
    const matchedHash = routeFromHash();

    const htmlObs = new MutationObserver(() => {
      renderInstantCompareBoard();
      renderPillarCategoryFilter();
      renderChapterChrome();
    });
    htmlObs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

    const brandLink = document.querySelector(".brand-mark");
    if (brandLink) {
      brandLink.addEventListener("click", (ev) => {
        if (readerState.mode === "chapters") {
          ev.preventDefault();
          readerState.chapterIdx = 0;
          readerState.subTabIdx = 0;
          renderChapterChrome();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }

    const modeChaptersBtn = document.getElementById("mode-chapters-btn");
    const modeFullBtn = document.getElementById("mode-full-btn");
    if (modeChaptersBtn && modeFullBtn) {
      modeChaptersBtn.addEventListener("click", () => {
        readerState.mode = "chapters";
        renderChapterChrome();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      modeFullBtn.addEventListener("click", () => {
        readerState.mode = "full";
        renderChapterChrome();
      });
    }

    window.addEventListener("hashchange", () => {
      if (routeFromHash()) {
        renderChapterChrome();
        if (readerState.mode === "chapters") {
          requestAnimationFrame(() => window.scrollTo(0, 0));
        }
      }
    });

    renderInstantCompareBoard();
    renderPillarCategoryFilter();
    renderChapterChrome();
    if (matchedHash && readerState.mode === "chapters") {
      requestAnimationFrame(() => window.scrollTo(0, 0));
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initChaptersUI);
  } else {
    initChaptersUI();
  }
})();
