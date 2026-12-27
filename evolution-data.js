// 1995–2035 Historical Evolution + Projected Belgium 1.0 vs. Belgium 2.0 Fork across 8 Core Metrics
// Years index: [1995, 2000, 2005, 2010, 2015, 2020, 2025, 2030, 2035] (index 6 = 2025 Reform Fork)
window.B2_EVOLUTION = {
  years: [1995, 2000, 2005, 2010, 2015, 2020, 2025, 2030, 2035],

  countries: {
    BE1: { color: "#ef4444", dashedAfterFork: true, en: "Belgium 1.0", fr: "Belgique 1.0", nl: "België 1.0" },
    BE2: { color: "#24b47e", startsAtFork: true, en: "Belgium 2.0", fr: "Belgique 2.0", nl: "België 2.0" },
    CH: { color: "#38bdf8", en: "Switzerland", fr: "Suisse", nl: "Zwitserland" },
    SG: { color: "#fcd34d", en: "Singapore", fr: "Singapour", nl: "Singapore" },
    EE: { color: "#c084fc", en: "Estonia", fr: "Estonie", nl: "Estland" },
    DK: { color: "#94a3b8", en: "Denmark", fr: "Danemark", nl: "Denemarken" }
  },

  metrics: {
    gdpPpp: {
      min: 0,
      max: 155,
      unit: "k$",
      higherIsBetter: true,
      series: {
        BE1: [34, 39, 43, 46, 49, 54, 66, 68, 71],
        BE2: [null, null, null, null, null, null, 66, 82, 101],
        CH: [47, 52, 57, 63, 68, 74, 92, 100, 109],
        SG: [36, 44, 58, 73, 88, 101, 133, 143, 152],
        EE: [10, 14, 22, 24, 31, 38, 47, 56, 66],
        DK: [35, 41, 46, 49, 53, 60, 77, 84, 92]
      },
      en: {
        tab: "GDP / Capita (PPP)",
        title: "Real Prosperity — GDP per Capita (PPP, $k)",
        takeaway: "In 1995, Belgium and Singapore were almost neck-and-neck (~$34k vs ~$36k), while post-Soviet Estonia stood at $10k. Over 30 years, Singapore nearly quadrupled ($133k), Switzerland hit $92k, and Estonia grew 4.7×—while Belgium's productivity stalled under 53% labor taxes."
      },
      fr: {
        tab: "PIB / Habitant (PPA)",
        title: "Prospérité Réelle — PIB par Habitant (PPA, k$)",
        takeaway: "En 1995, la Belgique (~34 k$) et Singapour (~36 k$) étaient proches, et l'Estonie post-soviétique à 10 k$. En 30 ans, Singapour a presque quadruplé (133 k$), la Suisse atteint 92 k$ et l'Estonie a été multipliée par 4,7 — tandis que la productivité belge s'est essoufflée."
      },
      nl: {
        tab: "BBP / Inwoner (KKP)",
        title: "Reële Welvaart — BBP per Inwoner (KKP, $k)",
        takeaway: "In 1995 lagen België (~$34k) en Singapore (~$36k) vlak bij elkaar en stond Estland op $10k. Dertig jaar later verviervoudigde Singapore ($133k), klom Zwitserland naar $92k en groeide Estland 4,7× — terwijl België stagneerde onder 53% loonwig."
      }
    },

    debtGdp: {
      min: 0,
      max: 145,
      unit: "%",
      higherIsBetter: false,
      series: {
        BE1: [130, 109, 95, 100, 105, 112, 106, 121, 136],
        BE2: [null, null, null, null, null, null, 106, 54, 14],
        CH: [49, 52, 54, 42, 41, 43, 38, 35, 32],
        SG: [0, 0, 0, 0, 0, 0, 0, 0, 0], // Net public debt ~0% (huge net sovereign creditor via GIC/Temasek)
        EE: [8, 5, 5, 7, 10, 18, 23, 22, 20],
        DK: [72, 52, 38, 43, 40, 42, 30, 28, 26]
      },
      en: {
        tab: "Public Debt (% GDP)",
        title: "Net Sovereign Debt Burden (% of GDP)",
        takeaway: "Denmark slashed debt from 72% (1995) to 30% (2025), Switzerland introduced its Constitutional Debt Brake in 2003 (cutting 54% → 38%), and Singapore maintains 0% net debt with massive Sovereign Wealth Funds. Belgium rebounds past 106% → 136% without reform."
      },
      fr: {
        tab: "Dette Publique (% PIB)",
        title: "Endettement Public (% du PIB, Net Singapour = 0 %)",
        takeaway: "Le Danemark a réduit sa dette de 72 % (1995) à 30 % (2025) et la Suisse a instauré son Frein à l'endettement en 2003 (54 % → 38 %), tandis que Singapour est créditeur net. Sans réforme, la Belgique file de 106 % vers 136 % du PIB."
      },
      nl: {
        tab: "Staatsschuld (% BBP)",
        title: "Overheidsschuld (% van BBP, Netto Singapore = 0%)",
        takeaway: "Denemarken verlaagde zijn schuld van 72% (1995) naar 30% (2025) en Zwitserland voerde in 2003 zijn Schuldenrem in (54% → 38%). België zit opnieuw op 106% en stevent zonder ingreep af op 136% BBP."
      }
    },

    pisaMath: {
      min: 450,
      max: 590,
      unit: " pts",
      higherIsBetter: true,
      series: {
        BE1: [532, 530, 525, 515, 507, 500, 489, 480, 472],
        BE2: [null, null, null, null, null, null, 489, 522, 548],
        CH: [528, 529, 530, 534, 521, 515, 508, 510, 512],
        SG: [555, 560, 562, 562, 564, 569, 575, 576, 578],
        EE: [500, 505, 514, 516, 520, 523, 512, 518, 524],
        DK: [514, 514, 513, 503, 511, 509, 492, 495, 498]
      },
      en: {
        tab: "PISA Math Score",
        title: "School Excellence — OECD PISA Mathematics Score",
        takeaway: "Around 2000–2003, Belgian schools scored ~529–532 (Flanders was #1 in the West!). Two decades of lowered standards, smartphone chaos, and teacher attrition caused a 40-point collapse (nearly 1.5 years of lost learning), while Singapore (575) and Estonia (#1 Europe) pulled away."
      },
      fr: {
        tab: "Score PISA Maths",
        title: "Niveau Scolaire — Score PISA OCDE en Mathématiques",
        takeaway: "Vers 2000–2003, la Belgique culminait à ~529–532 pts. Vingt ans de réformes pédagogiques bureaucratiques, d'indiscipline et de smartphones ont provoqué un effondrement de -40 points (~1,5 année d'études perdue), pendant que Singapour (575) et l'Estonie dominent."
      },
      nl: {
        tab: "PISA Wiskunde",
        title: "Onderwijskwaliteit — OESO PISA-Score Wiskunde",
        takeaway: "Rond 2000–2003 stond België aan de wereldtop (~529–532, Vlaanderen zelfs ~553!). Twintig jaar dalende eindtermen, planlast en klaschaos veroorzaakten een vrije val van -40 punten (~1,5 leerjaar verlies), terwijl Singapore (575) en Estland uitliepen."
      }
    },

    employment: {
      min: 58,
      max: 88,
      unit: "%",
      higherIsBetter: true,
      series: {
        BE1: [61.0, 65.0, 66.5, 67.6, 67.2, 70.0, 72.1, 72.4, 72.5],
        BE2: [null, null, null, null, null, null, 72.1, 78.8, 83.2],
        CH: [78.0, 79.5, 79.8, 81.1, 82.3, 82.5, 83.2, 83.5, 83.8],
        SG: [72.0, 74.0, 75.5, 78.0, 80.5, 81.2, 83.0, 83.4, 83.8],
        EE: [66.0, 67.0, 72.0, 66.8, 76.5, 79.1, 81.5, 82.2, 82.8],
        DK: [74.5, 76.5, 78.0, 75.8, 76.5, 77.8, 80.5, 81.0, 81.5]
      },
      en: {
        tab: "Employment Rate (%)",
        title: "Working-Age Employment Rate (Ages 20–64, %)",
        takeaway: "Belgium has trailed Switzerland, Singapore, Estonia, and Denmark for 30 straight years because its inactivity trap (>90% marginal tax on low wages) and 500,000+ long-term inactive/sick pool penalize working."
      },
      fr: {
        tab: "Taux d'Emploi (%)",
        title: "Taux d'Emploi de la Population Active (20–64 ans, %)",
        takeaway: "Depuis 30 ans, la Belgique reste en queue de peloton (72,1 % contre >82 % en Suisse/Singapour/Estonie) à cause du piège à l'emploi et de plus de 500 000 inactifs/malades de longue durée."
      },
      nl: {
        tab: "Werkzaamheid (%)",
        title: "Werkzaamheidsgraad (20–64 jaar, %)",
        takeaway: "Al 30 jaar hinkt België achterop (72,1% tegenover >82% in Zwitserland, Singapore en Estland) door de werkloosheidsval en ruim 500.000 langdurig inactieven."
      }
    },

    taxWedge: {
      min: 12,
      max: 60,
      unit: "%",
      higherIsBetter: false,
      series: {
        BE1: [56.3, 57.1, 55.5, 55.9, 55.3, 52.2, 52.6, 53.0, 53.8],
        BE2: [null, null, null, null, null, null, 52.6, 23.5, 21.3],
        CH: [21.5, 22.0, 21.8, 21.6, 22.2, 22.5, 22.9, 22.8, 22.6],
        SG: [19.0, 18.5, 18.0, 17.5, 17.8, 18.2, 18.5, 18.5, 18.5],
        EE: [42.0, 41.6, 40.8, 40.1, 39.0, 38.2, 40.6, 39.5, 38.8],
        DK: [44.2, 43.8, 40.5, 36.7, 36.2, 35.4, 35.7, 35.2, 34.8]
      },
      en: {
        tab: "Labor Tax Wedge (%)",
        title: "Total Tax Wedge on Single Worker (% of Employer Cost)",
        takeaway: "Belgium has held the #1 highest labor tax wedge on Earth for nearly three decades (>52%–57%), while Denmark cut its wedge by nearly 9 points and Switzerland kept its wedge near 22%."
      },
      fr: {
        tab: "Coin Fiscal (%)",
        title: "Prélèvement Total sur le Travail (% du Coût Employeur)",
        takeaway: "La Belgique détient le record mondial de taxation du travail depuis près de 30 ans (52 % à 57 %), alors que le Danemark l'a réduit de 9 points et que la Suisse le maintient autour de 22 %."
      },
      nl: {
        tab: "Belastingwig (%)",
        title: "Totale Belastingwig op Arbeid (% van Loonkost)",
        takeaway: "België spant al bijna 30 jaar onafgebroken de wereldkroon qua belasting op arbeid (52%–57%), terwijl Denemarken zijn wig met bijna 9 procentpunt verlaagde en Zwitserland rond 22% bleef."
      }
    },

    govSpend: {
      min: 12,
      max: 62,
      unit: "%",
      higherIsBetter: false,
      series: {
        BE1: [52.1, 49.0, 51.4, 53.9, 53.7, 58.9, 54.8, 56.5, 58.4],
        BE2: [null, null, null, null, null, null, 54.8, 31.0, 24.5],
        CH: [33.5, 32.8, 33.6, 33.1, 33.8, 37.8, 34.5, 34.0, 33.8],
        SG: [15.6, 18.0, 14.8, 15.2, 16.5, 21.0, 17.0, 17.2, 17.4],
        EE: [41.0, 36.5, 34.0, 40.5, 39.5, 45.2, 45.0, 43.0, 41.5],
        DK: [58.0, 52.8, 51.2, 56.5, 54.0, 53.5, 48.0, 47.0, 46.5]
      },
      en: {
        tab: "Gov Spending (% GDP)",
        title: "Total Government Expenditure (% of GDP)",
        takeaway: "Notice Denmark: in 1995 Denmark spent MORE than Belgium (58% vs 52% GDP), then modernized down to 48% with surpluses—while Belgium's 6-government machine ratcheted upward to 54.8% with deficits!"
      },
      fr: {
        tab: "Dépenses État (% PIB)",
        title: "Dépenses Publiques Totales (% du PIB)",
        takeaway: "Regardez le Danemark : en 1995 il dépensait PLUS que la Belgique (58 % contre 52 % du PIB), puis a réformé son État vers 48 % en excédent — tandis que les 6 gouvernements belges ont grimpé à 54,8 % en déficit !"
      },
      nl: {
        tab: "Overheidsuitgaven (%)",
        title: "Totale Overheidsuitgaven (% van BBP)",
        takeaway: "Kijk naar Denemarken: in 1995 gaf het MEER uit dan België (58% vs 52% BBP), maar sanering bracht het naar 48% met overschotten — terwijl de Belgische 6-regeringenmachine steeg naar 54,8% met tekorten!"
      }
    },

    cleanPower: {
      min: 0,
      max: 135,
      unit: "%",
      higherIsBetter: true,
      series: {
        BE1: [56, 57, 56, 51, 38, 41, 24, 18, 16],
        BE2: [null, null, null, null, null, null, 24, 86, 129],
        CH: [96, 96, 95, 95, 96, 97, 97, 98, 99],
        EE: [5, 6, 10, 18, 24, 38, 46, 72, 95],
        DK: [8, 16, 28, 38, 56, 72, 84, 92, 98]
      },
      en: {
        tab: "Sovereign Clean Power (%)",
        title: "Domestic Low-Carbon Baseload & Firm Share (% of Demand)",
        takeaway: "For decades Belgium generated ~57% of its own power from clean nuclear. After the 2003 phase-out law took bite, domestic clean baseload collapsed to ~24%, forcing gas subsidies and winter imports—reversed to 129% in Belgium 2.0."
      },
      fr: {
        tab: "Autonomie Décarbonée (%)",
        title: "Autonomie Électrique Bas-Carbone Nationale (% des Besoins)",
        takeaway: "La Belgique produisait ~57 % de son électricité grâce à son parc nucléaire. L'application de la sortie du nucléaire a fait chuter son socle propre vers ~24 % — inversé à 129 % (exportateur net) en Belgique 2.0."
      },
      nl: {
        tab: "Schone Stroomautonomie (%)",
        title: "Binnenlandse Koolstofarme Stroomdekking (% van Vraag)",
        takeaway: "Decennialang wekte België ~57% van zijn stroom zelf op via kernenergie. Door de kernuitstap zakte de eigen schone basislast richting ~24% — in België 2.0 hersteld naar 129% (netto-exporteur)."
      }
    },

    cpiScore: {
      min: 50,
      max: 96,
      unit: "/100",
      higherIsBetter: true,
      series: {
        BE1: [68, 61, 74, 71, 77, 76, 73, 70, 68],
        BE2: [null, null, null, null, null, null, 73, 84, 90],
        CH: [88, 86, 91, 87, 86, 85, 82, 84, 85],
        SG: [91, 91, 94, 93, 85, 85, 84, 85, 86],
        EE: [55, 57, 64, 65, 70, 75, 76, 79, 82],
        DK: [93, 95, 95, 93, 91, 88, 90, 90, 91]
      },
      en: {
        tab: "Clean Gov (CPI / 100)",
        title: "Institutional Integrity — Transparency International CPI (/100)",
        takeaway: "Estonia surged +21 points (55 → 76) after digitizing every public euro on X-Road, while Belgium slipped from 77 down to 73 amid intercommunale and parliamentary corruption scandals."
      },
      fr: {
        tab: "Intégrité (IPC / 100)",
        title: "Probité Publique — Indice Transparency International (/100)",
        takeaway: "L'Estonie a bondi de +21 points (55 → 76) grâce à la transparence numérique X-Road, tandis que la Belgique a reculé de 77 à 73 au fil des scandales d'intercommunales et de marchés publics."
      },
      nl: {
        tab: "Integriteit (CPI / 100)",
        title: "Bestuurlijke Zuiverheid — Transparency International CPI (/100)",
        takeaway: "Estland klom +21 punten (55 → 76) dankzij digitale X-Road transparantie, terwijl België terugviel van 77 naar 73 na intercommunale- en aanbestedingsschandalen."
      }
    }
  }
};
