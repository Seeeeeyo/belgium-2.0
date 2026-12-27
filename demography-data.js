// National Demography, Fiscal Dependency ("Who Pays for Whom") & Political Caste Dataset (11,820,000 Total Population)
window.B2_DEMOGRAPHY = {
  totalPopK: 11820, // 11.82 million inhabitants (Statbel / NBB baseline)

  // 9 mutually exclusive cohorts summing to exactly 11,820k in both BE 1.0 and BE 2.0
  cohorts: [
    {
      id: "priv_emp",
      color: "#24b47e",
      group: "producer",
      be1K: 2310,
      be2K: 3740,
      en: {
        label: "Private Sector Employees (Unsubsidized)",
        short: "Private Employees",
        noteBe1: "2.31M unsubsidized market employees carrying a 52.6% tax wedge to fund everyone else.",
        noteBe2: "3.74M market employees (+1.43M via 0% employer ONSS, 12× flexicurity, X-Road & ending inactivity traps)."
      },
      fr: {
        label: "Salariés du Secteur Privé Marchand (Non Subventionnés)",
        short: "Salariés Privés",
        noteBe1: "2,31 M de salariés marchands taxés à 52,6 % pour porter tout l'édifice public.",
        noteBe2: "3,74 M de salariés privés (+1,43 M grâce au 0 % ONSS patronal, contrat 12× et fin du piège à l'emploi)."
      },
      nl: {
        label: "Werknemers Privésector (Niet-Gesubsidieerd)",
        short: "Privé-Werknemers",
        noteBe1: "2,31 mln marktwerknemers belast aan 52,6% die de hele staatsstructuur dragen.",
        noteBe2: "3,74 mln marktwerknemers (+1,43 mln door 0% werkgevers-RSZ, 12× flexizekerheid en activering)."
      }
    },
    {
      id: "freelance",
      color: "#14b8a6",
      group: "producer",
      be1K: 880,
      be2K: 1120,
      en: {
        label: "Self-Employed, Freelancers & SME Founders",
        short: "Freelancers / SMEs",
        noteBe1: "880k full-time independents hit with 20.5% INASTI for tiny pensions, SRL red tape & quota tax audits.",
        noteBe2: "1.12M independents thriving with 1-click X-Road Entrepreneur Accounts (€0 accountant, 0% reinvested tax)."
      },
      fr: {
        label: "Indépendants, Freelances & Fondateurs de PME",
        short: "Indépendants / PME",
        noteBe1: "880 000 indépendants à titre principal pénalisés par l'INASTI, les frais comptables et les contrôles à quotas.",
        noteBe2: "1,12 M d'indépendants libérés par le Compte Entrepreneur X-Road (0 € comptable, 0 % impôt réinvesti)."
      },
      nl: {
        label: "Zelfstandigen, Freelancers & KMO-Oprichters",
        short: "Zelfstandigen / KMO",
        noteBe1: "880.000 hoofdberoep-zelfstandigen belast met RSVZ, BV-papierwerk en controles op quota.",
        noteBe2: "1,12 mln zelfstandigen via de X-Road Ondernemersrekening (€0 boekhouder, 0% herinvesteringstaks)."
      }
    },
    {
      id: "sub_priv",
      color: "#38bdf8",
      group: "state_funded",
      be1K: 950,
      be2K: 520,
      en: {
        label: "Tax-Subsidized Non-Marchand, Care & Titres-Services",
        short: "Subsidized / Care",
        noteBe1: "950k jobs paid largely via public taxes (~150k titres-services, subsidized ASBLs, INAMI hospital payrolls).",
        noteBe2: "520k focused 100% on bedside hospital/elder care; voucher & ASBL subsidy churn moves to low-tax private market."
      },
      fr: {
        label: "Non-Marchand Subventionné, Soins & Titres-Services",
        short: "Subventionnés / Soins",
        noteBe1: "950 000 emplois financés en grande partie par l'impôt (~150k titres-services, ASBL subsidiées, hôpitaux).",
        noteBe2: "520 000 concentrés à 100 % sur les soignants de terrain ; fin du carrousel d'ASBL et titres-services."
      },
      nl: {
        label: "Gesubsidieerde Non-Profit, Zorg & Dienstencheques",
        short: "Gesubsidieerd / Zorg",
        noteBe1: "950.000 banen grotendeels betaald met belastinggeld (~150k dienstencheques, gesubsidieerde vzw's, zorg).",
        noteBe2: "520.000 puur gericht op echte zorg aan het bed; subsidie- en dienstenchequekoterij wordt normale privémarkt."
      }
    },
    {
      id: "civil_admin",
      color: "#f59e0b",
      group: "state_funded",
      be1K: 1040,
      be2K: 630,
      en: {
        label: "Civil Servants, Public Enterprises & 34.5k Politicians",
        short: "Civil Service & Gov",
        noteBe1: "1.04M public payroll (20.1% of all workers!): 6 govts, 10 provinces, 5 mutualités, 581 communes & 34,500 politicians.",
        noteBe2: "630k lean front-line state (-410k redundant clerks automated via X-Road; teachers/police/judges better paid; 2,210 reps)."
      },
      fr: {
        label: "Fonctionnaires, Entreprises Publiques & 34,5k Politiciens",
        short: "Fonction Publique",
        noteBe1: "1,04 M d'agents publics (20,1 % de l'emploi !) : 6 gouvernements, 10 provinces, 5 mutuelles et 34 500 mandataires.",
        noteBe2: "630 000 agents de terrain (-410 000 bureaucrates redondants via X-Road ; profs/policiers revalorisés ; 2 210 élus)."
      },
      nl: {
        label: "Ambtenaren, Overheidsbedrijven & 34,5k Politici",
        short: "Overheid & Ambtenarij",
        noteBe1: "1,04 mln op de overheidsloonlijst (20,1% van alle werkenden!): 6 regeringen, 10 provincies, 5 ziekenfondsen & 34.500 politici.",
        noteBe2: "630.000 kerntaken (-410.000 loket- en papierbanen via X-Road; leraren/politie beter betaald; 2.210 mandatarissen)."
      }
    },
    {
      id: "disabled_perm",
      color: "#a78bfa",
      group: "state_funded",
      be1K: 185,
      be2K: 185,
      en: {
        label: "Verified Severe / Permanent Disabilities (Protected)",
        short: "Severe Disability",
        noteBe1: "185k citizens genuinely unable to work, stuck with ~€1,450–€1,750/mo and humiliating repeat assessments.",
        noteBe2: "185k citizens 100% protected with dignity: guaranteed €2,100/mo tax-free and zero repeat red tape."
      },
      fr: {
        label: "Handicap Lourd / Permanent Vérifié (Solidarité Protégée)",
        short: "Handicap Lourd",
        noteBe1: "185 000 citoyens réellement incapables de travailler, bloqués vers 1 450–1 750 €/mois dans la paperasse.",
        noteBe2: "185 000 citoyens protégés avec dignité : 2 100 €/mois nets garantis à vie sans tracasseries administratives."
      },
      nl: {
        label: "Erkende Zware / Blijvende Handicap (Beschermd)",
        short: "Zware Handicap",
        noteBe1: "185.000 burgers die echt niet kunnen werken, vast in bureaucratie aan ~€1.450–€1.750/mnd.",
        noteBe2: "185.000 burgers 100% waardig beschermd: gegarandeerd €2.100/mnd belastingvrij zonder pesterijen."
      }
    },
    {
      id: "sick_long",
      color: "#fb923c",
      group: "state_funded",
      be1K: 340,
      be2K: 85,
      en: {
        label: "Long-Term Sick & Burnout >1 Yr (Reintegrable INAMI/RIZIV)",
        short: "Long-Term Sick / Burnout",
        noteBe1: "340k reintegrable burnout/back cases (making 525k total INAMI invalides!) trapped because part-time work is punished.",
        noteBe2: "85k (-255k reintegrated via 30-day Dutch Gatekeeper ergonomics & tax-free 10h–24h recovery bridges)."
      },
      fr: {
        label: "Malades Longue Durée & Burn-Out >1 An (Réintégrables INAMI)",
        short: "Malades >1 An / Burn-out",
        noteBe1: "340 000 cas réintégrables (portant le total INAMI à 525 000 !) piégés car reprendre à mi-temps fait perdre ses droits.",
        noteBe2: "85 000 (-255 000 réintégrés via bilan dès 30 jours modèle néerlandais et reprise partielle 10h–24h non taxée)."
      },
      nl: {
        label: "Langdurig Zieken & Burn-Out >1 Jr (Re-integreerbaar RIZIV)",
        short: "Langdurig Ziek / Burn-out",
        noteBe1: "340.000 re-integreerbare zieken (samen met 185k handicap = 525.000 RIZIV!) vast omdat deeltijds werk wordt afgestraft.",
        noteBe2: "85.000 (-255.000 hervat via 30-dagen Poortwachter-begeleiding en belastingvrije deeltijdse heropstart)."
      }
    },
    {
      id: "unemp_inactive",
      color: "#ef4444",
      group: "state_funded",
      be1K: 915,
      be2K: 340,
      en: {
        label: "Unemployed (ONEM), CPAS/RIS & Working-Age Inactive",
        short: "Unemployed & Inactive",
        noteBe1: "915k working-age non-workers (345k unemployed + 210k CPAS/RIS + 360k inactive) facing >85% marginal tax to work.",
        noteBe2: "340k frictional transitioners; >12m able-bodied unemployment moves to 32h Paid Civic Placement or real 12× jobs."
      },
      fr: {
        label: "Chômeurs (ONEM), CPAS/RIS & Inactifs d'Âge Actif (20–64)",
        short: "Chômeurs, CPAS & Inactifs",
        noteBe1: "915 000 adultes sans emploi (345k chômeurs + 210k CPAS/RIS + 360k inactifs) découragés par le piège à l'emploi.",
        noteBe2: "340 000 en transition courte ; au-delà de 12 mois, Emploi Civique Rémunéré 32h/semaine ou contrat privé 12×."
      },
      nl: {
        label: "Werklozen (RVA), OCMW/Leefloon & Beroepsinactieven",
        short: "Werkloos, OCMW & Inactief",
        noteBe1: "915.000 niet-werkende volwassenen (345k werkloos + 210k leefloon + 360k inactief) vast in de werkloosheidsval.",
        noteBe2: "340.000 korte overbrugging; na 12 mnd betaalde Burgerbaan (32u/wk) of vlotte instap in een 12× privébaan."
      }
    },
    {
      id: "retirees",
      color: "#60a5fa",
      group: "retiree",
      be1K: 2620,
      be2K: 2620,
      en: {
        label: "Retirees & Pensioners (2.12M Private + 500k Civil Caste)",
        short: "Pensioners (65+)",
        noteBe1: "2.62M seniors 100% funded by current workers' taxes (private avg ~€1,650/mo vs. unfunded statutaire ~€3,300+/mo).",
        noteBe2: "2.62M seniors shifting from PAYG tax dependency to their own compounding 8% B2-Vault capital + unified floor."
      },
      fr: {
        label: "Pensionnés & Retraités (2,12 M Privé + 500k Fonctionnaires)",
        short: "Retraités / Pensionnés",
        noteBe1: "2,62 M de retraités payés à 100 % par les actifs actuels (~1 650 €/mois dans le privé vs. >3 300 € statutaires).",
        noteBe2: "2,62 M financés progressivement par leur propre capital B2-Vault à 8 % capitalisé + socle garanti unifié."
      },
      nl: {
        label: "Gepensioneerden (2,12 mln Privé + 500k Ambtenaren)",
        short: "Gepensioneerden",
        noteBe1: "2,62 mln senioren 100% betaald door huidige werkenden (~€1.650/mnd privé vs. >€3.300/mnd ambtenaren).",
        noteBe2: "2,62 mln stappen over van omslagstelsel naar eigen renderend 8% B2-Vault-kapitaal + één gelijk basispensioen."
      }
    },
    {
      id: "youth_students",
      color: "#94a3b8",
      group: "youth",
      be1K: 2580,
      be2K: 2580,
      en: {
        label: "Children, Pupils & Full-Time Students (Ages 0–22)",
        short: "Children & Students",
        noteBe1: "2.58M youth facing sliding PISA math scores, crèche shortages & 60% Year-1 university failure rates.",
        noteBe2: "2.58M youth in guaranteed crèches, Singapore-Math trilingual schools, paid Swiss apprenticeships & ETH-grade STEM."
      },
      fr: {
        label: "Enfants, Élèves & Étudiants à Temps Plein (0–22 Ans)",
        short: "Enfants & Étudiants",
        noteBe1: "2,58 M de jeunes confrontés à la pénurie de crèches, la chute PISA en maths et 60 % d'échec en BA1.",
        noteBe2: "2,58 M de jeunes en crèches garanties, écoles trilingues exigeantes, apprentissage dual suisse payé et STEM niveau ETH."
      },
      nl: {
        label: "Kinderen, Scholieren & Voltijdse Studenten (0–22 Jaar)",
        short: "Kinderen & Studenten",
        noteBe1: "2,58 mln jongeren getroffen door crèchetekort, dalende PISA-scores en 60% uitval in het eerste jaar unief.",
        noteBe2: "2,58 mln jongeren met gegarandeerde opvang, Singapore-wiskunde, betaald duaal leren en ETH-niveau universiteiten."
      }
    }
  ],

  // Zoom-In Dataset: Belgium's Political, Partisan & Mandate Caste (34,500 -> 2,210)
  politicians: {
    be1Total: 34500,
    be2Total: 2210,
    be1CostM: 1150, // ~€1.15B/yr including parliaments, cabinets, provinces, party dotations, intercommunale fees
    be2CostM: 68,   // ~€68M/yr (-94%)
    rows: [
      {
        id: "parl_min",
        be1: 755,
        be2: 107,
        en: {
          label: "6 Govts, Senate & ~700 MPs",
          detail: "755 → 7 Councillors + 100 Militia MPs"
        },
        fr: {
          label: "6 Gouvernements, Sénat & Députés",
          detail: "755 → 7 Conseillers + 100 Élus de milice"
        },
        nl: {
          label: "6 Regeringen, Senaat & Parlementsleden",
          detail: "755 → 7 Raadsleden + 100 Deeltijdse leden"
        }
      },
      {
        id: "cabinets",
        be1: 3200,
        be2: 0,
        en: {
          label: "Ministerial 'Cabinetards'",
          detail: "3,200 partisan staffers → 0 (Abolished)"
        },
        fr: {
          label: "« Cabinetards » Ministériels",
          detail: "3 200 attachés partisans → 0 (Abolis)"
        },
        nl: {
          label: "Ministeriële 'Cabinetards'",
          detail: "3.200 kabinetters → 0 (Afgeschaft)"
        }
      },
      {
        id: "provinces",
        be1: 350,
        be2: 0,
        en: {
          label: "10 Provincial Councils & Governors",
          detail: "350 provincial politicians → 0 (Abolished)"
        },
        fr: {
          label: "10 Conseils Provinciaux & Députés",
          detail: "350 élus provinciaux → 0 (Supprimés)"
        },
        nl: {
          label: "10 Provincieraden & Gouverneurs",
          detail: "350 provinciepolitici → 0 (Afgeschaft)"
        }
      },
      {
        id: "local_baronies",
        be1: 16400,
        be2: 2103,
        en: {
          label: "581 Communes & 19 Brussels Mayors",
          detail: "16,400 local politicians → 2,103 Canton/local reps"
        },
        fr: {
          label: "581 Communes & 19 Maires BXL",
          detail: "16 400 élus locaux → 2 103 (1 Maire Bruxelles)"
        },
        nl: {
          label: "581 Gemeenten & 19 BXL-Burgemeesters",
          detail: "16.400 lokale politici → 2.103 (1 BXL-Burgemeester)"
        }
      },
      {
        id: "intercommunales",
        be1: 13795,
        be2: 0,
        en: {
          label: "Intercommunales, CPAS & Paid Boards",
          detail: "13,795 paid board seats → 0 political sinecures"
        },
        fr: {
          label: "Intercommunales, CPAS & Mandats",
          detail: "13 795 mandats payés → 0 sinécure politique"
        },
        nl: {
          label: "Intercommunales, OCMW & Postjes",
          detail: "13.795 betaalde postjes → 0 bijbanen"
        }
      }
    ]
  }
};

