window.B2_DATA = {
  // --- 1. Localized Country Benchmarks ---
  benchmarks: {
    taxWedge: {
      max: 60,
      en: {
        title: "OECD Labor Tax Wedge (Single Average Worker)",
        body: "Total income taxes plus employee and employer social security contributions as a share of employer labor cost. In Belgium 2.0, only 9.3% is actual tax—the other 12% sits inside your own private, inheritable B2-Vault.",
        rows: [
          { iso: "BE1", name: "Belgium 1.0", val: 52.6, label: "52.6% (#1)", type: "be1" },
          { iso: "EE", name: "Estonia", val: 40.6, label: "40.6%", type: "peer" },
          { iso: "DK", name: "Denmark", val: 35.7, label: "35.7%", type: "peer" },
          { iso: "AU", name: "Australia", val: 29.2, label: "29.2%", type: "peer" },
          { iso: "CH", name: "Switzerland", val: 22.9, label: "22.9%", type: "peer" },
          { iso: "BE2", name: "Belgium 2.0", val: 21.3, label: "9.3% tax + 12% Vault", type: "be2" },
          { iso: "SG", name: "Singapore", val: 18.5, label: "~18.5% (CPF)", type: "peer" }
        ]
      },
      fr: {
        title: "Coin Fiscal OCDE sur le Travail (Salarié Isolé Moyen)",
        body: "Total de l'impôt et des cotisations sociales employeur + salarié en part du coût salarial total. En Belgique 2.0, seuls 9,3 % sont un impôt réel — les 12 % restants vont sur votre coffre privé héritable B2-Vault.",
        rows: [
          { iso: "BE1", name: "Belgique 1.0", val: 52.6, label: "52,6 % (#1)", type: "be1" },
          { iso: "EE", name: "Estonie", val: 40.6, label: "40,6 %", type: "peer" },
          { iso: "DK", name: "Danemark", val: 35.7, label: "35,7 %", type: "peer" },
          { iso: "AU", name: "Australie", val: 29.2, label: "29,2 %", type: "peer" },
          { iso: "CH", name: "Suisse", val: 22.9, label: "22,9 %", type: "peer" },
          { iso: "BE2", name: "Belgique 2.0", val: 21.3, label: "9,3 % impôt + 12 % Coffre", type: "be2" },
          { iso: "SG", name: "Singapour", val: 18.5, label: "~18,5 % (CPF)", type: "peer" }
        ]
      },
      nl: {
        title: "OESO-Belastingwig op Arbeid (Alleenstaande Gemiddeld Loon)",
        body: "Totale inkomstenbelasting plus werknemers- en werkgevers-RSZ als aandeel van de loonkost. In België 2.0 is slechts 9,3% echte belasting—de overige 12% gaat naar uw eigen erfbare B2-Vault.",
        rows: [
          { iso: "BE1", name: "België 1.0", val: 52.6, label: "52,6% (#1)", type: "be1" },
          { iso: "EE", name: "Estland", val: 40.6, label: "40,6%", type: "peer" },
          { iso: "DK", name: "Denemarken", val: 35.7, label: "35,7%", type: "peer" },
          { iso: "AU", name: "Australië", val: 29.2, label: "29,2%", type: "peer" },
          { iso: "CH", name: "Zwitserland", val: 22.9, label: "22,9%", type: "peer" },
          { iso: "BE2", name: "België 2.0", val: 21.3, label: "9,3% tax + 12% Kluis", type: "be2" },
          { iso: "SG", name: "Singapore", val: 18.5, label: "~18,5% (CPF)", type: "peer" }
        ]
      }
    },

    govSpending: {
      max: 60,
      en: {
        title: "Total Government Expenditure (% of GDP)",
        body: "Belgium spends nearly 55% of GDP yet still runs a ~4.5% deficit and suffers from potholed roads and court backlogs. Switzerland and Singapore deliver superior infrastructure and public safety at 17%–35% of GDP.",
        rows: [
          { iso: "BE1", name: "Belgium 1.0", val: 54.8, label: "54.8% (Deficit)", type: "be1" },
          { iso: "DK", name: "Denmark", val: 48.0, label: "48.0%", type: "peer" },
          { iso: "EE", name: "Estonia", val: 45.0, label: "45.0%", type: "peer" },
          { iso: "AU", name: "Australia", val: 37.5, label: "37.5%", type: "peer" },
          { iso: "CH", name: "Switzerland", val: 34.5, label: "34.5%", type: "peer" },
          { iso: "BE2", name: "Belgium 2.0", val: 24.5, label: "24.5% (Balanced)", type: "be2" },
          { iso: "SG", name: "Singapore", val: 17.0, label: "17.0% (Surplus)", type: "peer" }
        ]
      },
      fr: {
        title: "Dépenses Publiques Totales (% du PIB)",
        body: "La Belgique dépense près de 55 % du PIB tout en creusant un déficit de ~4,5 % avec des routes dégradées et des tribunaux saturés. La Suisse et Singapour offrent de meilleures infrastructures à 17–35 % du PIB.",
        rows: [
          { iso: "BE1", name: "Belgique 1.0", val: 54.8, label: "54,8 % (Déficit)", type: "be1" },
          { iso: "DK", name: "Danemark", val: 48.0, label: "48,0 %", type: "peer" },
          { iso: "EE", name: "Estonie", val: 45.0, label: "45,0 %", type: "peer" },
          { iso: "AU", name: "Australie", val: 37.5, label: "37,5 %", type: "peer" },
          { iso: "CH", name: "Suisse", val: 34.5, label: "34,5 %", type: "peer" },
          { iso: "BE2", name: "Belgique 2.0", val: 24.5, label: "24,5 % (Équilibre)", type: "be2" },
          { iso: "SG", name: "Singapour", val: 17.0, label: "17,0 % (Excédent)", type: "peer" }
        ]
      },
      nl: {
        title: "Totale Overheidsuitgaven (% van BBP)",
        body: "België geeft bijna 55% van het BBP uit en draait tóch een tekort van ~4,5%, met versleten wegen en gerechtelijke achterstand. Zwitserland en Singapore leveren topinfrastructuur en veiligheid met 17%–35% BBP.",
        rows: [
          { iso: "BE1", name: "België 1.0", val: 54.8, label: "54,8% (Tekort)", type: "be1" },
          { iso: "DK", name: "Denemarken", val: 48.0, label: "48,0%", type: "peer" },
          { iso: "EE", name: "Estland", val: 45.0, label: "45,0%", type: "peer" },
          { iso: "AU", name: "Australië", val: 37.5, label: "37,5%", type: "peer" },
          { iso: "CH", name: "Zwitserland", val: 34.5, label: "34,5%", type: "peer" },
          { iso: "BE2", name: "België 2.0", val: 24.5, label: "24,5% (Evenwicht)", type: "be2" },
          { iso: "SG", name: "Singapore", val: 17.0, label: "17,0% (Overschot)", type: "peer" }
        ]
      }
    },

    cpi: {
      max: 100,
      en: {
        title: "Clean Governance — Corruption Perceptions Index (Higher = Cleaner)",
        body: "Transparency International CPI score out of 100. Belgium 2.0 pairs Estonia's real-time open public ledger (every invoice >€500 public) with Singapore's independent anti-corruption bureau and mandatory prison terms.",
        rows: [
          { iso: "DK", name: "Denmark", val: 90, label: "90 / 100", type: "peer" },
          { iso: "BE2", name: "Belgium 2.0", val: 88, label: "88+ Target", type: "be2" },
          { iso: "SG", name: "Singapore", val: 84, label: "84 / 100", type: "peer" },
          { iso: "CH", name: "Switzerland", val: 82, label: "82 / 100", type: "peer" },
          { iso: "AU", name: "Australia", val: 77, label: "77 / 100", type: "peer" },
          { iso: "EE", name: "Estonia", val: 76, label: "76 / 100", type: "peer" },
          { iso: "BE1", name: "Belgium 1.0", val: 73, label: "73 / 100", type: "be1" }
        ]
      },
      fr: {
        title: "Probité Publique — Indice de Perception de la Corruption (/100)",
        body: "Score Transparency International sur 100. La Belgique 2.0 unit le Grand Livre ouvert estonien (toute facture >500 € publique en direct) au bureau anticorruption indépendant de Singapour.",
        rows: [
          { iso: "DK", name: "Danemark", val: 90, label: "90 / 100", type: "peer" },
          { iso: "BE2", name: "Belgique 2.0", val: 88, label: "88+ Cible", type: "be2" },
          { iso: "SG", name: "Singapour", val: 84, label: "84 / 100", type: "peer" },
          { iso: "CH", name: "Suisse", val: 82, label: "82 / 100", type: "peer" },
          { iso: "AU", name: "Australie", val: 77, label: "77 / 100", type: "peer" },
          { iso: "EE", name: "Estonie", val: 76, label: "76 / 100", type: "peer" },
          { iso: "BE1", name: "Belgique 1.0", val: 73, label: "73 / 100", type: "be1" }
        ]
      },
      nl: {
        title: "Zuiver Bestuur — Corruptieperceptie-Index (Hoger = Zuiverder)",
        body: "Transparency International CPI-score op 100. België 2.0 koppelt Estlands realtime open schatkistregister (elke factuur >€500 publiek) aan Singapore's onafhankelijk anticorruptiebureau.",
        rows: [
          { iso: "DK", name: "Denemarken", val: 90, label: "90 / 100", type: "peer" },
          { iso: "BE2", name: "België 2.0", val: 88, label: "88+ Doel", type: "be2" },
          { iso: "SG", name: "Singapore", val: 84, label: "84 / 100", type: "peer" },
          { iso: "CH", name: "Zwitserland", val: 82, label: "82 / 100", type: "peer" },
          { iso: "AU", name: "Australië", val: 77, label: "77 / 100", type: "peer" },
          { iso: "EE", name: "Estland", val: 76, label: "76 / 100", type: "peer" },
          { iso: "BE1", name: "België 1.0", val: 73, label: "73 / 100", type: "be1" }
        ]
      }
    },

    healthGdp: {
      max: 14,
      en: {
        title: "Healthcare Total Cost (% of GDP)",
        body: "Belgium 1.0 routes funds through 5 politicized sickness funds (mutualités/ziekenfondsen). Belgium 2.0 abolishes middlemen for a single 2-second digital clearinghouse + 4% personal MediSave + 4.5% universal catastrophic MediShield.",
        rows: [
          { iso: "CH", name: "Switzerland", val: 11.8, label: "11.8% GDP", type: "peer" },
          { iso: "BE1", name: "Belgium 1.0", val: 11.0, label: "11.0% GDP", type: "be1" },
          { iso: "DK", name: "Denmark", val: 9.5, label: "9.5% GDP", type: "peer" },
          { iso: "BE2", name: "Belgium 2.0", val: 8.5, label: "8.5% (4% MediSave)", type: "be2" },
          { iso: "EE", name: "Estonia", val: 7.5, label: "7.5% GDP", type: "peer" },
          { iso: "SG", name: "Singapore", val: 5.0, label: "5.0% GDP (3M)", type: "peer" }
        ]
      },
      fr: {
        title: "Coût Total de la Santé (% du PIB)",
        body: "La Belgique 1.0 fait transiter les fonds par 5 mutuelles politisées. La Belgique 2.0 les remplace par 1 compensation numérique instantanée + 4 % MediSave privé + 4,5 % Bouclier hospitalier universel.",
        rows: [
          { iso: "CH", name: "Suisse", val: 11.8, label: "11,8 % PIB", type: "peer" },
          { iso: "BE1", name: "Belgique 1.0", val: 11.0, label: "11,0 % PIB", type: "be1" },
          { iso: "DK", name: "Danemark", val: 9.5, label: "9,5 % PIB", type: "peer" },
          { iso: "BE2", name: "Belgique 2.0", val: 8.5, label: "8,5 % (4 % MediSave)", type: "be2" },
          { iso: "EE", name: "Estonie", val: 7.5, label: "7,5 % PIB", type: "peer" },
          { iso: "SG", name: "Singapour", val: 5.0, label: "5,0 % PIB (3M)", type: "peer" }
        ]
      },
      nl: {
        title: "Totale Gezondheidszorgkosten (% van BBP)",
        body: "België 1.0 stuurt miljarden langs 5 verzuilde ziekenfondsen. België 2.0 vervangt die door 1 directe digitale afrekening (2 sec) + 4% eigen MediSave + 4,5% universeel ziekenhuisschild.",
        rows: [
          { iso: "CH", name: "Zwitserland", val: 11.8, label: "11,8% BBP", type: "peer" },
          { iso: "BE1", name: "België 1.0", val: 11.0, label: "11,0% BBP", type: "be1" },
          { iso: "DK", name: "Denemarken", val: 9.5, label: "9,5% BBP", type: "peer" },
          { iso: "BE2", name: "België 2.0", val: 8.5, label: "8,5% (4% MediSave)", type: "be2" },
          { iso: "EE", name: "Estland", val: 7.5, label: "7,5% BBP", type: "peer" },
          { iso: "SG", name: "Singapore", val: 5.0, label: "5,0% BBP (3M)", type: "peer" }
        ]
      }
    },

    corpReinvest: {
      max: 32,
      en: {
        title: "Corporate Income Tax on Reinvested Profits (%)",
        body: "Following Estonia's breakthrough growth model, Belgium 2.0 taxes corporate profits at 0% as long as they are reinvested into R&D, hiring, or equipment—charging 15% only when dividends are paid out.",
        rows: [
          { iso: "AU", name: "Australia", val: 30.0, label: "30.0%", type: "peer" },
          { iso: "BE1", name: "Belgium 1.0", val: 25.0, label: "25.0% + complex", type: "be1" },
          { iso: "DK", name: "Denmark", val: 22.0, label: "22.0%", type: "peer" },
          { iso: "SG", name: "Singapore", val: 17.0, label: "17.0%", type: "peer" },
          { iso: "CH", name: "Switzerland", val: 14.6, label: "~14.6% cantonal", type: "peer" },
          { iso: "EE", name: "Estonia", val: 0.5, label: "0% Reinvested", type: "peer" },
          { iso: "BE2", name: "Belgium 2.0", val: 0.5, label: "0% Reinvested", type: "be2" }
        ]
      },
      fr: {
        title: "Impôt des Sociétés sur les Bénéfices Réinvestis (%)",
        body: "Selon le modèle estonien, la Belgique 2.0 taxe à 0 % tout bénéfice réinvesti dans la R&D, l'embauche ou l'outil industriel — et ne prélève 15 % que lors du versement de dividendes.",
        rows: [
          { iso: "AU", name: "Australie", val: 30.0, label: "30,0 %", type: "peer" },
          { iso: "BE1", name: "Belgique 1.0", val: 25.0, label: "25,0 % + niches", type: "be1" },
          { iso: "DK", name: "Danemark", val: 22.0, label: "22,0 %", type: "peer" },
          { iso: "SG", name: "Singapour", val: 17.0, label: "17,0 %", type: "peer" },
          { iso: "CH", name: "Suisse", val: 14.6, label: "~14,6 % cantonal", type: "peer" },
          { iso: "EE", name: "Estonie", val: 0.5, label: "0 % Réinvesti", type: "peer" },
          { iso: "BE2", name: "Belgique 2.0", val: 0.5, label: "0 % Réinvesti", type: "be2" }
        ]
      },
      nl: {
        title: "Vennootschapsbelasting op Geherinvesteerde Winst (%)",
        body: "Volgens het Estse groeimodel belast België 2.0 bedrijfswinst aan 0% zolang die wordt geherinvesteerd in R&D, aanwervingen of machines—en heft pas 15% bij dividenduitkering.",
        rows: [
          { iso: "AU", name: "Australië", val: 30.0, label: "30,0%", type: "peer" },
          { iso: "BE1", name: "België 1.0", val: 25.0, label: "25,0% + koterij", type: "be1" },
          { iso: "DK", name: "Denemarken", val: 22.0, label: "22,0%", type: "peer" },
          { iso: "SG", name: "Singapore", val: 17.0, label: "17,0%", type: "peer" },
          { iso: "CH", name: "Zwitserland", val: 14.6, label: "~14,6% kanton", type: "peer" },
          { iso: "EE", name: "Estland", val: 0.5, label: "0% Herinvest.", type: "peer" },
          { iso: "BE2", name: "België 2.0", val: 0.5, label: "0% Herinvest.", type: "be2" }
        ]
      }
    },

    ministers: {
      max: 55,
      en: {
        title: "Total National & Regional Ministers / State Secretaries",
        body: "Belgium 1.0 maintains 6 governments and ~48 ministers with 3,000+ partisan cabinet staffers for a 30,688 km² country. Switzerland governs with a 7-member Federal Council.",
        rows: [
          { iso: "BE1", name: "Belgium 1.0", val: 48, label: "~48 across 6 Govts", type: "be1" },
          { iso: "DK", name: "Denmark", val: 23, label: "23 Ministers", type: "peer" },
          { iso: "SG", name: "Singapore", val: 19, label: "19 Ministers", type: "peer" },
          { iso: "EE", name: "Estonia", val: 14, label: "14 Ministers", type: "peer" },
          { iso: "CH", name: "Switzerland", val: 7, label: "7 Councillors", type: "peer" },
          { iso: "BE2", name: "Belgium 2.0", val: 7, label: "7 Councillors (0 Cabinets)", type: "be2" }
        ]
      },
      fr: {
        title: "Nombre Total de Ministres et Secrétaires d'État",
        body: "La Belgique 1.0 paie 6 gouvernements, ~48 ministres et plus de 3 000 cabinetards pour un pays de 30 688 km². La Suisse est dirigée par un Conseil fédéral de 7 membres.",
        rows: [
          { iso: "BE1", name: "Belgique 1.0", val: 48, label: "~48 sur 6 Gouv.", type: "be1" },
          { iso: "DK", name: "Danemark", val: 23, label: "23 Ministres", type: "peer" },
          { iso: "SG", name: "Singapour", val: 19, label: "19 Ministres", type: "peer" },
          { iso: "EE", name: "Estonie", val: 14, label: "14 Ministres", type: "peer" },
          { iso: "CH", name: "Suisse", val: 7, label: "7 Conseillers", type: "peer" },
          { iso: "BE2", name: "Belgique 2.0", val: 7, label: "7 Conseillers (0 Cabinet)", type: "be2" }
        ]
      },
      nl: {
        title: "Totaal Aantal Nationale & Regionale Ministers",
        body: "België 1.0 onderhoudt 6 regeringen en ~48 ministers met ruim 3.000 partijkabinetsleden voor een landje van 30.688 km². Zwitserland bestuurt met een Bondsraad van 7 leden.",
        rows: [
          { iso: "BE1", name: "België 1.0", val: 48, label: "~48 over 6 Reg.", type: "be1" },
          { iso: "DK", name: "Denemarken", val: 23, label: "23 Ministers", type: "peer" },
          { iso: "SG", name: "Singapore", val: 19, label: "19 Ministers", type: "peer" },
          { iso: "EE", name: "Estland", val: 14, label: "14 Ministers", type: "peer" },
          { iso: "CH", name: "Zwitserland", val: 7, label: "7 Bondsraden", type: "peer" },
          { iso: "BE2", name: "België 2.0", val: 7, label: "7 Raden (0 Kabinetten)", type: "be2" }
        ]
      }
    }
  },

  // --- 2. Localized 11 Cantons & Hubs for Interactive Map ---
  mapRegions: {
    ANT: {
      code: "ANT",
      en: {
        name: "Antwerp Canton & Port Fortress",
        be1Tag: "110t+ Cocaine Gateway · Grenade Turf Wars",
        be2Tag: "100% Automated AGV Port · AI Muon/X-Ray Gate",
        be1Desc: "Europe's #1 cartel entry point: <10% of risk containers scanned, static PIN codes hacked, teen 'uithalers' infiltrating stacks, and street explosions in Borgerhout/Deurne.",
        be2Desc: "Singapore Tuas model: unmanned robot container yards (zero human access), 100% drive-through X-ray/muon scanning funded by a €12/TEU cargo fee, biometric release, and 41-bis cartel isolation."
      },
      fr: {
        name: "Canton d'Anvers & Port Forteresse",
        be1Tag: "Porte d'Entrée Cocaïne #1 · Grenades & Corruption",
        be2Tag: "Quais AGV 100 % Robotisés · Scan Rayons X Intégral",
        be1Desc: "Premier hub narco d'Europe : <10 % des conteneurs à risque scannés, codes PIN piratés, « uithalers » mineurs sur les quais et attaques à la grenade à Borgerhout/Deurne.",
        be2Desc: "Modèle Tuas (Singapour) : terminaux fermés 100 % robotisés sans accès humain, scan rayons X/muons à 100 % financé par 12 €/EVP, clé biométrique et régime carcéral 41-bis."
      },
      nl: {
        name: "Kanton Antwerpen & Vestinghaven",
        be1Tag: "Cocaïnepoort #1 in Europa · Granaataanslagen",
        be2Tag: "100% Onbemande AGV-Kaaien · AI Röntgenscan",
        be1Desc: "Draaischijf voor narcokartels: <10% risicocontainers gescand, pincodes gehackt, minderjarige uithalers tussen de stacks en explosies in Borgerhout en Deurne.",
        be2Desc: "Singapore Tuas-model: 100% onbemande robotstacks (fysiek ontoegankelijk), 100% drive-through röntgen/muon-scan betaald via €12/TEU vrachtheffing en 41-bis kartelisolatie."
      }
    },
    BRU: {
      code: "BRU",
      en: {
        name: "Brussels Unified Capital Canton",
        be1Tag: "19 Mayors · 6 Police Zones · Midi Impunity",
        be2Tag: "1 Mayor · 1 Metro Police · Quadrilingual Hub",
        be1Desc: "19 municipal baronies, 19 CPAS boards, 6 fragmented police zones unable to coordinate seamlessly, regional budget near bankruptcy, and open-air drug shootings around Midi/Clémenceau.",
        be2Desc: "Merged Day 1 into 1 Capital Canton, 1 Mayor, and 1 Unified Metropolitan Police Command with 72h fast-track courts, mandatory station detox/clearance, and quadrilingual (NL/FR/DE/EN) e-government."
      },
      fr: {
        name: "Canton-Capitale Unifié de Bruxelles",
        be1Tag: "19 Bourgmestres · 6 Zones de Police · Impunité Midi",
        be2Tag: "1 Maire · 1 Police Métropolitaine · Hub Quadrilingue",
        be1Desc: "19 baronnies communales, 19 CPAS, 6 zones de police fragmentées, quasi-faillite budgétaire et fusillades narco autour de Bruxelles-Midi et Clémenceau.",
        be2Desc: "Fusion immédiate en 1 Canton-Capitale, 1 Maire et 1 Commandement de Police Unifié, tribunaux rapides en 72h, sécurisation totale des gares et administration NL/FR/DE/EN."
      },
      nl: {
        name: "Eengemaakt Hoofdstadskanton Brussel",
        be1Tag: "19 Burgemeesters · 6 Politiezones · Chaos Zuidstation",
        be2Tag: "1 Burgemeester · 1 Hoofdstedelijke Politie · 4 Talen",
        be1Desc: "19 gemeentelijke baronieën, 19 OCMW's, 6 versnipperde politiezones, dreigend begrotingsfailliet en openlijke drugschietpartijen rond Brussel-Zuid en Clémenceau.",
        be2Desc: "Vanaf Dag 1 gefuseerd tot 1 Hoofdstadskanton, 1 Burgemeester en 1 Eengemaakt Politiecommando met 72u-snelrecht, gezuiverde stations en viertalig digitaal loket (NL/FR/DE/EN)."
      }
    },
    WVL: {
      code: "WVL",
      en: {
        name: "West Flanders & Zeebrugge Maritime Gate",
        be1Tag: "Channel Smuggling · High SME Labor Tax",
        be2Tag: "Biometric Sea Perimeter · Family SME Boom",
        be1Desc: "Coastal human-smuggling networks toward the Channel and family manufacturing SMEs suffocated by 52.6% labor taxes and notary red tape.",
        be2Desc: "24/7 drone & biometric coastal/port security at Zeebrugge & Ostend, plus 0% corporate tax on reinvested profits supercharging West-Flemish industrial SMEs."
      },
      fr: {
        name: "Flandre-Occidentale & Porte Maritime Zeebrugge",
        be1Tag: "Trafics Manche · PME Étouffées par l'ONSS",
        be2Tag: "Frontière Maritime Biométrique · Essor PME",
        be1Desc: "Réseaux de passeurs sur la côte et PME industrielles familiales pénalisées par 52,6 % de charges sur le travail.",
        be2Desc: "Surveillance côtière par drones et portiques biométriques à Zeebrugge/Ostende + 0 % d'impôt sur les bénéfices réinvestis pour propulser l'industrie."
      },
      nl: {
        name: "West-Vlaanderen & Zeepoort Zeebrugge",
        be1Tag: "Mensensmokkel Kust · KMO's Verpletterd door RSZ",
        be2Tag: "Biometrische Zeegrens · 0% Tax op Herinvestering",
        be1Desc: "Mensensmokkelnetwerken langs de kust en familiale maakbedrijven afgeremd door 52,6% loonlasten.",
        be2Desc: "24/7 drone- en biometrische havenbewaking in Zeebrugge/Oostende + 0% winstbelasting op herinvestering geeft West-Vlaamse KMO's vleugels."
      }
    },
    OVL: {
      code: "OVL",
      en: {
        name: "East Flanders Biotech & Doel Nuclear Hub",
        be1Tag: "Nuclear Phase-Out Flip-Flops · Permit Delays",
        be2Tag: "Doel SMR Expansion · 48h Biotech Talent Pass",
        be1Desc: "20 years of ideological nuclear phase-out chaos threatening energy security alongside 3-year industrial permitting delays around Ghent.",
        be2Desc: "Full extension of Doel nuclear fleet + standardized SMR reactors delivering cheap industrial electricity, paired with 48h Global Talent Visas for Ghent biotech researchers."
      },
      fr: {
        name: "Flandre-Orientale Biotech & Pôle Nucléaire Doel",
        be1Tag: "Chaos Sortie du Nucléaire · Permis Bloqués",
        be2Tag: "Extension Doel + SMR · Visa Biotech 48h",
        be1Desc: "20 ans d'hésitations idéologiques sur le nucléaire et délais de 3 ans pour les permis industriels autour de Gand.",
        be2Desc: "Prolongation nucléaire complète à Doel + nouveaux SMR pour une électricité industrielle compétitive, et Talent Pass en 48h pour la biotech gantoise."
      },
      nl: {
        name: "Oost-Vlaanderen Biotech & Kerncentrale Doel",
        be1Tag: "Kernuitstap-Chaos · Vergunningsstilstand",
        be2Tag: "Doel + SMR-Uitbreiding · 48u Biotech Talent Pass",
        be1Desc: "20 jaar politiek gezwabber rond kernenergie en jarenlange vergunningsprocedures rond de Gentse kanaalzone.",
        be2Desc: "Volledige verlenging Doel + gestandaardiseerde SMR-reactoren voor goedkope stroom, gekoppeld aan 48u-kennismigratie voor Gentse biotech."
      }
    },
    VBR: {
      code: "VBR",
      en: {
        name: "Flemish Brabant, Leuven R&D & Zaventem Gate",
        be1Tag: "Airport Queue Friction · Researcher Brain Drain",
        be2Tag: "10-Sec Biometric Air Gate · 0% Cap-Gains Spinouts",
        be1Desc: "Top KU Leuven/imec semiconductor engineers heavily taxed on salaries and stock options, driving spinout founders to move to the US or Switzerland.",
        be2Desc: "22% max income tax + 0% long-term capital gains turns Leuven/Zaventem into Europe's #1 deep-tech hardware corridor, with instant biometric airport clearance."
      },
      fr: {
        name: "Brabant Flamand, R&D Louvain & Aéroport Zaventem",
        be1Tag: "Fuite des Chercheurs · Taxation des Stock-Options",
        be2Tag: "Portail Biométrique 10s · Spin-offs 0 % Plus-Value",
        be1Desc: "Les ingénieurs imec/KU Leuven subissent des prélèvements records sur salaires et actions, poussant les spin-offs vers les USA ou la Suisse.",
        be2Desc: "Plafond d'impôt à 22 % et 0 % sur les plus-values long terme : Louvain-Zaventem devient le premier corridor semi-conducteurs d'Europe."
      },
      nl: {
        name: "Vlaams-Brabant, Leuven R&D & Luchthavenpoort",
        be1Tag: "Braindrain Ingenieurs · Zware Optietaks",
        be2Tag: "Biometrische Luchtpoort · Deep-Tech Spin-off Hub",
        be1Desc: "Topingenieurs bij imec/KU Leuven worden zwaar belast op loon en aandelenopties, waardoor spin-offs naar Zwitserland of de VS trekken.",
        be2Desc: "Max. 22% inkomstenbelasting + 0% meerwaardebelasting op lange termijn maakt Leuven-Zaventem dé Europese chip- en deep-techcorridor."
      }
    },
    LIM: {
      code: "LIM",
      en: {
        name: "Limburg Tech & Meuse Smart Border",
        be1Tag: "Cross-Border Drug Runners · Post-Industrial Lag",
        be2Tag: "ANPR Meuse Ring · 60-Day Clean-Tech Permits",
        be1Desc: "Cross-border Maastricht/Eindhoven drug couriers exploiting unpoliced highways alongside slow industrial reconversion permits.",
        be2Desc: "Automated ANPR smart border ring + joint NL-BE mobile customs units intercepting traffickers, and 60-day automatic building permits for clean-tech factories."
      },
      fr: {
        name: "Limbourg Tech & Frontière Intelligente Meuse",
        be1Tag: "Couloirs Narco Transfrontaliers · Lenteur Permis",
        be2Tag: "Anneau ANPR Meuse · Permis Usines en 60 Jours",
        be1Desc: "Trafiquants transfrontaliers exploitant les axes routiers sans contrôle et lenteur des permis de reconversion industrielle.",
        be2Desc: "Anneau ANPR intelligent + brigades douanières mobiles conjointes, et permis industriels approuvés d'office en 60 jours."
      },
      nl: {
        name: "Limburg Tech & Slimme Maasgrens",
        be1Tag: "Grensoverschrijdende Drugskoeriers · Trage Regels",
        be2Tag: "ANPR-Maasring · 60-Dagen Bouwvergunning",
        be1Desc: "Drugskoeriers misbruiken onbewaakte snelwegen rond de Maasvallei terwijl industriële herbestemming vertraagt.",
        be2Desc: "Slimme ANPR-grensring met mobiele douaneteams + automatische 60-dagenvergunning voor hoogtechnologische maakbedrijven."
      }
    },
    WBR: {
      code: "WBR",
      en: {
        name: "Walloon Brabant Life-Sciences & Engineering Canton",
        be1Tag: "Commuter Congestion · 53% Senior Engineer Wedge",
        be2Tag: "RER Rail Complete · Swiss-Style Canton Tax",
        be1Desc: "Decade-delayed RER commuter rail projects and biopharma engineers losing over half their labor cost to federal and municipal taxes.",
        be2Desc: "Fixed-price escrow completion of rapid RER rail links and +€1,700/mo higher net engineer take-home pay attracting global R&D headquarters."
      },
      fr: {
        name: "Brabant Wallon — Canton BioPharma & Ingénierie",
        be1Tag: "RER Retardé 20 Ans · Ingénieurs Taxés à 53 %",
        be2Tag: "RER Achevé à Prix Ferme · Fiscalité Cantonale Douce",
        be1Desc: "Chantiers RER en retard de deux décennies et ingénieurs biopharma perdant plus de la moitié de leur coût salarial en taxes.",
        be2Desc: "Achèvement du RER sous séquestre à prix ferme et +1 700 €/mois net pour les ingénieurs, attirant les centres R&D mondiaux."
      },
      nl: {
        name: "Waals-Brabant — Biofarma & Engineeringkanton",
        be1Tag: "20 Jaar GEN-Vertraging · 53% Wig op Ingenieurs",
        be2Tag: "GEN-Spoor Afgewerkt · Lage Kantonbelasting",
        be1Desc: "Twintig jaar vertraging op het GEN-spoornet en biofarma-ingenieurs die meer dan de helft van hun loonkost afgeven.",
        be2Desc: "Vaste-prijs oplevering van het GEN-net en +€1.700/mnd extra nettoloon voor ingenieurs trekt internationale R&D-centra aan."
      }
    },
    HAI: {
      code: "HAI",
      en: {
        name: "Hainaut, Charleroi & Mons Revival Canton",
        be1Tag: "Severe Inactivity Trap · Clientelist Intercommunales",
        be2Tag: "Work Always Pays · Aerospace & MedTech Boom",
        be1Desc: "Generations trapped in CPAS/unemployment dependency where taking an entry job barely beats stacked benefits, overseen by politicized intercommunales.",
        be2Desc: "All intercommunales abolished; 0% tax up to €18k + 0% reinvested corporate tax + Swiss paid apprenticeships turn Charleroi Aeropole & Mons into booming industrial magnets."
      },
      fr: {
        name: "Canton du Hainaut — Renouveau Charleroi & Mons",
        be1Tag: "Piège à l'Emploi Massif · Intercommunales Politisées",
        be2Tag: "Le Travail Paie Toujours · Essor Aéropole & MedTech",
        be1Desc: "Familles piégées dans l'assistanat où reprendre un emploi rapporte à peine plus que les aides cumulées, sous tutelle d'intercommunales clientélistes.",
        be2Desc: "Intercommunales dissoutes ; 0 % d'impôt jusqu'à 18 k€, apprentissage dual suisse dès 15 ans et 0 % d'impôt réinvesti propulsent l'Aéropole de Charleroi."
      },
      nl: {
        name: "Kanton Henegouwen — Heropleving Charleroi & Bergen",
        be1Tag: "Diepe Werkloosheidsval · Gepolitiseerde Intercommunales",
        be2Tag: "Werken Loont Altijd · Luchtvaart- & MedTech-Groei",
        be1Desc: "Generaties vast in uitkeringsafhankelijkheid waar werken amper meer oplevert dan gestapelde steun, bestuurd door politieke intercommunales.",
        be2Desc: "Intercommunales afgeschaft; 0% belasting tot €18k, Zwitsers duaal leren vanaf 15 jaar en 0% herinvesteringstaks doen Charleroi Aeroplane heropleven."
      }
    },
    NAM: {
      code: "NAM",
      en: {
        name: "Namur Canton — Meuse-Sambre Digital Hub",
        be1Tag: " bloated Regional Ministry Bureaucracy",
        be2Tag: "Lean Canton · 0.5% Home Registry Fee",
        be1Desc: "Home to duplicated regional ministries, overlapping cabinets, and 12.5% real-estate registration duties blocking young buyers.",
        be2Desc: "Regional parliament and cabinets closed—converted into a STEM engineering polytechnic; home-buying tax slashed from 12.5% to a 0.5% digital registry fee."
      },
      fr: {
        name: "Canton de Namur — Pôle Numérique Sambre-Meuse",
        be1Tag: "Ministères Régionaux Redondants · Droits 12,5 %",
        be2Tag: "Canton Agile · Frais d'Achat Immobilier à 0,5 %",
        be1Desc: "Siège de ministères et cabinets régionaux redondants, avec jusqu'à 12,5 % de droits d'enregistrement bloquant l'accès à la propriété.",
        be2Desc: "Parlement régional et cabinets supprimés (reconvertis en école polytechnique STEM) ; droits d'enregistrement réduits à 0,5 % sur registre numérique."
      },
      nl: {
        name: "Kanton Namen — Digitaal Knooppunt Samber-Maas",
        be1Tag: "Dubbele Regionale Ministeries · 12,5% Registratierecht",
        be2Tag: "Slank Kanton · 0,5% Digitale Woonregistratie",
        be1Desc: "Zetel van overlappende regionale kabinetten en administraties, met zware registratierechten die jonge kopers blokkeren.",
        be2Desc: "Regionaal parlement en kabinetten gesloten (omgevormd tot STEM-polytechnicum); registratierechten verlaagd naar 0,5% digitale aktekost."
      }
    },
    LIE: {
      code: "LIE",
      en: {
        name: "Liège, Eupen & Tihange SMR Power Canton",
        be1Tag: "Publifin/Nethys Scandals · Industrial Energy Costs",
        be2Tag: "Tihange Nuclear + Open Ledger · Quadrilingual Trade",
        be1Desc: "Scarred by intercommunale corruption scandals (Nethys/Publifin), runaway station/tram overruns, and partial Tihange reactor shutdowns.",
        be2Desc: "100% live Open Treasury API + mandatory CPIB prison terms end cronyism forever; Tihange nuclear + SMR expansion powers Meuse precision metallurgy and logistics."
      },
      fr: {
        name: "Canton de Liège, Eupen & Pôle Nucléaire Tihange",
        be1Tag: "Scandales Nethys/Publifin · Surcoûts Chantiers",
        be2Tag: "Nucléaire Tihange + Grand Livre Ouvert · Hub NL/FR/DE",
        be1Desc: "Marqué par les scandales d'intercommunales, les dépassements géants de chantiers publics et l'arrêt idéologique de réacteurs à Tihange.",
        be2Desc: "API du Trésor 100 % publique et prison ferme anticorruption mettent fin au clientélisme ; Tihange + SMR alimentent l'industrie mosane et logistique."
      },
      nl: {
        name: "Kanton Luik, Eupen & Tihange Kernenergiehub",
        be1Tag: "Publifin/Nethys-Schandalen · Ontspoorde Werven",
        be2Tag: "Tihange + SMR · 100% Open Schatkist-API",
        be1Desc: "Getekend door intercommunaleschandalen, gigantische budgetoverschrijdingen bij openbare werken en sluiting van Tihange-reactoren.",
        be2Desc: "100% open Schatkist-API + verplichte celstraffen stoppen vriendjespolitiek; Tihange + SMR leveren goedkope stroom aan de Maas-industrie."
      }
    },
    LUX: {
      code: "LUX",
      en: {
        name: "Ardennes, Redu ESA Space Hub & Luxembourg Canton",
        be1Tag: "60,000 Workers Fleeing to Lux · Underused Space Hub",
        be2Tag: "Redu Sovereign Space Command · Tax Parity With Lux",
        be1Desc: "Tens of thousands commute across the border daily to escape Belgian taxes, while Redu's ESA Space Cybersecurity & Galileo hub lacks domestic sovereign satellite scale.",
        be2Desc: "Redu becomes headquarters of Belgium 2.0's €2.5B Sovereign LEO Satellite & Quantum-Comms Constellation; 15% tax & 0% reinvested tax bring high-paid orbital & finance jobs home."
      },
      fr: {
        name: "Ardenne, Pôle Spatial ESA Redu & Frontière Grand-Ducale",
        be1Tag: "60 000 Frontaliers en Fuite · Potentiel Redu Sous-Exploité",
        be2Tag: "Commandement Spatial Souverain Redu · Parité Fiscale",
        be1Desc: "Des dizaines de milliers d'actifs passent la frontière chaque matin pour fuir l'impôt belge, tandis que le centre spatial ESA de Redu reste sous-dimensionné.",
        be2Desc: "Redu pilote la Constellation Souveraine LEO de 2,5 Md€ (cybersécurité spatiale & quantique) ; l'impôt à 15 % rivalise avec le Luxembourg et rapatrie nos ingénieurs."
      },
      nl: {
        name: "Ardennen, ESA Ruimtevaarthub Redu & Luxemburg-Kanton",
        be1Tag: "60.000 Grensarbeiders Vluchten · Onbenut Ruimtepotentieel",
        be2Tag: "Soeverein Space Command Redu · Fiscale Pariteit",
        be1Desc: "Tienduizenden Belgen pendelen dagelijks naar Luxemburg tegen de Belgische belastingdruk, terwijl de ESA-ruimtevaartsite in Redu op nationaal vlak onderbenut blijft.",
        be2Desc: "Redu stuurt de €2,5 mrd Soevereine LEO-Satelliet- & Kwantumconstellatie aan; met 15% taks en 0% herinvesteringstaks haalt België topbanen terug."
      }
    }
  },

  // --- 3. Localized 7 Constitutional Pillars ---
  pillars: {
    tax: {
      en: {
        title: "Pillar I — Taxation, Net Salaries & Ending the Inactivity Trap",
        inspiration: "Borrowed from: Switzerland + Singapore CPF + Estonia",
        oldList: [
          "52.6% tax wedge (#1 OECD): 25% hidden employer ONSS + 13.07% uncapped worker ONSS + 50% tax bracket starting at just €46,440/year + ~7% municipal tax.",
          "Stacked passive perks (CPAS/unemployment + social energy + social housing + BIM + €1 transport) reach ~€2,050/mo value—creating >90% marginal tax traps.",
          "Absurd 'cheque & company-car circus' (meal vouchers, eco-cheques, cafeteria plans) required just to pay engineers semi-normally."
        ],
        newList: [
          "0% Hidden Employer Tax: 100% of employer labor cost sits transparently on your payslip.",
          "12% Personal B2-Vault (8% Retirement/Home Equity + 4% MediSave): 100% private, compounding, inheritable property—never absorbed by politicians.",
          "Simple 3-bracket tax: 0% up to €18,000/yr, 15% from €18k–€85k, 22% constitutional cap above €85k. 0% municipal tax, 0% long-term capital gains, 15% flat VAT.",
          "Dignified €2,100/mo floor for audited severe disability; able-bodied unemployment steps from 80% (6m) → 50% (6m) → guaranteed 32h/week Paid Civic Placement (€1,650/mo)."
        ],
        articles: [
          { head: "Article 12 — Constitutional Tax Ceiling", body: "No income tax bracket may exceed 25% and VAT may not exceed 15% without a binding two-thirds citizen referendum." },
          { head: "Article 14 — Strictly Monotonic Work Reward", body: "All low-income support operates as a smooth working tax credit: working one additional hour must mathematically increase net disposable income at every wage level." },
          { head: "Article 15 — Abolition of Payroll Gimmicks", body: "Eco-cheques, meal vouchers, and tax-distorted salary cars are retired into pure, untaxed cash allowances directly inside net pay." }
        ]
      },
      fr: {
        title: "Pilier I — Fiscalité, Salaires Nets & Fin du Piège à l'Emploi",
        inspiration: "Inspiré par : Suisse + CPF Singapour + Estonie",
        oldList: [
          "Coin fiscal de 52,6 % (#1 OCDE) : 25 % d'ONSS patronal caché + 13,07 % d'ONSS salarié sans plafond + tranche à 50 % dès 46 440 €/an + ~7 % de taxe communale.",
          "Le cumul d'aides passives (CPAS/chômage + tarif social énergie + logement social + BIM + transport à 1 €) atteint ~2 050 €/mois, créant une taxation marginale >90 %.",
          "Usine à gaz des voitures-salaires, chèques-repas, éco-chèques et plans cafétéria inventée uniquement pour contourner l'impôt confiscatoire."
        ],
        newList: [
          "0 % de Cotisation Patronale Cachée : 100 % du budget salarial de l'employeur figure sur votre fiche de paie.",
          "12 % Coffre Personnel B2-Vault (8 % Retraite/Logement + 4 % MediSave) : propriété privée à 100 %, capitalisée et transmissible à vos proches.",
          "Impôt simple en 3 tranches : 0 % jusqu'à 18 000 €/an, 15 % de 18 k€ à 85 k€, plafond constitutionnel à 22 % au-delà. 0 % taxe communale, 0 % plus-values >1 an, TVA unique à 15 %.",
          "Socle digne de 2 100 €/mois pour handicap lourd vérifié ; chômage des aptes dégressif 80 % (6m) → 50 % (6m) → Emploi Civique Rémunéré garanti 32h/semaine (1 650 €/mois)."
        ],
        articles: [
          { head: "Article 12 — Plafond Fiscal Constitutionnel", body: "Aucune tranche d'impôt sur le revenu ne peut dépasser 25 % et la TVA ne peut excéder 15 % sans référendum citoyen aux deux tiers." },
          { head: "Article 14 — Gain Strictement Croissant au Travail", body: "Toute aide aux bas revenus prend la forme d'un bonus d'activité progressif : travailler une heure de plus augmente toujours mathématiquement le revenu disponible." },
          { head: "Article 15 — Fin du Cirque des Chèques", body: "Éco-chèques, chèques-repas et niches de voitures-salaires sont convertis intégralement en salaire net liquide non pénalisé." }
        ]
      },
      nl: {
        title: "Pijler I — Belastingen, Nettolonen & Einde Werkloosheidsval",
        inspiration: "Overgenomen uit: Zwitserland + Singapore CPF + Estland",
        oldList: [
          "52,6% belastingwig (#1 OESO): 25% verborgen werkgevers-RSZ + 13,07% onbegrensde werknemers-RSZ + 50%-schijf al vanaf €46.440/jaar + ~7% gemeentebelasting.",
          "Gestapelde passieve voordelen (OCMW/werkloosheid + sociaal energietarief + sociale woning + VT + €1 vervoer) halen ~€2.050/mnd waarde — met >90% marginale vallen tot gevolg.",
          "Absurde cheque- en salariswagencarrousel (maaltijdcheques, ecocheques, cafetariaplannen) enkel om ingenieurs nog enigszins normaal te kunnen betalen."
        ],
        newList: [
          "0% Verborgen Werkgevers-RSZ: 100% van de totale loonkost staat transparant als brutoloon op uw loonbrief.",
          "12% Persoonlijke B2-Vault (8% Pensioen/Woning + 4% MediSave): 100% privé-eigendom, kapitaliserend en belastingvrij erfbaar door uw gezin.",
          "Eenvoudige 3-schijventaks: 0% tot €18.000/jr, 15% van €18k–€85k, grondwettelijk plafond van 22% boven €85k. 0% gemeentetaks, 0% meerwaardetaks (>1 jr), 15% vlakke btw.",
          "Waardig inkomen van €2.100/mnd bij erkende zware handicap; werkloosheidsverzekering daalt van 80% (6m) → 50% (6m) → gegarandeerde betaalde Burgerbaan van 32u/week (€1.650/mnd)."
        ],
        articles: [
          { head: "Artikel 12 — Grondwettelijk Belastingplafond", body: "Geen enkele inkomstenbelastingschijf mag 25% overschrijden en de btw blijft maximaal 15%, tenzij goedgekeurd via tweederde burgerreferendum." },
          { head: "Artikel 14 — Werken Loont Altijd Meer", body: "Elke ondersteuning voor lage lonen werkt als een vloeiende werkbonus: elk extra gewerkt uur verhoogt wiskundig altijd het netto besteedbaar inkomen." },
          { head: "Artikel 15 — Afschaffing Loonkoterij", body: "Ecocheques, maaltijdcheques en fiscaal verstoorde salariswagens worden omgezet in puur, onbelast nettoloon." }
        ]
      }
    },

    gov: {
      en: {
        title: "Pillar II — Ending Particratie, 1 Council of 7 & Zero Corruption",
        inspiration: "Borrowed from: Swiss Bundesrat + Singapore CPIB + Estonia Ledger",
        oldList: [
          "Tiny 30,688 km² country crushed under 6 parliaments, 6 governments, Senate, 10 provinces, 19 Brussels mayors, ~48 ministers, and 3,000+ partisan cabinetards.",
          "Particratie: unelected party presidents split €75M+/yr in public subsidies, lock electoral lists, and paralyze government formation for 541 days.",
          "Zero personal consequences when public rail stations, IT projects, or intercommunales run 400% over budget."
        ],
        newList: [
          "End 'Particratie': €0 public party subsidies and 100% open citizen ballots. 100 part-time Militia MPs keep civilian engineering, medical, or trade careers.",
          "1 Executive Council of 7 Technocrat-Statespeople elected individually within 14 days (zero 500-day coalition hostage-taking, zero ministerial cabinets).",
          "Brussels' 19 communes and 6 police zones merge into 1 Capital Canton, 1 Mayor, and 1 Metropolitan Police Force alongside 10 autonomous regional Cantons.",
          "50,000 citizen e-ID signatures veto any law or >€100M contract; every invoice >€500 publishes live on the Open Treasury API; CPIB enforces mandatory 5-yr prison for corruption."
        ],
        articles: [
          { head: "Article 3 — Quadrilingual Civic Peace", body: "All national digital portals operate natively in Dutch, French, German, and English; local cantons govern municipal life without federal linguistic gridlock." },
          { head: "Article 7 — Fiduciary Project Escrow", body: "Public infrastructure contracts must be fixed-price milestone builds; 30% of executive pay sits in 5-year escrow, forfeited upon gross negligence or deficit." },
          { head: "Article 9 — Zero Party Dotations", body: "Taxpayer subsidies to political parties and intercommunale sinecures are permanently abolished." }
        ]
      },
      fr: {
        title: "Pilier II — Fin de la Particratie, 1 Conseil de 7 & Tolérance Zéro Corruption",
        inspiration: "Inspiré par : Conseil Fédéral Suisse + CPIB Singapour + Estonie",
        oldList: [
          "Un petit pays de 30 688 km² écrasé sous 6 parlements, 6 gouvernements, le Sénat, 10 provinces, 19 bourgmestres bruxellois, ~48 ministres et 3 000+ cabinetards.",
          "Particratie absolue : les présidents de partis se partagent >75 M€/an d'argent public, verrouillent les listes et bloquent le pays pendant 541 jours.",
          "Impunité totale lorsque des gares, contrats IT ou intercommunales explosent leurs budgets de 400 %."
        ],
        newList: [
          "Fin de la particratie : 0 € de dotations publiques aux partis et listes 100 % ouvertes. 100 députés de milice à temps partiel gardant leur vrai métier.",
          "1 Conseil Exécutif de 7 membres élus individuellement sous 14 jours (fin définitive des blocages de 500 jours et suppression totale des cabinets ministériels).",
          "Fusion des 19 communes et 6 zones de police de Bruxelles en 1 Canton-Capitale, 1 Maire et 1 Police Métropolitaine, aux côtés de 10 Cantons autonomes.",
          "50 000 signatures e-ID bloquent toute loi ou contrat >100 M€ ; chaque facture >500 € est publique en direct ; 5 ans de prison ferme minimum pour corruption."
        ],
        articles: [
          { head: "Article 3 — Paix Civique Quadrilingue", body: "Tous les services numériques nationaux fonctionnent en néerlandais, français, allemand et anglais, mettant fin aux blocages communautaires." },
          { head: "Article 7 — Séquestre Fiduciaire des Grands Travaux", body: "Tout chantier public est signé à prix ferme ; 30 % de la rémunération exécutive est bloquée 5 ans et perdue en cas de dérapage ou déficit." },
          { head: "Article 9 — Abolition des Dotations aux Partis", body: "Les subsides publics aux partis politiques et jetons d'intercommunales sont définitivement interdits." }
        ]
      },
      nl: {
        title: "Pijler II — Einde Particratie, 1 Raad van 7 & Nultolerantie Corruptie",
        inspiration: "Overgenomen uit: Zwitserse Bondsraad + Singapore CPIB + Estland",
        oldList: [
          "Een zakdoekland van 30.688 km² verpletterd onder 6 parlementen, 6 regeringen, Senaat, 10 provincies, 19 Brusselse burgemeesters, ~48 ministers en 3.000+ kabinetsleden.",
          "Particratie: onverkozen partijvoorzitters verdelen >€75 mln/jr belastinggeld, blokkeren lijsten en gijzelen regeringsvormingen 541 dagen lang.",
          "Nul persoonlijke aansprakelijkheid wanneer stations, IT-projecten of intercommunales 400% over budget gaan."
        ],
        newList: [
          "Breek de particratie: €0 partijdotaties en 100% open kieslijsten. 100 deeltijdse militie-parlementsleden die hun echte baan behouden.",
          "1 Uitvoerende Raad van 7 bestuurders, binnen 14 dagen individueel verkozen per domein (gedaan met 500 dagen stilstand en ministeriële kabinetten).",
          "Fusie van de 19 Brusselse gemeenten en 6 politiezones tot 1 Hoofdstadskanton, 1 Burgemeester en 1 Politiekorps naast 10 autonome Kantons.",
          "50.000 e-ID-handtekeningen blokkeren elke wet of opdracht >€100 mln; elke factuur >€500 live publiek; minstens 5 jaar effectieve cel voor corruptie."
        ],
        articles: [
          { head: "Artikel 3 — Viertalige Burgervrede", body: "Alle nationale digitale diensten werken in het Nederlands, Frans, Duits en Engels; kantons besturen lokaal zonder communautaire gijzeling." },
          { head: "Artikel 7 — Vaste-Prijs Escrow bij Overheidswerven", body: "Openbare werken gebeuren tegen vaste mijlpaalprijzen; 30% van bestuurdersloon zit 5 jaar in escrow en vervalt bij wanbeheer of tekort." },
          { head: "Artikel 9 — Verbod op Partijfinanciering", body: "Overheidsdotaties aan politieke partijen en betaalde intercommunale-postjes worden definitief afgeschaft." }
        ]
      }
    },

    cartels: {
      en: {
        title: "Pillar III — Smart Borders, Drugs & Crushing the Antwerp Cartels",
        inspiration: "Borrowed from: Singapore Tuas Port + Italian 41-bis + Swiss BAZG Customs",
        oldList: [
          "Port of Antwerp-Bruges serves as Europe's #1 cocaine funnel (110+ tonnes seized, far more slipping past) with <10% of risk containers scanned.",
          "Cartels bribe port/police/customs insiders €50k–€100k per lookup, hire 15-year-old 'uithalers' released same day, and throw grenades in Antwerp & shoot Kalashnikovs in Brussels.",
          "Schengen used as an excuse for zero highway monitoring and tens of thousands of unexecuted paper deportation orders (OQTF)."
        ],
        newList: [
          "Automated Fortress Port (Singapore Tuas Model): 100% unmanned AGV robot container yards (zero human access), 100% AI X-ray/muon drive-through scanning funded by €12/TEU fee, and biometric release.",
          "Italian '41-bis' Narco-Isolation & 48h Unexplained Wealth Freeze: Cartel bosses sit in total communications blackout; cash fronts, supercars, and properties without taxed origin are seized in 48h.",
          "15–25 Year 'Insider Sabotage' Sentences for corrupt officials leaking database queries, plus closed vocational custody for minor cartel extractors.",
          "Swiss-Style Smart Border Ring: ANPR highway/rail camera rings + mobile Border Strike Teams, 100% enforced biometric return flights, and 1-month salary fines for cocaine buyers funding cartel violence."
        ],
        articles: [
          { head: "Article 44 — 48-Hour Unexplained Wealth Seizure", body: "Luxury assets or cash fronts exceeding declared taxed income by >€50,000 are frozen in 48h; auction proceeds directly fund Port & Narcotics Police." },
          { head: "Article 45 — Insider Treason & Buyer Deterrence", body: "Database leaks to cartels carry 15–25 years hard prison; recruiting minors carries 20 years; cartel cocaine buyers face 1-month income fines and license suspension." }
        ]
      },
      fr: {
        title: "Pilier III — Frontières Intelligentes, Drogues & Éradication des Cartels d'Anvers",
        inspiration: "Inspiré par : Port Tuas Singapour + 41-bis Italien + Douanes Suisses BAZG",
        oldList: [
          "Le Port d'Anvers-Bruges est devenu l'entonnoir #1 de la cocaïne en Europe (>110 tonnes saisies) car <10 % des conteneurs à risque sont scannés.",
          "Les cartels achètent des taupes (police/douane/port) à 50–100 k€, recrutent des mineurs « uithalers » relâchés le soir même, et multiplient grenades à Anvers et Kalachnikov à Bruxelles.",
          "Schengen sert de prétexte à l'absence de contrôle routier et à des dizaines de milliers d'OQTF papier jamais exécutées."
        ],
        newList: [
          "Port Forteresse Automatisé (Modèle Tuas) : terminaux AGV 100 % sans présence humaine, scan rayons X/muons à 100 % financé par 12 €/EVP, et déblocage biométrique.",
          "Isolement Carcéral « 41-bis » & Gel des Avoirs en 48h : chefs narco coupés de toute communication ; voitures de luxe, commerces écrans et immeubles sans revenus déclarés saisis en 48h.",
          "15 à 25 Ans de Prison pour « Sabotage Interne » contre tout agent vendant des accès, et centres fermés de rééducation métier pour mineurs extracteurs.",
          "Anneau Frontalier Intelligent (Modèle Suisse) : portiques ANPR + brigades mobiles, vols de retour effectifs, et amende d'1 mois de salaire + retrait de permis pour les acheteurs finançant les cartels."
        ],
        articles: [
          { head: "Article 44 — Saisie des Richesses Injustifiées en 48h", body: "Tout patrimoine dépassant de >50 000 € les revenus taxés inverse la charge de la preuve et finance directement la brigade portuaire et antidrogue." },
          { head: "Article 45 — Trahison Interne & Fin de l'Hypocrisie", body: "Vendre des données aux cartels vaut 15–25 ans fermes ; recruter un mineur vaut 20 ans ; acheter de la cocaïne des cartels entraîne amende indexée et suspension de permis/passeport." }
        ]
      },
      nl: {
        title: "Pijler III — Slimme Grenzen, Drugs & Uitroeiing Antwerpse Narcokartels",
        inspiration: "Overgenomen uit: Singapore Tuas + Italiaanse 41-bis + Zwitserse Douane",
        oldList: [
          "Haven van Antwerpen-Brugge fungeert als Europa's #1 cocaïnetrechter (>110 ton onderschept) doordat <10% van de risicocontainers wordt gescand.",
          "Kartels kopen corrupte mollen bij politie/douane/haven om voor €50k–€100k, ronselen 15-jarige uithalers die dezelfde dag vrijkomen en plegen aanslagen in Antwerpen en Brussel.",
          "Schengen wordt misbruikt als excuus voor nul grenscontrole en tienduizenden onuitgevoerde papieren uitwijzingsbevelen."
        ],
        newList: [
          "Onbemande Vestinghaven (Singapore Tuas-model): 100% geautomatiseerde AGV-robotkaaien zonder menselijke toegang, 100% AI röntgen/muon-scan via €12/TEU vrachtheffing en biometrische vrijgave.",
          "Italiaans '41-bis' Isolatieregime & 48u Vermogensbevriezing: kartelkopstukken in totale communicatie-black-out; onverklaarde luxewagens, cashwinkels en vastgoed binnen 48u bevroren.",
          "15–25 Jaar Cel voor 'Interne Sabotage' voor elke ambtenaar of havenmedewerker die data lekt, plus gesloten vakopleiding voor minderjarige uithalers.",
          "Zwitserse Slimme Grensring: ANPR-snelwegringen + mobiele grensteams, effectieve terugvluchten en boete van 1 maandloon + rijbewijsintrekking voor cocaïnekopers die kartelgeweld financieren."
        ],
        articles: [
          { head: "Artikel 44 — Bevriezing Onverklaard Vermogen binnen 48u", body: "Vermogen dat >€50.000 boven aangegeven belast inkomen ligt keert de bewijslast om; verbeurd kartelgeld financiert rechtstreeks haven- en drugspolitie." },
          { head: "Artikel 45 — Landsverraad door Mollen & Kopersaanpak", body: "Datalekken naar kartels leveren 15–25 jaar cel op; ronselen van minderjarigen 20 jaar; kopers van kartelcocaïne krijgen inkomensboetes en intrekking rijbewijs/paspoort." }
        ]
      }
    },

    justice: {
      en: {
        title: "Pillar IV — 72h Fast-Track Justice, Visible Police & Street Safety",
        inspiration: "Borrowed from: Singapore + Switzerland + Japan",
        oldList: [
          "Multi-year court backlogs, paper-filled registries, and non-execution of short prison sentences—creating total street impunity.",
          "Transit hubs degraded by harassment, vandalism, and open drug use while police spend 70% of shifts typing administrative forms.",
          "Automatic early release at 1/3 of sentence (Loi Lejeune) even for violent repeat offenders."
        ],
        newList: [
          "72-Hour Digital Summary Courts for theft, vandalism, fare evasion, and intimidation—100% of handed sentences executed immediately.",
          "Minor non-violent offenses require 100% victim financial restitution first + GPS-monitored Weekend Civic Cleanup starting the same week.",
          "Violent crime, weapons, and assaults on emergency workers carry full mandatory custodial terms in work-structured prisons.",
          "High-visibility neighborhood foot/bike beat officers freed from 70% of paperwork + mandatory closed medical detox clearing open-air station drug scenes."
        ],
        articles: [
          { head: "Article 21 — Certainty Over Severity", body: "Zero sentence may go unexecuted for lack of capacity; victim restitution takes absolute priority over state fines." },
          { head: "Article 23 — Clean & Respectful Commons", body: "Illegal dumping, graffiti, and street intimidation incur instant income-indexed fines cleared via e-ID." }
        ]
      },
      fr: {
        title: "Pilier IV — Justice en 72h, Police de Terrain & Sécurité des Rues",
        inspiration: "Inspiré par : Singapour + Suisse + Japon",
        oldList: [
          "Arriéré judiciaire de plusieurs années, greffes papier et non-exécution des courtes peines créant un sentiment d'impunité totale.",
          "Gares dégradées par le harcèlement, le vandalisme et le crack à ciel ouvert pendant que les policiers passent 70 % du temps en paperasse.",
          "Libération anticipée automatique au tiers de la peine (Loi Lejeune) même pour des multirécidivistes violents."
        ],
        newList: [
          "Tribunaux Numériques Rapides en 72h pour vols, dégradations et agressions — 100 % des peines prononcées sont exécutées immédiatement.",
          "Délits mineurs sans violence : indemnisation intégrale de la victime d'abord + Travaux Civiques de Week-end sous bracelet GPS dès la même semaine.",
          "Crimes violents, armes et agressions sur policiers/secouristes : peines fermes intégrales en prisons-ateliers structurées par le travail.",
          "Patrouilles pédestres et cyclistes de proximité libérées de 70 % de paperasse + désintoxication médicale fermée libérant immédiatement les gares."
        ],
        articles: [
          { head: "Article 21 — Certitude de la Sanction", body: "Aucune peine prononcée ne peut rester inexécutée ; le remboursement de la victime prime toujours sur les amendes de l'État." },
          { head: "Article 23 — Respect de l'Espace Public", body: "Dépôts clandestins, tags et harcèlement de rue entraînent des amendes immédiates indexées sur le revenu." }
        ]
      },
      nl: {
        title: "Pijler IV — 72u-Snelrecht, Zichtbare Wijkpolitie & Straatveiligheid",
        inspiration: "Overgenomen uit: Singapore + Zwitserland + Japan",
        oldList: [
          "Jarenlange gerechtelijke achterstand, papieren griffies en straffeloosheid op korte celstraffen ondermijnen elk gezag.",
          "Stationsbuurten verkommeren door overlast, vandalisme en openlijk druggebruik terwijl agenten verdrinken in pv-administratie.",
          "Automatische vervroegde vrijlating na 1/3 straf (Wet-Lejeune), zelfs bij gewelddadige veelplegers."
        ],
        newList: [
          "72-Uurs Digitale Snelrechtbanken voor diefstal, vandalisme en intimidatie — 100% van de uitgesproken straffen wordt meteen uitgevoerd.",
          "Lichte niet-gewelddadige feiten: eerst 100% schadevergoeding aan het slachtoffer + GPS-gecontroleerde Weekend-Herstelarbeid in dezelfde week.",
          "Geweldsmisdrijven, wapendracht en geweld tegen hulpverleners leiden tot volledige effectieve straffen in werkgevangenissen.",
          "Zichtbare wijkagenten te voet en per fiets verlost van 70% papierwerk + verplichte gesloten medische ontwenning maakt stations meteen veilig."
        ],
        articles: [
          { head: "Artikel 21 — Zekerheid van Strafuitvoering", body: "Geen enkele uitgesproken straf blijft onuitgevoerd; schadevergoeding aan het slachtoffer gaat altijd vóór staatsboetes." },
          { head: "Artikel 23 — Nette & Veilige Publieke Ruimte", body: "Sluikstorten, graffiti en straatintimidatie krijgen directe inkomensgebonden boetes via e-ID." }
        ]
      }
    },

    immigration: {
      en: {
        title: "Pillar V — Points-Based Immigration & Contribution Contract",
        inspiration: "Borrowed from: Australia + Switzerland + Denmark",
        oldList: [
          "Months of bureaucratic work-permit red tape for global engineers and founders, paired with multi-year asylum backlogs and unexecuted returns.",
          "Immediate access to non-contributory welfare funnels without prior tax contribution, straining municipal budgets and social cohesion."
        ],
        newList: [
          "48-Hour Digital Talent Pass for global STEM engineers, doctors, researchers, and skilled tradespeople with a verified ≥€55,000 offer and clean record.",
          "Transparent 100-Point Merit Grid for general immigration (shortage skills, qualifications, employment contract, NL/FR/DE/EN fluency).",
          "5-Year Contribution Rule: newcomers build their own B2-Vault from Day 1, while non-contributory solidarity welfare requires 5 full years of tax-paying work.",
          "30-day asylum rulings: genuine persecuted refugees get immediate work rights and intensive language onboarding; rejected claims or serious violent felonies trigger enforced return."
        ],
        articles: [
          { head: "Article 28 — Earned Citizenship at Year 7", body: "Naturalization requires 5+ years of net fiscal contribution, clean criminal record, B1 local language mastery, and passing the Constitutional Civic Exam." },
          { head: "Article 29 — Rule-of-Law Residence Condition", body: "Any non-citizen convicted of a violent, sexual, or organized-crime felony automatically forfeits residence upon sentence completion." }
        ]
      },
      fr: {
        title: "Pilier V — Immigration à Points & Contrat de Contribution",
        inspiration: "Inspiré par : Australie + Suisse + Danemark",
        oldList: [
          "Des mois de paperasse pour recruter un ingénieur étranger, combinés à des années d'arriéré d'asile et des retours non exécutés.",
          "Accès aux aides sociales non contributives sans années de cotisation préalable, saturant les CPAS communaux."
        ],
        newList: [
          "Talent Pass Numérique en 48h pour ingénieurs STEM, médecins, chercheurs et métiers techniques disposant d'un contrat ≥55 000 € et d'un casier vierge.",
          "Grille transparente sur 100 Points pour l'immigration économique (métiers en pénurie, diplômes, contrat signé, maîtrise NL/FR/DE/EN).",
          "Règle des 5 Ans de Cotisation : B2-Vault actif dès le Jour 1, mais 5 ans de travail fiscalisé requis avant toute aide sociale non contributive.",
          "Asile tranché en 30 jours : droit au travail immédiat et cours intensifs pour les vrais réfugiés ; retour effectif en cas de rejet ou crime grave."
        ],
        articles: [
          { head: "Article 28 — Citoyenneté Méritée à l'An 7", body: "La naturalisation exige 5+ années de contribution fiscale nette, un casier vierge, le niveau B1 linguistique et l'examen civique constitutionnel." },
          { head: "Article 29 — Respect Impératif des Lois", body: "Tout non-citoyen condamné pour crime violent, sexuel ou mafieux perd automatiquement son titre de séjour." }
        ]
      },
      nl: {
        title: "Pijler V — Puntenmigratie & Bijdragecontract",
        inspiration: "Overgenomen uit: Australië + Zwitserland + Denemarken",
        oldList: [
          "Maandenlange vergunningsrompslomp voor buitenlandse topingenieurs, gecombineerd met jarenlange asielachterstand en niet-uitgevoerde terugkeer.",
          "Toegang tot niet-contributieve bijstand zonder voorafgaande bijdrage legt zware druk op gemeentelijke OCMW-budgetten."
        ],
        newList: [
          "48-Uurs Digitale Talent Pass voor STEM-ingenieurs, artsen, onderzoekers en vaklui met een geverifieerd aanbod ≥€55.000 en blanco strafblad.",
          "Transparant 100-Puntenrooster voor arbeidsmigratie (knelpuntberoep, diploma/vakmanschap, arbeidscontract, NL/FR/DE/EN-kennis).",
          "5-Jarenregel: nieuwkomers bouwen vanaf Dag 1 hun eigen B2-Vault op, maar niet-contributieve bijstand vereist 5 volle jaren belastingbetalend werk.",
          "Asieluitspraak binnen 30 dagen: echte vluchtelingen krijgen meteen werk- en taalonthaal; afgewezen dossiers of zware misdrijven leiden tot effectieve terugkeer."
        ],
        articles: [
          { head: "Artikel 28 — Verdiend Staatsburgerschap in Jaar 7", body: "Naturalisatie vereist 5+ jaar netto fiscale bijdrage, blanco strafblad, B1-taalbeheersing en slagen voor het Grondwettelijk Burgerexamen." },
          { head: "Artikel 29 — Rechtsstaat als Verblijfsvoorwaarde", body: "Elke niet-staatsburger veroordeeld voor een gewelds-, zeden- of kartelmisdrijf verliest automatisch zijn verblijfsrecht." }
        ]
      }
    },

    social: {
      en: {
        title: "Pillar VI — Healthcare Without Mutualités, Funded Pensions & Mastery Schools",
        inspiration: "Borrowed from: Singapore 3M + Swiss Dual Apprenticeships + Estonia PISA",
        oldList: [
          "5 political sickness funds (mutualités/ziekenfondsen) duplicating €1.2B+ in overhead just to process statutory reimbursements.",
          "100% unfunded state PAYG pension headed toward demographic deficit while taxing young engineers heavily.",
          "Declining PISA math/science scores, severe teacher burnout, classroom indiscipline, and snobbery toward technical trades."
        ],
        newList: [
          "1 Instant Health Clearinghouse (swipe e-ID, settled in 2s) + 4% personal MediSave for routine care + 100% public MediShield for cancer, surgery, and chronic illness above €1,200/yr.",
          "Funded Dual Pension: guaranteed Pillar 1 citizen floor (€1,450/mo) + your compounding 8% B2-Vault (€400k–€900k+ career wealth). Accrued BE 1.0 rights honored via transition bonds.",
          "Estonian STEM/phonics rigor + trilingual schools (NL/FR/EN) + Swiss paid engineering & technical apprenticeships from age 15.",
          "+35% teacher pay linked to student mastery, zero ministry busywork, and smartphone-free, high-respect classrooms."
        ],
        articles: [
          { head: "Article 33 — Zero Medical Bankruptcy", body: "Annual out-of-pocket catastrophic medical exposure is constitutionally capped at €1,200; MediFund covers 100% for verified disabled and indigent citizens." },
          { head: "Article 36 — Private Property in Retirement", body: "Every euro inside a citizen's B2-Vault is constitutionally protected private property, immune from state seizure and inheritable tax-free." }
        ]
      },
      fr: {
        title: "Pilier VI — Santé Sans Mutuelles, Pensions Capitalisées & Écoles d'Excellence",
        inspiration: "Inspiré par : 3M Singapour + Apprentissage Suisse + PISA Estonie",
        oldList: [
          "5 mutuelles politisées gaspillant >1,2 Md€/an en frais administratifs redondants pour rembourser les mêmes soins légaux.",
          "Pension d'État 100 % par répartition menacée par la démographie tout en surtaxant les jeunes actifs.",
          "Chute libre aux tests PISA en maths/lecture, pénurie d'enseignants, indiscipline scolaire et mépris des filières techniques."
        ],
        newList: [
          "1 Compensation Santé Instantanée (carte e-ID réglée en 2s) + 4 % MediSave personnel + Bouclier public couvrant 100 % des cancers, chirurgies et maladies lourdes au-delà de 1 200 €/an.",
          "Double Pension Financée : socle citoyen Pilier 1 garanti (1 450 €/mois) + votre B2-Vault capitalisé à 8 % (400 à 900 k€+ sur une carrière). Droits acquis BE 1.0 honorés intégralement.",
          "Exigence STEM estonienne + écoles trilingues (NL/FR/EN) dès 6 ans + apprentissage dual suisse rémunéré en entreprise dès 15 ans.",
          "Salaires enseignants +35 % liés au mérite, zéro paperasse ministérielle, écoles sans smartphones et respect strict de l'autorité."
        ],
        articles: [
          { head: "Article 33 — Zéro Faillite Médicale", body: "Le reste à charge annuel maximal est plafonné à 1 200 € par citoyen ; MediFund couvre 100 % pour les personnes handicapées ou démunies." },
          { head: "Article 36 — Propriété Privée de l'Épargne Retraite", body: "Chaque euro du B2-Vault est une propriété privée constitutionnellement inviolable et transmissible sans droits de succession." }
        ]
      },
      nl: {
        title: "Pijler VI — Zorg Zonder Ziekenfondsen, Gekapitaliseerd Pensioen & Topscholen",
        inspiration: "Overgenomen uit: Singapore 3M + Zwitsers Duaal Leren + Estland PISA",
        oldList: [
          "5 verzuilde ziekenfondsen verspillen >€1,2 mrd/jaar aan dubbele administratie voor identieke wettelijke terugbetalingen.",
          "100% ongedekt omslagpensioen stevent af op vergrijzingstekorten terwijl jonge werkenden zwaar betalen.",
          "Dalende PISA-scores voor wiskunde en lezen, lerarentekort, klaschaos en neerkijken op technisch vakmanschap."
        ],
        newList: [
          "1 Directe Digitale Zorgafrekening (e-ID in 2 sec) + 4% eigen MediSave + 100% publiek MediShield voor kanker, operaties en chronische zorg boven €1.200/jr.",
          "Gedekt Dubbel Pensioen: gegarandeerde Pijler 1-burgervloer (€1.450/mnd) + uw groeiende 8% B2-Vault (€400k–€900k+ loopbaanvermogen). Opgebouwde BE 1.0-rechten 100% gewaarborgd.",
          "Estse STEM- en leesfocus + drietalig onderwijs (NL/FR/EN) + Zwitserse betaalde ingenieurs- en vakleerplaatsen vanaf 15 jaar.",
          "+35% lerarenloon gekoppeld aan leerwinst, nul planlast, smartphonevrije klassen en afdwingbaar respect."
        ],
        articles: [
          { head: "Artikel 33 — Nul Medische Faillissementen", body: "Eigen bijdrage bij zware zorg is grondwettelijk begrensd op €1.200/jaar; MediFund dekt 100% voor erkende gehandicapten en minvermogenden." },
          { head: "Artikel 36 — Privé-Eigendom van Pensioenkapitaal", body: "Elke euro op uw B2-Vault is grondwettelijk beschermd privébezit, onaantastbaar voor politici en belastingvrij erfbaar." }
        ]
      }
    },

    digital: {
      en: {
        title: "Pillar VII — Zero-Bureaucracy Digital State, Nuclear Power & Housing",
        inspiration: "Borrowed from: Estonia X-Road + Regulatory Guillotine + Swiss Grid",
        oldList: [
          "Mandatory €1,500+ notary fees to incorporate a simple company and up to 12.5% registration duties blocking young families from homeownership.",
          "20 years of nuclear phase-out zig-zags burdening industry with expensive power, plus 3-year building permit paralysis."
        ],
        newList: [
          "Once-Only X-Road Digital State: government is forbidden from asking twice for data it holds. 30-second 1-tap annual tax confirmation.",
          "Start a company in 5 minutes for €25 (zero notary monopoly); 0% corporate tax on reinvested profits; property transfer tax cut to a 0.5% digital registry fee.",
          "'1 Rule In, 2 Rules Out' + automatic 7-year sunset clause on every regulation unless Parliament proves measurable positive ROI.",
          "Full nuclear fleet extension + standardized SMR deployment for cheap power, plus 60-day automatic by-right building permits."
        ],
        articles: [
          { head: "Article 40 — The Regulatory Guillotine", body: "Every compliance statute expires automatically on its 7th anniversary unless re-ratified with an independent engineering cost-benefit audit." },
          { head: "Article 42 — 60-Day Silence-Is-Consent Permitting", body: "Any residential or industrial build conforming to published structural and zoning parameters is automatically approved on Day 60." }
        ]
      },
      fr: {
        title: "Pilier VII — État Digital Zéro Paperasse, Nucléaire & Logement",
        inspiration: "Inspiré par : X-Road Estonie + Guillotine Réglementaire + Réseau Suisse",
        oldList: [
          "Frais de notaire obligatoires de >1 500 € pour créer une société et jusqu'à 12,5 % de droits d'enregistrement bloquant l'achat d'un logement.",
          "20 ans de zigzags sur la sortie du nucléaire renchérissant l'électricité, et 3 ans d'attente pour un permis de bâtir."
        ],
        newList: [
          "État Numérique « Une Seule Fois » (X-Road) : interdiction légale de redemander une donnée déjà connue. Déclaration fiscale validée en 30 secondes.",
          "Création d'entreprise en 5 minutes pour 25 € (fin du monopole notarial) ; 0 % d'impôt sur bénéfices réinvestis ; droits d'achat immobilier réduits à 0,5 %.",
          "« 1 Règle Entrante, 2 Abrogées » + clause d'extinction automatique à 7 ans sur toute réglementation sans audit positif prouvé.",
          "Prolongation nucléaire complète + déploiement SMR standardisés, et permis de bâtir approuvé d'office en 60 jours."
        ],
        articles: [
          { head: "Article 40 — Guillotine Réglementaire à 7 Ans", body: "Toute norme administrative expire automatiquement après 7 ans sauf revalidation appuyée par un audit coût-bénéfice indépendant." },
          { head: "Article 42 — Permis de Bâtir en 60 Jours", body: "Tout projet conforme aux règles objectives d'urbanisme et de sécurité est réputé approuvé d'office au 60e jour." }
        ]
      },
      nl: {
        title: "Pijler VII — Digitale Staat Zonder Papiermolen, Kernenergie & Wonen",
        inspiration: "Overgenomen uit: Estland X-Road + Regel-Guillotine + Zwitsers Net",
        oldList: [
          "Verplichte notariskosten >€1.500 voor een eenvoudige vennootschap en tot 12,5% registratierechten die jonge gezinnen van een eigen woning houden.",
          "20 jaar gezwabber rond de kernuitstap met dure industriele stroom en 3 jaar vergunningsstilstand tot gevolg."
        ],
        newList: [
          "Once-Only X-Road Digitale Staat: verboden om burgers tweemaal dezelfde info te vragen. Belastingaangifte bevestigd met 1 klik in 30 seconden.",
          "Start een bedrijf in 5 minuten voor €25 (gedaan met notarismonopolie); 0% belasting op herinvestering; woonregistratierecht verlaagd naar 0,5%.",
          "'1 Regel Erin, 2 Eruit' + automatische vervaldatum na 7 jaar op elke verordening zonder bewezen netto-opbrengst.",
          "Volledige verlenging kerncentrales + SMR-uitrol voor betaalbare stroom, plus automatische 60-dagen bouwvergunning."
        ],
        articles: [
          { head: "Artikel 40 — De 7-Jarige Regel-Guillotine", body: "Elke administratieve norm vervalt automatisch na 7 jaar tenzij herbevestigd na een onafhankelijke kosten-batenanalyse." },
          { head: "Artikel 42 — 60-Dagen Vergunning van Rechtswege", body: "Elk bouwproject dat voldoet aan gepubliceerde bouw- en veiligheidsnormen is op Dag 60 automatisch goedgekeurd." }
        ]
      }
    }
  },

  // --- 4. Localized 5-Year Turnaround Game Scenarios ---
  gameRounds: [
    {
      id: 1,
      en: {
        title: "Year 1 Crisis — Grenades in Antwerp & Cocaine Flooding the Port",
        prompt: "Cartels bribe insiders €80k per container lookup, hire 15-year-old 'uithalers', and detonate grenades in residential Antwerp while <10% of risk cargo is scanned. Your move?",
        choices: [
          {
            tag: "Belgium 1.0 Reflex",
            label: "Create an inter-ministerial taskforce across 6 governments & order a 2-year study",
            delta: { netPay: 0, safety: -12, budget: -0.4, trust: -14 },
            outcome: "Cartels laugh: cocaine volume hits 150t/yr and turf shootings spread across Brussels stations."
          },
          {
            tag: "Half-Measure",
            label: "Add 80 federal port police officers manually checking random containers",
            delta: { netPay: 0, safety: +5, budget: -0.2, trust: +3 },
            outcome: "Slightly more seizures, but static PIN codes and human container stacks remain wide open to €80k bribes."
          },
          {
            tag: "Belgium 2.0 Reform",
            label: "Automate stacks (0 human access), 100% X-ray via €12/TEU fee, 41-bis isolation & 48h wealth freeze",
            delta: { netPay: +120, safety: +22, budget: +0.6, trust: +18 },
            outcome: "Breakthrough! 'Uithalers' are physically locked out, €420M in cartel supercars & properties are seized, and shipping switches away from Antwerp's black market."
          }
        ]
      },
      fr: {
        title: "Crise An 1 — Grenades à Anvers & Raz-de-Marée de Cocaïne au Port",
        prompt: "Les cartels soudoient des taupes à 80 k€, recrutent des mineurs « uithalers » et font exploser des grenades à Anvers pendant que <10 % des conteneurs à risque sont scannés. Que décidez-vous ?",
        choices: [
          {
            tag: "Réflexe Belgique 1.0",
            label: "Créer une task-force entre les 6 gouvernements et commander un rapport sur 2 ans",
            delta: { netPay: 0, safety: -12, budget: -0.4, trust: -14 },
            outcome: "Les cartels prospèrent : les saisies ratées explosent et les fusillades s'étendent aux gares bruxelloises."
          },
          {
            tag: "Demi-Mesure",
            label: "Ajouter 80 policiers fédéraux contrôlant manuellement quelques conteneurs",
            delta: { netPay: 0, safety: +5, budget: -0.2, trust: +3 },
            outcome: "Légère hausse des saisies, mais les codes PIN piratables et l'accès humain aux quais restent vulnérables."
          },
          {
            tag: "Réforme Belgique 2.0",
            label: "Quais AGV sans humains, scan X-ray 100 % (12 €/EVP), régime 41-bis et gel des avoirs en 48h",
            delta: { netPay: +120, safety: +22, budget: +0.6, trust: +18 },
            outcome: "Succès décisif ! Les « uithalers » ne peuvent plus entrer, 420 M€ d'avoirs narco sont saisis et autofinancent la police."
          }
        ]
      },
      nl: {
        title: "Jaar 1 Crisis — Granaten in Antwerpen & Cocaïnevloed in de Haven",
        prompt: "Kartels kopen mollen om voor €80k per containercheck, ronselen 15-jarige uithalers en gooien granaten terwijl <10% van risicocargo gescand wordt. Wat doet u?",
        choices: [
          {
            tag: "België 1.0 Reflex",
            label: "Richt een werkgroep op tussen 6 regeringen en bestel een tweejarige studie",
            delta: { netPay: 0, safety: -12, budget: -0.4, trust: -14 },
            outcome: "Kartels vieren feest: smokkelvolumes breken records en schietpartijen breiden uit naar Brusselse stations."
          },
          {
            tag: "Halve Maatregel",
            label: "Zet 80 extra scheepvaartagenten in voor manuele steekproeven",
            delta: { netPay: 0, safety: +5, budget: -0.2, trust: +3 },
            outcome: "Iets meer vangsten, maar pincodefraude en menselijke toegang tot de stacks blijven wagenwijd open."
          },
          {
            tag: "België 2.0 Hervorming",
            label: "Onbemande AGV-stacks, 100% röntgenscan (€12/TEU), 41-bis isolatie & 48u vermogensbeslag",
            delta: { netPay: +120, safety: +22, budget: +0.6, trust: +18 },
            outcome: "Doorbraak! Uithalers kunnen fysiek niet meer bij containers en €420 mln aan kartelvastgoed en luxewagens wordt verbeurdverklaard."
          }
        ]
      }
    },

    {
      id: 2,
      en: {
        title: "Year 2 Crisis — 541-Day Government Deadlock & 19 Brussels Baronies",
        prompt: "Party presidents block coalition talks while collecting €75M/yr in subsidies, and Brussels' 19 communes & 6 police zones blame each other for budget deficits and street crime.",
        choices: [
          {
            tag: "Belgium 1.0 Reflex",
            label: "Appoint 8 extra State Secretaries and borrow €4B to buy coalition peace",
            delta: { netPay: -90, safety: -5, budget: -1.1, trust: -16 },
            outcome: "Public debt spikes further, ministerial cabinets swell past 3,500 political staffers, and nothing is reformed."
          },
          {
            tag: "Half-Measure",
            label: "Cut ministerial salaries by 5% symbolically while keeping all 6 parliaments",
            delta: { netPay: 0, safety: 0, budget: +0.1, trust: -2 },
            outcome: "Pure PR gesture: €6B+ in duplicate regional administration and particratie gridlock continue untouched."
          },
          {
            tag: "Belgium 2.0 Reform",
            label: "Replace 6 govts with 1 Council of 7 + 1 Brussels Mayor/Police, €0 party subsidies & Open Treasury API",
            delta: { netPay: +420, safety: +12, budget: +2.1, trust: +22 },
            outcome: "Historic cleanup! Administrative bloat drops by 5.4% of GDP, Brussels gets unified policing, and every €500+ invoice goes live online."
          }
        ]
      },
      fr: {
        title: "Crise An 2 — 541 Jours Sans Gouvernement & 19 Baronnies Bruxelloises",
        prompt: "Les présidents de partis bloquent le pays tout en encaissant 75 M€/an de dotations, et les 19 communes et 6 zones de police de Bruxelles se rejettent la faute.",
        choices: [
          {
            tag: "Réflexe Belgique 1.0",
            label: "Nommer 8 secrétaires d'État supplémentaires et emprunter 4 Md€ pour acheter un accord",
            delta: { netPay: -90, safety: -5, budget: -1.1, trust: -16 },
            outcome: "La dette dérape, les cabinets dépassent 3 500 personnes et la paralysie institutionnelle demeure."
          },
          {
            tag: "Demi-Mesure",
            label: "Baisser symboliquement de 5 % le salaire des ministres en gardant les 6 parlements",
            delta: { netPay: 0, safety: 0, budget: +0.1, trust: -2 },
            outcome: "Pur effet d'annonce : les milliards de doublons administratifs et la particratie restent intacts."
          },
          {
            tag: "Réforme Belgique 2.0",
            label: "1 Conseil de 7 + 1 Maire/Police unique à Bruxelles, 0 € aux partis et API du Trésor ouverte",
            delta: { netPay: +420, safety: +12, budget: +2.1, trust: +22 },
            outcome: "Choc de clarté ! Les frais d'État chutent de 5,4 % du PIB, Bruxelles unifie sa police et chaque facture >500 € devient publique."
          }
        ]
      },
      nl: {
        title: "Jaar 2 Crisis — 541 Dagen Stilstand & 19 Brusselse Baronieën",
        prompt: "Partijvoorzitters blokkeren de formatie terwijl ze €75 mln/jr dotaties opstrijken, en de 19 Brusselse gemeenten en 6 politiezones schuiven elkaar de schuld toe.",
        choices: [
          {
            tag: "België 1.0 Reflex",
            label: "Benoem 8 extra staatssecretarissen en leen €4 mrd om een akkoord af te kopen",
            delta: { netPay: -90, safety: -5, budget: -1.1, trust: -16 },
            outcome: "De staatsschuld ontspoort verder, kabinetten groeien tot 3.500 postjes en er verandert structureel niets."
          },
          {
            tag: "Halve Maatregel",
            label: "Verlaag ministerlonen symbolisch met 5% maar behoud alle 6 parlementen",
            delta: { netPay: 0, safety: 0, budget: +0.1, trust: -2 },
            outcome: "Symboolpolitiek: miljarden aan dubbele administratie en particratische blokkades blijven gewoon bestaan."
          },
          {
            tag: "België 2.0 Hervorming",
            label: "1 Raad van 7 + 1 Brusselse Burgemeester/Politie, €0 partijdotatie & Open Schatkist-API",
            delta: { netPay: +420, safety: +12, budget: +2.1, trust: +22 },
            outcome: "Historische opkuis! Bestuurskosten dalen met 5,4% BBP, Brussel krijgt één politiecommando en elke factuur >€500 staat live online."
          }
        ]
      }
    },

    {
      id: 3,
      en: {
        title: "Year 3 Crisis — Engineer Brain Drain vs. The Inactivity Trap",
        prompt: "Young engineers leave for Zurich because €5,750 employer cost yields only €2,831 net, while stacked non-work benefits yield ~€2,050/mo for 0 hours worked.",
        choices: [
          {
            tag: "Belgium 1.0 Reflex",
            label: "Invent a new €150 'innovation voucher' and raise top tax on >€50k earners",
            delta: { netPay: -110, safety: 0, budget: -0.6, trust: -12 },
            outcome: "Even more engineers emigrate; HR departments drown in voucher rules and employment stays stuck at 72%."
          },
          {
            tag: "Half-Measure",
            label: "Trim employee ONSS by 1% funded by a 22% VAT hike",
            delta: { netPay: +45, safety: 0, budget: 0.0, trust: -3 },
            outcome: "Higher prices eat the tiny paycheck gain; the inactivity trap at the bottom remains >90%."
          },
          {
            tag: "Belgium 2.0 Reform",
            label: "0% employer ONSS, 12% personal B2-Vault, 0%/15%/22% tax + 32h Civic Work after 12m",
            delta: { netPay: +1450, safety: +4, budget: +1.4, trust: +20 },
            outcome: "Game-changer! Mid-engineer wealth jumps past €5,200/mo, employment surges toward 82%, and truly disabled citizens get €2,100/mo."
          }
        ]
      },
      fr: {
        title: "Crise An 3 — Fuite des Ingénieurs vs. Piège à l'Emploi",
        prompt: "Les jeunes ingénieurs partent en Suisse car 5 750 € de coût employeur ne laissent que 2 831 € nets, à peine plus que les ~2 050 € d'aides cumulées sans travailler.",
        choices: [
          {
            tag: "Réflexe Belgique 1.0",
            label: "Créer un « chèque-innovation » de 150 € et taxer davantage les salaires >50 k€",
            delta: { netPay: -110, safety: 0, budget: -0.6, trust: -12 },
            outcome: "L'exode des cerveaux s'accélère et le taux d'emploi reste bloqué à 72 %."
          },
          {
            tag: "Demi-Mesure",
            label: "Baisser l'ONSS salarié de 1 % financé par une hausse de la TVA à 22 %",
            delta: { netPay: +45, safety: 0, budget: 0.0, trust: -3 },
            outcome: "L'inflation annule le maigre gain net et le piège à l'emploi reste supérieur à 90 %."
          },
          {
            tag: "Réforme Belgique 2.0",
            label: "0 % ONSS patronal, 12 % B2-Vault privé, impôt 0/15/22 % + Emploi Civique 32h après 12 mois",
            delta: { netPay: +1450, safety: +4, budget: +1.4, trust: +20 },
            outcome: "Tournant économique ! L'ingénieur dépasse 5 200 €/mois (net + coffre), l'emploi grimpe vers 82 % et le vrai handicap reçoit 2 100 €."
          }
        ]
      },
      nl: {
        title: "Jaar 3 Crisis — Braindrain van Ingenieurs vs. Werkloosheidsval",
        prompt: "Jonge ingenieurs verhuizen naar Zürich omdat €5.750 loonkost slechts €2.831 netto oplevert—amper meer dan ~€2.050/mnd gestapelde uitkeringen zonder werk.",
        choices: [
          {
            tag: "België 1.0 Reflex",
            label: "Bedenk een nieuwe 'innovatiecheque' van €150 en verhoog de taks boven €50k",
            delta: { netPay: -110, safety: 0, budget: -0.6, trust: -12 },
            outcome: "Nog meer talent vertrekt; HR verzuipt in chequeregels en de werkzaamheid blijft steken op 72%."
          },
          {
            tag: "Halve Maatregel",
            label: "Verlaag werknemers-RSZ met 1% betaald via 22% btw",
            delta: { netPay: +45, safety: 0, budget: 0.0, trust: -3 },
            outcome: "Duurdere winkelkar vreet de kleine loonbonus op; de werkloosheidsval blijft onopgelost."
          },
          {
            tag: "België 2.0 Hervorming",
            label: "0% werkgevers-RSZ, 12% eigen B2-Vault, 0/15/22% taks + 32u Burgerbaan na 12m",
            delta: { netPay: +1450, safety: +4, budget: +1.4, trust: +20 },
            outcome: "Economische sprong! Ingenieurswelvaart stijgt boven €5.200/mnd, werkzaamheid groeit richting 82% en zwaar gehandicapten krijgen €2.100/mnd."
          }
        ]
      }
    },

    {
      id: 4,
      en: {
        title: "Year 4 Crisis — Street Impunity, Unexecuted Sentences & Paper OQTFs",
        prompt: "Repeat offenders with 14 prior arrests roam Brussels Midi because sentences <3 years aren't executed and paper deportation orders rely on voluntary departure.",
        choices: [
          {
            tag: "Belgium 1.0 Reflex",
            label: "Issue a circular asking prosecutors to prioritize only major homicides",
            delta: { netPay: 0, safety: -14, budget: 0.0, trust: -15 },
            outcome: "Commuters and shopkeepers abandon station neighborhoods as repeat street crime becomes risk-free."
          },
          {
            tag: "Half-Measure",
            label: "Install more CCTV cameras without changing court speed or sentence execution",
            delta: { netPay: 0, safety: +2, budget: -0.1, trust: -1 },
            outcome: "Crimes are filmed in 4K HD, then sit in paper court registries for 3 years with zero consequence."
          },
          {
            tag: "Belgium 2.0 Reform",
            label: "72h digital courts, 100% sentence execution (victim restitution + work prison), ANPR border ring & enforced returns",
            delta: { netPay: 0, safety: +20, budget: +0.2, trust: +16 },
            outcome: "Public order restored! Every offense carries a swift, certain consequence within 72h and transit hubs become clean and safe day and night."
          }
        ]
      },
      fr: {
        title: "Crise An 4 — Impunité de Rue, Peines Inexécutées & OQTF Papier",
        prompt: "Des multirécidivistes arrêtés 14 fois restent libres à Bruxelles-Midi car les peines <3 ans ne sont pas exécutées et les OQTF reposent sur le départ volontaire.",
        choices: [
          {
            tag: "Réflexe Belgique 1.0",
            label: "Publier une circulaire demandant aux parquets de classer sans suite les délits moyens",
            delta: { netPay: 0, safety: -14, budget: 0.0, trust: -15 },
            outcome: "Navetteurs et commerçants désertent les quartiers de gares face à l'impunité totale."
          },
          {
            tag: "Demi-Mesure",
            label: "Installer plus de caméras sans accélérer les jugements ni exécuter les peines",
            delta: { netPay: 0, safety: +2, budget: -0.1, trust: -1 },
            outcome: "Les agressions sont filmées en haute définition puis dorment 3 ans dans des dossiers papier."
          },
          {
            tag: "Réforme Belgique 2.0",
            label: "Tribunaux 72h, exécution 100 % des peines, réparation victime, anneau ANPR et retours effectifs",
            delta: { netPay: 0, safety: +20, budget: +0.2, trust: +16 },
            outcome: "Ordre républicain rétabli ! Chaque délit entraîne une sanction certaine sous 72h et les gares redeviennent sûres."
          }
        ]
      },
      nl: {
        title: "Jaar 4 Crisis — Straatstraffeloosheid, Korte Straffen & Papieren Bevelen",
        prompt: "Veelplegers met 14 eerdere arrestaties lopen vrij rond aan Brussel-Zuid omdat straffen <3 jaar niet worden uitgevoerd en papieren uitwijzingen vrijblijvend zijn.",
        choices: [
          {
            tag: "België 1.0 Reflex",
            label: "Stuur een omzendbrief om enkel nog de allerzwaarste misdrijven te vervolgen",
            delta: { netPay: 0, safety: -14, budget: 0.0, trust: -15 },
            outcome: "Pendelaars en handelaars mijden stationsbuurten nu straatcriminaliteit volledig straffeloos blijft."
          },
          {
            tag: "Halve Maatregel",
            label: "Hang extra camera's zonder snelrecht of effectieve strafuitvoering",
            delta: { netPay: 0, safety: +2, budget: -0.1, trust: -1 },
            outcome: "Misdrijven staan haarscherp op beeld, maar verjaren vervolgens in papieren rechtbankdossiers."
          },
          {
            tag: "België 2.0 Hervorming",
            label: "72u-snelrecht, 100% strafuitvoering (slachtoffer eerst), ANPR-grensring & effectieve terugvluchten",
            delta: { netPay: 0, safety: +20, budget: +0.2, trust: +16 },
            outcome: "Rechtsstaat hersteld! Elke overtreding krijgt binnen 72u een zekere sanctie en stations worden dag en nacht veilig."
          }
        ]
      }
    },

    {
      id: 5,
      en: {
        title: "Year 5 Crisis — Energy Costs, Notary Monopolies & 3-Year Permits",
        prompt: "Industrial electricity costs threaten chemical/steel jobs while young families pay 12.5% registration duties + €1,500 notary fees and builders wait 3 years for permits.",
        choices: [
          {
            tag: "Belgium 1.0 Reflex",
            label: "Shut reactors, subsidize fossil gas plants with taxpayer billions & add permit forms",
            delta: { netPay: -80, safety: 0, budget: -0.9, trust: -10 },
            outcome: "Power bills soar, factories close, and housing supply freezes under municipal red tape."
          },
          {
            tag: "Half-Measure",
            label: "Extend 2 reactors for 5 years only while keeping notary fees & 25% corporate tax",
            delta: { netPay: +20, safety: 0, budget: +0.1, trust: +2 },
            outcome: "Avoids immediate blackouts, but investors still hesitate over 2030 energy and permit uncertainty."
          },
          {
            tag: "Belgium 2.0 Reform",
            label: "Full nuclear + SMR fleet, 5-min €25 company setup, 0.5% property fee, 0% reinvested tax & 60-day permits",
            delta: { netPay: +400, safety: +2, budget: +0.9, trust: +14 },
            outcome: "Industrial renaissance! Cheap baseload electricity, instant digital entrepreneurship, and affordable homeownership turn Belgium 2.0 into Europe's top performer."
          }
        ]
      },
      fr: {
        title: "Crise An 5 — Prix de l'Énergie, Monopole Notarial & Permis de 3 Ans",
        prompt: "Le coût de l'électricité menace l'industrie pendant que les jeunes paient jusqu'à 12,5 % de droits + notaire et que les permis de bâtir traînent 3 ans.",
        choices: [
          {
            tag: "Réflexe Belgique 1.0",
            label: "Fermer des réacteurs, subventionner des centrales au gaz et alourdir l'urbanisme",
            delta: { netPay: -80, safety: 0, budget: -0.9, trust: -10 },
            outcome: "Factures d'énergie record, désindustrialisation et pénurie de logements."
          },
          {
            tag: "Demi-Mesure",
            label: "Prolonger 2 réacteurs pour 5 ans en gardant notaires obligatoires et impôt sociétés à 25 %",
            delta: { netPay: +20, safety: 0, budget: +0.1, trust: +2 },
            outcome: "Évite le black-out immédiat, mais l'incertitude bloque les investissements industriels à long terme."
          },
          {
            tag: "Réforme Belgique 2.0",
            label: "Parc nucléaire + SMR complet, société en 5 min (25 €), immobilier à 0,5 %, 0 % réinvesti & permis 60j",
            delta: { netPay: +400, safety: +2, budget: +0.9, trust: +14 },
            outcome: "Renaissance industrielle ! Électricité abondante, entrepreneuriat instantané et logement accessible propulsent la Belgique 2.0 en tête de l'Europe."
          }
        ]
      },
      nl: {
        title: "Jaar 5 Crisis — Stroomfactuur, Notarismonopolie & 3-Jarige Vergunningen",
        prompt: "Hoge stroomprijzen bedreigen de industrie terwijl jonge kopers zware registratierechten en notariskosten slikken en bouwvergunningen 3 jaar aanslepen.",
        choices: [
          {
            tag: "België 1.0 Reflex",
            label: "Sluit reactoren, subsidieer gascentrales met miljarden en voeg extra formulieren toe",
            delta: { netPay: -80, safety: 0, budget: -0.9, trust: -10 },
            outcome: "Stroomfacturen exploderen, fabrieken sluiten en de woningmarkt zit muurvast."
          },
          {
            tag: "Halve Maatregel",
            label: "Verleng 2 reactoren met amper 5 jaar maar behoud notariskosten en 25% vennootschapstaks",
            delta: { netPay: +20, safety: 0, budget: +0.1, trust: +2 },
            outcome: "Vermijdt directe black-outs, maar investeerders haken nog steeds af op rechtsonzekerheid."
          },
          {
            tag: "België 2.0 Hervorming",
            label: "Volledige kerncentrales + SMR, bedrijf in 5 min (€25), 0,5% woonrecht, 0% herinvest. & 60d-vergunning",
            delta: { netPay: +400, safety: +2, budget: +0.9, trust: +14 },
            outcome: "Industriële renaissance! Goedkope kernstroom, digitaal ondernemerschap en betaalbaar wonen maken België 2.0 koploper in Europa."
          }
        ]
      }
    }
  ]
};
