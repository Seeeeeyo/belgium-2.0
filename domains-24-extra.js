// Extends window.B2_DATA.pillars with Domains 17–24 (Unions, Cost of Living, Freelancers, Statutaire Caste, Working Families/Crèches, EU Strategy, Water/Floods, Preventive Health/520k Sick)
(() => {
  const moreDomains = {
    unions: {
      en: {
        title: "Unions, Legal Personality & 75% Minimum Service (Ending Hostage Strikes)",
        inspiration: "Borrowed from: Swiss Labor Peace (Arbeitsfrieden) + German Co-Determination",
        oldList: [
          "Belgian unions (FGTB/ABVV, CSC/ACV) deliberately lack legal personality—their multi-million strike funds are secret and they cannot be sued when wildcat strikers block highways, airports, or factory gates.",
          "Conflict of interest unique on Earth: the state pays unions €200M+/year in administrative fees to distribute state unemployment benefits.",
          "Tiny minorities paralyze NMBS/SNCB trains, Brussels Airport, prisons, and schools with zero minimum-service enforcement."
        ],
        newList: [
          "Mandatory Legal Personality & Publicly Audited Accounts for every union: illegal highway, port, airport, or factory-gate blockades make union treasuries 100% liable for economic damages.",
          "0% Union Role in Paying Benefits: X-Road pays temporary job-search insurance directly to citizens in 1 click—saving €200M+/year in union middleman subsidies.",
          "Enforceable 75% Minimum Service Mandate across rail, transit, airports, ports, hospitals, prisons, schools, and waste collection."
        ],
        articles: [
          { head: "Article 18 — Equal Legal Liability of Associations", body: "No syndicate or political organization may exercise public representation or strike privileges without full corporate legal personality and audited accounts." },
          { head: "Article 19 — Right to Work & 75% Continuity", body: "Physically blocking non-striking citizens or transport corridors is a felony; essential public services maintain ≥75% capacity at all times." }
        ]
      },
      fr: {
        title: "Syndicats, Personnalité Juridique & Service Minimum à 75 % (Fin des Prises d'Otages)",
        inspiration: "Inspiré par : Paix du Travail Suisse + Cogestion Responsable",
        oldList: [
          "Exception belge aberrante : les syndicats (FGTB, CSC) refusent la personnalité juridique — caisses de grève secrètes et immunité totale quand des piquets bloquent autoroutes, aéroports ou PME.",
          "Conflit d'intérêts géant : l'État verse >200 M€/an aux syndicats pour payer les allocations de chômage.",
          "Grèves sauvages paralysant trains SNCB, Zaventem/Charleroi, écoles et prisons sans véritable service minimum."
        ],
        newList: [
          "Personnalité Juridique & Comptes Publiés Obligatoires : tout blocage illégal d'autoroute, de port, d'aéroport ou d'entreprise engage la responsabilité financière directe du syndicat.",
          "Fin du Paiement du Chômage par les Syndicats : versement direct et gratuit par l'API X-Road (200 M€/an économisés).",
          "Service Minimum Garanti à 75 % dans les trains, transports, aéroports, ports, hôpitaux, prisons, écoles et collectes."
        ],
        articles: [
          { head: "Article 18 — Personnalité Juridique Obligatoire", body: "Toute organisation syndicale est dotée de la personnalité juridique complète, publie ses comptes et répond civilement des blocages illicites." },
          { head: "Article 19 — Liberté de Travailler & Continuité à 75 %", body: "Entraver l'accès d'un travailleur à son poste est puni pénalement ; les services essentiels assurent au moins 75 % du service." }
        ]
      },
      nl: {
        title: "Vakbonden, Rechtspersoonlijkheid & 75% Minimale Dienstverlening",
        inspiration: "Overgenomen uit: Zwitserse Arbeidsvrede + Duitse Medezeggenschap",
        oldList: [
          "Belgische anomalie: vakbonden (ABVV, ACV) weigeren rechtspersoonlijkheid — geheime stakingskassen en totale straffeloosheid bij wilde weg-, luchthaven- of poortblokkades.",
          "Belangenconflict: de staat betaalt vakbonden >€200 mln/jaar om werkloosheidsuitkeringen uit te betalen.",
          "Kleine actiegroepen leggen NMBS, Zaventem, havens, scholen en gevangenissen plat zonder werkbare minimale dienst."
        ],
        newList: [
          "Verplichte Rechtspersoonlijkheid & Openbare Boekhouding: bij illegale blokkades van snelwegen, havens of bedrijven draait de vakbondskas 100% op voor de economische schade.",
          "0% Vakbondsrol in Uitkeringen: X-Road betaalt tijdelijke werkzoekendensteun rechtstreeks uit (€200 mln/jr bespaard).",
          "Afdwingbare 75% Minimale Dienstverlening bij spoor, luchtvaart, havens, ziekenhuizen, gevangenissen en scholen."
        ],
        articles: [
          { head: "Artikel 18 — Volledige Rechtspersoonlijkheid", body: "Elke vakorganisatie bezit rechtspersoonlijkheid, publiceert geauditeerde rekeningen en is burgerlijk aansprakelijk voor schade bij blokkades." },
          { head: "Artikel 19 — Recht op Arbeid & 75% Continuïteit", body: "Werkwilligen fysiek verhinderen is strafbaar; essentiële diensten garanderen ten allen tijde minstens 75% capaciteit." }
        ]
      }
    },

    costliving: {
      en: {
        title: "Cost of Living — Crushing Supermarket, Telecom & Banking Oligopolies",
        inspiration: "Borrowed from: French Free Telecom Disruption + EU Single-Market Direct Parallel Import",
        oldList: [
          "Belgians drive to France (Auchan) or Germany (DM) every weekend because Belgian supermarket baskets cost 15–25% more due to territorial supply restrictions and local packaging/excise rules.",
          "Highest telecom/internet bills in Western Europe: Proximus/Telenet duopoly charges €75–€95/mo for fiber/mobile bundles that cost €25–€30/mo in France.",
          "Belgian banks pay 0.5%–0.8% on savings accounts while pocketing 3.5%+ ECB risk-free deposit yields."
        ],
        newList: [
          "Ban Territorial Supply Restrictions & Extra Packaging Rules: Any product legally labeled and sold in FR, NL, or DE goes straight onto Belgian shelves—cutting grocery prices ~18% alongside the 15% flat VAT.",
          "Privatize Proximus & Mandate Open Wholesale Fiber/5G: Welcome low-cost challengers to cut 10 Gbps home fiber + 5G mobile down to ~€25–€30/month.",
          "Direct Central-Bank Yield in Citizen e-ID Treasury Accounts: Citizens earn the live risk-free sovereign rate directly, forcing retail banks to compete honestly."
        ],
        articles: [
          { head: "Article 54 — Mutual Neighbor Shelf Recognition", body: "Goods approved for sale in any neighboring EU member state require zero Belgium-specific relabeling or excise surcharges." },
          { head: "Article 55 — Open Fiber & Fair Savings Access", body: "Physical telecom ducts operate on non-discriminatory wholesale access; every citizen may hold yield-bearing Treasury bills via e-ID." }
        ]
      },
      fr: {
        title: "Coût de la Vie — Briser les Oligopoles Supermarchés, Télécoms & Banques",
        inspiration: "Inspiré par : Concurrence Télécom Française + Import Parallèle Direct",
        oldList: [
          "Des centaines de milliers de Belges font leurs courses en France ou en Allemagne car le caddie belge coûte 15 à 25 % plus cher (restrictions territoriales d'approvisionnement et surtaxes d'emballage).",
          "Factures internet/mobile les plus chères d'Europe de l'Ouest : duopole Proximus/Telenet à 80–95 €/mois contre 25–30 €/mois en France.",
          "Les grandes banques belges servent 0,5 % sur les livrets d'épargne tout en encaissant >3,5 % auprès de la BCE."
        ],
        newList: [
          "Interdiction des Restrictions Territoriales & Sur-Normes d'Étiquetage : tout produit vendu en FR/NL/DE est vendu tel quel en Belgique — baisse de ~18 % du panier avec la TVA réduite à 15 %.",
          "Privatisation de Proximus & Ouverture Totale Fibre/5G : arrivée d'opérateurs low-cost ramenant le pack Fibre 10 Gbps + 5G autour de ~28 €/mois.",
          "Compte d'Épargne Trésor Direct sur e-ID : chaque citoyen accède sans frais au taux directeur réel, forçant les banques à rémunérer l'épargne."
        ],
        articles: [
          { head: "Article 54 — Reconnaissance Immédiate des Produits Voisins", body: "Aucune norme nationale d'emballage ou d'accise ne peut renchérir un produit déjà commercialisé légalement dans un pays limitrophe." },
          { head: "Article 55 — Accès Ouvert Fibre & Taux d'Épargne Direct", body: "Les réseaux fibre sont ouverts à prix coûtant aux concurrents ; tout citoyen peut placer son épargne directement au taux souverain." }
        ]
      },
      nl: {
        title: "Levensduurte — Breek de Supermarkt-, Telecom- & Bankoligopolies",
        inspiration: "Overgenomen uit: Franse Telecomconcurrentie + Vrije Parallelimport",
        oldList: [
          "Belgen rijden elk weekend naar Frankrijk (Auchan) of Duitsland (DM) omdat Belgische winkelkarren 15–25% duurder zijn door territoriale leveringsblokkades en verpakkingsregels.",
          "Duurste internet en mobiel van West-Europa: Proximus/Telenet-duopolie rekent €80–€95/mnd voor wat in Frankrijk €25–€30/mnd kost.",
          "Belgische grootbanken geven een fooi van 0,5% op spaarboekjes terwijl ze risicoloos >3,5% opstrijken bij de ECB."
        ],
        newList: [
          "Verbod op Territoriale Prijsblokkades & Belgische Etiketkoterij: elk product toegelaten in NL, FR of DE mag zonder meerkost in het Belgische rek — winkelkar daalt ~18% samen met 15% btw.",
          "Privatiseer Proximus & Open Glasvezel/5G-Groothandel: nieuwe prijsbrekers verlagen 10 Gbps fiber + 5G naar ~€28/maand.",
          "Directe Schatkistrente via Burger e-ID: burgers krijgen rechtstreeks de marktrente, zodat banken gedwongen worden eerlijke spaarrente te bieden."
        ],
        articles: [
          { head: "Artikel 54 — Directe Erkenning Buurlandproducten", body: "Goederen die wettig verkocht worden in buurlanden zijn vrijgesteld van bijkomende Belgische verpakkings- of accijnsregels." },
          { head: "Artikel 55 — Open Glasvezel & Eerlijke Spaarrente", body: "Telecomnetwerken zijn open voor elke aanbieder tegen kostprijs; elke burger kan via e-ID sparen aan de officiële marktrente." }
        ]
      }
    },

    freelance: {
      en: {
        title: "Freelancers & Independents — 1-Click Entrepreneur Account & Taxpayer Bill of Rights",
        inspiration: "Borrowed from: Estonian LHV Entrepreneur Account + Swiss Taxpayer Respect",
        oldList: [
          "Self-employed citizens (indépendants / zelfstandigen) pay ~20.5% INASTI/RSVZ for a tiny pension, face punitive surcharges on miscalculated advance taxes, and spend €3,600+/yr on accountants just to navigate SRL/VAT traps.",
          "Quota-driven tax inspectors (fisc / BBI) harass small restaurants, artisans, and freelancers over minor expense receipts while €100M narco-launderers operate in cash."
        ],
        newList: [
          "Zero-Accountant X-Road Entrepreneur Account (Up to €150k/yr): Incoming client payments automatically route 12% to YOUR private B2-Vault and settle flat 15% tax in real time—€0 accountant needed, €0 quarterly filings, €0 advance-tax penalties.",
          "Above €150k/yr: Incorporate in 5 minutes for €25 with 0% corporate tax on all reinvested profits.",
          "'Loser Pays' Tax Audit Rule: Taxpayers are presumed honest; if the tax office audits you or your SME and finds zero fraud, the state pays €1,500 automatic compensation within 7 days."
        ],
        articles: [
          { head: "Article 56 — Automated Freelancer Tax Clearing", body: "Self-employed professionals using an X-Road Entrepreneur Account have zero quarterly filing obligations and zero advance-tax surcharges." },
          { head: "Article 57 — Presumption of Honesty & €1,500 Audit Indemnity", body: "Good-faith accounting errors incur zero penalty on first correction; clean audits trigger an automatic €1,500 disruption payment to the taxpayer." }
        ]
      },
      fr: {
        title: "Indépendants & PME — Compte Entrepreneur Zéro Comptable & Charte Contribuable",
        inspiration: "Inspiré par : Compte Entrepreneur Estonien + Respect Fiscal Suisse",
        oldList: [
          "Les indépendants paient ~20,5 % de cotisations INASTI pour une pension dérisoire, subissent des majorations punitives sur versements anticipés et paient >3 600 €/an de comptable pour survivre au maquis SRL/TVA.",
          "Contrôles fiscaux à quotas harcelant artisans, médecins et commerçants pour une souche de restaurant pendant que le blanchiment narco prospère."
        ],
        newList: [
          "Compte Entrepreneur X-Road Zéro Comptable (jusqu'à 150 k€/an) : chaque facture encaissée verse automatiquement 12 % sur VOTRE B2-Vault et règle l'impôt de 15 % à la source — 0 € de comptable, 0 déclaration trimestrielle, 0 majoration anticipée.",
          "Au-delà de 150 k€/an : société créée en 5 min pour 25 € avec 0 % d'impôt sur tous les bénéfices réinvestis.",
          "Règle « Contrôleur Perdant-Payeur » : présomption de bonne foi ; tout contrôle fiscal conclu sans fraude déclenche 1 500 € d'indemnité automatique versée au contribuable sous 7 jours."
        ],
        articles: [
          { head: "Article 56 — Guichet Unique Automatisé des Indépendants", body: "Le Compte Entrepreneur libère intégralement le travailleur indépendant de toute déclaration comptable et majoration pour versement anticipé." },
          { head: "Article 57 — Indemnité de 1 500 € pour Contrôle Infructueux", body: "L'administration fiscale indemnise forfaitairement de 1 500 € tout citoyen ou PME contrôlé sans constat de fraude." }
        ]
      },
      nl: {
        title: "Zelfstandigen & Freelancers — Ondernemersrekening Zonder Boekhouder & Fiscaal Respect",
        inspiration: "Overgenomen uit: Estse Ondernemersrekening + Zwitsers Belastingcharter",
        oldList: [
          "Zelfstandigen betalen ~20,5% sociale bijdragen voor een schamel pensioen, krijgen strafverhogingen op voorafbetalingen en betalen >€3.600/jr aan boekhouders voor BV/btw-koterij.",
          "Fiscale controles op quota viseren kleine zelfstandigen en horeca over een bonnetje van €50 terwijl witwassende kartels vrijuit gaan."
        ],
        newList: [
          "X-Road Ondernemersrekening Zonder Boekhouder (tot €150k/jr): elke betaalde factuur stort automatisch 12% in UW eigen B2-Vault en rekent 15% taks direct af — €0 boekhouder, €0 kwartaalaangiftes, €0 boetes op voorafbetalingen.",
          "Boven €150k/jr: vennootschap in 5 min voor €25 met 0% belasting op alle geherinvesteerde winst.",
          "'Verliezer Betaalt' bij Belastingcontrole: vermoeden van goede trouw; vindt de fiscus bij een controle geen fraude, dan ontvangt u binnen 7 dagen automatisch €1.500 tijdvergoeding."
        ],
        articles: [
          { head: "Artikel 56 — Automatische Fiscale Afrekening Zelfstandigen", body: "Wie werkt via de X-Road Ondernemersrekening is vrijgesteld van boekhoudkundige kwartaalplicht en strafrente op voorafbetalingen." },
          { head: "Artikel 57 — €1.500 Vergoeding bij Blanco Controle", body: "Elke belastingcontrole zonder vastgestelde fraude geeft de belastingplichtige automatisch recht op €1.500 hindervergoeding." }
        ]
      }
    },

    civilservice: {
      en: {
        title: "Ending the 'Statutaire' Civil-Servant Caste — One Equal Law for All Workers",
        inspiration: "Borrowed from: Swiss Public Employment Reform + Swedish Unified Pension",
        oldList: [
          "Two-tier apartheid: lifetime-tenured 'statutaire' civil servants are practically unfireable, record 2× higher sick-leave rates than SMEs, and collect unfunded state pensions averaging €3,300+/mo vs. ~€1,650/mo for private workers.",
          "Promotions inside ministries, police brass, and public agencies still follow political-party membership cards."
        ],
        newList: [
          "Abolish Lifetime 'Nomination à Titre Définitif' for All New & Executive Roles: Public employees work on the exact same 12× Swiss-Danish performance contract as private engineers.",
          "Unified Pension & B2-Vault: Every civil servant, MP, and Councillor contributes the exact same 12% into their personal B2-Vault—zero special unfunded state caste pensions (accrued past years honored pro-rata).",
          "Blind Merit Hiring & KPI Bonuses: Top civil-service engineers and teachers earn competitive private-market pay based on audited citizen-service SLAs."
        ],
        articles: [
          { head: "Article 58 — Single National Labor & Pension Status", body: "Public officials, parliamentarians, empleados, and independents share identical contract, dismissal, and B2-Vault pension rules." }
        ]
      },
      fr: {
        title: "Fin de la Caste des Fonctionnaires « Statutaires » — Une Seule Loi pour Tous",
        inspiration: "Inspiré par : Réforme Suisse de la Fonction Publique (fin du statut en 2002)",
        oldList: [
          "Apartheid social : les nommés à vie (« statutaires ») sont quasi inamovibles, affichent 2× plus d'absentéisme que les PME et touchent des pensions publiques moyennes >3 300 €/mois (non financées) contre ~1 650 € dans le privé.",
          "Nominations de hauts fonctionnaires encore verrouillées par les cartes de partis politiques."
        ],
        newList: [
          "Abolition de la Nomination à Vie (comme la Suisse l'a fait dès 2002 !) : contrat de travail sur 12 mois lié à la performance, identique à celui des ingénieurs du privé.",
          "Pension Unique B2-Vault : fonctionnaires, députés et conseillers cotisent aux mêmes 12 % sur leur B2-Vault personnel — fin des régimes spéciaux (droits acquis passés convertis au prorata).",
          "Recrutement au Mérite Anonyme & Primes SLA : moins de bureaucrates, mieux payés sur objectifs mesurables."
        ],
        articles: [
          { head: "Article 58 — Égalité Absolue Public–Privé", body: "Nul agent public ou élu ne peut bénéficier d'un régime de retraite ou d'une immunité d'emploi distincts du droit commun des citoyens." }
        ]
      },
      nl: {
        title: "Einde Kaste van Vastbenoemde Ambtenaren — Één Gelijk Statuut voor Iedereen",
        inspiration: "Overgenomen uit: Zwitserse Afschaffing Ambtenarenstatuut (sinds 2002)",
        oldList: [
          "Sociale apartheid: vastbenoemde ambtenaren zijn vrijwel ontslagvrij, tellen dubbel zoveel ziektedagen als KMO's en krijgen ongedekte ambtenarenpensioenen van gemiddeld >€3.300/mnd tegenover ~€1.650/mnd in de privé.",
          "Topbenoemingen gebeuren nog steeds via partijpolitieke achterkamers."
        ],
        newList: [
          "Schaf de Vaste Benoeming Af (zoals Zwitserland al in 2002 deed!): overheidspersoneel werkt onder exact hetzelfde 12× prestatiecontract als ingenieurs in de privésector.",
          "Één Gelijk Pensioen via B2-Vault: ambtenaren en politici bouwen dezelfde 12% B2-Vault op — gedaan met onbetaalbare privilegepensioenen (reeds opgebouwde jaren blijven pro rata gewaarborgd).",
          "Blinde Aanwerving op Bekwaamheid: slanke administratie met marktconform loon gekoppeld aan burgertevredenheid."
        ],
        articles: [
          { head: "Artikel 58 — Gelijke Rechten Publiek & Privé", body: "Overheidsmedewerkers, rechters en verkozenen vallen onder exact hetzelfde arbeids- en pensioenrecht als alle andere werkende burgers." }
        ]
      }
    },

    family: {
      en: {
        title: "Working Families, Crèches & Demographics — Rewarding Working Parents",
        inspiration: "Borrowed from: Estonian Family Policy + Tax-Deductible Childcare",
        oldList: [
          "Working couples must hunt for a daycare (crèche / kinderopvang) spot before pregnancy even begins, while facing safety scandals in under-inspected nurseries.",
          "Perverse income-tested daycare fees charge working engineers €650–€900/month while non-working households get priority subsidized places."
        ],
        newList: [
          "Guaranteed Vetted Crèche Spot from Age 3 Months: Fast-track licensing for employer/campus nurseries with mandatory staff vetting and parent-accessible safety standards.",
          "100% Tax-Deductible Childcare for Working/Studying Parents: Net daycare cost drops below €200/month for working couples.",
          "+€6,000 Added to Your 0%-Tax Bracket per Child: Working families keep €900–€1,320/yr extra tax-free income per child—reversing middle-class demographic decline."
        ],
        articles: [
          { head: "Article 59 — Working-Family Tax Shield", body: "Each dependent child increases a working household's zero-tax income threshold by €6,000/year alongside full childcare deductibility." }
        ]
      },
      fr: {
        title: "Familles Actives, Crèches & Démographie — Soutenir les Parents qui Travaillent",
        inspiration: "Inspiré par : Politique Familiale Estonienne + Crèches Déductibles à 100 %",
        oldList: [
          "Pénurie chronique de crèches obligeant à s'inscrire dès le début de grossesse, doublée de scandales d'inspection.",
          "Tarification punitive liée aux revenus : un couple d'ingénieurs paie 700 à 900 €/mois alors que les ménages inactifs obtiennent des places prioritaires quasi gratuites."
        ],
        newList: [
          "Place Garantie en Crèche Agréée dès 3 Mois : ouverture accélérée de crèches d'entreprise et de campus sous contrôle qualité strict.",
          "Frais de Garde 100 % Déductibles pour les Parents qui Travaillent ou Étudient.",
          "+6 000 €/an sur la Tranche à 0 % d'Impôt par Enfant : soutient directement la natalité des classes moyennes actives au lieu de subventionner l'inactivité."
        ],
        articles: [
          { head: "Article 59 — Abattement Familial d'Activité", body: "Chaque enfant à charge relève de 6 000 € le seuil d'exonération fiscale des parents actifs, en sus de la déductibilité intégrale des frais de garde." }
        ]
      },
      nl: {
        title: "Werkende Gezinnen, Kinderopvang & Demografie — Beloon Werkende Ouders",
        inspiration: "Overgenomen uit: Ests Gezinsbeleid + 100% Aftrekbare Kinderopvang",
        oldList: [
          "Maandenlange wachtlijsten in de kinderopvang vóór de geboorte en ernstige toezichtsschandalen.",
          "Inkomensgerelateerde tarieven straffen tweeverdieners en ingenieurs met €650–€900/maand terwijl niet-werkenden voorrang en minimumtarieven krijgen."
        ],
        newList: [
          "Gegarandeerde Veilige Opvangplaats vanaf 3 Maanden: snelle erkenning van bedrijfs- en campuscrèches onder strikte kwaliteitsaudit.",
          "100% Fiscaal Aftrekbare Kinderopvang voor Werkende en Studerende Ouders.",
          "+€6.000 Extra Belastingvrije Som per Kind: verhoogt rechtstreeks het netto gezinsinkomen van werkende ouders."
        ],
        articles: [
          { head: "Artikel 59 — Kinderbonus via Arbeid", body: "Elk kind ten laste verhoogt de 0%-belastingschijf van werkende ouders met €6.000/jaar bovenop volledige aftrekbaarheid van kinderopvang." }
        ]
      }
    },

    eu: {
      en: {
        title: "EU / Eurozone Playbook — 100% Treaty-Smart Reform & Zero 'Gold-Plating'",
        inspiration: "Borrowed from: Luxembourg 17% VAT + Estonian 0% Tax + Danish Asylum Opt-Out",
        oldList: [
          "Belgian politicians blame 'Europe won't let us!' to excuse high taxes and open-border chaos, while secretly adding 3× stricter regional compliance ('gold-plating' / surtransposition) onto every EU directive.",
          "Brussels hosts the EU Commission, Council, Parliament, and NATO yet extracts zero sovereign diplomatic leverage on migration or fiscal autonomy."
        ],
        newList: [
          "15% Flat VAT & 0% Reinvested Corporate Tax Require ZERO Treaty Change: EU Directive 2006/112/EC already sets 15% as the legal minimum standard VAT, and Estonia has run 0% reinvested corporate tax inside the EU/Eurozone since 2000.",
          "Constitutional Ban on 'Gold-Plating': EU directives are transposed word-for-word at the minimum required threshold—zero regional add-ons.",
          "Host-Nation Leverage for a Danish-Style Justice & Migration Opt-Out: Use Brussels' indispensable status as NATO/EU headquarters to secure binding border and return autonomy."
        ],
        articles: [
          { head: "Article 60 — Prohibition of Regulatory Gold-Plating", body: "No international or European directive may be transposed with stricter thresholds, reporting fields, or penalties than its minimum text." }
        ]
      },
      fr: {
        title: "Stratégie UE / Zone Euro — Zéro « Surtransposition » & Levier Pays-Hôte",
        inspiration: "Inspiré par : TVA Luxembourg + Impôt 0 % Estonie + Opt-Out Danois",
        oldList: [
          "Les politiciens belges utilisent « c'est la faute de l'Europe » comme excuse, tout en ajoutant 3 couches de normes régionales supplémentaires (« surtransposition ») à chaque directive.",
          "Bruxelles héberge l'UE et l'OTAN sans jamais utiliser ce levier diplomatique majeur pour protéger ses frontières."
        ],
        newList: [
          "TVA à 15 % & 0 % sur Bénéfices Réinvestis sont DÉJÀ 100 % Légaux dans l'UE : la directive TVA 2006/112/CE fixe le minimum légal exactement à 15 %, et l'Estonie applique le 0 % réinvesti dans la zone euro depuis 2000.",
          "Interdiction Constitutionnelle de la Surtransposition : application stricte du minimum requis, zéro mot ajouté.",
          "Opt-Out Asile & Justice Modèle Danois négocié grâce au statut stratégique de pays-hôte de l'OTAN et des institutions."
        ],
        articles: [
          { head: "Article 60 — Interdiction du Gold-Plating", body: "Toute transposition de norme européenne dépassant le strict minimum requis par le texte original est nulle de plein droit." }
        ]
      },
      nl: {
        title: "EU- & Eurozonestrategie — Slim Binnen Verdragen & Verbod op 'Gold-Plating'",
        inspiration: "Overgenomen uit: Luxemburgse Btw + Estse 0%-Taks + Deense Asiel-Opt-Out",
        oldList: [
          "Belgische politici verschuilen zich achter 'het moet van Europa', maar voegen zelf 3 lagen extra Vlaamse/Waalse regeltjes ('gold-plating') toe bovenop elke EU-richtlijn.",
          "Brussel huisvest de EU en de NAVO zonder die strategische positie ooit te verzilveren voor eigen migratie- en grensbeleid."
        ],
        newList: [
          "15% Vlakke Btw & 0% Herinvesteringstaks Zijn Nu Al 100% EU-Wettig: EU-richtlijn 2006/112/EG legt het wettelijk minimum exact op 15%, en Estland past 0% winstbelasting op herinvestering al sinds 2000 toe in de eurozone.",
          "Grondwettelijk Verbod op Gold-Plating: EU-richtlijnen worden enkel op het strikte minimum omgezet zonder één extra Belgische regel.",
          "Deense Asiel- & Justitie-Opt-Out afgedwongen via onze sleutelpositie als gastland van NAVO en EU."
        ],
        articles: [
          { head: "Artikel 60 — Verbod op Vlaamse/Waalse Koppen op EU-Regels", body: "Geen enkele Europese richtlijn mag strenger of administratief zwaarder worden omgezet dan de minimale basistekst." }
        ]
      }
    },

    water: {
      en: {
        title: "Floods, Water Grid & Disaster Shield — Never Another Vesdre Valley 2021",
        inspiration: "Borrowed from: Dutch Rijkswaterstaat Delta Works + Japanese 5-Sec Cell-Broadcast",
        oldList: [
          "In July 2021, 39 citizens died in the Vesdre Valley (Pepinster/Verviers) because fragmented regional/provincial agencies mismanaged Eupen dam releases and failed to send timely alerts—followed by years of unpaid insurance claims.",
          "25% of piped drinking water leaks in aging mains while summer droughts and PFAS scandals hit Flanders."
        ],
        newList: [
          "1 Unified National Water & Dam Command (Dutch Delta Standard): AI-linked river/dam telemetry automatically pre-drains reservoirs ahead of storm fronts and triggers <10-second nationwide cell-broadcast sirens.",
          "North–South Clean Water Interconnector + Fixed-Price Leak Elimination (<5% loss target) + zero-tolerance PFAS filtration.",
          "7-Day State Disaster Advance: Flood/storm victims receive emergency reconstruction funds in 7 days via e-ID; the state settles subrogation with insurers afterward."
        ],
        articles: [
          { head: "Article 61 — Unified Hydrological Command & 7-Day Relief", body: "Dam safety and flood defense report to a single engineering authority; verified disaster victims receive state-advanced payout within 7 days." }
        ]
      },
      fr: {
        title: "Inondations, Eau & Bouclier Catastrophes — Plus Jamais la Vallée de la Vesdre",
        inspiration: "Inspiré par : Plan Delta Néerlandais + Alerte Cellulaire Japonaise en 5s",
        oldList: [
          "39 morts en juillet 2021 dans la vallée de la Vesdre (Pepinster/Verviers) à cause du chaos entre agences autour du barrage d'Eupen, suivis d'années de calvaire avec les assurances.",
          "25 % de fuites dans les conduites d'eau vétustes et scandales de pollution aux PFAS."
        ],
        newList: [
          "1 Commandement Hydrologique Unique (Standard Delta) : télémétrie IA vidangeant préventivement les barrages avant crue et alerte cellulaire nationale en <10 secondes.",
          "Interconnexion Nord–Sud d'eau potable, rénovation des conduites (<5 % de fuites) et dépollution PFAS aux frais des industriels responsables.",
          "Avance Catastrophe en 7 Jours : l'État indemnise les sinistrés sous 7 jours via e-ID puis se retourne lui-même contre les compagnies d'assurance."
        ],
        articles: [
          { head: "Article 61 — Unité de Gestion des Barrages & Indemnisation 7 Jours", body: "Les bassins fluviaux relèvent d'une autorité d'ingénierie unique ; tout sinistré reçoit une avance d'indemnisation sous 7 jours." }
        ]
      },
      nl: {
        title: "Waterbeheer, Overstromingsplan & 7-Dagen Rampenfonds (Nooit Meer Vesder 2021)",
        inspiration: "Overgenomen uit: Nederlandse Deltawerken + Japanse 5-Sec Mobiele Alarmketen",
        oldList: [
          "39 doden bij de watersnood van juli 2021 in de Vesdervallei door versnipperd stuwdambeheer en falende alarmering — gevolgd door jarenlange verzekeringsellende.",
          "25% leidingwaterverlies in lekke buizen terwijl Vlaanderen kampt met droogte en PFAS-vervuiling."
        ],
        newList: [
          "1 Nationaal Water- & Stuwdamcommando (Rijkswaterstaat-norm): AI-waterpeilsturing laat stuwdammen tijdig af en stuurt binnen 10 seconden noodmeldingen naar elke gsm.",
          "Noord-Zuid Waterkoppeling, spaarbekkens, lekverlies onder 5% en PFAS-zuivering op kosten van de vervuiler.",
          "7-Dagen Rampenvoorschot: slachtoffers krijgen binnen 7 dagen herstelgeld op hun e-ID-rekening; de staat verhaalt dit nadien zelf op de verzekeraars."
        ],
        articles: [
          { head: "Artikel 61 — Eengemaakte Waterveiligheid & 7-Dagengarantie", body: "Rivierbekkens en stuwdammen staan onder één ingenieurscommando; rampenslachtoffers ontvangen binnen 7 dagen een overheidsvoorschot." }
        ]
      }
    },

    preventive: {
      en: {
        title: "Ending the 520,000 Long-Term Sick Crisis, Preventive Health & Elder Dignity",
        inspiration: "Borrowed from: Singapore Healthier SG + Dutch Gatekeeper Reintegration Act",
        oldList: [
          "Over 520,000 working-age adults sit on long-term sickness/burnout benefits (INAMI/RIZIV)—more than the unemployed, and nearly double neighboring countries per capita.",
          "Taking even 8 hours of part-time recovery work triggers bureaucratic punishment, while nursing homes charge €2,600+/mo amid staffing and food scandals."
        ],
        newList: [
          "Dutch 'Wet Verbetering Poortwachter' + Smooth Recovery Bridges: Independent 30-day medical/ergonomic assessment and tax-free 10h–24h gradual return-to-work where working always increases income.",
          "Singapore 'Healthier SG' Preventive Rebates: Citizens who complete free annual blood/cancer screenings and fitness milestones earn €300/yr bonus credits into their personal MediSave.",
          "Transparent Nursing-Home Quality Star-Ratings + Unannounced Inspections + €400/mo Tax-Free Family Eldercare Credit for households caring for aging parents at home."
        ],
        articles: [
          { head: "Article 62 — Preventive MediSave Bonus & Senior Dignity", body: "Preventive health participation earns direct MediSave credits; residential eldercare facilities undergo unannounced quarterly clinical audits." }
        ]
      },
      fr: {
        title: "Fin des 520 000 Malades Longue Durée, Santé Préventive & Dignité des Aînés",
        inspiration: "Inspiré par : Healthier SG Singapour + Loi Néerlandaise de Réintégration Active",
        oldList: [
          "Plus de 520 000 adultes en âge de travailler sont en invalidité/burn-out de longue durée (INAMI) — davantage que de chômeurs, un record européen anormal.",
          "Reprendre le travail à temps partiel relève du parcours du combattant, tandis que les maisons de repos facturent >2 600 €/mois malgré des scandales de sous-effectif."
        ],
        newList: [
          "Réintégration Active dès 30 Jours (Modèle Néerlandais) : bilan médical/ergonomique indépendant et reprise progressive 10h–24h/semaine cumulable sans perte punitive.",
          "Bonus Prévention « Healthier SG » : +300 €/an crédités sur votre MediSave pour bilan sanguin/dépistage annuel et activité physique vérifiée.",
          "Contrôles Inopinés des Maisons de Repos (notes publiques) + Crédit Familial de 400 €/mois exonéré d'impôt pour l'accueil d'un parent âgé à domicile."
        ],
        articles: [
          { head: "Article 62 — Prime Prévention & Protection des Aînés", body: "La prévention médicale bonifie le compte MediSave ; tout établissement pour aînés fait l'objet d'inspections inopinées trimestrielles publiées en ligne." }
        ]
      },
      nl: {
        title: "Aanpak 520.000 Langdurig Zieken, Preventieve Zorg & Waardige Ouderenzorg",
        inspiration: "Overgenomen uit: Singapore Healthier SG + Nederlandse Wet Poortwachter",
        oldList: [
          "Meer dan 520.000 Belgen op beroepsactieve leeftijd zitten thuis als langdurig zieke (RIZIV) — dubbel zoveel per inwoner als in buurlanden.",
          "Deeltijds hervatten wordt administratief afgestraft, terwijl woonzorgcentra >€2.600/mnd aanrekenen ondanks schrijnende personeels- en kwaliteitsproblemen."
        ],
        newList: [
          "Nederlands Poortwachter-Model vanaf Dag 30: onafhankelijke medische/ergonomische begeleiding en belastingvrije deeltijdse werkhervatting (10u–24u) die altijd loont.",
          "Singapore 'Healthier SG' Preventiebonus: wie jaarlijkse gratis kankerscreening/bloedcheck en beweegdoelen haalt, krijgt €300/jr extra storting op zijn MediSave.",
          "Onaangekondigde Inspecties Woonzorgcentra (publieke kwaliteitsscores) + €400/mnd Belastingvrije Mantelzorgbonus voor gezinnen die een zorgbehoevende ouder thuis opvangen."
        ],
        articles: [
          { head: "Artikel 62 — Preventiebonus & Transparante Ouderenzorg", body: "Deelname aan preventieve screening levert directe MediSave-korting op; woonzorgcentra ondergaan driemaandelijkse onaangekondigde controles." }
        ]
      }
    }
  };

  Object.assign(window.B2_DATA.pillars, moreDomains);

  // Inject UI translations for all 24 Domains + Daily Cost-of-Living & Freelancer Simulators
  Object.assign(window.B2_I18N.en.ui, {
    navCostFreelance: "Cost of Living & Freelance",
    navPillars: "25 Domains",
    pillarsSecTitle: "Every Aspect Reinvented: All 25 National Domains",
    pillarsSecDesc:
      "Complete 360° state redesign: taxes, employers, freelancers, cost of living, unions, civil-servant caste, crèches, debt, wealth magnet, politics, monarchy, cartels, minors, prisons, nuclear energy, AI, satellites, schools, rail, housing, water/floods, EU strategy, health, and defense.",
    pTabCrown: "King & Royal Family",
    pTabMinors: "Minors & Youth Crime",
    pTabUnions: "Unions & 75% Min. Service",
    pTabCostliving: "Groceries, Telecom & Banks",
    pTabFreelance: "Freelancers & Tax Audits",
    pTabCivilservice: "End 'Statutaire' Caste",
    pTabFamily: "Working Families & Crèches",
    pTabEu: "EU Strategy & Zero Gold-Plating",
    pTabWater: "Floods & Water (Post-Vesdre)",
    pTabPreventive: "520k Sick Reform & Seniors",

    cfSecTitle: "Daily Life & Independents: Lower Bills + Zero-Accountant Freelancing",
    cfSecDesc:
      "Belgians get taxed twice: 53% on salaries, then again via Europe's priciest telecoms, cross-border supermarket markups, €800/mo crèches, and 12.5% home taxes—while freelancers drown in INASTI/SRL paperwork. Test both fixes live.",
    colCardTitle: "Household Cost-of-Living Unlocker",
    colCardDesc:
      "Compare monthly bills in Belgium 1.0 vs. Belgium 2.0 (15% flat VAT, parallel-import groceries, €28 open-fiber telecom, €52/MWh nuclear power, €0 road tax & 100% deductible crèche).",
    lblColHouse: "Household Profile",
    optHouseSingle: "Single Adult",
    optHouseCouple: "Working Couple (0 Kids)",
    optHouseCreche1: "Working Couple + 1 Child in Crèche",
    optHouseKids2: "Working Couple + 1 Crèche + 1 Schoolchild",
    lblColGrocery: "Current Monthly Supermarket & Retail Spend (BE 1.0)",
    swColHome: "Also buying a €350,000 home? (0.5% digital registry vs. ~10–12.5% tax + notary)",
    colItemGrocery: "Supermarket & Retail (-18% parallel import + 15% VAT)",
    colItemTelecom: "10 Gbps Fiber + 5G Mobile (Open wholesale vs. duopoly)",
    colItemEnergy: "Electricity & Heating (€52/MWh nuclear, 0 grid taxes)",
    colItemCar: "Annual Car Ownership / Road Tax (Abolished)",
    colItemCreche: "Net Crèche Cost (100% deductible + €6k child bracket)",
    colOutSavedMo: "Monthly Bills Saved (On Top of Paycheck!)",
    colOutSavedYr: "Annual Purchasing-Power Gain",
    colOutHome: "Upfront Home-Buying Tax & Notary Saved",

    freeCardTitle: "Freelancer / Indépendant Simulator (X-Road Account)",
    freeCardDesc:
      "Up to €150k/yr, 1 bank account auto-routes 12% into YOUR B2-Vault and pays simple tax—€0 accountant, €0 quarterly filings, €0 advance-tax penalties, plus €1,500 paid to you if an audit finds no fraud.",
    lblFreeRev: "Annual Invoiced Turnover (Excl. VAT)",
    lblFreeExp: "Business Costs / Equipment (%)",
    freeStatBe1: "BE 1.0 Net Kept (After INASTI/Tax/Acct)",
    freeStatBe2: "BE 2.0 Net Cash + Your B2-Vault",
    freeStatGain: "Annual Freelancer Wealth Gain",
    freeStatAdmin: "Accountant & Paperwork Saved",
    freeAdminVal: "€3,600/yr & ~85 hrs saved",
    freeAuditTitle: "Taxpayer Bill of Rights — \"Loser Pays\" Audit Rule",
    freeAuditBody:
      "No more quota-driven harassment over €50 receipts: first-time good-faith errors carry €0 fine, and an audit finding zero fraud automatically credits €1,500 into your account within 7 days."
  });

  Object.assign(window.B2_I18N.fr.ui, {
    navCostFreelance: "Coût de Vie & Indépendants",
    navPillars: "25 Domaines",
    pillarsSecTitle: "Chaque Aspect Réinventé : Les 25 Domaines Nationaux",
    pillarsSecDesc:
      "Refonte à 360° du pays : impôts, employeurs, indépendants, supermarchés/télécoms, syndicats, statutaires, crèches, dette, fortunes, politique, monarchie, cartels, mineurs, prisons, nucléaire, IA, satellites, écoles, rail, logement, inondations, UE, santé et défense.",
    pTabCrown: "Roi & Famille Royale",
    pTabMinors: "Mineurs & Délinquance",
    pTabUnions: "Syndicats & Service 75 %",
    pTabCostliving: "Courses, Télécoms & Banques",
    pTabFreelance: "Indépendants & Contrôles",
    pTabCivilservice: "Fin Caste « Statutaires »",
    pTabFamily: "Familles Actives & Crèches",
    pTabEu: "Stratégie UE & Zéro Sur-Norme",
    pTabWater: "Inondations & Eau (Post-Vesdre)",
    pTabPreventive: "520k Malades & Aînés",

    cfSecTitle: "Vie Quotidienne & Indépendants : Factures Réduites + Zéro Comptable",
    cfSecDesc:
      "Les Belges paient deux fois : 53 % sur le travail, puis les télécoms les plus chers d'Europe, un caddie +20 % vs la France, des crèches à 800 €/mois et 12,5 % de droits d'achat — pendant que les indépendants croulent sous l'INASTI et les frais comptables.",
    colCardTitle: "Libérateur de Pouvoir d'Achat au Quotidien",
    colCardDesc:
      "Comparez vos factures mensuelles BE 1.0 vs. BE 2.0 (TVA 15 %, fin des blocages supermarchés, fibre 10 Gbps à 28 €, électricité nucléaire à 52 €/MWh, 0 € taxe auto & crèche 100 % déductible).",
    lblColHouse: "Profil du Ménage",
    optHouseSingle: "Adulte Isolé",
    optHouseCouple: "Couple Actif (0 Enfant)",
    optHouseCreche1: "Couple Actif + 1 Enfant en Crèche",
    optHouseKids2: "Couple Actif + 1 Crèche + 1 Écolier",
    lblColGrocery: "Budget Courses & Achats Mensuel Actuel (BE 1.0)",
    swColHome: "Achat d'un logement à 350 000 € ? (0,5 % registre numérique vs. ~12,5 % droits + notaire)",
    colItemGrocery: "Supermarché & Achats (-18 % import direct + TVA 15 %)",
    colItemTelecom: "Fibre 10 Gbps + Mobile 5G (Concurrence vs. duopole)",
    colItemEnergy: "Électricité & Chauffage (Nucléaire 52 €/MWh, 0 taxe réseau)",
    colItemCar: "Taxe Annuelle de Circulation / Détention (Abolie)",
    colItemCreche: "Coût Net Crèche (100 % déductible + tranche 0 % +6 k€)",
    colOutSavedMo: "Économie sur Factures / Mois (En plus du salaire !)",
    colOutSavedYr: "Gain Annuel de Pouvoir d'Achat",
    colOutHome: "Économie Immédiate Droits & Notaire (Achat 350 k€)",

    freeCardTitle: "Simulateur Indépendant / Freelance (Compte X-Road)",
    freeCardDesc:
      "Jusqu'à 150 k€/an, 1 compte répartit automatiquement 12 % sur VOTRE B2-Vault et règle l'impôt simple — 0 € comptable, 0 déclaration trimestrielle, 0 majoration anticipée, et 1 500 € versés si un contrôle ne trouve aucune fraude.",
    lblFreeRev: "Chiffre d'Affaires Facturé Annuel (HTVA)",
    lblFreeExp: "Frais Professionnels / Matériel (%)",
    freeStatBe1: "Net Conservé BE 1.0 (Après INASTI/Impôt/Comptable)",
    freeStatBe2: "Net + Coffre B2-Vault en BE 2.0",
    freeStatGain: "Gain Annuel Net de l'Indépendant",
    freeStatAdmin: "Comptable & Paperasse Économisés",
    freeAdminVal: "3 600 €/an & ~85h gagnées",
    freeAuditTitle: "Charte du Contribuable — Règle « Contrôleur Perdant-Payeur »",
    freeAuditBody:
      "Fin du harcèlement fiscal à quotas sur des souches de 50 € : 0 € d'amende en cas de première erreur de bonne foi, et 1 500 € versés automatiquement sous 7 jours si un contrôle ne révèle aucune fraude."
  });

  Object.assign(window.B2_I18N.nl.ui, {
    navCostFreelance: "Levensduurte & Zelfstandigen",
    navPillars: "25 Domeinen",
    pillarsSecTitle: "Elk Aspect Heruitgevonden: Alle 25 Nationale Domeinen",
    pillarsSecDesc:
      "Volledige 360°-heropbouw: belastingen, werkgevers, zelfstandigen, winkelkar/telecom, vakbonden, ambtenarenstatuut, kinderopvang, schuld, kapitaalmagneet, politiek, koningshuis, kartels, jeugdmisdaad, gevangenissen, kernenergie, AI, satellieten, scholen, spoor, wonen, waterbeheer, EU, zorg en defensie.",
    pTabCrown: "Koning & Koningshuis",
    pTabMinors: "Minderjarige Criminelen",
    pTabUnions: "Vakbonden & 75% Dienst",
    pTabCostliving: "Winkelkar, Telecom & Banken",
    pTabFreelance: "Zelfstandigen & Fiscus",
    pTabCivilservice: "Einde Vaste Benoeming",
    pTabFamily: "Werkende Gezinnen & Crèches",
    pTabEu: "EU-Strategie & 0 Gold-Plating",
    pTabWater: "Water & Overstromingen",
    pTabPreventive: "520k Zieken & Ouderenzorg",

    cfSecTitle: "Dagelijks Leven & Zelfstandigen: Lagere Facturen + Zonder Boekhouder",
    cfSecDesc:
      "Belgen worden dubbel uitgeperst: 53% op loon, en daarna de duurste telecom van Europa, +20% duurdere supermarkten, crèches aan €800/mnd en zware registratierechten — terwijl zelfstandigen verdrinken in RSVZ- en boekhoudkosten.",
    colCardTitle: "Koopkracht-Versneller voor Gezinsfacturen",
    colCardDesc:
      "Vergelijk uw maandelijkse rekeningen in BE 1.0 vs. BE 2.0 (15% btw, vrije parallelimport supermarkten, €28 glasvezel/5G, €52/MWh kernstroom, €0 verkeersbelasting & 100% aftrekbare crèche).",
    lblColHouse: "Gezinsprofiel",
    optHouseSingle: "Alleenstaande",
    optHouseCouple: "Werkend Koppel (0 Kinderen)",
    optHouseCreche1: "Werkend Koppel + 1 Kind in Opvang",
    optHouseKids2: "Werkend Koppel + 1 Crèche + 1 Schoolkind",
    lblColGrocery: "Huidig Maandbudget Supermarkt & Winkels (BE 1.0)",
    swColHome: "Woning kopen van €350.000? (0,5% digitale akte vs. registratierechten + notaris)",
    colItemGrocery: "Supermarkt & Winkels (-18% parallelimport + 15% btw)",
    colItemTelecom: "10 Gbps Fiber + 5G Mobiel (Open markt vs. duopolie)",
    colItemEnergy: "Stroom & Verwarming (€52/MWh kernstroom, 0 nettaks)",
    colItemCar: "Jaarlijkse Verkeersbelasting / Bezitstaks (Afgeschaft)",
    colItemCreche: "Netto Kinderopvang (100% aftrekbaar + €6k kindschijf)",
    colOutSavedMo: "Besparing op Facturen / Mnd (Bovenop Loon!)",
    colOutSavedYr: "Jaarlijkse Extra Koopkrachtwinst",
    colOutHome: "Direct Uitgespaard bij Woningaankoop (€350k)",

    freeCardTitle: "Simulator Zelfstandige / Freelancer (X-Road Rekening)",
    freeCardDesc:
      "Tot €150k/jr stort 1 ondernemersrekening automatisch 12% in UW B2-Vault en rekent de vlakke taks af — €0 boekhouder, €0 kwartaalaangiftes, €0 voorafbetalingsboete, plus €1.500 vergoeding bij een blanco controle.",
    lblFreeRev: "Jaarlijkse Gefactureerde Omzet (Excl. Btw)",
    lblFreeExp: "Beroepskosten / Materiaal (%)",
    freeStatBe1: "BE 1.0 Netto Over (Na RSVZ/Belasting/Boekhouder)",
    freeStatBe2: "BE 2.0 Netto Cash + Uw B2-Vault",
    freeStatGain: "Jaarlijkse Welvaartswinst Zelfstandige",
    freeStatAdmin: "Boekhouder & Papierwerk Uitgespaard",
    freeAdminVal: "€3.600/jr & ~85u bespaard",
    freeAuditTitle: "Handvest van de Belastingplichtige — 'Verliezer Betaalt'",
    freeAuditBody:
      "Gedaan met controles op quota over bonnetjes van €50: €0 boete bij een eerste vergissing te goeder trouw, en automatisch €1.500 op uw rekening binnen 7 dagen na een blanco controle."
  });
})();