// Inject UI Translations for #demography-plots across EN, FR, NL
Object.assign(window.B2_I18N.en.ui, {
  navDemography: "11.8M Who Pays?",
  demoSecTitle: "11.82 Million Citizens: Who Works, Who Pays & Who Carries Whom",
  demoSecDesc:
    "Why is Belgium taxed at 52.6% while public services crumble? Because out of 11.82M inhabitants, only 3.19M (27%) work in the unsubsidized private sector—carrying 5.69M state-paid or benefit-receiving adults (including 525k on long-term sickness/disability, 1.04M public payroll, and 34,500 politicians) plus 2.58M youth.",
  demoPresetBe1: "Belgium 1.0 Reality (2025)",
  demoPresetBe2: "Belgium 2.0 Rebalanced",
  lblDemoAdmin: "X-Road Bureaucracy & Subsidy Reform",
  lblDemoActive: "Work Activation & 30d Burnout Reintegration",
  lblDemoVault: "B2-Vault Funded Retirement Maturity",
  demoKpiPriv: "Unsubsidized Private Producers",
  demoKpiStateAdults: "Tax-Funded Adults (Payroll + Transfers)",
  demoKpiWagon: "Adults Carried per 1 Private Worker",
  demoKpiPoliticians: "Paid Politicians, Mandates & Cabinetards",
  demoWaffleTitle: "Belgium as 100 Citizens (1 Tile = ~118,200 People)",
  demoWaffleSub: "Click any tile or legend item to inspect exact headcount, % share, and Belgium 2.0 reform.",
  demoBarsTitle: "Full Population Distribution: BE 1.0 Ghost vs. Active Model (in Thousands)",
  demoBarsSub: "Faded outline = Belgium 1.0 baseline · Solid bar = active simulation across all 11,820,000 residents.",
  demoWagonTitle: "The Fiscal Wagon Ratio: Why Your Tax Wedge Drops from 52.6% to 21.3%",
  demoPolTitle: "Zoom-In on the Political Caste: 34,500 Mandates & Cabinetards → 2,210 (-93.6%)",
  demoPolSub: "Belgium 1.0 has ~1 paid politician/mandate-holder for every 92 private-sector taxpayers (~€1.15B/yr)."
});

