// Extends window.B2_DATA.pillars so all 12 National Domains are localized in EN, FR, and NL
(() => {
  const extraPillars = {
    debt: {
      en: {
        title: "National Debt Extinguishment — €645B (106% GDP) to Debt-Free in ~13 Years",
        inspiration: "Borrowed from: Swedish Debt Cut + Swiss Debt Brake + Singapore Temasek",
        oldList: [
          "~€645B gross public debt (~106% of GDP), burning €14B+ every single year purely on interest—more than police, courts, and defense combined.",
          "Projected to spiral past 135% of GDP as demographic aging collides with 72% low labor participation.",
          "Meanwhile, politicians hoard ~€140B+ in commercial corporate stakes (Belfius, Proximus, bpost, intercommunales) and empty Brussels ministry towers."
        ],
        newList: [
          "€55B Commercial Privatization (Years 1–2): Sell Belfius, Proximus, bpost, and commercial intercommunales (keeping only natural-monopoly grid/rail tracks); 100% locked to retire OLO debt.",
          "€32B Surplus State Real-Estate Auction: Sell 5 redundant regional parliament buildings, 10 provincial palaces, 18 surplus Brussels town halls, and vacant federal towers.",
          "82% Employment Growth Denominator (+3.4% Real GDP Growth) + Locked 2.0% GDP Annual Sinking Fund (~€13–16B/yr).",
          "€40B+ Zero-Interest Sovereign Residency Bonds funded by incoming global HNWI investors—turning Belgium into a net Sovereign Wealth Fund creditor by Year 14."
        ],
        articles: [
          { head: "Article 50 — Privatization Lockbox", body: "100% of state asset sale proceeds must extinguish sovereign debt principal and may never fund current spending." },
          { head: "Article 51 — Sovereign Wealth Conversion", body: "Once net public debt drops below 15% of GDP, surpluses automatically compound inside the Citizen Sovereign Wealth Fund." }
        ]
      },
      fr: {
        title: "Extinction de la Dette Nationale — De 645 Md€ (106 % PIB) à Zéro Dette en ~13 Ans",
        inspiration: "Inspiré par : Désendettement Suédois + Frein Suisse + Fonds Souverain",
        oldList: [
          "~645 Md€ de dette publique (~106 % du PIB), brûlant >14 Md€/an rien qu'en intérêts — plus que les budgets de la police, la justice et la défense réunis.",
          "Trajectoire vers >135 % du PIB sous l'effet du vieillissement et d'un taux d'emploi bloqué à 72 %.",
          "En parallèle, l'État immobilise >140 Md€ dans des entreprises commerciales politisées (Belfius, Proximus, bpost, intercommunales) et des tours vides."
        ],
        newList: [
          "55 Md€ de Privatisations Ciblées (Ans 1–2) : cession de Belfius, Proximus, bpost et intercommunales commerciales (seuls rails et haute tension restent régulés), 100 % affectés au rachat de dette OLO.",
          "32 Md€ d'Enchères Immobilières d'État : vente des 5 parlements régionaux redondants, 10 palais provinciaux, 18 maisons communales bruxelloises en doublon et tours inoccupées.",
          "Croissance Réelle (+3,4 %/an grâce aux 82 % d'emploi) + Fonds d'Amortissement Constitutionnel de 2,0 % du PIB/an.",
          "40 Md€+ d'Obligations Souveraines à 0 % d'intérêt souscrites par les résidents fortunés entrants — basculant vers un Fonds Souverain positif dès l'An 14."
        ],
        articles: [
          { head: "Article 50 — Affectation Exclusive au Désendettement", body: "Tout produit de cession d'actifs publics rembourse exclusivement le capital de la dette souveraine." },
          { head: "Article 51 — Création du Fonds Souverain Belge", body: "Dès que la dette nette passe sous 15 % du PIB, les excédents alimentent un Fonds Souverain intergénérationnel." }
        ]
      },
      nl: {
        title: "Aflossing Staatsschuld — Van €645 Mrd (106% BBP) naar Schuldenvrij in ~13 Jaar",
        inspiration: "Overgenomen uit: Zweedse Schuldafbouw + Zwitserse Schuldenrem + Welvaartsfonds",
        oldList: [
          "~€645 mrd overheidsschuld (~106% BBP), goed voor >€14 mrd renteverlies per jaar — meer dan politie, justitie en defensie samen.",
          "Zonder ingreep stijgt de schuld richting >135% BBP door vergrijzing en lage werkzaamheid (72%).",
          "Tegelijk houdt de politiek >€140 mrd vast in commerciële staatsbedrijven (Belfius, Proximus, bpost, intercommunales) en leegstaande overheidstorens."
        ],
        newList: [
          "€55 Mrd Commerciële Privatisering (Jaar 1–2): verkoop Belfius, Proximus, bpost en commerciële intercommunales (enkel hoogspannings- en spoornet blijft publiek); 100% voor directe OLO-schuldaflossing.",
          "€32 Mrd Vastgoedveiling: verkoop 5 overbodige parlementen, 10 provinciepaleizen, 18 Brusselse gemeentehuizen en lege ministerietorens.",
          "Groeimotor van 82% Werkgelegenheid (+3,4% reële BBP-groei) + Grondwettelijk Aflossingsfonds van 2,0% BBP/jaar.",
          "€40 Mrd+ Renteloze (0%) Residentie-Obligaties via aangetrokken topinvesteerders — België wordt netto schuldenvrij met een eigen Welvaartsfonds tegen Jaar 14."
        ],
        articles: [
          { head: "Artikel 50 — Verplichte Schuldaflossingskluis", body: "100% van de verkoopopbrengst van staatsactiva gaat naar kapitaalaflossing van de staatsschuld en nooit naar lopende uitgaven." },
          { head: "Artikel 51 — Oprichting Belgisch Welvaartsfonds", body: "Zodra de nettoschuld onder 15% BBP zakt, vloeien overschotten automatisch naar het Soeverein Burgerfonds." }
        ]
      }
    },

    wealth: {
      en: {
        title: "Attracting Wealth, Founders & Family Offices Back (Beating Zurich, Monaco & Milan)",
        inspiration: "Borrowed from: Swiss Forfait Fiscal + Italian €150k Regime + Swedish 0% Inheritance",
        oldList: [
          "Belgium 1.0 triggered massive capital flight to Switzerland, Luxembourg, Monaco, and Dubai via 30% dividend taxes, TOB stock-trade taxes, securities account taxes, and inheritance taxes up to 30%–80%.",
          "Endless political threats of wealth/capital-gains taxes destroy long-term legal certainty for founders and family businesses.",
          "Rising home invasions, carjackings, and street robberies in Brussels/Antwerp push high-net-worth taxpayers out."
        ],
        newList: [
          "0% Inheritance & Gift Tax (Sweden/Norway/Swiss model): Money already taxed when earned passes 100% intact to heirs—bringing billions out of foreign foundations back to Belgian banks.",
          "0% TOB Stock Tax, 0% Securities Account Tax, 0% Long-Term Capital Gains (>12m) & 10% Dividend Cap—constitutionally protected by a 2/3 citizen referendum lock.",
          "Nova Belgica Forfait (€150,000/yr Flat Tax + €2M 0%-Interest Bond): Foreign UHNW families relocating without local salaried work pay €150k/yr flat tax AND lock €2M into 0%-coupon Belgian Debt/Startup Bonds.",
          "48-Hour Digital Family-Office Charter + Swiss-grade street & residential safety across Knokke, Uccle, Antwerp, Lasne, Ghent, and the Ardennes."
        ],
        articles: [
          { head: "Article 52 — Abolition of Death & Wealth Taxes", body: "No inheritance tax, gift tax, net-wealth tax, or financial transaction tax (TOB) may be levied in Belgium 2.0." },
          { head: "Article 53 — Sovereign Investor Bond Mandate", body: "Forfait fiscal residents contribute €150,000 annually plus a 7-year €2,000,000 zero-coupon sovereign debt or deep-tech investment." }
        ]
      },
      fr: {
        title: "Faire Revenir Fortunes, Fondateurs & Family Offices (Devancer Zurich, Monaco & Milan)",
        inspiration: "Inspiré par : Forfait Suisse + Régime Italien + 0 % Succession Suédois",
        oldList: [
          "Exil massif des entrepreneurs et grandes familles belges vers la Suisse, Monaco, le Luxembourg et Dubaï à cause du précompte de 30 %, de la taxe TOB, de la taxe comptes-titres et de droits de succession jusqu'à 30–80 %.",
          "Instabilité fiscale permanente menaçant l'épargne et les cessions d'entreprises familiales.",
          "Hausse des home-jackings, vols de montres et insécurité urbaine poussant les grands contribuables au départ."
        ],
        newList: [
          "0 % de Droits de Succession et de Donation (modèle Suède/Suisse) : un patrimoine déjà taxé du vivant se transmet intégralement sans montages luxembourgeois.",
          "0 % Taxe Boursière (TOB), 0 % Taxe Comptes-Titres, 0 % Plus-Value (>12 mois) & Précompte plafonné à 10 % — verrouillés dans la Constitution.",
          "Forfait Souverain Nova Belgica (150 000 €/an + Obligation 2 M€ à 0 %) : les grandes fortunes étrangères s'installant sans emploi local paient 150 k€/an d'impôt fixe ET souscrivent 2 M€ d'obligations belges à 0 % d'intérêt.",
          "Création de Holding / Family Office en 48h sur X-Road + sécurité résidentielle niveau Zurich à Uccle, Knokke, Lasne, Anvers, Gand et en Ardenne."
        ],
        articles: [
          { head: "Article 52 — Interdiction de l'Impôt sur la Mort et l'Épargne", body: "Les droits de succession, taxes sur opérations boursières (TOB) et impôts sur la fortune sont constitutionnellement interdits." },
          { head: "Article 53 — Forfait Résidentiel d'Investissement", body: "Tout résident au forfait verse 150 000 €/an et immobilise 2 000 000 € à 0 % dans l'extinction de la dette ou les startups nationales." }
        ]
      },
      nl: {
        title: "Vermogen, Oprichters & Family Offices Terughalen (Beter dan Zürich, Monaco & Milaan)",
        inspiration: "Overgenomen uit: Zwitsers Forfait + Italiaans €150k-Model + Zweeds 0% Erfrecht",
        oldList: [
          "Massale kapitaalvlucht van Belgische ondernemers en families naar Zwitserland, Luxemburg, Monaco en Dubai door 30% roerende voorheffing, beurstaks (TOB), effectentaks en erfbelasting tot 30–80%.",
          "Voortdurende politieke dreiging met vermogens- en meerwaardebelastingen vernietigt rechtszekerheid.",
          "Home-invasions, horlogeroof en onveiligheid jagen grote belastingbetalers het land uit."
        ],
        newList: [
          "0% Erf- & Schenkbelasting (Zweeds/Zwitsers model): reeds belast gezinsvermogen gaat 100% belastingvrij naar de volgende generatie zonder buitenlandse constructies.",
          "0% Beurstaks (TOB), 0% Effectentaks, 0% Meerwaardetaks (>12m) & Max. 10% Dividendheffing — grondwettelijk vergrendeld met 2/3-referendumslot.",
          "Nova Belgica Forfait (€150.000/jr Vlakke Taks + €2 Mln 0%-Obligatie): buitenlandse vermogenden zonder lokale loonbaan betalen €150k/jr netto én investeren €2 mln renteloos in Belgische schuldafbouw of deep-tech.",
          "Digitale Family-Office Oprichting in 48u + Zwitserse straat- en woonveiligheid in Knokke, Ukkel, Brasschaat, Sint-Martens-Latem, Lasne en de Ardennen."
        ],
        articles: [
          { head: "Artikel 52 — Verbod op Sterf- en Beurstaksen", body: "Erfbelasting, schenkbelasting, vermogensbelasting en beurstaks (TOB) zijn grondwettelijk verboden in België 2.0." },
          { head: "Artikel 53 — Investeringsforfait voor Kapitaalinwoners", body: "Forfait-residenten betalen €150.000/jaar plus een 7-jarige renteloze investering van €2.000.000 in staatsschuldafbouw of Belgische groeibedrijven." }
        ]
      }
    },

    employer: {
      en: {
        title: "Employer & Hiring Freedom — Swiss–Danish Flexicurity (Ending the Fear to Hire)",
        inspiration: "Borrowed from: Danish Flexicurity + Swiss Code of Obligations",
        oldList: [
          "Hidden 13.92-month trap: '€4,600/mo' actually means 12 months + 0.92 double holiday pay + mandatory 13th month + ~25% employer ONSS + mandatory Secrétariat Social fees + automatic wage indexation shocks (+11% overnight!).",
          "Zero Probation Period since 2014 (Statut Unique): firing a bad fit accrues up to 62+ weeks of severance, mandatory outplacement fees, and CCT 109 'unreasonable dismissal' lawsuits (3–17 extra weeks).",
          "30-day employer-paid 'revenge sick notes' (resetting after 14 days back) and 2-to-8 YEARS salary penalties for dismissing protected CPPT/CE union candidates—Even unelected ones—freezing SMEs at 49 staff."
        ],
        newList: [
          "Pure 12× All-In Contract: 1 monthly gross × 12 = 100% of employer cost. €0 employer ONSS, €0 vouchers, €0 Secrétariat Social fees (1-click free X-Road payroll), and company merit raises instead of state-decreed indexation.",
          "6-Month Mutual Probation Period (7-Day Notice): Founders and SMEs can take a chance on young graduates, career switchers, and talent without risking €25,000+ on a mismatch.",
          "Predictable 3-Month Hard Severance Cap: 1 month (Yr 1), 2 months (Yrs 2–5), and a hard 3-month cap (Yr 6+)—paired with 80% Unemployment Insurance for 6 months so workers transition safely.",
          "End Sick-Note Abuse & the 50-Staff Wall: Employer sick-pay liability capped at 5 days/year with 48h independent digital medical audit; CPPT/CE multi-year immunity abolished."
        ],
        articles: [
          { head: "Article 16 — Six-Month Probation & 3-Month Cap", body: "Every employment contract includes up to 6 months of mutual trial (7-day notice); statutory severance never exceeds 3 months." },
          { head: "Article 17 — Abolition of the 50-Employee Wall", body: "No enterprise faces mandatory union council bureaucracy or multi-year dismissal penalties based on headcount thresholds." }
        ]
      },
      fr: {
        title: "Liberté d'Embaucher — La Flexicurité Suisse-Danoise (Fin de la Peur d'Engager)",
        inspiration: "Inspiré par : Flexicurité Danoise + Droit du Travail Suisse",
        oldList: [
          "Piège des 13,92 mois : « 4 600 €/mois » coûte en réalité 12 mois + 0,92 double pécule + 13e mois + ~25 % ONSS patronal + frais de secrétariat social + indexation forcée (+11 % d'un coup !).",
          "Zéro période d'essai depuis le Statut Unique (2014) : se séparer d'une erreur de recrutement grimpe jusqu'à >62 semaines d'indemnités + outplacement + procès CCT 109 (3 à 17 semaines en plus).",
          "30 jours de salaire garanti en cas de « certificat maladie représailles » et 2 à 8 ANS de salaire à payer pour licencier un candidat CPPT/CE protégé (même non élu !), bloquant les PME à 49 employés."
        ],
        newList: [
          "Contrat Pur sur 12 Mois Tout Compris : 1 brut mensuel × 12 = 100 % du coût entreprise. 0 € d'ONSS patronal, 0 € de secrétariat social (paie gratuite en 1 clic sur X-Road) et hausses salariales liées à la performance.",
          "Période d'Essai Mutuelle de 6 Mois (Préavis 7 Jours) : les PME osent enfin engager jeunes diplômés et profils atypiques sans risquer la faillite.",
          "Plafond Clair de 3 Mois de Préavis : 1 mois (An 1), 2 mois (Ans 2–5), max 3 mois (6 ans+) — combiné à 80 % d'assurance-emploi pendant 6 mois pour sécuriser le salarié.",
          "Fin des Certificats de Complaisance & du Mur des 50 : maximum 5 jours/an à charge de l'employeur + médecin-contrôle indépendant sous 48h ; fin de l'immunité de 4 ans des candidats non élus."
        ],
        articles: [
          { head: "Article 16 — Essai de 6 Mois & Plafond de 3 Mois", body: "Tout contrat comporte jusqu'à 6 mois d'essai (préavis 7 jours) ; aucune indemnité légale de rupture ne dépasse 3 mois." },
          { head: "Article 17 — Suppression du Seuil des 50 Salariés", body: "Aucun seuil d'effectif ne déclenche d'organes bureaucratiques obligatoires ni d'immunités salariales pluriannuelles." }
        ]
      },
      nl: {
        title: "Vrijheid om Aan te Werven — Zwitsers-Deense Flexizekerheid (Gedaan met Aanwervingsangst)",
        inspiration: "Overgenomen uit: Deense Flexizekerheid + Zwitsers Arbeidsrecht",
        oldList: [
          "Valstrik van 13,92 maanden: '€4.600/mnd' betekent in werkelijkheid 12 maanden + 0,92 vakantiegeld + 13de maand + ~25% werkgevers-RSZ + sociaal secretariaat + verplichte loonindexering (+11% in één klap!).",
          "Geen proeftijd meer sinds het Eenheidsstatuut (2014): afscheid nemen loopt op tot >62 weken opzeg + verplicht outplacement + CAO 109-claims (3 tot 17 extra weken).",
          "30 dagen gewaarborgd loon bij 'wraak-ziektebriefjes' en 2 tot 8 JAAR loonboete bij ontslag van beschermde CPBW/OR-kandidaten (zelfs niet-verkozenen!), waardoor KMO's stoppen op 49 mensen."
        ],
        newList: [
          "Zuiver 12× All-In Contract: 1 maandbruto × 12 = 100% bedrijfskost. €0 werkgevers-RSZ, €0 sociaal secretariaat (gratis 1-klik X-Road loonverwerking) en loongroei op basis van productiviteit.",
          "Wederzijdse Proeftijd van 6 Maanden (7 Dagen Opzeg): ondernemers durven weer starters en talent aanwerven zonder angst voor tienduizenden euro's schade.",
          "Voorspelbaar Plafond van Max. 3 Maanden Opzeg: 1 maand (Jr 1), 2 maanden (Jr 2–5), max. 3 maanden (6j+) — terwijl de werknemer 6 maanden 80% werkloosheidsverzekering geniet.",
          "Einde Ziektebriefjesmisbruik & 50-Werknemersmuur: werkgever betaalt max. 5 ziektedagen/jaar met onafhankelijke controle binnen 48u; gedaan met 4-jarige ontslagimmuniteit."
        ],
        articles: [
          { head: "Artikel 16 — 6 Maanden Proeftijd & 3-Maandenplafond", body: "Elke arbeidsovereenkomst bevat tot 6 maanden proeftijd (7 dagen opzeg); de wettelijke ontslagvergoeding bedraagt hoogstens 3 maanden." },
          { head: "Artikel 17 — Afschaffing 50-Werknemersdrempel", body: "Bedrijfsgroei voorbij 50 medewerkers activeert geen verplichte raden of meerjarige ontslagboetes meer." }
        ]
      }
    },

    crown: {
      en: {
        title: "The King & Royal Family — Merit Republic vs. Swedish Zero-Politics Option",
        inspiration: "Borrowed from: Swiss Rotating Chair (Option A) or Sweden 1974 Act (Option B)",
        oldList: [
          "~€43M+/year total taxpayer cost across the Civil List, palace maintenance, security, and lifetime dotations to siblings/relatives (including Prince Laurent's ~€388k/yr dotation + social-security lawsuits).",
          "King still signs laws and appoints political 'informateurs/formateurs' during 541-day crises—serving as ceremonial duct tape on a broken particratie.",
          "6,500 hectares of Royal Donation lands, castles, golf courses, and the Royal Greenhouses of Laeken remain closed to taxpayers 49 weeks per year."
        ],
        newList: [
          "Day-1 Binding Citizen Referendum (first vote allowed since 1950!) between two clean models:",
          "Option A (Recommended — Pure Swiss Merit Republic): €0 Crown. One of the 7 elected Federal Councillors serves a 1-year rotating ceremonial presidency with €0 palace overhead—no citizen is born on a taxpayer payroll.",
          "Option B (If Retained by Referendum — Swedish 1974 Trade Protocol): 0% political power (never signs laws, never touches government formation), €0 dotations to siblings/cousins, pays standard income tax, and earns a capped budget strictly by leading Belgian satellite/biotech/chip export missions.",
          "In BOTH options: Laeken Domain, Royal Greenhouses, and the 6,500 ha Royal Trust open 365 days/year as self-funding public parks, botanical gardens & STEM museums (+€60M/yr visitor revenue)."
        ],
        articles: [
          { head: "Article 4 — Abolition of Hereditary Political Power & Extended Dotations", body: "No unelected person may sign statutes, appoint executives, or receive state allowances by birthright; extended royal dotations end on Day 1." },
          { head: "Article 5 — Public Return of the Royal Trust", body: "All properties of the Royal Donation open permanently to the public as self-financing national heritage and botanical parks." }
        ]
      },
      fr: {
        title: "Roi & Famille Royale — République au Mérite vs. Modèle Suédois Zéro Politique",
        inspiration: "Inspiré par : Présidence Tournante Suisse (Option A) ou Suède 1974 (Option B)",
        oldList: [
          ">43 M€/an à charge du contribuable (Liste civile, sécurité, entretien des palais et dotations à vie aux frères/sœurs, dont les ~388 k€/an et procès du prince Laurent).",
          "Le Roi signe encore les lois et nomme « informateurs » et « formateurs » pendant 541 jours — servant de sparadrap institutionnel à la particratie.",
          "6 500 hectares de la Donation Royale (golfs, châteaux, Serres de Laeken fermées 49 semaines/an) restent confisqués au public."
        ],
        newList: [
          "Référendum Citoyen Contraignant au Jour 1 (premier vote autorisé depuis 1950 !) entre deux options nettes :",
          "Option A (Recommandée — République Suisse au Mérite) : 0 € de Couronne. L'un des 7 Conseillers fédéraux assure à tour de rôle 1 an de présidence cérémonielle sans palais — personne ne naît rentier d'État.",
          "Option B (Si Maintenue par Vote — Protocole Suédois 1974) : 0 % de rôle politique (ne signe aucune loi, ne nomme personne), 0 € aux frères/cousins, paie l'impôt normal et agit uniquement comme VRP commercial des exportations belges.",
          "Dans les DEUX cas : le Domaine de Laeken, les Serres Royales et les 6 500 ha de la Donation Royale ouvrent 365j/an au public en parcs et musées autofinancés (+60 M€/an)."
        ],
        articles: [
          { head: "Article 4 — Fin des Dotations Collatérales & du Pouvoir Héréditaire", body: "Nul ne peut signer une loi, nommer un exécutif ou percevoir une rente publique par naissance ; toutes les dotations élargies sont abolies." },
          { head: "Article 5 — Ouverture Permanente de la Donation Royale", body: "Les domaines royaux et Serres de Laeken deviennent des parcs nationaux et scientifiques ouverts aux citoyens toute l'année." }
        ]
      },
      nl: {
        title: "Koning & Koningshuis — Verdienstenrepubliek vs. Zweeds Nul-Politiek Model",
        inspiration: "Overgenomen uit: Zwitsers Roteerpresidentschap (Optie A) of Zweden 1974 (Optie B)",
        oldList: [
          ">€43 mln/jaar belastingkost (Civiele Lijst, paleisonderhoud, bewaking en levenslange dotaties aan broers/zussen zoals de ~€388k/jr en rechtszaken van prins Laurent).",
          "De Koning ondertekent nog steeds wetten en benoemt 'informateurs/formateurs' tijdens 541 dagen crisis — als pleister op een falende particratie.",
          "6.500 hectare Koninklijke Schenking (kastelen, golfterreinen en de Serres van Laken die 49 weken/jr dicht blijven) zijn afgesloten voor de burger."
        ],
        newList: [
          "Bindend Burgerreferendum op Dag 1 (eerste volksstemming sinds 1950!) tussen twee zuivere keuzes:",
          "Optie A (Aanbevolen — Zwitserse Verdienstenrepubliek): €0 Koningshuis. Eén van de 7 verkozen Bondsraden neemt elk jaar bij toerbeurt het ceremonieel voorzitterschap waar zonder paleis — niemand wordt geboren op kosten van de belastingbetaler.",
          "Optie B (Indien Behouden via Referendum — Zweeds Model 1974): 0% politieke macht (tekent geen wetten, geen formatierol), €0 dotaties voor familieleden, betaalt gewone belasting en werkt louter op KPI als handelsambassadeur.",
          "In BEIDE opties: Domein Laken, de Koninklijke Serres en de 6.500 ha Koninklijke Schenking gaan 365 dagen/jr open als zelfbedruipende parken en STEM-musea (+€60 mln/jr)."
        ],
        articles: [
          { head: "Artikel 4 — Einde Erfelijke Macht & Familiedotaties", body: "Niemand tekent wetten of ontvangt staatsdotaties op basis van geboorte; alle dotaties aan nevenfiguren stoppen op Dag 1." },
          { head: "Artikel 5 — Openstelling Koninklijke Schenking", body: "Alle parken, kastelen en serres van de Koninklijke Schenking worden 365 dagen per jaar publiek toegankelijk en zelfbedruipend." }
        ]
      }
    },

    minors: {
      en: {
        title: "Ending Juvenile Crime Impunity — Age-12 Responsibility, Cadet Academies & Parental Liability",
        inspiration: "Borrowed from: Swiss Age-10 Law + Danish Youth Crime Boards + Rural Cadet Boarding",
        oldList: [
          "14-to-17-year-olds commit armed muggings, stab commuters, burn cars on New Year's Eve, assault paramedics, or extract port cocaine—and walk free 4 hours later because closed IPPJ/youth centers are full.",
          "Adult gangs and cartels deliberately hand knives, grenades, and Kalashnikovs to minors knowing Belgium's 1965 youth law shields under-18s from real prison.",
          "Zero parental accountability: parents let 13-year-olds roam streets at 02:30 AM while keeping 100% of child allowances and paying €0 for burned cars or hospital bills."
        ],
        newList: [
          "Criminal Responsibility from Age 12 + 25% Mandatory Spare Closed Beds: Never again may a judge release a violent or repeat minor offender for 'lack of closed IPPJ places'.",
          "100% Parental Financial & Benefit Garnishment: State pays the victim in 7 days and claws back 100% of damages directly from parents' wages, child allowances (allocations familiales / groeipakket), and the minor's future income.",
          "Closed Rural Cadet & Trade Boarding Academies (6–24m in Ardennes/Kempen): Repeat/knife/drug minors leave their gang postcode—05:45 wake-up, zero smartphones, strict sport, math/language catch-up, and certified welding/electrical trades.",
          "Automatic Felony Sentencing from Age 14 for Guns, Grenades, Stabbings & Cartel Hits (completed in Adult Work Prison after 18) + Mandatory 25-Year 'Child Soldier' Sentence on any adult recruiting a minor."
        ],
        articles: [
          { head: "Article 24 — Zero Youth Catch-and-Release", body: "Closed Youth Boarding Academies maintain a mandatory 25% reserve bed buffer; violent or armed minors are detained immediately upon arrest." },
          { head: "Article 25 — Automatic Parental Restitution & Child-Soldier Law", body: "Parents are strictly liable for 100% of minor damages via wage and allowance garnishment; any adult using a minor in crime serves 20–25 years hard prison." }
        ]
      },
      fr: {
        title: "Fin de l'Impunité des Mineurs — Responsabilité dès 12 Ans, Internats Cadets & Parents Payeurs",
        inspiration: "Inspiré par : Droit Pénal Mineurs Suisse + Conseils Jeunesse Danois + Internats Métiers",
        oldList: [
          "Des mineurs de 14 à 17 ans commettent agressions au couteau, vols avec violence, voitures brûlées au Nouvel An, attaques de pompiers ou « uithaling » — et ressortent libres 4h plus tard faute de place en IPPJ fermée.",
          "Les gangs et cartels confient délibérément armes, grenades et guet (« chouffeurs ») à des adolescents protégés par l'impunité du modèle de 1965.",
          "Irresponsabilité parentale totale : des jeunes de 13 ans traînent à 2h30 du matin sans que les parents ne remboursent 1 € des dégâts ni ne perdent leurs allocations."
        ],
        newList: [
          "Responsabilité Pénale Graduée dès 12 Ans + 25 % de Places Fermées de Réserve : interdiction absolue de relâcher un mineur violent ou récidiviste « faute de place en IPPJ ».",
          "Parents 100 % Payeurs (Saisie Directe) : l'État indemnise la victime sous 7 jours et saisit 100 % de la facture sur les salaires parentaux, les allocations familiales et les futurs revenus du mineur.",
          "Internats Fermés Cadets & Métiers en Ardenne/Campine (6–24 mois loin du quartier) : réveil 05h45, zéro smartphone/TikTok, sport intensif, remise à niveau maths/langues et apprentissage certifié.",
          "Dessaisissement Automatique dès 14 Ans pour Armes à Feu, Grenades, Coups de Couteau & Tirs Narco (peine poursuivie en prison-atelier adulte à 18 ans) + 25 Ans Fermes (« Enfant-Soldat ») contre tout majeur recrutant un mineur."
        ],
        articles: [
          { head: "Article 24 — Fin des Remises en Liberté Faute d'IPPJ", body: "Une réserve permanente de 25 % de places fermées est garantie ; tout mineur armé ou violent est placé immédiatement." },
          { head: "Article 25 — Responsabilité Parentale & Loi Enfant-Soldat", body: "Les parents remboursent 100 % des dommages par retenue sur revenus et allocations ; utiliser un mineur dans un réseau criminel vaut 20 à 25 ans fermes." }
        ]
      },
      nl: {
        title: "Einde Straffeloosheid Minderjarigen — Verantwoordelijk vanaf 12j, Kadetteninternaten & Ouders Betalen",
        inspiration: "Overgenomen uit: Zwitsers Jeugdrecht + Deense Jeugdraad + Gesloten Vak-Internaten",
        oldList: [
          "14- tot 17-jarigen plegen gewapende roofovervallen, steekpartijen, oudejaarsbrandstichtingen, geweld tegen hulpverleners of haven-uithalingen — en staan 4 uur later weer op straat wegens 'geen plaats in een gesloten instelling'.",
          "Volwassen bendes en kartels geven bewust messen, granaten en kalasjnikovs aan minderjarigen omdat het jeugdrecht hen afschermt.",
          "Nul ouderlijke aansprakelijkheid: 13-jarigen zwerven om 02u30 rond terwijl ouders 100% groeipakket/kinderbijslag behouden en €0 schade terugbetalen."
        ],
        newList: [
          "Strafrechtelijke Verantwoordelijkheid vanaf 12 Jaar + 25% Verplichte Geslotenplaatsereserve: nooit meer vrijlating van een gewelddadige minderjarige wegens 'plaatsgebrek'.",
          "Ouders Betalen Elke Euro Terug (100% Beslag): het Slachtofferfonds vergoedt binnen 7 dagen en vordert 100% terug via loonbeslag, inhouding van groeipakket/kinderbijslag en toekomstig inkomen.",
          "Gesloten Kadetten- & Vakinternaten op het Platteland (6–24m in Ardennen/Kempen, weg uit de bende-postcode): opstaan 05u45, nul smartphones/TikTok, sport, wiskunde/taal en erkend vakdiploma.",
          "Automatische Volwassenenberechting vanaf 14 Jaar bij Vuurwapens, Granaten, Steekpartijen & Kartelopdrachten (voortgezet na 18j) + Verplichte 25 Jaar Cel ('Kindsoldatenwet') voor elke volwassene die een minderjarige ronselt."
        ],
        articles: [
          { head: "Artikel 24 — Verbod op Vrijlating wegens Plaatsgebrek", body: "Gesloten jeugdacademies houden permanent 25% reservecapaciteit aan; gewapende of gewelddadige minderjarigen worden onmiddellijk opgesloten." },
          { head: "Artikel 25 — Ouderlijk Loonbeslag & Kindsoldatenwet", body: "Ouders staan via loon en kinderbijslag 100% in voor aangerichte schade; wie een minderjarige inzet voor misdaad krijgt 20 tot 25 jaar effectieve celstraf." }
        ]
      }
    },

    prisons: {
      en: {
        title: "Domain IV — Ending Full Prisons (116% → 68%) & 72h Digital Justice",
        inspiration: "Borrowed from: Denmark Treaty Prisons + Japan Work Prisons + Italian 41-bis",
        oldList: [
          "~12,500 inmates crammed into ~10,800 dilapidated 19th-century cells (Saint-Gilles, Antwerp, Lantin) with mattresses on floors and chronic guard strikes.",
          "~40% of inmates are foreign nationals without residence rights, and ~35% are unconvicted pre-trial detainees waiting 12–24 months for paper courts.",
          "Convicts sentenced to <3 years receive a letter telling them to stay home because prisons are full—creating total street impunity."
        ],
        newList: [
          "Foreign Convict Treaty Transfers (-3,800 beds): Non-resident foreign criminals serve sentences in bilateral origin-country or leased external facilities (€45/day vs. €180/day), plus lifetime biometric ban.",
          "72h–30d Digital Courts (-2,500 beds): Rapid trials eliminate multi-year pre-trial detention limbo; closed forensic/detox clinics remove ~1,500 psychiatric/addicted inmates from regular cells.",
          "Petty Non-Violent Crime = 0 Beds Wasted: Automatic paycheck/benefit garnishment for 100% victim restitution + GPS-tracked Weekend Public Cleanup starting the same week.",
          "Modern Faraday-Shielded 40h/wk Work Prisons: Inmates work full-time industrial/trade shifts to fund their cell cost and victim compensation; cartel/terror bosses sit in 41-bis total isolation."
        ],
        articles: [
          { head: "Article 21 — 100% Sentence Execution Mandate", body: "No custodial or restitution sentence may ever be waived due to cell quotas; victim compensation is collected first." },
          { head: "Article 22 — Faraday & Work-Prison Standard", body: "Every correctional facility blocks unauthorized radio/cellular signals and mandates 40h/week structured work or trade training." }
        ]
      },
      fr: {
        title: "Domaine IV — Fin des Prisons Pleines (116 % → 68 %) & Justice en 72h",
        inspiration: "Inspiré par : Prisons Conventionnées Danoises + Japon + 41-bis Italien",
        oldList: [
          "~12 500 détenus entassés dans ~10 800 places vétustes du XIXe siècle (Saint-Gilles, Anvers, Lantin) avec matelas au sol et grèves chroniques.",
          "~40 % des détenus sont des étrangers sans droit de séjour et ~35 % attendent leur procès en détention préventive pendant 12 à 24 mois.",
          "Les peines <3 ans ne sont plus exécutées faute de place — offrant une impunité totale aux multirécidivistes."
        ],
        newList: [
          "Transferts Pénitentiaires Bilatéraux (-3 800 places) : les condamnés étrangers sans séjour purgent leur peine dans leur pays d'origine ou en centres externes loués (45 €/j contre 180 €/j), avec bannissement biométrique à vie.",
          "Tribunaux Numériques 72h–30j (-2 500 places) : fin des 18 mois de préventive ; ~1 500 internés psychiatriques et toxicomanes transférés en cliniques médico-légales fermées.",
          "Petits Délits Sans Violence = 0 Cellule Gaspillée : saisie directe sur revenus au profit de la victime + Travaux Civiques GPS le week-end dès la même semaine.",
          "Prisons-Ateliers Blindées Faraday (40h/semaine) : travail obligatoire finançant détention et indemnisation des victimes ; isolement 41-bis total pour chefs narco et terroristes."
        ],
        articles: [
          { head: "Article 21 — Exécution Intégrale des Peines", body: "Aucune peine prononcée ne peut être annulée par circulaire administrative ; l'indemnisation de la victime prime sur toute amende." },
          { head: "Article 22 — Cage de Faraday & Travail Pénitentiaire", body: "Toute prison bloque 100 % des signaux GSM clandestins et impose 40h/semaine de travail productif ou d'apprentissage." }
        ]
      },
      nl: {
        title: "Domein IV — Einde Overvolle Gevangenissen (116% → 68%) & 72u-Snelrecht",
        inspiration: "Overgenomen uit: Deense Verdragscellen + Japanse Werkgevangenissen + 41-bis",
        oldList: [
          "~12.500 gevangenen gepropt in ~10.800 19de-eeuwse cellen (Sint-Gillis, Antwerpen, Lantin) met matrassen op de vloer en cipiersstakingen.",
          "~40% van de gedetineerden heeft geen verblijfsrecht en ~35% zit maanden tot jaren in voorhechtenis door trage papieren rechtbanken.",
          "Veroordeelden tot <3 jaar cel krijgen een brief om thuis te blijven wegens plaatsgebrek — met totale straffeloosheid op straat als gevolg."
        ],
        newList: [
          "Verdragsgevangenissen Buitenland (-3.800 plaatsen): veroordeelde illegalen zitten hun straf uit in herkomstland of gehuurde buitenlandse faciliteiten (€45/dag ipv €180/dag) + levenslang biometrisch inreisverbod.",
          "Digitale Rechtbanken 72u–30d (-2.500 plaatsen): snelle vonnissen schrappen eindeloze voorhechtenis; ~1.500 geïnterneerden en verslaafden gaan naar gesloten forensische zorgklinieken.",
          "Kleine Niet-Gewelddadige Feiten = 0 Cellen Verspild: direct loon-/uitkeringsbeslag voor 100% slachtoffervergoeding + GPS-weekendwerk vanaf dezelfde week.",
          "Moderne Faraday-Werkgevangenissen (40u/week): verplichte arbeid betaalt celkost en slachtoffer terug; 41-bis isolatie voor kartel- en terreurkopstukken."
        ],
        articles: [
          { head: "Artikel 21 — 100% Effectieve Strafuitvoering", body: "Geen enkele uitgesproken straf mag via omzendbrieven worden kwijtgescholden; slachtoffervergoeding heeft altijd voorrang." },
          { head: "Artikel 22 — Faraday-Blokkade & Werkplicht", body: "Elke gevangenis blokkeert smokkeltelefoons fysisch en verplicht 40u/week industriële arbeid of vakopleiding." }
        ]
      }
    },

    energy: {
      en: {
        title: "Domain V — Sovereign Energy Masterplan (18 GW Clean Baseload at ~€52/MWh)",
        inspiration: "Borrowed from: US NRC 80y Nuclear + South Korea APR1400 + Mol SCK CEN",
        oldList: [
          "2003 nuclear phase-out law shut viable reactors, leaving Belgium short of electricity, dependent on imports, and paying billions in CRM fossil-gas subsidies.",
          "Antwerp chemical/industrial cluster and households hit with €120+/MWh electricity inflated by municipal intercommunale hidden taxes.",
          "North Sea offshore transmission island costs tripled from €2.2B to €7B+ under weak procurement oversight."
        ],
        newList: [
          "10 GW Nuclear Backbone: Constitutional repeal of nuclear phase-out; 60–80 year life extension of viable units + fixed-price fleet of 4 Gen-III+ reactors & 6 modular SMRs at Doel, Tihange, and Mol.",
          "Mol SCK CEN & MYRRHA Fast-Reactor Commercialization: Burn long-lived nuclear waste into clean baseload power (cutting waste storage from 300,000 years to 300 years).",
          "North Sea Wind + Coo 3 & 4 Ardennes Pumped-Hydro: Pair offshore wind directly with doubled mountain hydro storage; €0 green-certificate or gas CRM handouts.",
          "Clean Power Bill (~€52/MWh): Strip all disguised municipal/intercommunale taxes off distribution tariffs."
        ],
        articles: [
          { head: "Article 30 — Sovereign Baseload Reserve", body: "The grid operator must maintain ≥125% domestic dispatchable low-carbon capacity over peak winter demand at all times." },
          { head: "Article 31 — Ban on Disguised Grid Taxes", body: "Electricity distribution invoices may charge strictly audited physical grid maintenance and never fund municipal budgets or party boards." }
        ]
      },
      fr: {
        title: "Domaine V — Plan Énergétique Souverain (18 GW Décarbonés à ~52 €/MWh)",
        inspiration: "Inspiré par : Nucléaire 80 ans NRC + Corée APR1400 + SCK CEN Mol",
        oldList: [
          "La loi de sortie du nucléaire de 2003 a détruit notre autonomie électrique, imposant des milliards de subsides CRM au gaz fossile et des importations coûteuses.",
          "Industries d'Anvers/Wallonie et ménages écrasés par une électricité >120 €/MWh gonflée par les taxes cachées des intercommunales.",
          "Explosion du budget de l'île énergétique en mer du Nord (de 2,2 Md€ à >7 Md€) faute de contrats à prix ferme."
        ],
        newList: [
          "Socle Nucléaire de 10 GW : abrogation constitutionnelle de la sortie du nucléaire ; prolongation à 60–80 ans + flotte standardisée de 4 réacteurs Gen-III+ et 6 SMR à Doel, Tihange et Mol.",
          "Commercialisation MYRRHA au SCK CEN (Mol) : transmutation des déchets nucléaires en électricité propre (réduisant la radiotoxicité de 300 000 ans à 300 ans).",
          "Éolien Mer du Nord + Pompage-Turbinage Coo 3 & 4 en Ardenne : stockage hydraulique massif sans certificats verts ni subsides gaziers.",
          "Facture Pure (~52 €/MWh) : suppression totale des taxes communales et cotisations politiques déguisées dans le tarif réseau."
        ],
        articles: [
          { head: "Article 30 — Marge de Souveraineté Électrique", body: "Le réseau national maintient en permanence ≥125 % de capacité pilotable bas-carbone face à la pointe hivernale." },
          { head: "Article 31 — Interdiction des Taxes sur Facture d'Énergie", body: "Le tarif de distribution ne couvre que le coût physique audité des câbles et transformateurs, sans aucune redevance politique." }
        ]
      },
      nl: {
        title: "Domein V — Soeverein Energieplan (18 GW Schone Basislast aan ~€52/MWh)",
        inspiration: "Overgenomen uit: VS 80j Kernlicenties + Zuid-Korea APR1400 + SCK CEN Mol",
        oldList: [
          "De kernuitstapwet van 2003 sloopte onze bevoorradingszekerheid, met miljardensubsidies (CRM) voor fossiele gascentrales en dure stroomimport als gevolg.",
          "Chemiecluster Antwerpen en gezinnen betalen >€120/MWh door verdoken gemeentelijke taksen in de distributienettarieven.",
          "Kostenexplosie van het Noordzee-energie-eiland (van €2,2 mrd naar >€7 mrd) door gebrekkige aanbestedingen."
        ],
        newList: [
          "10 GW Nucleaire Ruggengraat: grondwettelijke schrapping kernuitstap; verlenging tot 60–80 jaar + gestandaardiseerde vloot van 4 Gen-III+ reactoren en 6 SMR's in Doel, Tihange en Mol.",
          "SCK CEN Mol & MYRRHA-Doorbraak: verbrand langlevend kernafval tot schone basisstroom (verkort opslagduur van 300.000 naar 300 jaar).",
          "Noordzeewind + Pompcentrale Coo 3 & 4: koppel windoverschotten rechtstreeks aan verdubbelde Ardense waterkrachtopslag; €0 groenestroom- of gassubsidies.",
          "Zuivere Stroomfactuur (~€52/MWh): schrap alle politieke intercommunale-taksen uit het nettarief."
        ],
        articles: [
          { head: "Artikel 30 — Soevereine Leveringszekerheid", body: "Het hoogspanningsnet houdt permanent ≥125% regelbaar koolstofarm vermogen aan boven de winterpiek." },
          { head: "Artikel 31 — Verbod op Verdoken Nettaksen", body: "Distributietarieven mogen uitsluitend fysiek netonderhoud dekken en nooit gemeentekassen of intercommunales spijzen." }
        ]
      }
    },

    ai: {
      en: {
        title: "Domain VI — Sovereign AI, Semiconductors & Deep-Tech Multiplier",
        inspiration: "Borrowed from: Singapore Smart Nation + Estonia Kratt AI + Leuven imec",
        oldList: [
          "Belgium hosts imec (world's #1 chip R&D center) yet loses tech scaleups to the US/Switzerland due to 53% engineer wages and upfront taxation on unsellable stock options.",
          "Courts, police, customs, and ministries drown in manual 1990s paperwork and disconnected IT silos costing hundreds of millions.",
          "University spinouts stall 18 months negotiating 30–50% equity grabs by bureaucratic tech-transfer offices."
        ],
        newList: [
          "500 MW Nuclear-Backed AI Compute Cluster: Co-located beside Doel/Mol SMRs at <€50/MWh power, piping 100% of server waste heat to warm homes and Kempen greenhouses.",
          "AI-First State ('Zero-Paperwork Civil Service'): Audited AI agents automate customs X-ray triage, real-time NL/FR/DE/EN court transcription, 60-day permit checks, and Treasury fraud flags.",
          "0% Upfront Stock-Option Tax & 0% Long-Term Capital Gains: Engineers and AI researchers build real equity wealth without moving to Silicon Valley or Zurich.",
          "48-Hour Spinout Charter: Researchers keep 90% of startup equity under a single standardized national IP license."
        ],
        articles: [
          { head: "Article 34 — Compute & Data Sovereignty", body: "Critical judicial, health, and fiscal AI inference runs on domestic nuclear-powered sovereign infrastructure with cryptographic audit logs." },
          { head: "Article 35 — Liquidity-Only Equity Taxation", body: "Employee shares and options are never taxed before an actual cash liquidity event." }
        ]
      },
      fr: {
        title: "Domaine VI — Plan IA Souveraine, Semi-Conducteurs & Deep-Tech (imec)",
        inspiration: "Inspiré par : Smart Nation Singapour + Kratt Estonie + imec Louvain",
        oldList: [
          "La Belgique abrite l'imec (#1 mondial R&D puces) mais perd ses pépites vers les USA ou la Suisse à cause des charges à 53 % et de la taxation initiale des stock-options.",
          "Justice, police et ministères croulent sous des logiciels années 1990 incompatibles et des saisies manuelles.",
          "Les spin-offs universitaires perdent 18 mois à négocier avec des bureaux de transfert prenant jusqu'à 40 % du capital."
        ],
        newList: [
          "Cluster Calcul IA Souverain de 500 MW : adossé directement aux SMR de Doel/Mol (<50 €/MWh), récupérant 100 % de la chaleur fatale pour le chauffage urbain et les serres.",
          "État « AI-First » : agents IA audités automatisant le tri douanier, la transcription judiciaire instantanée NL/FR/DE/EN, l'instruction des permis 60j et la détection de fraude publique.",
          "0 % d'Impôt à l'Octroi sur Stock-Options & 0 % Plus-Value >1 an : permet de recruter les meilleurs ingénieurs IA d'Europe.",
          "Charte Spin-Off 48h : chercheurs et fondateurs conservent 90 % du capital via une licence standard immédiate."
        ],
        articles: [
          { head: "Article 34 — Souveraineté de Calcul IA", body: "Tout traitement IA régalien s'exécute sur infrastructure souveraine alimentée en énergie nucléaire nationale avec journal d'audit." },
          { head: "Article 35 — Taxation Uniquement à la Liquidité", body: "Aucune action ou option d'employé ne peut être imposée avant sa cession effective contre liquidités." }
        ]
      },
      nl: {
        title: "Domein VI — Soeverein AI-Plan, Halfgeleiders & Deep-Tech (imec)",
        inspiration: "Overgenomen uit: Singapore Smart Nation + Estland Kratt + imec Leuven",
        oldList: [
          "België huisvest imec (#1 chip-R&D ter wereld) maar verliest groeibedrijven aan de VS en Zwitserland door 53% loonwig en voorafgaande belasting op aandelenopties.",
          "Justitie, politie en administraties verdrinken in versnipperde jaren-90 IT en manueel overtypwerk.",
          "Universitaire spin-offs verliezen 18 maanden aan bureaucratische onderhandelingen over aandelenclaims."
        ],
        newList: [
          "500 MW Nucleair AI-Rekencluster: direct naast Doel/Mol SMR's (<€50/MWh), waarbij 100% restwarmte wijken en Kempense serres verwarmt.",
          "AI-First Overheid: geauditeerde AI automatiseert douanescans, realtime NL/FR/DE/EN-rechtbankverslagen, 60-dagen bouwtoetsing en fraudedetectie op overheidsopdrachten.",
          "0% Belasting bij Toekenning Aandelenopties & 0% Meerwaardetaks (>1 jr): houdt AI- en chipingenieurs in eigen land.",
          "48-Uurs Spin-Off Handvest: onderzoekers behouden 90% van het aandelenkapitaal via één standaardlicentie."
        ],
        articles: [
          { head: "Artikel 34 — Soevereine Rekenkracht", body: "Publieke AI-systemen voor justitie, zorg en schatkist draaien op binnenlandse nucleair gevoede servers met open controlelogboek." },
          { head: "Artikel 35 — Belasting Pas bij Verkoop", body: "Werknemersopties en -aandelen worden nooit belast vóór daadwerkelijke verzilvering in cash." }
        ]
      }
    },

    schools: {
      en: {
        title: "Domain VII — K-12 Mastery Schools, Dual Apprenticeships & ETH Universities",
        inspiration: "Borrowed from: Estonia #1 PISA + Singapore Math + ETH Zurich",
        oldList: [
          "Steep drop in PISA math, reading, and science scores across both communities alongside ideological lowering of grading rigor.",
          "40% of young teachers quit within 5 years due to classroom disrespect, smartphone chaos, aggressive parents, and ministry paperwork.",
          "Technical/vocational tracks stigmatized as a 'waterfall failure track', while university Year-1 halls suffer 60% dropout rates."
        ],
        newList: [
          "Back to Mastery & Trilingualism: Singapore Math, phonics, coding/AI verification, financial literacy, and fluent NL + FR + EN by age 15 in every school.",
          "Zero Classroom Disruption: Nationwide K-12 smartphone ban, enforceable transfer of violent/disruptive pupils to structured academies, and automatic fines on abusive parents.",
          "Teachers Paid Like Engineers (+35% Pay + Merit Bonus) with zero pedagogical ministry red tape.",
          "Swiss Dual Apprenticeships (Age 15, paid €900–€1,400/mo in robotics/nuclear/biotech/trades) + ETH Zurich-style entrance readiness standards & scholarships at universities."
        ],
        articles: [
          { head: "Article 37 — National Trilingual Mastery", body: "Every secondary graduate certifies working fluency in Dutch, French, and English alongside quantitative and digital literacy." },
          { head: "Article 38 — Classroom Authority & Teacher Protection", body: "Assaulting or intimidating a teacher carries mandatory criminal penalties and immediate parent financial liability." }
        ]
      },
      fr: {
        title: "Domaine VII — Écoles d'Exigence, Apprentissage Dual & Universités niveau ETH",
        inspiration: "Inspiré par : Estonie #1 PISA + Maths Singapour + ETH Zurich",
        oldList: [
          "Chute historique aux classements PISA en maths, lecture et sciences, aggravée par le nivellement par le bas des exigences.",
          "40 % des jeunes enseignants quittent le métier en 5 ans face à l'indiscipline, aux smartphones, aux parents agressifs et à la paperasse.",
          "Filières techniques dévalorisées en « enseignement de relégation » et 60 % d'échec en 1re année d'université."
        ],
        newList: [
          "Retour aux Fondamentaux & Trilinguisme : méthode de Singapour en maths, lecture structurée, IA/code, finance personnelle et maîtrise NL + FR + EN dès 15 ans.",
          "Tolérance Zéro Perturbation : interdiction nationale du smartphone à l'école, internats structurés pour élèves violents et amendes automatiques aux parents menaçants.",
          "Enseignants Rémunérés Comme des Ingénieurs (+35 % + prime au mérite) et suppression des circulaires bureaucratiques.",
          "Apprentissage Dual Suisse dès 15 ans (rémunéré 900–1 400 €/mois en mécatronique, nucléaire, biotech, bâtiment) + examen d'entrée transparent type ETH Zurich à l'université."
        ],
        articles: [
          { head: "Article 37 — Maîtrise Trilingue Garantie", body: "Chaque diplômé du secondaire maîtrise le français, le néerlandais et l'anglais ainsi que le socle mathématique et algorithmique." },
          { head: "Article 38 — Protection Pénale des Enseignants", body: "Toute menace ou agression envers un enseignant entraîne poursuites accélérées en 72h et responsabilité financière parentale." }
        ]
      },
      nl: {
        title: "Domein VII — Excellente Scholen, Duaal Leren & ETH-Topuniversiteiten",
        inspiration: "Overgenomen uit: Estland #1 PISA + Singapore-Wiskunde + ETH Zürich",
        oldList: [
          "Vrije val in PISA-scores voor wiskunde, begrijpend lezen en wetenschappen door dalende lat en ideologische hervormingen.",
          "40% van de startende leraren haakt binnen 5 jaar af door klaschaos, smartphones, agressieve ouders en eindeloze planlast.",
          "Technisch onderwijs behandeld als 'watervalsysteem', terwijl 60% struikelt in overvolle eerstejaars aula's aan de universiteit."
        ],
        newList: [
          "Terug naar Kennis & Drietaligheid: Singapore-wiskunde, fonetisch lezen, AI/code, financiële geletterdheid en vloeiend NL + FR + EN op 15 jaar.",
          "Nultolerantie Klasverstoring: nationaal smartphoneverbod op school, tuchtacademies voor gewelddadige leerlingen en directe boetes voor agressieve ouders.",
          "Leraren Betaald als Ingenieurs (+35% basisloon + prestatiebonus) zonder ministeriële planlast.",
          "Zwitsers Duaal Leren vanaf 15 jaar (€900–€1.400/mnd betaald in mechatronica, kernenergie, biotech en bouw) + ETH Zürich-instaptoets aan universiteiten."
        ],
        articles: [
          { head: "Artikel 37 — Drietalige Kennisgarantie", body: "Elke afgestudeerde beheerst Nederlands, Frans en Engels op werkniveau naast wiskundige en digitale basisvaardigheden." },
          { head: "Artikel 38 — Onschendbaar Gezag van de Leraar", body: "Intimidatie of geweld tegen onderwijspersoneel leidt tot 72u-snelrecht en directe financiële aansprakelijkheid van ouders." }
        ]
      }
    },

    mobility: {
      en: {
        title: "Domain VIII — Swiss-Grade NMBS/SNCB Rail, Roads & 7-Day Zero-Pothole SLA",
        inspiration: "Borrowed from: Swiss SBB Clockface Rail + Singapore Smart Road Pricing",
        oldList: [
          "Europe's worst structural traffic jams around Antwerp and Brussels driven by tax-distorted company cars and 20-year delayed RER links.",
          "Crumbling highways and potholes despite massive motorist taxes, alongside Brussels Metro 3 ballooning past €4B+.",
          "Politicized NMBS/SNCB & TEC/De Lijn boards appointed by party quotas, delivering late trains and unsafe night stations."
        ],
        newList: [
          "Swiss SBB 98% Punctuality Contract: Single depoliticized rail operator with executive pay tied directly to minute-level punctuality and clean, policed trains.",
          "7-Day Highway Pothole SLA: Citizens snap a geo-tagged photo via e-ID app; if unfixed in 7 days, the canton road contractor pays automatic daily liquidated penalties.",
          "Smart Peak Congestion Pricing Replaces Car Ownership Taxes: Abolish punitive annual road/registration taxes; charge modest dynamic fees only on congested rush-hour rings.",
          "Fixed-Price Cut-and-Cover Transit: Ban open-ended cost-plus tunnel contracts."
        ],
        articles: [
          { head: "Article 46 — 7-Day Road Integrity Guarantee", body: "Road maintenance contracts operate on performance escrow with automatic daily deductions for defects exceeding 7 days." },
          { head: "Article 47 — Depoliticized Transport Governance", body: "All public transit boards require proven rail/logistics engineering credentials; partisan appointments are void." }
        ]
      },
      fr: {
        title: "Domaine VIII — Rail SNCB Cadencé Suisse & Routes Zéro Nid-de-Poule en 7 Jours",
        inspiration: "Inspiré par : Chemins de Fer Suisses CFF + Péage Dynamique Singapour",
        oldList: [
          "Pires embouteillages d'Europe autour de Bruxelles et d'Anvers causés par les voitures-salaires fiscales et 20 ans de retard du RER.",
          "Autoroutes criblées de nids-de-poule malgré une fiscalité automobile record, et fiasco du Métro 3 bruxellois dépassant >4 Md€.",
          "Conseils d'administration SNCB/TEC/STIB colonisés par les quotas de partis, trains en retard et gares insécurisées le soir."
        ],
        newList: [
          "Standard Suisse CFF (98 % de Ponctualité) : direction dépolitisée dont le bonus dépend directement de la ponctualité à la minute et de la sécurité à bord.",
          "Garantie Zéro Nid-de-Poule sous 7 Jours : signalement photo géolocalisé sur l'app citoyenne ; dès le 8e jour, l'entrepreneur routier paie des pénalités automatiques.",
          "Suppression des Taxes de Mise en Circulation & Circulation : remplacées uniquement par une redevance fluide aux heures de pointe sur les rings saturés.",
          "Chantiers Ferroviaires à Prix Ferme : interdiction absolue des avenants sans plafond."
        ],
        articles: [
          { head: "Article 46 — SLA Routier de 7 Jours", body: "Tout contrat d'entretien routier comporte des pénalités automatiques déduites du séquestre au-delà de 7 jours après signalement." },
          { head: "Article 47 — Dépolitisation Totale des Transports", body: "Aucun mandat partisan n'est admis dans les organes dirigeants du rail et des transports publics." }
        ]
      },
      nl: {
        title: "Domein VIII — Zwitserse NMBS-Stiptheid & 7-Dagen Nul-Putten Garantie",
        inspiration: "Overgenomen uit: Zwitserse SBB-Spoorwegen + Slimme Spitsheffing Singapore",
        oldList: [
          "Zwaarste structurele files van Europa rond Antwerpen en Brussel door fiscale salariswagens en 20 jaar GEN-vertraging.",
          "Versleten wegdek en putten ondanks torenhoge verkeersbelastingen, naast het Brusselse Metro 3-debacle van >€4 mrd.",
          "Gepolitiseerde raden van bestuur bij NMBS/De Lijn/TEC met vertraagde treinen en onveilige avondstations."
        ],
        newList: [
          "Zwitsers SBB-Stiptheidscontract (98%): gedepolitiseerde spoorleiding waarvan de verloning rechtstreeks afhangt van stiptheid en veilige treinen.",
          "7-Dagen Wegdek-SLA: meld een put met 1 foto in de e-ID-app; is die niet binnen 7 dagen hersteld, dan betaalt de wegenaannemer automatische dagboetes.",
          "Schrap BIV & Jaarlijkse Verkeersbelasting: vervang bezitsbelasting door een lichte dynamische spitsheffing enkel op overbelaste ringwegen.",
          "Vaste-Prijs Infrastructuur: verbod op open-einde meerkosten bij tunnels en stations."
        ],
        articles: [
          { head: "Artikel 46 — 7-Dagen Wegdekwaarborg", body: "Wegenonderhoudscontracten werken met automatische boete-inhouding voor elk gemeld gebrek dat na 7 dagen niet hersteld is." },
          { head: "Artikel 47 — Partijvrije Vervoersmaatschappijen", body: "Bestuurders van openbaar vervoer worden uitsluitend geselecteerd op bewezen logistieke en technische bekwaamheid." }
        ]
      }
    },

    housing: {
      en: {
        title: "Domain IX — Affordable Housing, 0.5% Registry Fee & Zero Notary Monopoly",
        inspiration: "Borrowed from: Estonia Land Registry + Singapore B2-Vault Home Equity + Tokyo By-Right",
        oldList: [
          "Up to 12.5% property registration taxes plus €1,500+ mandatory notary fees lock young working Belgians out of buying their first home.",
          "3-year building permit paralysis and NIMBY lawsuits choke housing supply, driving rents higher.",
          "10-year social housing queues while unverified high-earners stay in subsidized units for life, and landlords wait 9+ months to evict non-paying squatters."
        ],
        newList: [
          "0.5% Digital Property Transfer Fee: Abolish 3–12.5% registration duties and mandatory notary fees via instant cryptographic land-registry settlement.",
          "Use Your 8% B2-Vault for Your First Home: Citizens can deploy their personal B2-Vault capital directly as their primary residence down-payment.",
          "60-Day Automatic By-Right Building Permits: Projects meeting published engineering, height, and energy rules are approved automatically on Day 60.",
          "72-Hour Squatter Eviction & Annual Social-Housing Income Check: Restores rental supply and reserves subsidized units strictly for the truly needy."
        ],
        articles: [
          { head: "Article 41 — Abolition of Notary Conveyancing Monopoly", body: "Standard residential deeds and company formations execute directly on the national X-Road registry for a flat €25–0.5% fee." },
          { head: "Article 42 — 60-Day Permit Certainty", body: "Administrative silence past 60 days on a code-compliant residential build constitutes binding legal approval." }
        ]
      },
      fr: {
        title: "Domaine IX — Logement Accessible, Frais à 0,5 % & Fin du Monopole Notarial",
        inspiration: "Inspiré par : Cadastre Numérique Estonien + Singapour + Permis Objectifs",
        oldList: [
          "Jusqu'à 12,5 % de droits d'enregistrement + frais de notaire obligatoires empêchent les jeunes travailleurs d'acheter leur logement.",
          "3 ans d'attente et de recours bloquants pour les permis d'urbanisme étranglent l'offre de logements.",
          "10 ans d'attente en logement social pendant que des revenus élevés y restent à vie, et 9+ mois pour expulser un squatteur ou mauvais payeur."
        ],
        newList: [
          "Frais d'Acquisition Unique de 0,5 % : suppression des droits d'enregistrement (3 à 12,5 %) et du passage notarial obligatoire grâce au registre foncier X-Road.",
          "Apport Personnel via Votre B2-Vault (8 %) : chaque citoyen peut mobiliser son épargne B2-Vault pour acheter sa résidence principale.",
          "Permis de Bâtir Approuvé d'Office en 60 Jours dès respect des normes objectives de sécurité et de gabarit.",
          "Expulsion des Squatteurs en 72h & Audit Annuel des Logements Sociaux : relance immédiate de l'offre locative privée."
        ],
        articles: [
          { head: "Article 41 — Libre Enregistrement Numérique", body: "Tout acte standard d'achat immobilier ou de création de société s'effectue sans monopole notarial sur le registre d'État." },
          { head: "Article 42 — Silence Vaut Permis à 60 Jours", body: "Tout dossier conforme aux prescriptions techniques publiées est réputé approuvé au 60e jour." }
        ]
      },
      nl: {
        title: "Domein IX — Betaalbaar Wonen, 0,5% Registratiekost & Einde Notarismonopolie",
        inspiration: "Overgenomen uit: Ests Kadaster + Singapore B2-Woonkapitaal + 60d-Vergunning",
        oldList: [
          "Registratierechten tot 12,5% plus verplichte notariskosten houden jonge werkenden weg van een eigen woning.",
          "3 jaar vergunningsstilstand en eindeloze beroepsprocedures knijpen het woningaanbod dicht.",
          "10 jaar wachtlijst voor sociale woningen zonder strikte inkomenscontrole, en 9+ maanden wachten om krakers of wanbetalers uit te zetten."
        ],
        newList: [
          "0,5% Digitale Woonregistratie: schaf registratierechten (3–12,5%) en verplicht notarisbezoek af via directe X-Road kadasterinschrijving.",
          "Eigen Woning via Uw 8% B2-Vault: zet uw opgebouwd B2-Vault-kapitaal rechtstreeks in als eigen inbreng voor uw eerste gezinswoning.",
          "Automatische 60-Dagen Bouwvergunning bij naleving van objectieve bouw- en veiligheidsregels.",
          "Uitzetting Krakers binnen 72u & Jaarlijkse Sociale-Huurtoets: herstelt vertrouwen op de huurmarkt."
        ],
        articles: [
          { head: "Artikel 41 — Einde Verplichte Notarisakte", body: "Standaard woningverkoop en vennootschapsoprichting verlopen digitaal via het rijksregister tegen €25 tot 0,5%." },
          { head: "Artikel 42 — 60-Dagen Rechtszekerheid", body: "Stilzwijgen van de overheid na 60 dagen op een normconform bouwdossier geldt als definitieve vergunning." }
        ]
      }
    },

    defense: {
      en: {
        title: "Domain XII — High-Tech Defense (2.2% GDP), AgTech Farming & Citizen Culture",
        inspiration: "Borrowed from: Estonian/Israeli Cyber-Drone Defense + Dutch AgTech + Swiss Culture",
        oldList: [
          "Military hollowed out to ~1.2% GDP with infamous procurement scandals while hosting NATO and critical North Sea cables/ports.",
          "Family farmers crushed under contradictory nitrogen paperwork while industrial PFAS pollution cover-ups went unpunished for years.",
          "Politicized public media boards (RTBF/VRT party quotas) and opaque ASBL cultural/NGO subsidy clientelism."
        ],
        newList: [
          "2.2% GDP Focused High-Tech Defense: Zero bloated brass—100% specialized in Cyber Warfare Command, Autonomous Drone/Air-Defense Shield, North Sea Undersea Cable/Port Defense, and NATO MedEvac, buying from Belgian tech firms.",
          "1-Page Digital Farm Compliance + Direct Farm-to-Citizen Markets (0% tax on direct local farm produce) + criminal liability on executives hiding industrial PFAS/toxic discharges.",
          "1 Party-Free Civic Public Broadcaster + €50 Citizen Culture/Sport Voucher: Citizens—not politicians—allocate cultural funds directly to the museums, sports clubs, or theaters they actually use."
        ],
        articles: [
          { head: "Article 48 — Specialized Sovereign Defense", body: "At least 40% of defense procurement funds domestic/European autonomous systems, cyber defense, and critical maritime protection." },
          { head: "Article 49 — Direct Citizen Cultural Allocation", body: "Discretionary political ASBL grants are abolished; cultural and sporting support follows transparent citizen voucher choices." }
        ]
      },
      fr: {
        title: "Domaine XII — Défense High-Tech (2,2 % PIB), AgTech & Culture Citoyenne",
        inspiration: "Inspiré par : Cyber-Défense Estonie + AgTech Néerlandaise + Modèle Suisse",
        oldList: [
          "Armée sous-financée (~1,2 % PIB) marquée par des scandales d'achats alors que le pays abrite l'OTAN et les câbles/ports de mer du Nord.",
          "Agriculteurs étouffés par des normes contradictoires pendant que les pollutions industrielles PFAS ont été couvertes pendant des années.",
          "Conseils RTBF/VRT politisés et centaines de millions de subsides ASBL distribués par clientélisme partisan."
        ],
        newList: [
          "Défense High-Tech Ciblée à 2,2 % du PIB : Cyber-Commandement, bouclier anti-drones autonome, protection des câbles et ports en mer du Nord, achats R&D auprès de startups belges.",
          "Licence Agricole Numérique d'Une Page + vente directe ferme-citoyen exonérée d'impôt + responsabilité pénale personnelle des dirigeants cachant des rejets PFAS/toxiques.",
          "1 Média Public Neutre Sans Partis + Chèque Culture/Sport Citoyen de 50 € : ce sont les citoyens, et non les partis, qui flèchent le budget vers les clubs sportifs, musées ou théâtres qu'ils fréquentent."
        ],
        articles: [
          { head: "Article 48 — Spécialisation Cyber & Maritime", body: "Au moins 40 % des investissements de défense ciblent les systèmes autonomes, la cybersécurité et la protection des infrastructures critiques." },
          { head: "Article 49 — Fin du Clientélisme ASBL", body: "Les subventions discrétionnaires des cabinets sont interdites et remplacées par l'allocation directe des citoyens." }
        ]
      },
      nl: {
        title: "Domein XII — High-Tech Defensie (2,2% BBP), AgTech-Landbouw & Burgercultuur",
        inspiration: "Overgenomen uit: Estse Cyber/Drone-Defensie + Nederlandse AgTech + Zwitsers Model",
        oldList: [
          "Defensie uitgehold tot ~1,2% BBP met beruchte aankoopblunders terwijl België de NAVO en cruciale Noordzeekabels/havens huisvest.",
          "Gezinsboerderijen verpletterd onder tegenstrijdige stikstofpapiermolens terwijl industriële PFAS-doofpotten jarenlang bleven aanslepen.",
          "Gepolitiseerde VRT/RTBF-besturen en ondoorzichtige vzw-subsidiestromen op partijmaat."
        ],
        newList: [
          "2,2% BBP Gerichte High-Tech Defensie: Cybercommando, autonoom drone-/luchtverdedigingsschild en bescherming van Noordzeekabels en havens via Belgische technologiebedrijven.",
          "1-Pagina Digitale Landbouwvergunning + belastingvrije korte-ketenverkoop + persoonlijke strafrechtelijke aansprakelijkheid voor directeurs die PFAS/giflozingen verzwijgen.",
          "1 Partijvrije Publieke Omroep + €50 Burger-Cultuur/Sportbon: burgers kiezen zelf naar welke sportclub, museum of theater hun cultuurbijdrage gaat—gedaan met politieke vzw-vriendjespolitiek."
        ],
        articles: [
          { head: "Artikel 48 — Cyber- & Noordzeebescherming", body: "Minstens 40% van het defensiebudget gaat naar autonome systemen, cyberveiligheid en bescherming van kritieke energie- en haveninfrastructuur." },
          { head: "Artikel 49 — Einde Politieke Vzw-Subsidies", body: "Discretionaire kabinetssubsidies verdwijnen en worden vervangen door transparante rechtstreekse burgerkeuze." }
        ]
      }
    }
  };

  Object.assign(window.B2_DATA.pillars, extraPillars);
})();
