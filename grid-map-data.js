// Localized Spatial Electricity Production, Industrial/Household Demand Sinks & Cross-Border HVDC Interconnectors
window.B2_GRID_MAP = {
  nodes: {
    DOEL: {
      id: "DOEL",
      kind: "gen",
      x: 334,
      y: 102,
      be1GW: "+1.0 GW",
      be2GW: "+6.2 GW",
      en: {
        name: "Doel Nuclear & SMR Complex (Scheldt)",
        role: "Baseload Generation · Feeds Antwerp Port & Chemicals",
        be1: "Cut down to 1 reactor (Doel 4 = 1.0 GW) after shutting Doel 1, 2 & 3—leaving Europe's #2 chemical cluster short of local baseload.",
        be2: "6.2 GW clean powerhouse: refurbished units extended to 80 yrs + 2 standardized Gen-III+ reactors + dedicated SMRs feeding Antwerp industry & AI compute at <€50/MWh."
      },
      fr: {
        name: "Complexe Nucléaire & SMR de Doel (Escaut)",
        role: "Production Pilotable · Alimente le Port & la Chimie d'Anvers",
        be1: "Réduit à 1 seul réacteur (Doel 4 = 1,0 GW) après l'arrêt idéologique de Doel 1, 2 et 3 — privant le pôle pétrochimique d'électricité locale.",
        be2: "Pôle décarboné de 6,2 GW : unités prolongées à 80 ans + 2 réacteurs Gen-III+ + SMR dédiés au port automatisé et au calcul IA à <50 €/MWh."
      },
      nl: {
        name: "Kerncentrale & SMR-Complex Doel (Schelde)",
        role: "Basislastproductie · Voedt Haven & Chemiecluster Antwerpen",
        be1: "Teruggebracht tot amper 1 reactor (Doel 4 = 1,0 GW) na sluiting van Doel 1, 2 en 3 — waardoor de Antwerpse chemie zonder lokale basisstroom valt.",
        be2: "6,2 GW schone krachtbron: verlenging tot 80 jaar + 2 Gen-III+ reactoren + SMR's leveren stroom aan <€50/MWh rechtstreeks aan haven en AI-cluster."
      }
    },

    TIHANGE: {
      id: "TIHANGE",
      kind: "gen",
      x: 498,
      y: 272,
      be1GW: "+1.0 GW",
      be2GW: "+5.3 GW",
      en: {
        name: "Tihange Nuclear & Meuse SMR Hub",
        role: "Baseload Generation · Feeds Wallonia, Brussels & DE Export",
        be1: "Reduced to Tihange 3 alone (1.0 GW) after shutting Tihange 1 & 2, forcing Seraing/Flémalle fossil-gas burn.",
        be2: "5.3 GW clean baseload: 80-year extension + 2 Gen-III+ units + SMRs powering Liège metallurgy, Charleroi satellite factories, Brussels, and profitable exports to Germany."
      },
      fr: {
        name: "Pôle Nucléaire & SMR de Tihange (Meuse)",
        role: "Production Pilotable · Alimente Wallonie, Bruxelles & Export DE",
        be1: "Réduit au seul Tihange 3 (1,0 GW) après la fermeture de Tihange 1 & 2, obligeant à brûler du gaz subventionné à Seraing/Flémalle.",
        be2: "5,3 GW décarbonés : prolongation 80 ans + 2 unités Gen-III+ + SMR alimentant la métallurgie liégeoise, les usines satellites de Charleroi, Bruxelles et l'export vers l'Allemagne."
      },
      nl: {
        name: "Kerncentrale & Maas-SMR Hub Tihange",
        role: "Basislastproductie · Voedt Wallonië, Brussel & Export Duitsland",
        be1: "Teruggevallen op enkel Tihange 3 (1,0 GW) na sluiting Tihange 1 & 2, waardoor dure gascentrales moeten draaien.",
        be2: "5,3 GW koolstofvrije basislast: 80-jarige verlenging + 2 Gen-III+ eenheden + SMR's voor Luikse industrie, Charleroi, Brussel en winstgevende export naar Duitsland."
      }
    },

    MOL: {
      id: "MOL",
      kind: "gen",
      x: 454,
      y: 112,
      be1GW: "0.0 GW",
      be2GW: "+1.2 GW",
      en: {
        name: "Mol SCK CEN & MYRRHA Waste-Burner",
        role: "Gen-IV Fast Reactor + SMRs · Feeds Leuven imec & AI",
        be1: "0 GW commercial power; world-leading nuclear talent slowed by federal budget delays.",
        be2: "1.2 GW Gen-IV MYRRHA + modular SMRs transmuting nuclear waste into clean electricity and feeding the 500 MW Sovereign AI & imec sub-2nm chip corridor."
      },
      fr: {
        name: "Mol SCK CEN & Réacteur Rapide MYRRHA",
        role: "Nucléaire Gen-IV Brûleur de Déchets · Alimente imec & IA",
        be1: "0 GW sur le réseau ; recherche ralentie par les retards budgétaires fédéraux.",
        be2: "1,2 GW (MYRRHA + SMR) brûlant les déchets radioactifs pour alimenter le cluster IA souverain de 500 MW et les puces <2nm de l'imec à Louvain."
      },
      nl: {
        name: "Mol SCK CEN & MYRRHA Afvalverbrander",
        role: "Gen-IV Snelle Reactor + SMR's · Voedt imec Leuven & AI",
        be1: "0 GW netvermogen; nucleair toponderzoek vertraagd door politiek getalm.",
        be2: "1,2 GW (MYRRHA + SMR's) verbrandt langlevend kernafval tot schone stroom voor het 500 MW AI-rekencluster en imec-chipfabrieken."
      }
    },

    NORTHSEA: {
      id: "NORTHSEA",
      kind: "gen",
      x: 102,
      y: 86,
      be1GW: "+1.7 GW",
      be2GW: "+3.7 GW",
      en: {
        name: "North Sea Offshore Wind Zone",
        role: "Offshore Generation · Lands at Zeebrugge 380kV Stevin",
        be1: "~1.7 GW winter firm output; Princess Elisabeth Island transmission budget bloated from €2.2B to €7B+.",
        be2: "3.7 GW firm winter contribution (8 GW installed) built under fixed-price turnkey contracts and paired directly with Coo pumped-hydro storage."
      },
      fr: {
        name: "Parc Éolien Offshore Mer du Nord",
        role: "Production Marine · Atterrage 380 kV Zeebrugge (Stevin)",
        be1: "~1,7 GW fermes en hiver ; dérapage du budget de l'île énergétique de 2,2 Md€ à >7 Md€.",
        be2: "3,7 GW équivalent ferme hivernal (8 GW installés) à prix forfaitaire, couplés directement au pompage-turbinage ardennais de Coo."
      },
      nl: {
        name: "Offshore Windparken Noordzee",
        role: "Zeewindproductie · Aanlanding 380kV Zeebrugge (Stevin)",
        be1: "~1,7 GW vast wintervermogen; kostenexplosie energie-eiland van €2,2 mrd naar >€7 mrd.",
        be2: "3,7 GW vast winterequivalent (8 GW geïnstalleerd) via vaste-prijscontracten, rechtstreeks gekoppeld aan waterkrachtopslag in Coo."
      }
    },

    COO: {
      id: "COO",
      kind: "gen",
      x: 592,
      y: 322,
      be1GW: "+1.1 GW",
      be2GW: "+2.8 GW",
      en: {
        name: "Coo-Trois-Ponts 1–4 Ardennes Pumped Hydro",
        role: "Mountain Gravity Battery · Instant Winter Peak Dispatch",
        be1: "1.1 GW legacy basins (Coo 1 & 2); insufficient to buffer North Sea wind swings.",
        be2: "Expanded to 2.8 GW (Coo 3 & 4): excess night nuclear & North Sea wind pump Meuse/Amblève water uphill, releasing 2.8 GW in 90 seconds at winter evening peak."
      },
      fr: {
        name: "Pompage-Turbinage Coo 1–4 (Ardenne)",
        role: "Batterie Hydraulique Géante · Pointe Hivernale en 90s",
        be1: "1,1 GW (Coo 1 & 2 uniquement), insuffisant pour lisser les creux éoliens.",
        be2: "Doublé à 2,8 GW (bassins Coo 3 & 4) : stocke les surplus éoliens et nucléaires de nuit et libère 2,8 GW en 90 secondes aux heures de pointe."
      },
      nl: {
        name: "Pompcentrale Coo 1–4 (Ardennen)",
        role: "Gigantische Waterbatterij · Piekvermogen in 90 Seconden",
        be1: "1,1 GW (enkel Coo 1 & 2), te klein om windschommelingen op te vangen.",
        be2: "Uitgebreid naar 2,8 GW (Coo 3 & 4): pompt bij wind- en nachtoverschot water omhoog en levert binnen 90 seconden 2,8 GW tijdens avondpieken."
      }
    },

    GAS_BE1: {
      id: "GAS_BE1",
      kind: "gas",
      x: 368,
      y: 172,
      be1GW: "+4.5 GW",
      be2GW: "0.0 GW",
      en: {
        name: "CRM Fossil-Gas Plants (Vilvoorde / Seraing / Ringvaart)",
        role: "Subsidized Imported LNG Burn (Active in BE 1.0 Only)",
        be1: "4.5 GW fossil gas plants paid billions in taxpayer CRM subsidies to replace shut-down nuclear reactors—driving power above €128/MWh and emitting 420 gCO₂/kWh.",
        be2: "0.0 GW active burn: CRM subsidies abolished; clean turbines placed in cold strategic emergency reserve only."
      },
      fr: {
        name: "Centrales Gaz Fossile CRM (Vilvorde / Seraing / Gand)",
        role: "Gaz GNL Importé Subventionné (Actif en BE 1.0 Uniquement)",
        be1: "4,5 GW de centrales au gaz payées à coups de milliards d'impôts (CRM) pour compenser le nucléaire fermé — électricité >128 €/MWh et 420 gCO₂/kWh.",
        be2: "0,0 GW brûlé : subsides CRM supprimés ; turbines conservées uniquement en réserve froide de secours."
      },
      nl: {
        name: "Fossiele CRM-Gascentrales (Vilvoorde / Seraing / Gent)",
        role: "Gesubsidieerd Ingevoerd LNG-Gas (Enkel Actief in BE 1.0)",
        be1: "4,5 GW gascentrales gesubsidieerd met miljarden belastinggeld (CRM) ter vervanging van gesloten kerncentrales — drijft prijs boven €128/MWh.",
        be2: "0,0 GW verbranding: CRM-subsidies geschrapt; centrales blijven louter als koude noodreserve."
      }
    },

    DEM_ANT: {
      id: "DEM_ANT",
      kind: "demand",
      x: 372,
      y: 116,
      be1GW: "-3.6 GW",
      be2GW: "-4.1 GW",
      en: {
        name: "Antwerp Petrochemicals, Port & Hoboken Metallurgy",
        role: "Belgium's #1 Industrial Electricity Need (~29% of Grid)",
        be1: "3.6 GW demand (BASF, Ineos, Umicore, refineries) threatened with deindustrialization by €128/MWh power prices.",
        be2: "4.1 GW electrified port AGVs, hydrogen/cracker furnaces, and circular metal refining locked in Belgium by €52/MWh Doel nuclear power."
      },
      fr: {
        name: "Besoins Anvers : Pétrochimie, Port & Métallurgie",
        role: "1er Pôle de Consommation Électrique (~29 % du Pays)",
        be1: "3,6 GW requis (BASF, Ineos, Umicore) menacés de délocalisation par le MWh à 128 €.",
        be2: "4,1 GW (électrification des vapocraqueurs, grues AGV et recyclage métaux) sécurisés par le nucléaire de Doel à 52 €/MWh."
      },
      nl: {
        name: "Verbruik Antwerpen: Chemiecluster, Haven & Umicore",
        role: "Grootste Stroomverbruiker van het Land (~29% van Totaal)",
        be1: "3,6 GW vraag (BASF, Ineos, Umicore) bedreigd met sluiting door stroomprijzen van €128/MWh.",
        be2: "4,1 GW voor geëlektrificeerde krakers, AGV-havenkranen en batterijrecyclage verankerd dankzij €52/MWh kernstroom uit Doel."
      }
    },

    DEM_GHENT: {
      id: "DEM_GHENT",
      kind: "demand",
      x: 248,
      y: 146,
      be1GW: "-2.3 GW",
      be2GW: "-2.6 GW",
      en: {
        name: "Ghent Green Steel, Biotech & West-Flanders SMEs",
        role: "Heavy Industrial & Manufacturing Demand Sink",
        be1: "2.3 GW demand (ArcelorMittal Gent, Volvo, biotech & textile/food SMEs) hit by grid-tariff inflation.",
        be2: "2.6 GW powering electric-arc green steelmaking and automated West-Flemish factories via North Sea + Doel 380kV ring."
      },
      fr: {
        name: "Besoins Gand (Acier Électrique, Biotech) & PME Flandre",
        role: "Consommation Sidérurgique & Industrielle Lourde",
        be1: "2,3 GW (ArcelorMittal Gand, Volvo, biotech et PME) pénalisés par les tarifs réseau gonflés.",
        be2: "2,6 GW alimentant les fours à arc électrique d'acier décarboné et l'industrie manufacturière via la boucle 380 kV."
      },
      nl: {
        name: "Verbruik Gent (Groen Staal, Biotech) & KMO-West-Vl.",
        role: "Zware Industriële & Maakindustrie-Stroomvraag",
        be1: "2,3 GW vraag (ArcelorMittal Gent, Volvo, biotech en maak-KMO's) afgeremd door dure nettarieven.",
        be2: "2,6 GW voedt elektrische vlamboogovens en gerobotiseerde KMO's via de 380kV-kust- en Scheldering."
      }
    },

    DEM_BRU_AI: {
      id: "DEM_BRU_AI",
      kind: "demand",
      x: 392,
      y: 204,
      be1GW: "-3.4 GW",
      be2GW: "-4.1 GW",
      en: {
        name: "Brussels, Brabant, Leuven imec & 500 MW AI Cluster",
        role: "Households, RER Rail, Chip Fabs & Sovereign AI Compute",
        be1: "3.4 GW residential/tertiary demand; data centers & chip fabs turn down Belgium due to grid congestion and power cost.",
        be2: "4.1 GW covering electrified heating/rail PLUS the dedicated 500 MW Sovereign AI Training Cluster & Leuven sub-2nm chip fabs."
      },
      fr: {
        name: "Besoins Bruxelles, Brabant, imec & Cluster IA 500 MW",
        role: "Ménages, Rail RER, Fonderies Puces & Calcul IA",
        be1: "3,4 GW résidentiels et tertiaires ; les centres de données IA fuient la Belgique faute de puissance abordable.",
        be2: "4,1 GW couvrant ménages, RER électrifié ET le nouveau Cluster Souverain d'IA de 500 MW + fabs <2nm à Louvain."
      },
      nl: {
        name: "Verbruik Brussel, Brabant, imec & 500 MW AI-Cluster",
        role: "Gezinnen, GEN-Spoor, Chipfabs & Soevereine AI",
        be1: "3,4 GW woon- en dienstenvraag; AI-datacenters mijden België wegens netcongestie en hoge stroomprijs.",
        be2: "4,1 GW dekt warmtepompen, GEN-spoor ÉN het nieuwe 500 MW Soevereine AI-Rekencluster met Leuvense chipfabs."
      }
    },

    DEM_WAL: {
      id: "DEM_WAL",
      kind: "demand",
      x: 374,
      y: 306,
      be1GW: "-4.2 GW",
      be2GW: "-3.2 GW",
      en: {
        name: "Charleroi Space/MedTech, Liège Industry & Households",
        role: "Walloon Industrial Revival & Insulated Homes",
        be1: "4.2 GW winter peak inflated by poorly insulated housing stock and old resistive electric heaters.",
        be2: "3.2 GW high-productivity demand: smart grid insulation cuts domestic waste while powering Charleroi's 500-sat/yr megafactory, Liège aerospace, and Redu Space Command."
      },
      fr: {
        name: "Besoins Wallonie : Charleroi Spatial, Liège & Ménages",
        role: "Industrie Aérospatiale, Métallurgie & Habitat Rénové",
        be1: "4,2 GW en pointe hivernale gonflés par les passoires thermiques et chauffages électriques anciens.",
        be2: "3,2 GW ultra-productifs : isolation accélérée des logements + alimentation à 52 €/MWh des mégafactories satellites de Charleroi, Liège et Redu."
      },
      nl: {
        name: "Verbruik Wallonië: Ruimtevaart Charleroi, Luik & Gezinnen",
        role: "Luchtvaart/Satellietindustrie, Metallurgie & Woningen",
        be1: "4,2 GW winterpiek opgeblazen door slecht geïsoleerde woningen en verouderde elektrische verwarming.",
        be2: "3,2 GW hoogproductieve vraag: snelle woningisolatie + goedkope Tihange-stroom voor satellietfabrieken in Charleroi, Luik en Redu."
      }
    },

    INT_FR: {
      id: "INT_FR",
      kind: "inter",
      x: 222,
      y: 320,
      be1GW: "IMPORT +2.4 GW",
      be2GW: "EXPORT -1.0 GW",
      en: {
        name: "France Interconnector (Avelgem / Chooz / Moulaine)",
        role: "Cross-Border 380kV Link with French Grid",
        be1: "HUMILIATING IRONY: Belgium 1.0 shut down its own nuclear plants only to import +2.4 GW of French nuclear electricity at peak winter market prices!",
        be2: "Net Exporter (-1.0 GW): Belgium 2.0 produces 100% of its own nuclear baseload and sells surplus clean power across borders for sovereign profit."
      },
      fr: {
        name: "Interconnexion France (Avelgem / Chooz / Moulaine)",
        role: "Liaison 380 kV Franco-Belge",
        be1: "ABSURDITÉ TOTALE : la Belgique 1.0 a fermé ses réacteurs nucléaires pour importer +2,4 GW d'électricité... nucléaire française au prix fort en hiver !",
        be2: "Exportateur Net (-1,0 GW) : la Belgique 2.0 couvre 100 % de ses besoins et vend ses surplus décarbonés à profit."
      },
      nl: {
        name: "Interconnectie Frankrijk (Avelgem / Chooz)",
        role: "Grensoverschrijdende 380kV-Koppeling met Frankrijk",
        be1: "TOTALE ABSURDITEIT: België 1.0 sloot zijn eigen kerncentrales om vervolgens in de winter +2,4 GW dure Franse kernstroom te moeten invoeren!",
        be2: "Netto-Exporteur (-1,0 GW): België 2.0 dekt 100% van zijn eigen vraag en verkoopt schone stroomoverschotten met winst."
      }
    },

    INT_UK_DE: {
      id: "INT_UK_DE",
      kind: "inter",
      x: 658,
      y: 248,
      be1GW: "IMPORT +2.3 GW",
      be2GW: "EXPORT -4.2 GW",
      en: {
        name: "ALEGrO (Germany) + NEMO (UK) + NL Interconnectors",
        role: "HVDC Subsea & Cross-Border Trade Corridors",
        be1: "Belgium 1.0 imports another +2.3 GW across Dutch and UK cables during windless winter cold snaps ('Dunkelflaute')—spending €2.8B+/yr abroad.",
        be2: "Cash-Cow Clean Exporter (-4.2 GW combined): Belgium 2.0 sells reliable nuclear + Coo hydro peak power to reactor-free Germany and London, earning ~€1.9B/yr for the Sovereign Fund."
      },
      fr: {
        name: "Câbles HVDC ALEGrO (Allemagne), NEMO (UK) & Pays-Bas",
        role: "Corridors d'Échange Haute Tension",
        be1: "En vague de froid sans vent (« Dunkelflaute »), la Belgique 1.0 importe +2,3 GW supplémentaires via les Pays-Bas et le Royaume-Uni (>2,8 Md€/an perdus).",
        be2: "Exportateur Rentable (-4,2 GW cumulés) : la Belgique 2.0 vend son électricité nucléaire pilotable à l'Allemagne (sortie du nucléaire) et à Londres, rapportant ~1,9 Md€/an."
      },
      nl: {
        name: "HVDC-Kabels ALEGrO (Duitsland), NEMO (VK) & Nederland",
        role: "Hoogspanningskabels voor Internationale Stroomhandel",
        be1: "Tijdens windstille winterweken ('Dunkelflaute') voert België 1.0 nog eens +2,3 GW in uit Nederland en het VK — een aderlating van >€2,8 mrd/jr.",
        be2: "Winstgevende Stroomexporteur (-4,2 GW samen): België 2.0 verkoopt regelbare kern- en waterkrachtstroom aan Duitsland en Londen, goed voor ~€1,9 mrd/jr winst."
      }
    }
  }
};