Object.assign(window.B2_I18N.fr.ui, {
  navDemography: "11,8M Qui Paie ?",
  demoSecTitle: "11,82 Millions d'Habitants : Qui Travaille, Qui Paie & Qui Porte Qui ?",
  demoSecDesc:
    "Pourquoi le travail est-il taxé à 52,6 % alors que tout se dégrade ? Parce que sur 11,82 M d'habitants, seuls 3,19 M (27 %) travaillent dans le privé non subventionné — et portent 5,69 M d'adultes financés par l'État (dont 525 000 malades/invalides longue durée, 1,04 M d'agents publics et 34 500 politiciens/mandataires) ainsi que 2,58 M de jeunes.",
  demoPresetBe1: "Réalité Belgique 1.0 (2025)",
  demoPresetBe2: "Belgique 2.0 Rééquilibrée",
  lblDemoAdmin: "Réforme Bureaucratie X-Road & Subsides",
  lblDemoActive: "Activation Travail & Réintégration Burn-out 30j",
  lblDemoVault: "Maturité Retraites Capitalisées B2-Vault",
  demoKpiPriv: "Producteurs Privés Non Subventionnés",
  demoKpiStateAdults: "Adultes Financés par l'Impôt (État + Transferts)",
  demoKpiWagon: "Adultes Portés par 1 Travailleur Privé",
  demoKpiPoliticians: "Politiciens, Mandataires & Cabinetards Payés",
  demoWaffleTitle: "La Belgique en 100 Citoyens (1 Case = ~118 200 Personnes)",
  demoWaffleSub: "Cliquez sur une case ou une catégorie pour voir les effectifs exacts et la réforme BE 2.0.",
  demoBarsTitle: "Distribution Complète des 11,82 Millions : Repère BE 1.0 vs. Simulation (en Milliers)",
  demoBarsSub: "Contour clair = réalité Belgique 1.0 · Barre pleine = répartition active sur 11 820 000 habitants.",
  demoWagonTitle: "Le Ratio du Wagon Fiscal : Pourquoi la Ponction Chute de 52,6 % à 21,3 %",
  demoPolTitle: "Zoom sur la Caste Politique : 34 500 Mandats & Cabinetards → 2 210 (-93,6 %)",
  demoPolSub: "La Belgique 1.0 entretient ~1 politicien/mandataire rémunéré pour 92 contribuables du privé (~1,15 Md€/an)."
});

