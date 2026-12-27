// 6-Chapter Guided Reader, Sub-Tab Switcher, 25-Domain Category Filter & Calm Progressive Disclosure
(() => {
  "use strict";

  const CHAPTERS = [
    {
      id: "money",
      num: "1",
      en: {
        nav: "1. Your Money & Work",
        title: "Your Money, Hiring & Daily Cost of Living",
        lead: "Test how abolishing hidden employer taxes, opening personal B2-Vaults, and breaking supermarket/telecom cartels transform everyday life.",
        highlights: [
          { val: "52.6% → 21.3%", lbl: "Total deduction (12% in YOUR B2-Vault)" },
          { val: "13.92× → 12×", lbl: "Simple hiring · 3-mo max severance" },
          { val: "-18% & €0 Acct.", lbl: "Cheaper groceries + 1-click freelancing" }
        ],
        tabs: [
          { id: "paycheck", label: "Employee Paycheck & B2-Vault", target: "paycheck-workbench" },
          { id: "employer", label: "Employer Hiring & Severance", target: "employer-workbench" },
          { id: "costliving", label: "Household Bills & Freelancers", target: "cost-freelance-lab" }
        ]
      },
      fr: {
        nav: "1. Argent & Travail",
        title: "Votre Argent, Embauche & Coût de la Vie",
        lead: "Testez comment la suppression de l'ONSS caché, le coffre personnel B2-Vault et la fin des oligopoles changent votre quotidien.",
        highlights: [
          { val: "52,6 % → 21,3 %", lbl: "Prélèvement total (dont 12 % dans VOTRE coffre)" },
          { val: "13,92× → 12×", lbl: "Embauche simple · préavis plafonné à 3 mois" },
          { val: "-18 % & 0 € Comptable", lbl: "Courses moins chères + compte indépendant auto" }
        ],
        tabs: [
          { id: "paycheck", label: "Salaire Net & Coffre B2-Vault", target: "paycheck-workbench" },
          { id: "employer", label: "Coût Employeur & Licenciement", target: "employer-workbench" },
          { id: "costliving", label: "Factures du Quotidien & Indépendants", target: "cost-freelance-lab" }
        ]
      },
      nl: {
        nav: "1. Geld & Werk",
        title: "Uw Geld, Aanwerven & Dagelijkse Facturen",
        lead: "Bereken hoe 0% verborgen werkgevers-RSZ, uw persoonlijke B2-Vault en lagere winkel- en telecomfacturen uw koopkracht verhogen.",
        highlights: [
          { val: "52,6% → 21,3%", lbl: "Totale inhouding (waarvan 12% in UW B2-Vault)" },
          { val: "13,92× → 12×", lbl: "Eenvoudig aanwerven · max. 3 mnd opzeg" },
          { val: "-18% & €0 Boekhouder", lbl: "Goedkopere winkelkar + 1-klik zelfstandige" }
        ],
        tabs: [
          { id: "paycheck", label: "Nettoloon & B2-Vault", target: "paycheck-workbench" },
          { id: "employer", label: "Werkgeverskost & Ontslag", target: "employer-workbench" },
          { id: "costliving", label: "Gezinsfacturen & Zelfstandigen", target: "cost-freelance-lab" }
        ]
      }
    },
    {
      id: "demography",
      num: "2",
      en: {
        nav: "2. 11.8M: Who Pays?",
        title: "11.82 Million Citizens: Who Works, Who Pays & Who Carries Whom",
        lead: "Out of 11.82M residents, only 3.19M (27%) work in the unsubsidized private sector—carrying 5.69M tax-funded adults and 34,500 politicians.",
        highlights: [
          { val: "3.19M → 4.86M", lbl: "Unsubsidized private-sector producers" },
          { val: "1.78 → 0.55", lbl: "Tax-funded adults carried per 1 worker" },
          { val: "34,500 → 2,210", lbl: "Paid politicians, mandates & cabinetards (-94%)" }
        ],
        tabs: [
          { id: "pop", label: "100 Citizens & Full Breakdown", target: "demography-plots", submode: "pop" },
          { id: "wagon", label: "Fiscal Wagon & 34,500 Politicians", target: "demography-plots", submode: "wagon" },
          { id: "allplots", label: "Show All 4 Plots Together", target: "demography-plots", submode: "all" }
        ]
      },
      fr: {
        nav: "2. 11,8M : Qui Paie ?",
        title: "11,82 Millions d'Habitants : Qui Travaille & Qui Porte Qui ?",
        lead: "Sur 11,82 M d'habitants, seuls 3,19 M (27 %) travaillent dans le privé non subventionné — et portent 5,69 M d'adultes financés par l'impôt et 34 500 politiciens.",
        highlights: [
          { val: "3,19 M → 4,86 M", lbl: "Producteurs du secteur privé marchand" },
          { val: "1,78 → 0,55", lbl: "Adultes financés par l'État par travailleur privé" },
          { val: "34 500 → 2 210", lbl: "Politiciens, mandataires & cabinetards (-94 %)" }
        ],
        tabs: [
          { id: "pop", label: "100 Citoyens & Répartition Complète", target: "demography-plots", submode: "pop" },
          { id: "wagon", label: "Wagon Fiscal & 34 500 Politiciens", target: "demography-plots", submode: "wagon" },
          { id: "allplots", label: "Voir les 4 Graphiques Ensemble", target: "demography-plots", submode: "all" }
        ]
      },
      nl: {
        nav: "2. 11,8M: Wie Betaalt?",
        title: "11,82 Miljoen Inwoners: Wie Werkt & Wie Draagt Wie?",
        lead: "Van de 11,82 mln inwoners werkt slechts 3,19 mln (27%) in de niet-gesubsidieerde privésector — zij dragen 5,69 mln belastinggefinancierde volwassenen en 34.500 politici.",
        highlights: [
          { val: "3,19 mln → 4,86 mln", lbl: "Niet-gesubsidieerde privé-werkenden" },
          { val: "1,78 → 0,55", lbl: "Belastinggefinancierde volwassenen per werkende" },
          { val: "34.500 → 2.210", lbl: "Betaalde politici, postjes & kabinetters (-94%)" }
        ],
        tabs: [
          { id: "pop", label: "100 Burgers & Bevolkingsverdeling", target: "demography-plots", submode: "pop" },
          { id: "wagon", label: "Fiscale Kar & 34.500 Politici", target: "demography-plots", submode: "wagon" },
          { id: "allplots", label: "Toon Alle 4 Grafieken Samen", target: "demography-plots", submode: "all" }
        ]
      }
    },
    {
      id: "maps",
      num: "3",
      en: {
        nav: "3. Maps, Port & Grid",
        title: "Territory, Fortress Antwerp, Nuclear Grid & Prisons",
        lead: "Explore the 11 autonomous Cantons, the unmanned Port of Antwerp X-ray gate, the 19.2 GW nuclear/hydro power map, and 100% sentence execution.",
        highlights: [
          { val: "100% AGV + X-Ray", lbl: "Zero human container access in Antwerp" },
          { val: "19.2 GW · €52/MWh", lbl: "Sovereign nuclear + SMR + Coo hydro grid" },
          { val: "116% → 68% Cells", lbl: "Prison occupancy with 100% sentences served" }
        ],
        tabs: [
          { id: "antwerp", label: "Canton Map & Antwerp Port Scanner", target: "territory-map" },
          { id: "grid", label: "380 kV Power Map & Nuclear Mix", target: "energy-prisons", submode: "energy" },
          { id: "prisons", label: "Ending Full Prisons Lab", target: "energy-prisons", submode: "prisons" }
        ]
      },
      fr: {
        nav: "3. Cartes, Port & Réseau",
        title: "Territoire, Port d'Anvers, Réseau Électrique & Prisons",
        lead: "Explorez la carte des 11 Cantons, le scanner X-Ray automatisé d'Anvers, la carte électrique 380 kV (19,2 GW) et la fin de la surpopulation carcérale.",
        highlights: [
          { val: "100 % AGV + Rayons X", lbl: "Terminaux sans accès humain au port d'Anvers" },
          { val: "19,2 GW · 52 €/MWh", lbl: "Parc nucléaire + SMR + pompage Coo" },
          { val: "116 % → 68 % Cellules", lbl: "Occupation carcérale avec 100 % des peines exécutées" }
        ],
        tabs: [
          { id: "antwerp", label: "Carte des Cantons & Scanner d'Anvers", target: "territory-map" },
          { id: "grid", label: "Carte Électrique 380 kV & Nucléaire", target: "energy-prisons", submode: "energy" },
          { id: "prisons", label: "Simulateur Prisons & Peines Exécutées", target: "energy-prisons", submode: "prisons" }
        ]
      },
      nl: {
        nav: "3. Kaarten, Haven & Net",
        title: "Kantonkaart, Fort Antwerpen, Stroomnet & Gevangenissen",
        lead: "Verken de 11 autonome Kantons, de onbemande röntgenscanner in Antwerpen, de 380 kV-stroomkaart (19,2 GW) en 100% strafuitvoering.",
        highlights: [
          { val: "100% AGV + X-Ray", lbl: "Onbemande containerkaaien in Antwerpen" },
          { val: "19,2 GW · €52/MWh", lbl: "Kernstroom + SMR + pompcentrale Coo" },
          { val: "116% → 68% Cellen", lbl: "Gevangenisbezetting met 100% strafuitvoering" }
        ],
        tabs: [
          { id: "antwerp", label: "Kantonkaart & Haven-Scanner", target: "territory-map" },
          { id: "grid", label: "380 kV Stroomkaart & Kernenergie", target: "energy-prisons", submode: "energy" },
          { id: "prisons", label: "Einde Volle Gevangenissen", target: "energy-prisons", submode: "prisons" }
        ]
      }
    },
    {
      id: "economy",
      num: "4",
      en: {
        nav: "4. Economy & Debt",
        title: "Satellites, Country Trends, Balanced Budget & €645B Debt Plan",
        lead: "See how Belgium 2.0 backs its space/chip champions, closes its macro budget at 24.5% of GDP, and pays off €645B of public debt in ~13 years.",
        highlights: [
          { val: "54.8% → 24.5% GDP", lbl: "Balanced public budget (0.0% deficit)" },
          { val: "€645B → €0 (Yr 13)", lbl: "Debt paid off → Sovereign Wealth Fund" },
          { val: "0% Inheritance & TOB", lbl: "Brings founders & global capital back" }
        ],
        tabs: [
          { id: "champions", label: "Satellites, imec & Champions", target: "champions-hub" },
          { id: "evolution", label: "1995–2035 Country Trends", target: "evolution-section" },
          { id: "benchmark", label: "Global Peer Benchmark", target: "global-benchmark" },
          { id: "budget", label: "€610B Balanced GDP Ledger", target: "macro-budget" },
          { id: "debt", label: "Pay Off €645B Debt & Attract Wealth", target: "debt-wealth-lab" }
        ]
      },
      fr: {
        nav: "4. Économie & Dette",
        title: "Satellites, Trajectoires 1995–2035, Budget & Dette de 645 Md€",
        lead: "Découvrez comment la Belgique 2.0 propulse ses pépites spatiales/puces, équilibre le budget à 24,5 % du PIB et rembourse 645 Md€ de dette en ~13 ans.",
        highlights: [
          { val: "54,8 % → 24,5 % PIB", lbl: "Budget à l'équilibre (0 % de déficit)" },
          { val: "645 Md€ → 0 € (An 13)", lbl: "Dette éteinte → Fonds Souverain" },
          { val: "0 % Succession & TOB", lbl: "Rapatrie entrepreneurs et capitaux" }
        ],
        tabs: [
          { id: "champions", label: "Satellites, imec & Pépites", target: "champions-hub" },
          { id: "evolution", label: "Évolution 1995–2035 (8 Métriques)", target: "evolution-section" },
          { id: "benchmark", label: "Comparatif Pays Modèles", target: "global-benchmark" },
          { id: "budget", label: "Budget Équilibré (610 Md€)", target: "macro-budget" },
          { id: "debt", label: "Rembourser les 645 Md€ & Attirer les Capitaux", target: "debt-wealth-lab" }
        ]
      },
      nl: {
        nav: "4. Economie & Schuld",
        title: "Satellieten, Landentrends, Begroting & €645 Mrd Schuldafbouw",
        lead: "Zie hoe België 2.0 zijn ruimtevaart- en chiptoppers versnelt, de begroting sluit op 24,5% bbp en €645 mrd staatsschuld aflost in ~13 jaar.",
        highlights: [
          { val: "54,8% → 24,5% BBP", lbl: "Sluitende begroting (0,0% tekort)" },
          { val: "€645 mrd → €0 (Jr 13)", lbl: "Schuldvrij → Staatsinvesteringsfonds" },
          { val: "0% Erfbelasting & TOB", lbl: "Haalt ondernemers en kapitaal terug" }
        ],
        tabs: [
          { id: "champions", label: "Satellieten, imec & Topsectoren", target: "champions-hub" },
          { id: "evolution", label: "Landentrends 1995–2035", target: "evolution-section" },
          { id: "benchmark", label: "Internationale Vergelijking", target: "global-benchmark" },
          { id: "budget", label: "Sluitende Begroting (€610 mrd)", target: "macro-budget" },
          { id: "debt", label: "€645 Mrd Aflossen & Kapitaalmagneet", target: "debt-wealth-lab" }
        ]
      }
    },
    {
      id: "reforms",
      num: "5",
      en: {
        nav: "5. All 25 Reforms",
        title: "Encyclopedia of All 25 National Reforms",
        lead: "Filter by theme or search any topic—each card contrasts Belgium 1.0's failure against Belgium 2.0's clear rule in plain language.",
        highlights: [
          { val: "1 Council of 7", lbl: "Replaces 6 governments & ~55 ministers" },
          { val: "75% Min. Service", lbl: "Unions gain legal liability; hostage strikes end" },
          { val: "Zero Gold-Plating", lbl: "15% VAT & 0% reinvested tax inside EU treaties" }
        ],
        tabs: [{ id: "pillars", label: "All 25 Domain Cards", target: "six-pillars" }]
      },
      fr: {
        nav: "5. Les 25 Réformes",
        title: "Encyclopédie Claire des 25 Réformes Nationales",
        lead: "Filtrez par thème ou recherchez un sujet : chaque fiche oppose le blocage actuel à la solution opérationnelle Belgique 2.0 sans jargon.",
        highlights: [
          { val: "1 Conseil de 7", lbl: "Remplace 6 gouvernements et ~55 ministres" },
          { val: "Service Minimum 75 %", lbl: "Personnalité juridique des syndicats" },
          { val: "Zéro Surtransposition", lbl: "TVA 15 % & 0 % réinvesti 100 % légaux dans l'UE" }
        ],
        tabs: [{ id: "pillars", label: "Les 25 Fiches Réformes", target: "six-pillars" }]
      },
      nl: {
        nav: "5. Alle 25 Hervormingen",
        title: "Overzichtelijk Naslagwerk van Alle 25 Hervormingen",
        lead: "Filter per thema of zoek een onderwerp: elke kaart zet het falen van België 1.0 helder naast de oplossing van België 2.0.",
        highlights: [
          { val: "1 Raad van 7", lbl: "Vervangt 6 regeringen en ~55 ministers" },
          { val: "75% Minimale Dienst", lbl: "Rechtspersoonlijkheid voor vakbonden" },
          { val: "Zero Gold-Plating", lbl: "15% btw & 0% herinvesteringstaks binnen EU-recht" }
        ],
        tabs: [{ id: "pillars", label: "Alle 25 Hervormingsfiches", target: "six-pillars" }]
      }
    },
    {
      id: "civic",
      num: "6",
      en: {
        nav: "6. Game & Civic Lab",
        title: "Play the 5-Year Turnaround & Test Citizen Tools",
        lead: "Step into the Council of 7 across 5 real crises, test the 48-hour Talent Pass, veto wasteful state invoices, and export your personal dossier.",
        highlights: [
          { val: "5 Crisis Rounds", lbl: "Interactive Executive Council simulation" },
          { val: "48h Talent Pass", lbl: "100-point merit grid + 5-yr contribution rule" },
          { val: "50,000 Signatures", lbl: "Binding citizen veto + Open Treasury >€500" }
        ],
        tabs: [
          { id: "game", label: "5-Year Mandate Crisis Game", target: "turnaround-game" },
          { id: "tools", label: "Talent Pass, Treasury Veto & Export", target: "civic-tools" }
        ]
      },
      fr: {
        nav: "6. Jeu & Outils Citoyens",
        title: "Jouez le Mandat de 5 Ans & Testez les Outils Citoyens",
        lead: "Prenez place au Conseil de 7 face à 5 crises réelles, testez le Talent Pass 48h, bloquez une dépense abusive par référendum et exportez votre dossier.",
        highlights: [
          { val: "5 Crises Décisives", lbl: "Jeu interactif du Conseil Exécutif de 7" },
          { val: "Talent Pass 48h", lbl: "Grille 100 points + 5 ans de cotisation requis" },
          { val: "50 000 Signatures", lbl: "Veto citoyen contraignant + Trésor ouvert >500 €" }
        ],
        tabs: [
          { id: "game", label: "Jeu du Mandat : Redresser le Pays", target: "turnaround-game" },
          { id: "tools", label: "Immigration à Points, Veto & Export", target: "civic-tools" }
        ]
      },
      nl: {
        nav: "6. Spel & Burgerlab",
        title: "Speel het 5-Jarenmandaat & Test de Burgerinstrumenten",
        lead: "Neem plaats in de Raad van 7 tijdens 5 crisissen, test de 48u Talent Pass, gebruik het burgerveto en download uw persoonlijk dossier.",
        highlights: [
          { val: "5 Crisisrondes", lbl: "Interactieve simulatie in de Raad van 7" },
          { val: "48u Talent Pass", lbl: "100-puntenrooster + 5 jaar bijdrageplicht" },
          { val: "50.000 Handtekeningen", lbl: "Bindend burgerveto + Open Schatkist >€500" }
        ],
        tabs: [
          { id: "game", label: "5-Jarenmandaat: Red België", target: "turnaround-game" },
          { id: "tools", label: "Puntenmigratie, Burgerveto & Export", target: "civic-tools" }
        ]
      }
    }
  ];

  // Thematic Categories for the 25 Domains in Chapter 5
  const PILLAR_CATEGORIES = {
    all: {
      pillars: null,
      en: "All (25)",
      fr: "Tout (25)",
      nl: "Alles (25)"
    },
    work_life: {
      pillars: ["tax", "employer", "freelance", "costliving", "family", "unions", "civilservice"],
      en: "Work, Taxes & Daily Bills (7)",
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
      modeChapters: "6 Chapters",
      modeFull: "Full Page",
      chooseToolLabel: "Select a tool in this chapter:",
      prevChapter: "Previous",
      nextChapter: "Next Chapter",
      nextSubTab: "Next Tool in Chapter",
      searchPillarsPlaceholder: "Filter 25 reforms (e.g. nuclear, crèche, notary, Antwerp)…",
      constitutionalDrawer: "Read Constitutional Articles"
    },
    fr: {
      modeChapters: "6 Chapitres",
      modeFull: "Page Complète",
      chooseToolLabel: "Choisissez une vue dans ce chapitre :",
      prevChapter: "Précédent",
      nextChapter: "Chapitre Suivant",
      nextSubTab: "Outil Suivant du Chapitre",
      searchPillarsPlaceholder: "Rechercher parmi les 25 réformes (ex. nucléaire, crèche, notaire, Anvers)…",
      constitutionalDrawer: "Lire les Articles Constitutionnels"
    },
    nl: {
      modeChapters: "6 Hoofdstukken",
      modeFull: "Volledige Pagina",
      chooseToolLabel: "Kies een onderdeel in dit hoofdstuk:",
      prevChapter: "Vorige",
      nextChapter: "Volgend Hoofdstuk",
      nextSubTab: "Volgende Tool in Hoofdstuk",
      searchPillarsPlaceholder: "Zoek in alle 25 hervormingen (bv. kernenergie, crèche, notaris, Antwerpen)…",
      constitutionalDrawer: "Lees de Grondwetsartikelen"
    }
  };

  const ALL_SECTION_IDS = [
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
    mode: "chapters", // "chapters" | "full"
    chapterIdx: 0,
    subTabIdx: 0,
    pillarCategory: "all",
    pillarQuery: ""
  };

  function getLang() {
    return document.documentElement.lang || "en";
  }

  function applySubmodeVisibility(submode) {
    // 1. Demography submodes ("pop" | "wagon" | "all")
    const demoGrids = document.querySelectorAll("#demography-plots .demo-plots-grid");
    if (demoGrids.length === 2) {
      if (readerState.mode === "full" || !submode || submode === "all") {
        demoGrids[0].hidden = false;
        demoGrids[1].hidden = false;
      } else if (submode === "pop") {
        demoGrids[0].hidden = false;
        demoGrids[1].hidden = true;
      } else if (submode === "wagon") {
        demoGrids[0].hidden = true;
        demoGrids[1].hidden = false;
      }
    }

    // 2. Energy vs. Prisons submodes inside #energy-prisons
    const epCards = document.querySelectorAll("#energy-prisons > .ep-lab-grid > .lab-card");
    const epGridWrap = document.querySelector("#energy-prisons > .ep-lab-grid");
    const powerMap = document.querySelector("#energy-prisons > .grid-map-panel");
    if (epCards.length === 2 && powerMap && epGridWrap) {
      if (readerState.mode === "full" || !submode) {
        epCards[0].hidden = false;
        epCards[1].hidden = false;
        powerMap.hidden = false;
        epGridWrap.classList.remove("single-card-focus");
      } else if (submode === "energy") {
        epCards[0].hidden = false;
        epCards[1].hidden = true;
        powerMap.hidden = false;
        epGridWrap.classList.add("single-card-focus");
      } else if (submode === "prisons") {
        epCards[0].hidden = true;
        epCards[1].hidden = false;
        powerMap.hidden = true;
        epGridWrap.classList.add("single-card-focus");
      }
    }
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
        applyPillarFiltering(true);
        renderPillarCategoryFilter();
      });
    });

    const input = document.getElementById("pillar-search-input");
    if (input) {
      input.addEventListener("input", (ev) => {
        readerState.pillarQuery = ev.target.value || "";
        applyPillarFiltering(false);
      });
    }

    applyPillarFiltering(false);
  }

  function applyPillarFiltering(autoSelectFirst) {
    const lang = getLang();
    const cat = PILLAR_CATEGORIES[readerState.pillarCategory] || PILLAR_CATEGORIES.all;
    const q = readerState.pillarQuery.trim().toLowerCase();
    const buttons = Array.from(document.querySelectorAll(".pillar-tab-btn"));

    let firstVisibleBtn = null;
    let activeStillVisible = false;

    buttons.forEach((btn) => {
      const key = btn.dataset.pillar;
      const inCat = !cat.pillars || cat.pillars.includes(key);
      let matchesQuery = true;
      if (q) {
        const pData =
          window.B2_DATA && window.B2_DATA.pillars && window.B2_DATA.pillars[key]
            ? window.B2_DATA.pillars[key][lang] || window.B2_DATA.pillars[key].en
            : null;
        const haystack = [
          btn.textContent,
          pData ? pData.title : "",
          pData ? (pData.newList || []).join(" ") : "",
          pData ? (pData.oldList || []).join(" ") : ""
        ]
          .join(" ")
          .toLowerCase();
        matchesQuery = haystack.includes(q);
      }

      const show = inCat && matchesQuery;
      btn.hidden = !show;
      if (show && !firstVisibleBtn) firstVisibleBtn = btn;
      if (show && btn.classList.contains("active")) activeStillVisible = true;
    });

    if ((autoSelectFirst || !activeStillVisible) && firstVisibleBtn) {
      firstVisibleBtn.click();
    }
  }

  // Enhance #pillar-detail-container readability: bold lead phrases & collapsible Constitutional Articles
  function enhancePillarDetailReadability() {
    const container = document.getElementById("pillar-detail-container");
    if (!container || container.dataset.enhanced === "1") return;

    const lang = getLang();
    const ux = UI_EXTRA[lang] || UI_EXTRA.en;

    // 1. Bold the lead clause before ':' in list items so 3-bullet cards scan in 4 seconds
    container.querySelectorAll(".ba-box li").forEach((li) => {
      const raw = li.textContent || "";
      const colonIdx = raw.indexOf(":");
      if (colonIdx > 3 && colonIdx < 82 && !li.querySelector("strong")) {
        const head = raw.slice(0, colonIdx + 1);
        const rest = raw.slice(colonIdx + 1);
        li.textContent = "";
        const strong = document.createElement("strong");
        strong.textContent = head;
        li.appendChild(strong);
        li.appendChild(document.createTextNode(rest));
      }
    });

    // 2. Wrap .articles-list inside a calm <details class="articles-drawer">
    const articlesList = container.querySelector(".articles-list");
    if (articlesList && !articlesList.closest("details")) {
      const count = articlesList.querySelectorAll(".article-item").length;
      const details = document.createElement("details");
      details.className = "articles-drawer";
      const summary = document.createElement("summary");
      summary.className = "articles-drawer-summary";
      summary.textContent = `${ux.constitutionalDrawer} (${count})`;
      articlesList.parentNode.insertBefore(details, articlesList);
      details.appendChild(summary);
      details.appendChild(articlesList);
    }

    container.dataset.enhanced = "1";
  }

  function renderChapterChrome() {
    const lang = getLang();
    const ux = UI_EXTRA[lang] || UI_EXTRA.en;
    const isChapters = readerState.mode === "chapters";

    document.body.classList.toggle("guided-chapters-mode", isChapters);

    // 1. Mode toggle buttons in topbar
    const modeChaptersBtn = document.getElementById("mode-chapters-btn");
    const modeFullBtn = document.getElementById("mode-full-btn");
    if (modeChaptersBtn && modeFullBtn) {
      modeChaptersBtn.textContent = ux.modeChapters;
      modeFullBtn.textContent = ux.modeFull;
      modeChaptersBtn.classList.toggle("active", isChapters);
      modeFullBtn.classList.toggle("active", !isChapters);
    }

    // 2. Top 6-Chapter Bar
    const navEl = document.getElementById("chapter-nav");
    if (navEl) {
      navEl.innerHTML = CHAPTERS.map((ch, idx) => {
        const loc = ch[lang] || ch.en;
        const active = isChapters && idx === readerState.chapterIdx ? "active" : "";
        return `<button type="button" class="chapter-tab-btn ${active}" data-chidx="${idx}">${loc.nav}</button>`;
      }).join("");

      navEl.querySelectorAll(".chapter-tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.chidx);
          if (!isChapters) {
            readerState.mode = "chapters";
          }
          readerState.chapterIdx = idx;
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
      applySubmodeVisibility(null);
      return;
    }

    // Guided Chapters Mode
    const curChapter = CHAPTERS[readerState.chapterIdx] || CHAPTERS[0];
    const loc = curChapter[lang] || curChapter.en;
    const tabs = loc.tabs;
    if (readerState.subTabIdx >= tabs.length) readerState.subTabIdx = 0;
    const activeSub = tabs[readerState.subTabIdx];

    if (stageBar) {
      stageBar.hidden = false;
      const highlightsHtml = loc.highlights
        .map(
          (h) => `
          <div class="ch-highlight-card">
            <strong class="mono">${h.val}</strong>
            <span>${h.lbl}</span>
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

      // Note: When #paycheck-workbench is active, it already displays its own H1 hero; avoid duplicate giant title
      const showBannerHeader = activeSub.target !== "paycheck-workbench";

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

    // Show ONLY the active target section
    ALL_SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.hidden = id !== activeSub.target;
      }
    });
    applySubmodeVisibility(activeSub.submode || null);

    // Render Bottom Chapter Pager
    if (pagerBar) {
      pagerBar.hidden = false;
      const prevCh = readerState.chapterIdx > 0 ? CHAPTERS[readerState.chapterIdx - 1] : null;
      const nextCh = readerState.chapterIdx < CHAPTERS.length - 1 ? CHAPTERS[readerState.chapterIdx + 1] : null;
      const hasNextSub = readerState.subTabIdx < tabs.length - 1;

      const prevBtnHtml = prevCh
        ? `<button type="button" class="pager-btn secondary" id="pager-prev-btn">← ${ux.prevChapter}: ${(prevCh[lang] || prevCh.en).nav}</button>`
        : `<span></span>`;

      let nextBtnHtml = "";
      if (hasNextSub) {
        const nextSubObj = tabs[readerState.subTabIdx + 1];
        nextBtnHtml = `<button type="button" class="pager-btn primary" id="pager-next-sub-btn">${ux.nextSubTab}: ${nextSubObj.label} →</button>`;
      } else if (nextCh) {
        nextBtnHtml = `<button type="button" class="pager-btn primary" id="pager-next-ch-btn">${ux.nextChapter}: ${(nextCh[lang] || nextCh.en).nav} →</button>`;
      } else {
        nextBtnHtml = `<button type="button" class="pager-btn secondary" id="pager-restart-ch-btn">↺ ${(CHAPTERS[0][lang] || CHAPTERS[0].en).nav}</button>`;
      }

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
      const nextSubBtn = document.getElementById("pager-next-sub-btn");
      if (nextSubBtn) {
        nextSubBtn.addEventListener("click", () => {
          readerState.subTabIdx += 1;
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

    // Observe pillar detail changes so bold lead phrases & collapsible drawer stay applied on every tab/lang change
    const pillarContainer = document.getElementById("pillar-detail-container");
    if (pillarContainer) {
      const obs = new MutationObserver(() => {
        pillarContainer.dataset.enhanced = "0";
        enhancePillarDetailReadability();
      });
      obs.observe(pillarContainer, { childList: true });
      enhancePillarDetailReadability();
    }

    // Observe <html lang="..."> changes so chapter chrome & category filter re-translate immediately
    const htmlObs = new MutationObserver(() => {
      renderPillarCategoryFilter();
      renderChapterChrome();
    });
    htmlObs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

    // Reading mode toggle buttons & brand reset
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