Object.assign(window.B2_I18N.nl.ui, {
  navDemography: "11,8M Wie Betaalt?",
  demoSecTitle: "11,82 Miljoen Inwoners: Wie Werkt, Wie Betaalt & Wie Draagt Wie?",
  demoSecDesc:
    "Waarom wordt arbeid aan 52,6% belast terwijl de dienstverlening afbrokkelt? Omdat van de 11,82 mln inwoners slechts 3,19 mln (27%) in de niet-gesubsidieerde privésector werkt — en 5,69 mln door de staat betaalde volwassenen draagt (waaronder 525.000 langdurig zieken/gehandicapten, 1,04 mln ambtenaren en 34.500 politici) plus 2,58 mln jongeren.",
  demoPresetBe1: "Realiteit België 1.0 (2025)",
  demoPresetBe2: "België 2.0 Hersteld",
  lblDemoAdmin: "X-Road Afslanking Bureaucratie & Subsidies",
  lblDemoActive: "Activering & 30d Burn-out Re-integratie",
  lblDemoVault: "Rijpheid B2-Vault Pensioenkapitaal",
  demoKpiPriv: "Niet-Gesubsidieerde Privé-Werkenden",
  demoKpiStateAdults: "Belastinggefinancierde Volwassenen",
  demoKpiWagon: "Gedragen Volwassenen per 1 Privé-Werkende",
  demoKpiPoliticians: "Betaalde Politici, Postjes & Kabinetters",
  demoWaffleTitle: "België als 100 Burgers (1 Vakje = ~118.200 Inwoners)",
  demoWaffleSub: "Klik op een vakje of groep voor exacte aantallen, aandeel en de België 2.0-hervorming.",
  demoBarsTitle: "Volledige Bevolkingsverdeling: BE 1.0 Referentie vs. Actief Model (in Duizendtallen)",
  demoBarsSub: "Lichte rand = België 1.0 basis · Volle balk = actieve simulatie over alle 11.820.000 inwoners.",
  demoWagonTitle: "De Fiscale Kar-Ratio: Waarom de Belastingwig Daalt van 52,6% naar 21,3%",
  demoPolTitle: "Zoom op de Politieke Kaste: 34.500 Mandaten & Kabinetters → 2.210 (-93,6%)",
  demoPolSub: "België 1.0 telt ~1 betaalde politicus/mandataris per 92 belastingbetalers in de privésector (~€1,15 mrd/jr)."
});
