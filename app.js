(() => {
  "use strict";

  const PRESET_SALARIES = {
    inactive: 0,
    entry: 2300,
    engineer: 4600,
    senior: 7500,
    principal: 11000
  };

  const state = {
    lang: "en",
    be1NominalGross: 4600,
    basis: "employer",
    activePreset: "engineer",
    activeMetric: "taxWedge",
    activeChampion: "space",
    activePillar: "tax",
    evo: {
      metric: "gdpPpp",
      yearIdx: 8, // 2035 default so both history & 2025->2035 fork are spotlighted
      visible: { BE1: true, BE2: true, CH: true, SG: true, EE: true, DK: true }
    },
    vetoSigned: false,

    // Employer & Firing Risk Simulator state
    empSim: {
      baseMo: 4600,
      tenure: 5,
      scenario: "sick", // "std" | "sick" | "prot"
      headcount: 52
    },

    // Cost-of-Living & Freelancer Lab state
    costFree: {
      household: "creche1", // "single" | "couple" | "creche1" | "kids2"
      groceryMo: 850,
      buyHome: true,
      freeRev: 95000,
      freeExpPct: 15
    },

    // 11.82M Demography & Fiscal Dependency state (default 100% BE 2.0 on right vs fixed BE 1.0 on left!)
    demo: {
      preset: "be2",
      adminPct: 100,
      activePct: 100,
      vaultPct: 100,
      selectedCohort: "priv_emp"
    },

    // Map & Port Scanner state
    mapMode: "be2", // "be1" | "be2"
    selectedRegion: "ANT",
    scannerMode: "be2", // "be1" | "be2"
    scannerStats: {
      scanned: 0,
      seizedTonnes: 0,
      slippedTonnes: 0,
      assetsMillions: 0
    },

    // 5-Year Turnaround Game state
    game: {
      roundIndex: 0,
      netPay: 2831,
      safety: 38,
      budget: -4.5,
      trust: 34,
      lastOutcome: null,
      lastPositive: true
    },

    // Energy Grid Lab state (GW)
    energy: {
      nuc: 8.0,
      smr: 3.5,
      hydro: 6.5,
      gas: 0.0
    },
    gridMapMode: "be2", // "be1" | "be2"
    selectedGridNode: "DOEL",

    // Prison Capacity Lab state
    prisons: {
      treaty: true,
      court: true,
      detox: true,
      restitution: true,
      workprison: true
    },

    // Debt & Wealth Magnet Lab state
    debtWealth: {
      privB: 55,
      realEstateB: 32,
      surplusPct: 2.0,
      families: 20000,
      inherit0: true,
      tob0: true,
      forfait: true
    },

    // Macro GDP Budget state
    budget: {
      admin: 1.4,
      subsidies: 0.3,
      welfare: 5.8,
      health: 4.5,
      edu: 5.2,
      justice: 4.2,
      infra: 3.1,
      revenue: 25.0
    }
  };

  function dict() {
    return window.B2_I18N[state.lang];
  }

  function formatEUR(val) {
    const sign = val < 0 ? "-" : "";
    const abs = Math.round(Math.abs(val));
    if (state.lang === "fr") {
      return sign + abs.toLocaleString("fr-FR") + " €";
    }
    if (state.lang === "nl") {
      return sign + "€" + abs.toLocaleString("nl-BE");
    }
    return sign + "€" + abs.toLocaleString("en-US");
  }

  // --- Paycheck Math ---
  function calculateBelgium1(monthlyGross) {
    if (monthlyGross <= 0) {
      return {
        employerCost: 0,
        empOnss: 0,
        workerOnss: 0,
        incomeTax: 0,
        netCash: 2050,
        isInactive: true,
        keptPct: 0,
        wedgePct: 0
      };
    }

    const annualGross = monthlyGross * 12;
    const employerCostAnnual = annualGross * 1.25;
    const empOnssAnnual = annualGross * 0.25;
    const workerOnssAnnual = annualGross * 0.1307;
    const afterOnss = annualGross - workerOnssAnnual;
    const profExpenses = Math.min(afterOnss * 0.3, 5750);
    const taxable = Math.max(0, afterOnss - profExpenses);

    let fedTax = 0;
    fedTax += Math.min(taxable, 15200) * 0.25;
    if (taxable > 15200) fedTax += Math.min(taxable - 15200, 26830 - 15200) * 0.40;
    if (taxable > 26830) fedTax += Math.min(taxable - 26830, 46440 - 26830) * 0.45;
    if (taxable > 46440) fedTax += (taxable - 46440) * 0.50;

    fedTax = Math.max(0, fedTax - 2642.5);
    let totalTaxAnnual = fedTax * 1.07;

    let workBonus = 0;
    if (annualGross <= 25000) {
      workBonus = 2800;
    } else if (annualGross < 38000) {
      workBonus = 2800 * (1 - (annualGross - 25000) / 13000);
    }

    const csss = annualGross > 26000 ? Math.min(731, (annualGross - 26000) * 0.013) : 0;
    totalTaxAnnual = Math.max(0, totalTaxAnnual - workBonus + csss);
    const netAnnual = Math.max(0, annualGross - workerOnssAnnual - totalTaxAnnual);

    const employerCostMo = employerCostAnnual / 12;
    const netCashMo = netAnnual / 12;
    const keptPct = (netCashMo / employerCostMo) * 100;

    return {
      employerCost: employerCostMo,
      empOnss: empOnssAnnual / 12,
      workerOnss: workerOnssAnnual / 12,
      incomeTax: totalTaxAnnual / 12,
      netCash: netCashMo,
      isInactive: false,
      keptPct,
      wedgePct: 100 - keptPct
    };
  }

  function calculateBelgium2(be1MonthlyGross, basis) {
    if (be1MonthlyGross <= 0) {
      return {
        grossMo: 1848,
        vaultMo: 198,
        taxMo: 0,
        netCashMo: 1650,
        totalWealthMo: 1848,
        taxPct: 0,
        keptPct: 100,
        vault25y: 137200,
        isInactive: true
      };
    }

    const b2GrossMo = basis === "employer" ? be1MonthlyGross * 1.25 : be1MonthlyGross;
    const annualGross = b2GrossMo * 12;
    const vaultAnnual = annualGross * 0.12;
    const taxable = Math.max(0, annualGross - vaultAnnual);

    let taxAnnual = 0;
    if (taxable > 18000) {
      taxAnnual += Math.min(taxable - 18000, 85000 - 18000) * 0.15;
    }
    if (taxable > 85000) {
      taxAnnual += (taxable - 85000) * 0.22;
    }

    const netCashMo = (annualGross - vaultAnnual - taxAnnual) / 12;
    const vaultMo = vaultAnnual / 12;
    const taxMo = taxAnnual / 12;
    const totalWealthMo = netCashMo + vaultMo;
    const taxPct = (taxMo / b2GrossMo) * 100;

    const r = 0.06 / 12;
    const n = 25 * 12;
    const vault25y = vaultMo * ((Math.pow(1 + r, n) - 1) / r);

    return {
      grossMo: b2GrossMo,
      vaultMo,
      taxMo,
      netCashMo,
      totalWealthMo,
      taxPct,
      keptPct: 100 - taxPct,
      vault25y,
      isInactive: false
    };
  }

  // --- Full Page Renderers ---
  function renderPaycheck() {
    const t = dict().ui;
    const pDict = dict().presets;
    const gross = state.be1NominalGross;
    const be1 = calculateBelgium1(gross);
    const be2 = calculateBelgium2(gross, state.basis);

    document.getElementById("gross-display").textContent =
      gross === 0 ? t.inactiveDisplay : `${formatEUR(gross)} ${t.perMo}`;

    document.getElementById("basis-caption").textContent =
      state.basis === "employer" ? t.basisEmployerCaption : t.basisNominalCaption;

    const presetMeta = pDict[state.activePreset] || pDict.custom;
    document.getElementById("profile-heading").textContent = presetMeta.title;
    document.getElementById("profile-subtitle").textContent = presetMeta.subtitle;

    if (be1.isInactive) {
      document.getElementById("employer-budget-pill").textContent = t.inactiveComparePill;
      document.getElementById("be1-wedge-tag").textContent = t.stackedPerksTag;
      document.getElementById("be1-net-cash").textContent = "~" + formatEUR(2050);
      document.getElementById("be1-net-sub").textContent = t.be1NetSubInactive;
      document.getElementById("be1-emp-onss").textContent = formatEUR(0);
      document.getElementById("be1-worker-onss").textContent = formatEUR(0);
      document.getElementById("be1-income-tax").textContent = formatEUR(0);
      document.getElementById("be1-vault").textContent = formatEUR(0);

      document.getElementById("be2-wedge-tag").textContent = t.workFirstTag;
      document.getElementById("be2-net-cash").textContent = `${formatEUR(0)} / ${formatEUR(1650)}`;
      document.getElementById("be2-net-sub").textContent = t.be2NetSubInactive;
      document.getElementById("be2-emp-onss").textContent = formatEUR(0);
      document.getElementById("be2-vault").textContent = `+${formatEUR(198)} ${t.valCivicSuffix}`;
      document.getElementById("be2-income-tax").textContent = formatEUR(0);
      document.getElementById("be2-delta").textContent = t.valEndsPassive;

      document.getElementById("be1-kept-pct").textContent = t.fundedByTaxpayers;
      document.getElementById("bar-be1-net").style.width = "100%";
      document.getElementById("bar-be1-tax").style.width = "0%";
      document.getElementById("bar-be1-onss").style.width = "0%";

      document.getElementById("be2-kept-pct").textContent = t.civicContributionReq;
      document.getElementById("bar-be2-net").style.width = "89.3%";
      document.getElementById("bar-be2-vault").style.width = "10.7%";
      document.getElementById("bar-be2-tax").style.width = "0%";

      document.getElementById("work-gap-readout").textContent = t.trapInactiveReadout;
      document.getElementById("work-gap-desc").textContent = t.trapInactiveDesc;
      document.getElementById("vault-25y-readout").textContent = t.vaultInactiveReadout;
      document.getElementById("vault-25y-desc").textContent = t.vaultInactiveDesc;
      return;
    }

    document.getElementById("employer-budget-pill").textContent =
      state.basis === "employer"
        ? `${t.employerSpendsPrefix} ${formatEUR(be1.employerCost)} ${t.perMo}`
        : `${t.nominalComparePrefix} ${formatEUR(gross)} ${t.nominalCompareSuffix}`.trim();

    document.getElementById("be1-wedge-tag").textContent = `${be1.wedgePct.toFixed(1)}% ${t.wedgeSuffix}`;
    document.getElementById("be1-net-cash").textContent = formatEUR(be1.netCash);
    document.getElementById("be1-net-sub").textContent = t.be1NetSubWorking;
    document.getElementById("be1-emp-onss").textContent = formatEUR(-be1.empOnss);
    document.getElementById("be1-worker-onss").textContent = formatEUR(-be1.workerOnss);
    document.getElementById("be1-income-tax").textContent = formatEUR(-be1.incomeTax);
    document.getElementById("be1-vault").textContent = t.valPaygState;

    document.getElementById("be2-wedge-tag").textContent = `${be2.taxPct.toFixed(1)}% ${t.taxSuffix}`;
    document.getElementById("be2-net-cash").textContent = formatEUR(be2.netCashMo);
    document.getElementById("be2-net-sub").textContent = t.be2NetSubWorking
      .replace("{vault}", formatEUR(be2.vaultMo))
      .replace("{total}", formatEUR(be2.totalWealthMo));
    document.getElementById("be2-emp-onss").textContent = t.valAbolished;
    document.getElementById("be2-vault").textContent = `+${formatEUR(be2.vaultMo)} ${t.valYoursSuffix}`;
    document.getElementById("be2-income-tax").textContent = formatEUR(-be2.taxMo);

    const cashDelta = be2.netCashMo - be1.netCash;
    document.getElementById("be2-delta").textContent =
      `${cashDelta >= 0 ? "+" : ""}${formatEUR(cashDelta)} ${t.cashPerMoSuffix}`;

    const be1NetPct = (be1.netCash / be1.employerCost) * 100;
    const be1TaxPct = (be1.incomeTax / be1.employerCost) * 100;
    const be1OnssPct = ((be1.empOnss + be1.workerOnss) / be1.employerCost) * 100;

    document.getElementById("be1-kept-pct").textContent = t.keptByWorker.replace("{pct}", be1NetPct.toFixed(1));
    document.getElementById("bar-be1-net").style.width = `${be1NetPct}%`;
    document.getElementById("bar-be1-tax").style.width = `${be1TaxPct}%`;
    document.getElementById("bar-be1-onss").style.width = `${be1OnssPct}%`;

    const be2NetPct = (be2.netCashMo / be2.grossMo) * 100;
    document.getElementById("be2-kept-pct").textContent = t.keptByWorker.replace("{pct}", be2.keptPct.toFixed(1));
    document.getElementById("bar-be2-net").style.width = `${be2NetPct}%`;
    document.getElementById("bar-be2-vault").style.width = "12%";
    document.getElementById("bar-be2-tax").style.width = `${be2.taxPct}%`;

    const be1Gap = Math.round(be1.netCash - 2050);
    const be2Gap = Math.round(be2.totalWealthMo - 1650);
    const be1GapStr = `${be1Gap >= 0 ? "+" : ""}${formatEUR(be1Gap)}`;
    const be2GapStr = `+${formatEUR(Math.max(0, be2Gap))}`;

    document.getElementById("work-gap-readout").textContent =
      `BE 1.0: ${be1GapStr}${t.perMo} → BE 2.0: ${be2GapStr}${t.perMo}`;
    document.getElementById("work-gap-desc").textContent =
      be1Gap <= 150
        ? t.trapExposedDesc
        : t.trapNormalDesc.replace("{be1Gap}", be1GapStr).replace("{be2Gap}", be2GapStr);

    document.getElementById("vault-25y-readout").textContent = formatEUR(be2.vault25y);
    document.getElementById("vault-25y-desc").textContent = t.vaultWorkingDesc.replace(
      "{vault}",
      formatEUR(be2.vaultMo)
    );
  }

  // --- Employer Hiring Cost & Dismissal Risk Renderer ---
  function renderEmployerSim() {
    const t = dict().ui;
    const es = state.empSim;
    const yrSuffix = state.lang === "fr" ? "/ an" : state.lang === "nl" ? "/ jr" : "/ yr";

    document.getElementById("emp-base-display").textContent = `${formatEUR(es.baseMo)} ${t.perMo}`;
    document.getElementById("emp-headcount-display").textContent = `${es.headcount} ${t.empStaffUnit}`;

    // 1. Annual Employer Burn (BE 1.0 vs BE 2.0)
    const base12 = es.baseMo * 12;
    const extra1392 = es.baseMo * 1.92; // 13th month + 0.92 double holiday pay
    const onssAndIns = es.baseMo * 13 * 0.255 + es.baseMo * 13.92 * 0.018;
    const bureauAndCheques = 720 + 1580 + 250 + 540; // Secrétariat social + meal/eco vouchers + med check
    const be1Annual = base12 + extra1392 + onssAndIns + bureauAndCheques;

    const be1WorkerCheck = calculateBelgium1(es.baseMo);
    const be1WorkerTotalYr = be1WorkerCheck.netCash * 13.1 + 1770; // incl. heavily taxed 13th/holiday + vouchers
    const be1EffPct = Math.min(99, (be1WorkerTotalYr / be1Annual) * 100);

    const be2Annual = base12;
    const be2WorkerCheck = calculateBelgium2(es.baseMo, "nominal");
    const be2EffPct = be2WorkerCheck.keptPct;

    document.getElementById("emp-be1-annual").textContent = `${formatEUR(be1Annual)} ${yrSuffix}`;
    document.getElementById("emp-be1-base12").textContent = formatEUR(base12);
    document.getElementById("emp-be1-13th").textContent = `+${formatEUR(extra1392)}`;
    document.getElementById("emp-be1-onss").textContent = `+${formatEUR(onssAndIns)}`;
    document.getElementById("emp-be1-bureau").textContent = `+${formatEUR(bureauAndCheques)}`;
    document.getElementById("emp-be1-eff").textContent = `${be1EffPct.toFixed(1)}%`;

    document.getElementById("emp-be2-annual").textContent = `${formatEUR(be2Annual)} ${yrSuffix}`;
    document.getElementById("emp-be2-base12").textContent = formatEUR(base12);
    document.getElementById("emp-be2-13th").textContent = formatEUR(0);
    document.getElementById("emp-be2-onss").textContent = t.valAbolished;
    document.getElementById("emp-be2-bureau").textContent = "€0 (X-Road)";
    document.getElementById("emp-be2-eff").textContent = `${be2EffPct.toFixed(1)}%`;

    // 2. Dismissal / Separation Cost (Statut Unique + Sick/CCT109/Protected vs Swiss-Danish Cap)
    const weeklyBe1Cost = be1Annual / 52;
    const noticeWeeksMap = {
      "0.33": 4,
      "1": 7,
      "3": 13,
      "5": 18,
      "10": 33,
      "15": 48
    };
    const wks = noticeWeeksMap[String(es.tenure)] || 18;
    let be1FireCost = wks * weeklyBe1Cost;
    if (es.tenure >= 10) be1FireCost += 3400; // mandatory outplacement

    if (es.scenario === "sick") {
      // 30d guaranteed sick pay + average 10 weeks CCT 109 unreasonable dismissal settlement + legal fees
      be1FireCost += es.baseMo * 1.25 + 10 * weeklyBe1Cost + 2500;
    } else if (es.scenario === "prot") {
      // Protected CPPT/CE candidate (even unelected): 2 to 4 yrs fixed + remaining mandate (~2-3 yrs)
      const protYears = es.tenure >= 10 ? 6.0 : es.tenure >= 5 ? 5.0 : 4.0;
      be1FireCost = be1Annual * protYears;
    }

    let be2FireCost = 0;
    let be2RuleText = "";
    if (es.tenure < 0.5) {
      be2FireCost = (es.baseMo * 7) / 30; // 7-day trial notice
      be2RuleText = t.empRuleTrial;
    } else if (es.tenure <= 1) {
      be2FireCost = es.baseMo * 1;
      be2RuleText = t.empRule1m;
    } else if (es.tenure <= 5) {
      be2FireCost = es.baseMo * 2;
      be2RuleText = t.empRule2m;
    } else {
      be2FireCost = es.baseMo * 3;
      be2RuleText = t.empRule3m;
    }

    document.getElementById("emp-fire-be1").textContent = formatEUR(be1FireCost);
    document.getElementById("emp-fire-be1-sub").textContent = t.empFireBe1Break.replace("{wks}", String(wks));
    document.getElementById("emp-fire-be2").textContent = formatEUR(be2FireCost);
    document.getElementById("emp-fire-be2-sub").textContent = t.empFireBe2Break.replace("{rule}", be2RuleText);

    // 3. 50-Staff Wall & Team Annual Savings
    const wallEl = document.getElementById("emp-wall-banner");
    if (es.headcount >= 50) {
      wallEl.className = "wall-alert-banner hit";
      wallEl.textContent = t.empWallHit;
    } else {
      wallEl.className = "wall-alert-banner safe";
      wallEl.textContent = t.empWallSafe;
    }

    const teamSaved = (be1Annual - be2Annual) * es.headcount;
    document.getElementById("emp-team-saved").textContent = `+${formatEUR(teamSaved)} ${yrSuffix}`;
  }

  // --- Daily Cost-of-Living & Freelancer X-Road Renderer ---
  function renderCostAndFreelanceLab() {
    const t = dict().ui;
    const cf = state.costFree;
    const yrSuffix = state.lang === "fr" ? "/ an" : state.lang === "nl" ? "/ jr" : "/ yr";

    // 1. Household Cost-of-Living Unlocker
    document.getElementById("val-col-grocery").textContent = `${formatEUR(cf.groceryMo)} ${t.perMo}`;

    const be1Groc = cf.groceryMo;
    const be2Groc = Math.round(cf.groceryMo * 0.82); // -18% from ending territorial markups + 21%->15% VAT

    const isSingle = cf.household === "single";
    const be1Tel = isSingle ? 78 : 108;
    const be2Tel = isSingle ? 25 : 36;

    const be1En = isSingle ? 155 : 225;
    const be2En = isSingle ? 82 : 118;

    const be1Car = isSingle ? 38 : 56;
    const be2Car = 0;

    let be1Creche = 0;
    let be2Creche = 0;
    if (cf.household === "creche1") {
      be1Creche = 740;
      be2Creche = 185; // 100% tax-deductible + €6k 0%-bracket child boost
    } else if (cf.household === "kids2") {
      be1Creche = 860;
      be2Creche = 160; // 2 kids = +€12k 0%-tax bracket + deductible childcare
    }

    document.getElementById("col-row-grocery").textContent = `${formatEUR(be1Groc)} → ${formatEUR(be2Groc)}`;
    document.getElementById("col-row-telecom").textContent = `${formatEUR(be1Tel)} → ${formatEUR(be2Tel)}`;
    document.getElementById("col-row-energy").textContent = `${formatEUR(be1En)} → ${formatEUR(be2En)}`;
    document.getElementById("col-row-car").textContent = `${formatEUR(be1Car)} → ${formatEUR(be2Car)}`;
    document.getElementById("col-row-creche").textContent = `${formatEUR(be1Creche)} → ${formatEUR(be2Creche)}`;

    const savedMo =
      (be1Groc - be2Groc) +
      (be1Tel - be2Tel) +
      (be1En - be2En) +
      (be1Car - be2Car) +
      (be1Creche - be2Creche);
    const savedYr = savedMo * 12;

    document.getElementById("col-out-mo").textContent = `+${formatEUR(savedMo)} ${t.perMo}`;
    document.getElementById("col-out-yr").textContent = `+${formatEUR(savedYr)} ${yrSuffix}`;

    const homeBanner = document.getElementById("col-home-banner");
    if (cf.buyHome) {
      homeBanner.className = "ep-status-pill good";
      homeBanner.textContent =
        state.lang === "fr"
          ? "+41 850 € ÉCONOMISÉS À L'ACHAT D'UN BIEN DE 350 k€ (FRAIS 0,5 %, 0 € NOTAIRE)"
          : state.lang === "nl"
          ? "+€41.850 DIRECT BESPAARD BIJ AANKOOP WONING €350k (0,5% AKTE, €0 NOTARIS)"
          : "+€41,850 SAVED UPFRONT ON €350k HOME PURCHASE (0.5% FEE, €0 NOTARY)";
    } else {
      homeBanner.className = "ep-status-pill warn";
      homeBanner.textContent =
        state.lang === "fr"
          ? "COCHEZ L'ACHAT IMMOBILIER POUR VOIR L'ÉCONOMIE SUR LES DROITS & NOTAIRE"
          : state.lang === "nl"
          ? "VINK WONINGAANKOOP AAN VOOR BESPARING OP REGISTRATIE & NOTARIS"
          : "CHECK HOME PURCHASE ABOVE TO INCLUDE NOTARY & REGISTRATION SAVINGS";
    }

    // 2. Freelancer / Indépendant Simulator
    document.getElementById("val-free-rev").textContent = `${formatEUR(cf.freeRev)} ${yrSuffix}`;
    document.getElementById("val-free-exp").textContent = `${cf.freeExpPct}%`;

    const netBeforeTax = cf.freeRev * (1 - cf.freeExpPct / 100);

    // BE 1.0: €3,600 accountant + ~20.5% INASTI social sec + progressive 25-50% + 7% commune (or SRL corp + dividend wedge ~44% total)
    const afterAcctBe1 = Math.max(0, netBeforeTax - 3600);
    const inasti = Math.min(20500, afterAcctBe1 * 0.205);
    const be1TaxBase = Math.max(0, afterAcctBe1 - inasti);
    // Above €80k freelancers typically use an SRL (~38% combined corp + VVPRbis/remuneration + accountant), below €80k IPP
    let be1Kept = 0;
    if (cf.freeRev >= 85000) {
      be1Kept = afterAcctBe1 * 0.615; // SRL after 20-25% ISOC, mandatory director salary ONSS/IPP, dividend withholding
    } else {
      let fed = Math.min(be1TaxBase, 15200) * 0.25;
      if (be1TaxBase > 15200) fed += Math.min(be1TaxBase - 15200, 11630) * 0.40;
      if (be1TaxBase > 26830) fed += Math.min(be1TaxBase - 26830, 19610) * 0.45;
      if (be1TaxBase > 46440) fed += (be1TaxBase - 46440) * 0.50;
      fed = Math.max(0, fed - 2642.5) * 1.07;
      be1Kept = Math.max(0, afterAcctBe1 - inasti - fed);
    }

    // BE 2.0: €0 accountant, 12% into YOUR B2-Vault (kept by you!), 0% <=18k, 15% 18k..85k, 22% >85k
    const b2Vault = netBeforeTax * 0.12;
    const b2Taxable = Math.max(0, netBeforeTax - b2Vault);
    let b2Tax = 0;
    if (b2Taxable > 18000) b2Tax += Math.min(b2Taxable - 18000, 67000) * 0.15;
    if (b2Taxable > 85000) b2Tax += (b2Taxable - 85000) * 0.22;
    const be2TotalWealth = netBeforeTax - b2Tax; // includes net cash + your personal 12% B2-Vault!

    const freeGain = be2TotalWealth - be1Kept;
    document.getElementById("free-out-be1").textContent = `${formatEUR(be1Kept)} ${yrSuffix}`;
    document.getElementById("free-out-be2").textContent = `${formatEUR(be2TotalWealth)} ${yrSuffix}`;
    document.getElementById("free-out-gain").textContent = `+${formatEUR(freeGain)} ${yrSuffix}`;
  }

  // --- 11.82M National Demography, Fiscal Dependency & Politician Caste Plots ---
  function computeDemographyModel() {
    const d = window.B2_DEMOGRAPHY;
    const a = state.demo.adminPct / 100;
    const b = state.demo.activePct / 100;
    const v = state.demo.vaultPct / 100;

    const subPriv = Math.round(950 - 430 * a);
    const civilAdmin = Math.round(1040 - 410 * a);
    const disabledPerm = 185;
    const sickLong = Math.round(340 - 255 * b);
    const unempInactive = Math.round(915 - 575 * b);
    const retirees = 2620;
    const youthStudents = 2580;

    const totalFreed = (950 - subPriv) + (1040 - civilAdmin) + (340 - sickLong) + (915 - unempInactive);
    const addFreelance = Math.round(totalFreed * (240 / 1670));
    const addPrivEmp = totalFreed - addFreelance;

    const privEmp = 2310 + addPrivEmp;
    const freelance = 880 + addFreelance;

    const simMap = {
      priv_emp: privEmp,
      freelance,
      sub_priv: subPriv,
      civil_admin: civilAdmin,
      disabled_perm: disabledPerm,
      sick_long: sickLong,
      unemp_inactive: unempInactive,
      retirees,
      youth_students: youthStudents
    };

    const producersK = privEmp + freelance;
    const taxFundedRetireesK = Math.round(retirees * (1 - 0.60 * v));
    const stateAdultsK =
      subPriv + civilAdmin + disabledPerm + sickLong + Math.round(unempInactive * 0.61) + taxFundedRetireesK;
    const wagonAdults = stateAdultsK / producersK;
    const wagonTotal = (d.totalPopK - producersK) / producersK;

    // Map wagon ratio (1.785 -> 0.55) to implied labor tax wedge (52.6% -> 21.3%)
    const norm = Math.max(0, Math.min(1, (1.785 - wagonAdults) / (1.785 - 0.55)));
    const impliedWedge = 52.6 - norm * (52.6 - 21.3);

    const politiciansCount = Math.round(d.politicians.be1Total - (d.politicians.be1Total - d.politicians.be2Total) * a);
    const politiciansCostM = Math.round(d.politicians.be1CostM - (d.politicians.be1CostM - d.politicians.be2CostM) * a);

    return {
      simMap,
      producersK,
      stateAdultsK,
      taxFundedRetireesK,
      wagonAdults,
      wagonTotal,
      impliedWedge,
      politiciansCount,
      politiciansCostM,
      a
    };
  }

  function buildHundredWaffleTiles(cohorts, valAccessor, lang) {
    const total = window.B2_DEMOGRAPHY.totalPopK;
    const raw = cohorts.map((c) => {
      const exact = (valAccessor(c) / total) * 100;
      return { id: c.id, color: c.color, floor: Math.floor(exact), rem: exact - Math.floor(exact) };
    });
    const used = raw.reduce((acc, x) => acc + x.floor, 0);
    raw
      .slice()
      .sort((x, y) => y.rem - x.rem)
      .slice(0, 100 - used)
      .forEach((w) => {
        raw.find((r) => r.id === w.id).floor += 1;
      });
    const out = [];
    raw.forEach((r) => {
      const cMeta = cohorts.find((c) => c.id === r.id);
      for (let i = 0; i < r.floor; i += 1) {
        out.push({ id: r.id, color: r.color, label: cMeta[lang].short });
      }
    });
    return out;
  }

  function renderDemographyPlots() {
    const d = window.B2_DEMOGRAPHY;
    if (!d) return;
    const m = computeDemographyModel();
    const lang = state.lang;

    // 1. Update slider labels
    document.getElementById("val-demo-admin").textContent = `${state.demo.adminPct}%`;
    document.getElementById("val-demo-active").textContent = `${state.demo.activePct}%`;
    document.getElementById("val-demo-vault").textContent = `${state.demo.vaultPct}%`;
    const drawerTitle = document.getElementById("demo-sliders-drawer-title");
    if (drawerTitle) {
      drawerTitle.textContent =
        lang === "fr"
          ? "Optionnel : Ajuster les Curseurs de Transition (%)"
          : lang === "nl"
          ? "Optioneel: Pas Overgangsschuivers Aan (%)"
          : "Optional: Adjust Custom Transition Sliders (%)";
    }

    const fmtM = (kVal) => {
      const mVal = (kVal / 1000).toFixed(2);
      return lang === "fr" ? `${mVal.replace(".", ",")} M` : lang === "nl" ? `${mVal.replace(".", ",")} mln` : `${mVal}M`;
    };
    const fmtK = (kVal) => (lang === "fr" ? kVal.toLocaleString("fr-FR") : kVal.toLocaleString("en-US"));

    // 2. Side-by-Side BE 1.0 -> BE 2.0 KPI Readouts (Zero Clicks Required)
    const be1ProdPct = ((3190 / d.totalPopK) * 100).toFixed(0);
    const simProdPct = ((m.producersK / d.totalPopK) * 100).toFixed(1);
    document.getElementById("demo-kpi-priv").textContent = `${fmtM(3190)} (${be1ProdPct}%) → ${fmtM(m.producersK)} (${simProdPct}%)`;

    document.getElementById("demo-kpi-state").textContent = `${fmtM(5693)} → ${fmtM(m.stateAdultsK)}`;
    document.getElementById("demo-kpi-wagon").textContent = `1.78 → ${m.wagonAdults.toFixed(2)}`;
    document.getElementById("demo-kpi-pol").textContent = `${fmtK(34500)} → ${fmtK(m.politiciansCount)}`;

    // 3. Plot A — Dual Side-by-Side 100-Citizen Waffles (Left = BE 1.0, Right = BE 2.0)
    const tag1 = document.getElementById("waffle-tag-be1");
    const tag2 = document.getElementById("waffle-tag-be2");
    if (tag1 && tag2) {
      tag1.textContent =
        lang === "fr" ? "Belgique 1.0 (27 % Privé)" : lang === "nl" ? "België 1.0 (27% Privé)" : "Belgium 1.0 (27% Private)";
      tag2.textContent =
        lang === "fr"
          ? `Belgique 2.0 (${Math.round(Number(simProdPct))} % Privé)`
          : lang === "nl"
          ? `België 2.0 (${Math.round(Number(simProdPct))}% Privé)`
          : `Belgium 2.0 (${Math.round(Number(simProdPct))}% Private)`;
    }

    const tilesBe1 = buildHundredWaffleTiles(d.cohorts, (c) => c.be1K, lang);
    const tilesBe2 = buildHundredWaffleTiles(d.cohorts, (c) => m.simMap[c.id], lang);

    const renderGridInto = (elId, tilesArr) => {
      const gEl = document.getElementById(elId);
      if (!gEl) return;
      gEl.innerHTML = tilesArr
        .map((tile, idx) => {
          const sel = tile.id === state.demo.selectedCohort ? "selected-cohort" : "";
          return `<button type="button" class="waffle-cell ${sel}" data-cohort="${tile.id}" style="background:${tile.color};" aria-label="#${idx + 1}: ${tile.label}"></button>`;
        })
        .join("");
      gEl.querySelectorAll(".waffle-cell").forEach((cell) => {
        cell.addEventListener("click", () => {
          state.demo.selectedCohort = cell.dataset.cohort;
          renderDemographyPlots();
        });
      });
    };

    renderGridInto("demo-waffle-be1", tilesBe1);
    renderGridInto("demo-waffle-be2", tilesBe2);

    const legEl = document.getElementById("demo-waffle-legend");
    legEl.innerHTML = d.cohorts
      .map((c) => {
        const p1 = ((c.be1K / d.totalPopK) * 100).toFixed(1);
        const p2 = ((m.simMap[c.id] / d.totalPopK) * 100).toFixed(1);
        const active = c.id === state.demo.selectedCohort ? "active" : "";
        const pctLabel = p1 === p2 ? `${p1}%` : `${p1}% → ${p2}%`;
        return `
          <button type="button" class="waffle-leg-btn ${active}" data-cohort="${c.id}">
            <span class="waffle-leg-left">
              <span class="waffle-swatch" style="background:${c.color};"></span>
              <span>${c[lang].short}</span>
            </span>
            <span class="mono" style="font-size:0.78rem;">${pctLabel}</span>
          </button>
        `;
      })
      .join("");

    legEl.querySelectorAll(".waffle-leg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.demo.selectedCohort = btn.dataset.cohort;
        renderDemographyPlots();
      });
    });

    // Cohort Inspector Box (shows BE 1.0 & BE 2.0 simultaneously)
    const selObj = d.cohorts.find((c) => c.id === state.demo.selectedCohort) || d.cohorts[0];
    const selLoc = selObj[lang];
    const be1Persons = selObj.be1K * 1000;
    const be2Persons = m.simMap[selObj.id] * 1000;
    document.getElementById("demo-cohort-inspector").innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:baseline;gap:0.5rem;flex-wrap:wrap;">
        <strong style="font-size:0.9rem;">${selLoc.label}</strong>
        <span class="mono" style="font-size:0.82rem;font-weight:700;color:var(--ink-primary);">
          ${fmtK(be1Persons)} → ${fmtK(be2Persons)}
        </span>
      </div>
      <p style="font-size:0.82rem;color:var(--ink-secondary);margin-top:0.35rem;">
        <strong style="color:var(--accent-crimson);">BE 1.0 :</strong> ${selLoc.noteBe1}<br/>
        <strong style="color:var(--accent-emerald);">BE 2.0 :</strong> ${selLoc.noteBe2}
      </p>
    `;

    // 4. Plot B — Paired Horizontal 9-Cohort Distribution SVG (Top Muted Bar = BE 1.0, Bottom Vivid Bar = BE 2.0)
    const maxBarK = 4000;
    const x0 = 195;
    const barMaxW = 320;
    const rowH = 42;
    let barsSvg = `
      <line x1="${x0}" y1="22" x2="${x0}" y2="402" stroke="#94a3b8" stroke-width="1.2" />
    `;
    [0, 1000, 2000, 3000, 4000].forEach((tick) => {
      const tx = x0 + (tick / maxBarK) * barMaxW;
      barsSvg += `
        <line x1="${tx}" y1="22" x2="${tx}" y2="402" stroke="#cbd5e1" stroke-dasharray="3 3" stroke-width="1" />
        <text x="${tx}" y="15" text-anchor="middle" font-size="11" font-family="Azeret Mono, monospace" fill="#475569">${tick === 0 ? "0" : tick / 1000 + "M"}</text>
      `;
    });

    d.cohorts.forEach((c, idx) => {
      const y = 28 + idx * rowH;
      const be1W = (c.be1K / maxBarK) * barMaxW;
      const simK = m.simMap[c.id];
      const simW = (simK / maxBarK) * barMaxW;
      const labelTxt = c.be1K === simK ? `${fmtK(simK)}k` : `${fmtK(c.be1K)}k → ${fmtK(simK)}k`;
      const labelX = x0 + Math.max(be1W, simW) + 8;

      barsSvg += `
        <text x="${x0 - 8}" y="${y + 17}" text-anchor="end" font-size="12" font-weight="600" fill="#141821">${c[lang].short}</text>
        <rect x="${x0}" y="${y + 3}" width="${be1W}" height="9" rx="2" fill="#94a3b8" opacity="0.65" />
        <rect x="${x0}" y="${y + 14}" width="${simW}" height="11" rx="2" fill="${c.color}" />
        <text x="${labelX}" y="${y + 18}" font-size="11" font-family="Azeret Mono, monospace" font-weight="700" fill="#141821">${labelTxt}</text>
      `;
    });
    document.getElementById("demo-bars-svg").innerHTML = barsSvg;

    // 5. Plot C — Side-by-Side Dual Fiscal Wagon SVG (Left = BE 1.0 52.6% Wedge vs. Right = BE 2.0 21.3% Wedge)
    const carriedBe2 = Math.max(1, Math.round(m.wagonAdults * 10));
    const be1Title = lang === "fr" ? "BELGIQUE 1.0 (AUJOURD'HUI)" : lang === "nl" ? "BELGIË 1.0 (VANDAAG)" : "BELGIUM 1.0 (TODAY)";
    const be2Title = lang === "fr" ? "BELGIQUE 2.0 (RÉINVENTÉE)" : lang === "nl" ? "BELGIË 2.0 (HERSTELD)" : "BELGIUM 2.0 (REINVENTED)";
    const tenWorkersWord = lang === "fr" ? "10 travailleurs privés portent :" : lang === "nl" ? "10 privé-werkenden dragen:" : "10 private workers carry:";
    const adultsBe1Word = lang === "fr" ? "18 adultes financés par l'impôt" : lang === "nl" ? "18 belasting-volwassenen" : "18 tax-funded adults";
    const adultsBe2Word =
      lang === "fr"
        ? `${carriedBe2} adultes financés par l'impôt`
        : lang === "nl"
        ? `${carriedBe2} belasting-volwassenen`
        : `${carriedBe2} tax-funded adults`;

    let leftProd = "";
    let rightProd = "";
    for (let i = 0; i < 10; i += 1) {
      leftProd += `<circle cx="${32 + i * 25}" cy="76" r="8.5" fill="#24b47e" />`;
      rightProd += `<circle cx="${352 + i * 25}" cy="76" r="8.5" fill="#24b47e" />`;
    }
    let leftLoad = "";
    for (let i = 0; i < 18; i += 1) {
      const r = Math.floor(i / 10);
      const col = i % 10;
      leftLoad += `<rect x="${24 + col * 25}" y="${122 + r * 22}" width="17" height="15" rx="3" fill="#ef4444" />`;
    }
    let rightLoad = "";
    for (let i = 0; i < carriedBe2; i += 1) {
      const r = Math.floor(i / 10);
      const col = i % 10;
      rightLoad += `<rect x="${344 + col * 25}" y="${122 + r * 22}" width="17" height="15" rx="3" fill="#38bdf8" />`;
    }

    document.getElementById("demo-wagon-svg").innerHTML = `
      <!-- Left Box: Belgium 1.0 -->
      <rect x="12" y="10" width="296" height="228" rx="10" fill="#1c1519" stroke="#7f1d1d" stroke-width="1.4" />
      <text x="24" y="34" font-size="12" font-family="Azeret Mono, monospace" font-weight="700" fill="#fca5a5">${be1Title}</text>
      <text x="24" y="56" font-size="11.5" fill="#cbd5e1">${tenWorkersWord}</text>
      ${leftProd}
      <text x="24" y="110" font-size="12" font-weight="700" fill="#fca5a5">${adultsBe1Word}</text>
      ${leftLoad}
      <text x="24" y="198" font-size="24" font-family="Azeret Mono, monospace" font-weight="800" fill="#ff8a93">52.6% Tax</text>
      <text x="24" y="220" font-size="11.5" font-family="Azeret Mono, monospace" fill="#fca5a5">Ratio 1 : 1.78 (#1 OECD)</text>

      <!-- Right Box: Belgium 2.0 -->
      <rect x="332" y="10" width="296" height="228" rx="10" fill="#12211d" stroke="#0f766e" stroke-width="1.4" />
      <text x="344" y="34" font-size="12" font-family="Azeret Mono, monospace" font-weight="700" fill="#6ee7b7">${be2Title}</text>
      <text x="344" y="56" font-size="11.5" fill="#cbd5e1">${tenWorkersWord}</text>
      ${rightProd}
      <text x="344" y="110" font-size="12" font-weight="700" fill="#7dd3fc">${adultsBe2Word}</text>
      ${rightLoad}
      <text x="344" y="198" font-size="24" font-family="Azeret Mono, monospace" font-weight="800" fill="#6ee7b7">${m.impliedWedge.toFixed(1)}% (12% Vault)</text>
      <text x="344" y="220" font-size="11.5" font-family="Azeret Mono, monospace" fill="#6ee7b7">Ratio 1 : ${m.wagonAdults.toFixed(2)} (3.2× lighter)</text>
    `;

    // 6. Plot D — Zoom-In Political Caste SVG (Red = BE 1.0 34,500 vs. Green = BE 2.0 2,210)
    const maxPol = 17500;
    const px0 = 236;
    const pMaxW = 268;
    let polSvg = `
      <text x="${px0}" y="12" font-size="11" fill="#fca5a5" font-weight="700">■ BE 1.0 (34 500)</text>
      <text x="${px0 + 132}" y="12" font-size="11" fill="#6ee7b7" font-weight="700">■ BE 2.0 (2 210)</text>
      <line x1="${px0}" y1="20" x2="${px0}" y2="244" stroke="#475569" stroke-width="1.2" />
    `;

    d.politicians.rows.forEach((row, idx) => {
      const py = 26 + idx * 44;
      const w1 = Math.max(4, (row.be1 / maxPol) * pMaxW);
      const w2 = row.be2 === 0 ? 0 : Math.max(4, (row.be2 / maxPol) * pMaxW);

      polSvg += `
        <text x="${px0 - 8}" y="${py + 15}" text-anchor="end" font-size="11.5" font-weight="600" fill="#e2e8f0">${row[lang].label}</text>
        <rect x="${px0}" y="${py + 2}" width="${w1}" height="10" rx="2" fill="#ef4444" opacity="0.88" />
        ${
          w2 > 0
            ? `<rect x="${px0}" y="${py + 15}" width="${w2}" height="10" rx="2" fill="#24b47e" />`
            : `<circle cx="${px0 + 4}" cy="${py + 20}" r="3" fill="#24b47e" />`
        }
        <text x="${px0 + Math.max(w1, w2) + 8}" y="${py + 19}" font-size="11.3" font-family="Azeret Mono, monospace" font-weight="700" fill="#f8fafc">
          ${fmtK(row.be1)} → ${fmtK(row.be2)}
        </text>
      `;
    });
    document.getElementById("demo-pol-svg").innerHTML = polSvg;
  }

  // --- Map & Canton Dossier Renderer ---
  function renderMap() {
    const isBe2 = state.mapMode === "be2";

    // Color polygons based on Belgium 1.0 (fractured linguistic/cartel stress) vs Belgium 2.0 (harmonized high-trust cantons)
    const be1Colors = {
      ANT: "#991b1b",
      BRU: "#b4232a",
      HAI: "#7f1d1d",
      LIE: "#881337",
      WVL: "#3b4252",
      OVL: "#434c5e",
      LIM: "#3b4252",
      VBR: "#4c566a",
      WBR: "#4c566a",
      NAM: "#3b4252",
      LUX: "#2e3440"
    };

    const be2Colors = {
      ANT: "#0f766e",
      BRU: "#0d9488",
      WVL: "#1e4b85",
      OVL: "#1d5d7a",
      LIM: "#1e566e",
      VBR: "#1b6b63",
      WBR: "#1d5d7a",
      HAI: "#166553",
      NAM: "#1e4b85",
      LIE: "#156a5b",
      LUX: "#1d4f6e"
    };

    document.querySelectorAll(".canton-poly").forEach((poly) => {
      const code = poly.dataset.region;
      poly.setAttribute("fill", isBe2 ? be2Colors[code] : be1Colors[code]);
      poly.classList.toggle("selected", code === state.selectedRegion);
    });

    document.getElementById("be2-corridors").style.opacity = isBe2 ? "0.78" : "0.14";
    document.getElementById("be2-border-gates").style.opacity = isBe2 ? "1" : "0.15";
    document.getElementById("antwerp-pulse").setAttribute("stroke", isBe2 ? "#24b47e" : "#ef4444");
    document.getElementById("brussels-pulse").setAttribute("stroke", isBe2 ? "#24b47e" : "#ef4444");

    const regData = window.B2_DATA.mapRegions[state.selectedRegion];
    const loc = regData[state.lang];
    document.getElementById("map-region-name").textContent = loc.name;
    document.getElementById("map-region-code").textContent = regData.code;
    document.getElementById("map-be1-tag").textContent = loc.be1Tag;
    document.getElementById("map-be1-desc").textContent = loc.be1Desc;
    document.getElementById("map-be2-tag").textContent = loc.be2Tag;
    document.getElementById("map-be2-desc").textContent = loc.be2Desc;
  }

  // --- Simultaneous 2-Lane Port of Antwerp Container Scanner Canvas (BE 1.0 Top vs BE 2.0 Bottom) ---
  const containers = [];
  let spawnTimer = 0;

  function spawnDualContainers() {
    const isContraband = Math.random() < 0.34;
    const palette = ["#2563eb", "#0891b2", "#475569", "#ca8a04", "#334155"];
    const baseColor = palette[Math.floor(Math.random() * palette.length)];
    const num = Math.floor(1000 + Math.random() * 9000);
    // Top lane = BE 1.0 (8% manual scan), Bottom lane = BE 2.0 (100% AI X-Ray)
    containers.push({
      lane: "be1",
      x: -88,
      y: 38,
      w: 72,
      h: 34,
      color: baseColor,
      isContraband,
      scanned: false,
      flagged: false,
      seized: false,
      passed: false,
      id: "BE1-" + num
    });
    containers.push({
      lane: "be2",
      x: -88,
      y: 128,
      w: 72,
      h: 34,
      color: baseColor,
      isContraband,
      scanned: false,
      flagged: false,
      seized: false,
      passed: false,
      id: "BE2-" + num
    });
  }

  function updateScannerStatsDOM() {
    const s = state.scannerStats;
    document.getElementById("scan-count").textContent = String(s.scanned);
    document.getElementById("scan-seized").textContent = `${s.seizedTonnes} t (BE 2.0)`;
    document.getElementById("scan-slipped").textContent = `${s.slippedTonnes} t (BE 1.0)`;
    document.getElementById("scan-assets").textContent = `€${s.assetsMillions}M`;
  }

  function initPortScannerCanvas() {
    const canvas = document.getElementById("port-scanner-canvas");
    const ctx = canvas.getContext("2d");

    function tick() {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      ctx.fillStyle = "#0b1119";
      ctx.fillRect(0, 0, W, H);

      // Divider between Top BE 1.0 Lane and Bottom BE 2.0 Lane
      ctx.strokeStyle = "#243244";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, 96);
      ctx.lineTo(W, 96);
      ctx.stroke();

      // Lane headers
      ctx.font = "700 10.5px 'Azeret Mono', monospace";
      ctx.fillStyle = "#fca5a5";
      ctx.fillText(
        state.lang === "fr"
          ? "VOIE HAUT — BELGIQUE 1.0 (8 % SCANNÉS · QUAI HUMAIN INFILTRÉ)"
          : state.lang === "nl"
          ? "BOVEN — BELGIË 1.0 (8% SCAN · MENSELIJKE KAAI)"
          : "TOP LANE — BELGIUM 1.0 (~8% MANUAL SCAN · COCAINE SLIPS IN)",
        12,
        18
      );
      ctx.fillStyle = "#6ee7b7";
      ctx.fillText(
        state.lang === "fr"
          ? "VOIE BAS — BELGIQUE 2.0 (100 % RAYONS X IA + ROBOTS AGV)"
          : state.lang === "nl"
          ? "ONDER — BELGIË 2.0 (100% AI X-RAY + AGV-ROBOTS)"
          : "BOTTOM LANE — BELGIUM 2.0 (100% AI X-RAY + UNMANNED AGV)",
        12,
        114
      );

      const gateX = 248;
      const gateW = 68;

      // Top Gate (BE 1.0 Weak Red)
      ctx.fillStyle = "rgba(180, 35, 42, 0.12)";
      ctx.fillRect(gateX, 26, gateW, 58);
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 1.8;
      ctx.strokeRect(gateX, 26, gateW, 58);

      // Bottom Gate (BE 2.0 100% AI Emerald)
      ctx.fillStyle = "rgba(36, 180, 126, 0.18)";
      ctx.fillRect(gateX, 120, gateW, 52);
      ctx.strokeStyle = "#24b47e";
      ctx.strokeRect(gateX, 120, gateW, 52);

      // Bottom-Right 41-bis Seizure Bay
      ctx.fillStyle = "#13221d";
      ctx.strokeStyle = "#1d5e46";
      ctx.lineWidth = 1.5;
      ctx.fillRect(425, 182, 162, 34);
      ctx.strokeRect(425, 182, 162, 34);
      ctx.fillStyle = "#6ee7b7";
      ctx.font = "700 9.5px 'Azeret Mono', monospace";
      ctx.fillText(
        state.lang === "fr"
          ? "SAISIE 41-BIS (BE 2.0)"
          : state.lang === "nl"
          ? "BESLAG 41-BIS (BE 2.0)"
          : "41-BIS SEIZED (BE 2.0)",
        435,
        203
      );

      spawnTimer++;
      if (spawnTimer >= 78) {
        spawnTimer = 0;
        spawnDualContainers();
      }

      for (let i = containers.length - 1; i >= 0; i--) {
        const c = containers[i];
        const isAuto = c.lane === "be2";

        if (c.seized) {
          c.x += (470 - c.x) * 0.12;
          c.y += (185 - c.y) * 0.15;
          c.w *= 0.985;
          c.h *= 0.985;
          if (Math.abs(c.y - 185) < 2) {
            containers.splice(i, 1);
            continue;
          }
        } else {
          c.x += 1.85;
        }

        if (!c.scanned && !c.passed && c.x + c.w * 0.5 >= gateX + gateW * 0.5) {
          if (isAuto || Math.random() < 0.08) {
            c.scanned = true;
            if (isAuto) state.scannerStats.scanned++;
            if (c.isContraband) {
              c.flagged = true;
              c.seized = true;
              state.scannerStats.seizedTonnes += 2;
              state.scannerStats.assetsMillions += 8;
            }
            updateScannerStatsDOM();
          } else {
            c.passed = true;
          }
        }

        if (!c.seized && c.x > W) {
          if (c.isContraband && !isAuto) {
            state.scannerStats.slippedTonnes += 2;
            updateScannerStatsDOM();
          }
          containers.splice(i, 1);
          continue;
        }

        const inGate = c.x + c.w > gateX && c.x < gateX + gateW;
        ctx.fillStyle = c.flagged ? "#0d9488" : c.color;
        ctx.fillRect(c.x, c.y, c.w, c.h);
        ctx.strokeStyle = c.flagged ? "#6ee7b7" : "#94a3b8";
        ctx.lineWidth = 1.2;
        ctx.strokeRect(c.x, c.y, c.w, c.h);

        if ((inGate && (isAuto || c.scanned)) || c.flagged) {
          if (c.isContraband) {
            ctx.fillStyle = "#fde047";
            ctx.fillRect(c.x + 12, c.y + 8, 20, 12);
            ctx.fillStyle = "#6ee7b7";
            ctx.font = "700 8.5px 'Azeret Mono', monospace";
            ctx.fillText("INTERCEPT", c.x + 6, c.y + 10);
          }
        } else if (!isAuto && c.isContraband && c.x > gateX + gateW + 10) {
          ctx.strokeStyle = "#ef4444";
          ctx.lineWidth = 2.2;
          ctx.strokeRect(c.x - 1, c.y - 1, c.w + 2, c.h + 2);
          ctx.fillStyle = "#fca5a5";
          ctx.font = "700 8.5px 'Azeret Mono', monospace";
          ctx.fillText("COCAINE SLIPPED!", c.x - 2, c.y - 4);
        }

        ctx.fillStyle = "#f8fafc";
        ctx.font = "600 8.5px 'Azeret Mono', monospace";
        ctx.fillText(c.id, c.x + 6, c.y + c.h - 5);
      }

      requestAnimationFrame(tick);
    }

    spawnDualContainers();
    requestAnimationFrame(tick);
  }

  // --- 5-Year Mandate Turnaround Game ---
  function renderGame() {
    const t = dict().ui;
    const g = state.game;
    const rounds = window.B2_DATA.gameRounds;

    // Update 4 Gauges
    document.getElementById("g-val-pay").textContent = formatEUR(g.netPay);
    const payPct = Math.min(100, Math.max(10, ((g.netPay - 2000) / 3600) * 100));
    const payBar = document.getElementById("g-bar-pay");
    payBar.style.width = `${payPct}%`;
    payBar.style.backgroundColor = g.netPay >= 4500 ? "#24b47e" : g.netPay >= 3300 ? "#e09f1f" : "#b4232a";

    const safeClamped = Math.min(100, Math.max(0, g.safety));
    document.getElementById("g-val-safety").textContent = `${safeClamped} / 100`;
    const safeBar = document.getElementById("g-bar-safety");
    safeBar.style.width = `${safeClamped}%`;
    safeBar.style.backgroundColor = safeClamped >= 70 ? "#24b47e" : safeClamped >= 50 ? "#e09f1f" : "#b4232a";

    const budSign = g.budget >= 0 ? "+" : "";
    document.getElementById("g-val-budget").textContent = `${budSign}${g.budget.toFixed(1)}% ${t.gdpUnit}`;
    const budPct = Math.min(100, Math.max(8, ((g.budget + 8) / 10) * 100));
    const budBar = document.getElementById("g-bar-budget");
    budBar.style.width = `${budPct}%`;
    budBar.style.backgroundColor = g.budget >= 0 ? "#24b47e" : g.budget >= -2 ? "#e09f1f" : "#b4232a";

    const trustClamped = Math.min(100, Math.max(0, g.trust));
    document.getElementById("g-val-trust").textContent = `${trustClamped} / 100`;
    const trustBar = document.getElementById("g-bar-trust");
    trustBar.style.width = `${trustClamped}%`;
    trustBar.style.backgroundColor = trustClamped >= 70 ? "#24b47e" : trustClamped >= 50 ? "#e09f1f" : "#b4232a";

    const stage = document.getElementById("game-stage-container");

    const toastHTML = g.lastOutcome
      ? `<div class="outcome-toast ${g.lastPositive ? "" : "negative"}">
           <span>${g.lastOutcome}</span>
         </div>`
      : "";

    if (g.roundIndex >= rounds.length) {
      let rankTitle = "";
      let rankBody = "";
      if (g.safety >= 80 && g.budget >= 0 && g.netPay >= 4800) {
        rankTitle =
          state.lang === "fr"
            ? "Score S — Renaissance Souveraine Belgique 2.0 !"
            : state.lang === "nl"
            ? "Score S — Soevereine Renaissance België 2.0!"
            : "Grade S — Belgium 2.0 Sovereign Renaissance!";
        rankBody =
          state.lang === "fr"
            ? "Vous avez éradiqué les cartels d'Anvers, supprimé les 6 gouvernements, équilibré le budget et doublé la richesse nette des ingénieurs."
            : state.lang === "nl"
            ? "U hebt de Antwerpse kartels gebroken, de 6 regeringen vervangen, de begroting in overschot gebracht en het nettoloon verdubbeld."
            : "You crushed the Antwerp narco-cartels, replaced 6 governments with a clean Council of 7, balanced the budget, and nearly doubled engineer take-home wealth.";
      } else if (g.budget >= -2.5 && g.safety >= 55) {
        rankTitle =
          state.lang === "fr"
            ? "Score B — Compromis Partiel (Réformes Inachevées)"
            : state.lang === "nl"
            ? "Score B — Halfslachtig Compromis (Onvoltooide Hervorming)"
            : "Grade B — Partial Turnaround (Unfinished Reforms)";
        rankBody =
          state.lang === "fr"
            ? "Quelques améliorations visibles, mais des compromis à la belge freinent encore le potentiel salarial et budgétaire."
            : state.lang === "nl"
            ? "Enkele verbeteringen, maar typisch Belgische compromissen houden de belastingdruk en bureaucratie nog te hoog."
            : "Noticeable improvements, though Belgian compromises left structural tax wedges or cartel loopholes partially open.";
      } else {
        rankTitle =
          state.lang === "fr"
            ? "Score F — Spirale Belgique 1.0 & Tutelle du FMI"
            : state.lang === "nl"
            ? "Score F — België 1.0-Spiraal & IMF-Curatele"
            : "Grade F — Belgium 1.0 Spiral & IMF Bailout";
        rankBody =
          state.lang === "fr"
            ? "Les ingénieurs ont émigré, la dette dépasse 130 % du PIB et les cartels contrôlent les quais."
            : state.lang === "nl"
            ? "Ingenieurs zijn geëmigreerd, de schuld explodeert voorbij 130% BBP en kartels heersen over de kaaien."
            : "Engineers emigrated to Switzerland, public debt crossed 130% of GDP, and narco-cartels dominate the streets.";
      }

      stage.innerHTML = `
        ${toastHTML}
        <div class="game-round-meta">
          <h3>${t.gameCompleteTitle}</h3>
          <span class="round-badge">${rankTitle}</span>
        </div>
        <p style="color:var(--ink-on-dark-secondary);font-size:0.95rem;">${rankBody}</p>
      `;
      return;
    }

    const r = rounds[g.roundIndex][state.lang];
    const badgeStr = t.gameRoundLabel
      .replace("{current}", String(g.roundIndex + 1))
      .replace("{total}", String(rounds.length));

    stage.innerHTML = `
      ${toastHTML}
      <div class="game-round-meta">
        <h3 style="font-size:1.18rem;color:var(--ink-on-dark);">${r.title}</h3>
        <span class="round-badge">${badgeStr}</span>
      </div>
      <p style="font-size:0.92rem;color:var(--ink-on-dark-secondary);">${r.prompt}</p>
      <div class="choices-grid">
        ${r.choices
          .map(
            (c, idx) => `
          <button type="button" class="choice-btn" data-choice-idx="${idx}">
            <span class="choice-tag">${c.tag}</span>
            <span class="choice-label">${c.label}</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;

    stage.querySelectorAll(".choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.choiceIdx);
        const picked = rounds[g.roundIndex][state.lang].choices[idx];
        g.netPay += picked.delta.netPay;
        g.safety = Math.min(100, Math.max(0, g.safety + picked.delta.safety));
        g.budget = Number((g.budget + picked.delta.budget).toFixed(1));
        g.trust = Math.min(100, Math.max(0, g.trust + picked.delta.trust));
        g.lastOutcome = picked.outcome;
        g.lastPositive = picked.delta.trust >= 0 && picked.delta.safety >= 0;
        g.roundIndex++;
        renderGame();
      });
    });
  }

  // --- Energy Grid & AI Compute Lab Renderer ---
  function renderEnergyLab() {
    const t = dict().ui;
    const e = state.energy;
    const peakDemand = 14.0; // 13.5 GW winter/industrial peak + 0.5 GW sovereign AI cluster

    document.getElementById("val-e-nuc").textContent = `${e.nuc.toFixed(1)} GW`;
    document.getElementById("val-e-smr").textContent = `${e.smr.toFixed(1)} GW`;
    document.getElementById("val-e-hydro").textContent = `${e.hydro.toFixed(1)} GW`;
    document.getElementById("val-e-gas").textContent = `${e.gas.toFixed(1)} GW`;

    const domGW = e.nuc + e.smr + e.hydro + e.gas;
    const importGW = Math.max(0, peakDemand - domGW);
    const totalServed = Math.max(peakDemand, domGW);

    const denom = Math.max(1, domGW);
    document.getElementById("bar-e-nuc").style.width = `${(e.nuc / denom) * 100}%`;
    document.getElementById("bar-e-smr").style.width = `${(e.smr / denom) * 100}%`;
    document.getElementById("bar-e-hydro").style.width = `${(e.hydro / denom) * 100}%`;
    document.getElementById("bar-e-gas").style.width = `${(e.gas / denom) * 100}%`;

    // Weighted cost (€/MWh) & CO2 (g/kWh)
    // If gas > 2.5 or imports > 2.0, reflects BE 1.0 intercommunale surcharge & CRM gas cost
    const intercommBloat = e.gas >= 3.0 || importGW >= 2.0 ? 22 : 0;
    const weightedCost =
      (e.nuc * 46 + e.smr * 54 + e.hydro * 58 + e.gas * 134 + importGW * 175) / totalServed +
      intercommBloat;
    const weightedCo2 =
      (e.nuc * 6 + e.smr * 6 + e.hydro * 18 + e.gas * 420 + importGW * 290) / totalServed;
    const sovPct = Math.round((domGW / peakDemand) * 100);

    const priceEl = document.getElementById("e-out-price");
    priceEl.textContent = `${formatEUR(weightedCost)} / MWh`;
    priceEl.style.color =
      weightedCost <= 65 ? "var(--accent-emerald)" : weightedCost <= 95 ? "var(--accent-gold)" : "var(--accent-crimson)";

    document.getElementById("e-out-self").textContent = `${sovPct}% (${domGW.toFixed(1)} GW)`;
    document.getElementById("e-out-co2").textContent = `${Math.round(weightedCo2)} gCO₂/kWh`;

    const aiEl = document.getElementById("e-out-ai");
    const banner = document.getElementById("e-status-banner");

    if (domGW < peakDemand) {
      aiEl.textContent = state.lang === "fr" ? "0 MW IA (Pénurie)" : state.lang === "nl" ? "0 MW AI (Tekort)" : "0 MW AI (Shortage)";
      banner.className = "ep-status-pill bad";
      banner.textContent = t.eStatusShortage;
    } else if (e.gas >= 2.5 || weightedCost > 75) {
      aiEl.textContent = state.lang === "fr" ? "100 MW IA (Coûteux)" : state.lang === "nl" ? "100 MW AI (Duur)" : "100 MW AI (Costly)";
      banner.className = "ep-status-pill warn";
      banner.textContent = t.eStatusGasTrap;
    } else {
      aiEl.textContent = state.lang === "fr" ? "500 MW IA Actifs" : state.lang === "nl" ? "500 MW AI Actief" : "500 MW AI Live";
      banner.className = "ep-status-pill good";
      banner.textContent = t.eStatusSovereign;
    }
  }

  // --- Spatial Electricity Production vs. Needs Map Renderer ---
  function renderPowerGridMap() {
    const t = dict().ui;
    const isBe2 = state.gridMapMode === "be2";
    const nodes = window.B2_GRID_MAP.nodes;
    const layer = document.getElementById("grid-nodes-layer");

    document.querySelectorAll("[data-gridmode]").forEach((b) => {
      b.classList.toggle("active", b.dataset.gridmode === state.gridMapMode);
    });

    // Update cross-border flow color (red inward import in BE 1.0 vs emerald outward export in BE 2.0)
    document.getElementById("hv-fr").setAttribute("stroke", isBe2 ? "#24b47e" : "#ef4444");
    document.getElementById("hv-de").setAttribute("stroke", isBe2 ? "#24b47e" : "#ef4444");

    const shortLabels = {
      DOEL: "DOEL",
      TIHANGE: "TIHANGE",
      MOL: "MOL SMR",
      NORTHSEA: "WIND",
      COO: "COO HYDRO",
      GAS_BE1: "GAS CRM",
      DEM_ANT: "ANT NEED",
      DEM_GHENT: "GENT NEED",
      DEM_BRU_AI: "BRU+AI",
      DEM_WAL: "WAL NEED",
      INT_FR: "FR LINK",
      INT_UK_DE: "DE/UK/NL"
    };

    const labelPos = {
      DOEL: { dx: -16, dy: -8, anchor: "end" },
      TIHANGE: { dx: 0, dy: -22, anchor: "middle" },
      MOL: { dx: 12, dy: -16, anchor: "middle" },
      NORTHSEA: { dx: 6, dy: -18, anchor: "middle" },
      COO: { dx: 0, dy: 26, anchor: "middle" },
      GAS_BE1: { dx: -14, dy: 5, anchor: "end" },
      DEM_ANT: { dx: 12, dy: 23, anchor: "middle" },
      DEM_GHENT: { dx: -16, dy: -6, anchor: "end" },
      DEM_BRU_AI: { dx: 16, dy: 4, anchor: "start" },
      DEM_WAL: { dx: 0, dy: 25, anchor: "middle" },
      INT_FR: { dx: -8, dy: 25, anchor: "middle" },
      INT_UK_DE: { dx: -14, dy: 25, anchor: "end" }
    };

    layer.innerHTML = Object.keys(nodes)
      .map((key) => {
        const n = nodes[key];
        const gwText = isBe2 ? n.be2GW : n.be1GW;
        const selected = key === state.selectedGridNode ? "selected" : "";

        let fill = "#24b47e";
        let radius = 12;
        if (n.kind === "gen") {
          fill = isBe2 ? "#10b981" : "#0284c7";
          radius = isBe2 ? (key === "DOEL" || key === "TIHANGE" ? 17 : 13) : 9;
          if (!isBe2 && key === "MOL") radius = 6;
        } else if (n.kind === "gas") {
          fill = isBe2 ? "#475569" : "#ef4444";
          radius = isBe2 ? 6 : 15;
        } else if (n.kind === "demand") {
          fill = "#f59e0b";
          radius = 12;
        } else if (n.kind === "inter") {
          fill = isBe2 ? "#c084fc" : "#ef4444";
          radius = 12;
        }

        const lp = labelPos[key] || { dx: 0, dy: -16, anchor: "middle" };

        return `
          <g class="grid-node-group ${selected}" data-gnode="${key}">
            <circle class="grid-node-ring" cx="${n.x}" cy="${n.y}" r="${radius}" fill="${fill}" stroke="#090e15" stroke-width="2" />
            <text x="${n.x + lp.dx}" y="${n.y + lp.dy}" text-anchor="${lp.anchor}" fill="#f8fafc" font-family="Azeret Mono, monospace" font-size="9.5" font-weight="700">
              ${shortLabels[key]} (${gwText})
            </text>
          </g>
        `;
      })
      .join("");

    layer.querySelectorAll(".grid-node-group").forEach((el) => {
      el.addEventListener("click", () => {
        state.selectedGridNode = el.dataset.gnode;
        renderPowerGridMap();
      });
    });

    // Populate right-hand inspector
    const sel = nodes[state.selectedGridNode];
    const loc = sel[state.lang];
    const activeGW = isBe2 ? sel.be2GW : sel.be1GW;

    document.getElementById("g-insp-name").textContent = loc.name;
    document.getElementById("g-insp-role").textContent = loc.role;
    const gwPill = document.getElementById("g-insp-gw");
    gwPill.textContent = activeGW;
    gwPill.className =
      sel.kind === "demand" || (!isBe2 && (sel.kind === "inter" || sel.kind === "gas"))
        ? "wedge-tag bad"
        : "wedge-tag good";

    document.getElementById("g-insp-be1-head").textContent = `${t.be1Name} (${sel.be1GW})`;
    document.getElementById("g-insp-be1").textContent = loc.be1;
    document.getElementById("g-insp-be2-head").textContent = `${t.be2Name} (${sel.be2GW})`;
    document.getElementById("g-insp-be2").textContent = loc.be2;

    // Summary strip
    const prodEl = document.getElementById("g-sum-prod");
    const needEl = document.getElementById("g-sum-need");
    const netEl = document.getElementById("g-sum-net");

    if (isBe2) {
      prodEl.textContent = "19.2 GW (0g Fossil)";
      prodEl.style.color = "#6ee7b7";
      needEl.textContent = "14.0 GW (Ind. + 500MW AI)";
      netEl.textContent = t.gNetExport;
      netEl.style.color = "#6ee7b7";
    } else {
      prodEl.textContent = "9.3 GW (4.5 GW Gas!)";
      prodEl.style.color = "#ff949a";
      needEl.textContent = "13.5 GW Winter Peak";
      netEl.textContent = t.gNetImport;
      netEl.style.color = "#ff949a";
    }
  }

  // --- Prison Overcrowding & Sentence Execution Renderer ---
  function renderPrisonLab() {
    const t = dict().ui;
    const p = state.prisons;

    // BE 1.0 base: 12,500 inmates in 10,800 cells, while 3,450 serious <3yr + 1,400 petty <3yr walk free.
    // As reforms turn ON, we also lock up the 3,450 serious <3yr offenders so 100% of sentences execute!
    const reformsCount =
      (p.treaty ? 1 : 0) +
      (p.court ? 1 : 0) +
      (p.detox ? 1 : 0) +
      (p.restitution ? 1 : 0) +
      (p.workprison ? 1 : 0);

    const cells = p.workprison ? 12000 : 10800;
    let inmates = 12500;
    let netSavingsM = 0;

    if (p.treaty) {
      inmates -= 3800;
      netSavingsM += 135;
    }
    if (p.court) {
      inmates -= 2500;
      netSavingsM += 52;
    }
    if (p.detox) {
      inmates -= 1500;
    }
    if (!p.restitution && reformsCount >= 3) {
      inmates += 1400; // petty offenders take cells if GPS weekend restitution is disabled
    }
    if (p.workprison) {
      netSavingsM -= 19; // amortized modular build net of 40h/wk inmate industrial output
    }

    // Enforce the serious <3yr sentences as space opens up
    let execPct = 18;
    if (reformsCount >= 4) {
      inmates += 3450;
      execPct = 100;
    } else if (reformsCount >= 2) {
      inmates += 1600;
      execPct = 62;
    }

    const occPct = (inmates / cells) * 100;
    const barEl = document.getElementById("bar-p-occ");
    barEl.style.width = `${Math.min(100, occPct)}%`;
    barEl.style.backgroundColor =
      occPct <= 85 ? "var(--accent-emerald)" : occPct <= 99 ? "var(--accent-gold-bright)" : "var(--accent-crimson)";

    document.getElementById("p-out-inmates").textContent = `${inmates.toLocaleString("en-US")} / ${cells.toLocaleString("en-US")}`;
    const occEl = document.getElementById("p-out-occ");
    occEl.textContent = `${occPct.toFixed(1)}%`;
    occEl.style.color = occPct <= 85 ? "var(--accent-emerald)" : occPct <= 99 ? "var(--accent-gold)" : "var(--accent-crimson)";

    const execEl = document.getElementById("p-out-exec");
    execEl.textContent = `${execPct}%`;
    execEl.style.color = execPct === 100 ? "var(--accent-emerald)" : execPct >= 60 ? "var(--accent-gold)" : "var(--accent-crimson)";

    const costEl = document.getElementById("p-out-cost");
    costEl.textContent =
      netSavingsM > 0
        ? (state.lang === "fr" ? `-${netSavingsM} M€/an coût` : state.lang === "nl" ? `-€${netSavingsM} mln/jr kost` : `-€${netSavingsM}M/yr net cost`)
        : (state.lang === "fr" ? "Surcoût vétusté" : state.lang === "nl" ? "Stakings- & celkost" : "High strike/cell cost");

    const banner = document.getElementById("p-status-banner");
    if (execPct === 100 && occPct <= 85) {
      banner.className = "ep-status-pill good";
      banner.textContent = t.pVerdictSolved;
    } else if (occPct <= 100) {
      banner.className = "ep-status-pill warn";
      banner.textContent = t.pVerdictStrained;
    } else {
      banner.className = "ep-status-pill bad";
      banner.textContent = t.pVerdictBroken;
    }
  }

  // --- National Champions & Satellites Renderer ---
  function renderChampions() {
    const t = dict().ui;
    const all = window.B2_CHAMPIONS;
    const keys = Object.keys(all);
    const bnUnit = state.lang === "fr" ? "Md€ / an" : state.lang === "nl" ? "mrd / jr" : "B / yr";

    const tabsEl = document.getElementById("champions-tabs");
    tabsEl.innerHTML = keys
      .map((k) => {
        const label = all[k][state.lang].tab;
        const active = k === state.activeChampion ? "active" : "";
        return `<button type="button" class="metric-tab ${active}" data-champ="${k}">${label}</button>`;
      })
      .join("");

    tabsEl.querySelectorAll(".metric-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeChampion = btn.dataset.champ;
        renderChampions();
      });
    });

    const cur = all[state.activeChampion];
    const loc = cur[state.lang];
    const nowStr =
      state.lang === "fr" ? `${cur.exportNowB.toFixed(1)} ${bnUnit}` : `€${cur.exportNowB.toFixed(1)}${bnUnit}`;
    const tgtStr =
      state.lang === "fr" ? `${cur.exportTargetB.toFixed(1)} ${bnUnit}` : `€${cur.exportTargetB.toFixed(1)}${bnUnit}`;

    document.getElementById("champion-dossier-container").innerHTML = `
      <div class="pillar-detail-head">
        <h3>${loc.title}</h3>
        <span class="inspiration-pill">${loc.hubs}</span>
      </div>
      <div class="article-item">
        <h4>${t.champFirmsLabel}</h4>
        <p>${loc.firms}</p>
      </div>
      <div class="ba-box old-be">
        <h4>${t.champSabotageLabel}</h4>
        <p style="font-size:0.86rem;">${loc.be1Sabotage}</p>
      </div>
      <div class="ba-box new-be">
        <h4>${t.champBoostLabel}</h4>
        <ul>${loc.be2Boost.map((b) => `<li>${b}</li>`).join("")}</ul>
      </div>
      <div class="export-multiplier-strip">
        <div class="ep-stat-box">
          <span>${t.champExportNow}</span>
          <strong>${nowStr}</strong>
        </div>
        <div class="ep-stat-box">
          <span>${t.champExportTarget}</span>
          <strong style="color:var(--accent-emerald);">${tgtStr}</strong>
        </div>
      </div>
    `;
  }

  // --- 1995-2035 Multi-Country Evolution Chart Renderer ---
  function renderEvolution() {
    const t = dict().ui;
    const evoData = window.B2_EVOLUTION;
    const years = evoData.years;
    const mKey = state.evo.metric;
    const mObj = evoData.metrics[mKey];
    const loc = mObj[state.lang];
    const yrIdx = state.evo.yearIdx;
    const selectedYear = years[yrIdx];

    // 1. Metric Tabs
    const tabsEl = document.getElementById("evo-metric-tabs");
    tabsEl.innerHTML = Object.keys(evoData.metrics)
      .map((k) => {
        const label = evoData.metrics[k][state.lang].tab;
        const active = k === mKey ? "active" : "";
        return `<button type="button" class="metric-tab ${active}" data-evometric="${k}">${label}</button>`;
      })
      .join("");

    tabsEl.querySelectorAll(".metric-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.evo.metric = btn.dataset.evometric;
        renderEvolution();
      });
    });

    // 2. Country Visibility Chips
    const chipsEl = document.getElementById("evo-country-chips");
    const cKeys = Object.keys(evoData.countries).filter((c) => mObj.series[c]);
    chipsEl.innerHTML = cKeys
      .map((c) => {
        const cMeta = evoData.countries[c];
        const isOn = state.evo.visible[c] !== false;
        return `
          <button type="button" class="evo-country-chip ${isOn ? "" : "off"}" data-evocountry="${c}">
            <span class="evo-swatch" style="background:${cMeta.color};"></span>
            <span>${cMeta[state.lang]}</span>
          </button>
        `;
      })
      .join("");

    chipsEl.querySelectorAll(".evo-country-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const c = btn.dataset.evocountry;
        state.evo.visible[c] = state.evo.visible[c] === false;
        renderEvolution();
      });
    });

    // 3. SVG Line Chart (viewBox 680 x 285)
    const padL = 52;
    const padR = 24;
    const padT = 26;
    const padB = 34;
    const plotW = 680 - padL - padR;
    const plotH = 285 - padT - padB;

    const xOf = (idx) => padL + (idx / (years.length - 1)) * plotW;
    const yOf = (val) =>
      padT + plotH - ((val - mObj.min) / (mObj.max - mObj.min)) * plotH;

    const forkX = xOf(6); // index 6 = 2025
    const selX = xOf(yrIdx);

    // Gridlines (4 steps)
    const gridSteps = [0, 0.25, 0.5, 0.75, 1];
    const gridSVG = gridSteps
      .map((s) => {
        const val = mObj.min + s * (mObj.max - mObj.min);
        const y = yOf(val);
        const label = Math.round(val) + (mObj.unit === "k$" ? "k" : mObj.unit.trim());
        return `
          <line x1="${padL}" y1="${y.toFixed(1)}" x2="${680 - padR}" y2="${y.toFixed(1)}" stroke="#1e293b" stroke-width="1" />
          <text x="${padL - 8}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" fill="#cbd5e1" font-family="Azeret Mono, monospace" font-size="9.5">${label}</text>
        `;
      })
      .join("");

    const xTicksSVG = years
      .map((yr, idx) => {
        const x = xOf(idx);
        const fill = idx === yrIdx ? "#fcd34d" : "#cbd5e1";
        return `<text x="${x.toFixed(1)}" y="${285 - 10}" text-anchor="middle" fill="${fill}" font-family="Azeret Mono, monospace" font-size="9.5" font-weight="${idx === yrIdx ? "700" : "400"}">${yr}</text>`;
      })
      .join("");

    // Polylines + Dots at selected year
    const seriesSVG = cKeys
      .filter((c) => state.evo.visible[c] !== false)
      .map((c) => {
        const cMeta = evoData.countries[c];
        const vals = mObj.series[c];

        if (c === "BE1") {
          // Solid 1995..2025 (0..6), dashed 2025..2035 (6..8)
          const histPts = vals
            .slice(0, 7)
            .map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`)
            .join(" ");
          const projPts = vals
            .slice(6)
            .map((v, i) => `${xOf(i + 6).toFixed(1)},${yOf(v).toFixed(1)}`)
            .join(" ");
          const curVal = vals[yrIdx];
          const dot =
            curVal !== null
              ? `<circle cx="${selX.toFixed(1)}" cy="${yOf(curVal).toFixed(1)}" r="4.8" fill="${cMeta.color}" stroke="#090e15" stroke-width="1.8" />`
              : "";
          return `
            <polyline fill="none" stroke="${cMeta.color}" stroke-width="2.8" points="${histPts}" />
            <polyline fill="none" stroke="${cMeta.color}" stroke-width="2.6" stroke-dasharray="5 4" points="${projPts}" />
            ${dot}
          `;
        }

        const validPairs = vals
          .map((v, i) => (v !== null && v !== undefined ? `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}` : null))
          .filter(Boolean)
          .join(" ");
        const curVal = vals[yrIdx];
        const strokeW = c === "BE2" ? "3.4" : "2.2";
        const dot =
          curVal !== null && curVal !== undefined
            ? `<circle cx="${selX.toFixed(1)}" cy="${yOf(curVal).toFixed(1)}" r="${c === "BE2" ? "5.2" : "4.2"}" fill="${cMeta.color}" stroke="#090e15" stroke-width="1.6" />`
            : "";

        return `
          <polyline fill="none" stroke="${cMeta.color}" stroke-width="${strokeW}" points="${validPairs}" />
          ${dot}
        `;
      })
      .join("");

    // Invisible click hit-columns so clicking directly on any year jumps the scrubber
    const hitColsSVG = years
      .map((_, idx) => {
        const colW = plotW / (years.length - 1);
        const x = Math.max(padL, xOf(idx) - colW / 2);
        return `<rect data-evoyr="${idx}" x="${x.toFixed(1)}" y="${padT}" width="${colW.toFixed(1)}" height="${plotH}" fill="transparent" style="cursor:pointer;" />`;
      })
      .join("");

    const svgEl = document.getElementById("evo-chart-svg");
    svgEl.innerHTML = `
      <!-- Projected 2025-2035 Shaded Band -->
      <rect x="${forkX.toFixed(1)}" y="${padT}" width="${(680 - padR - forkX).toFixed(1)}" height="${plotH}" fill="rgba(36, 180, 126, 0.06)" />
      ${gridSVG}
      <!-- 2025 Reform Fork Line -->
      <line x1="${forkX.toFixed(1)}" y1="${padT}" x2="${forkX.toFixed(1)}" y2="${padT + plotH}" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" />
      <text x="${(forkX + 6).toFixed(1)}" y="${padT + 12}" fill="#cbd5e1" font-family="Azeret Mono, monospace" font-size="9" font-weight="700">${t.evoForkLabel}</text>
      <!-- Active Year Scrubber Line -->
      <line x1="${selX.toFixed(1)}" y1="${padT}" x2="${selX.toFixed(1)}" y2="${padT + plotH}" stroke="#fcd34d" stroke-width="1.4" opacity="0.7" />
      ${seriesSVG}
      ${xTicksSVG}
      ${hitColsSVG}
    `;

    svgEl.querySelectorAll("[data-evoyr]").forEach((rect) => {
      rect.addEventListener("click", () => {
        state.evo.yearIdx = Number(rect.dataset.evoyr);
        document.getElementById("evo-year-slider").value = String(state.evo.yearIdx);
        renderEvolution();
      });
    });

    // 4. Right-Hand Year Scoreboard & Takeaway
    document.getElementById("evo-year-display").textContent =
      selectedYear > 2025 ? `${selectedYear} (${t.evoProjLabel})` : String(selectedYear);
    document.getElementById("evo-metric-heading").textContent = `${loc.title} — ${selectedYear}`;
    document.getElementById("evo-metric-takeaway").textContent = loc.takeaway;

    const activeRows = cKeys
      .filter((c) => state.evo.visible[c] !== false && mObj.series[c][yrIdx] !== null)
      .map((c) => {
        const val = mObj.series[c][yrIdx];
        const baseIdx = c === "BE2" ? 6 : 0;
        const baseVal = mObj.series[c][baseIdx];
        const diff = val - baseVal;
        return {
          code: c,
          name: evoData.countries[c][state.lang],
          color: evoData.countries[c].color,
          val,
          diff,
          refLabel: c === "BE2" ? t.evoDeltaFork : t.evoDeltaSince
        };
      })
      .sort((a, b) => (mObj.higherIsBetter ? b.val - a.val : a.val - b.val));

    document.getElementById("evo-scoreboard-rows").innerHTML = activeRows
      .map((r) => {
        const valStr =
          mObj.unit === "k$"
            ? `$${r.val}k`
            : `${Number.isInteger(r.val) ? r.val : r.val.toFixed(1)}${mObj.unit}`;
        const diffNum = Number.isInteger(r.diff) ? r.diff : r.diff.toFixed(1);
        const diffSign = r.diff > 0 ? "+" : "";
        return `
          <div class="evo-score-row">
            <span class="evo-swatch" style="background:${r.color};"></span>
            <strong>${r.name}</strong>
            <span class="evo-score-val">${valStr}</span>
            <span class="evo-score-delta">${diffSign}${diffNum} (${r.refLabel})</span>
          </div>
        `;
      })
      .join("");
  }

  // --- Benchmark & Table Renderer ---
  function renderBenchmark() {
    const t = dict().ui;
    const metricObj = window.B2_DATA.benchmarks[state.activeMetric];
    const loc = metricObj[state.lang];

    document.getElementById("metric-insight-title").textContent = loc.title;
    document.getElementById("metric-insight-body").textContent = loc.body;
    document.getElementById("borrowed-ch").innerHTML = t.borrowedCh;
    document.getElementById("borrowed-sg").innerHTML = t.borrowedSg;
    document.getElementById("borrowed-ee").innerHTML = t.borrowedEe;

    document.getElementById("country-bars-container").innerHTML = loc.rows
      .map((r) => {
        const pct = Math.min(100, Math.max(2, (r.val / metricObj.max) * 100));
        const rowClass = r.type === "be1" ? "is-be1" : r.type === "be2" ? "is-be2" : "";
        return `
          <div class="country-bar-row ${rowClass}">
            <div class="country-name-cell">
              <span class="iso-badge">${r.iso}</span>
              <span>${r.name}</span>
            </div>
            <div class="country-track">
              <div class="country-fill" style="width: ${pct.toFixed(1)}%;"></div>
            </div>
            <div class="country-val-cell">${r.label}</div>
          </div>
        `;
      })
      .join("");

    document.getElementById("benchmark-tbody").innerHTML = t.tblRows
      .map(
        (cols) => `
        <tr>
          <td><strong>${cols[0]}</strong></td>
          <td class="be1-col num">${cols[1]}</td>
          <td class="num">${cols[2]}</td>
          <td class="num">${cols[3]}</td>
          <td class="num">${cols[4]}</td>
          <td class="num">${cols[5]}</td>
          <td class="be2-col num">${cols[6]}</td>
        </tr>
      `
      )
      .join("");
  }

  // --- Debt Extinguishment & Wealth Magnet Lab Renderer ---
  function renderDebtWealthLab() {
    const t = dict().ui;
    const dw = state.debtWealth;
    const yrSuffix = state.lang === "fr" ? "/ an" : state.lang === "nl" ? "/ jr" : "/ yr";
    const bnUnit = state.lang === "fr" ? "Md€" : state.lang === "nl" ? "mrd" : "B";

    // 1. Wealth Magnet effectiveness
    const switchesOn =
      (dw.inherit0 ? 1 : 0) + (dw.tob0 ? 1 : 0) + (dw.forfait ? 1 : 0);
    const magnetFactor = switchesOn === 3 ? 1.0 : switchesOn === 2 ? 0.52 : switchesOn === 1 ? 0.18 : 0.0;
    const effectiveFamilies = Math.round(dw.families * magnetFactor);

    const annualFlatTaxB = dw.forfait
      ? (effectiveFamilies * 0.00015) // €150k per household = €0.00015B
      : (effectiveFamilies * 0.00006);
    const bondCapitalB = dw.forfait ? effectiveFamilies * 0.002 : effectiveFamilies * 0.0004; // €2M bond each
    const localJobs = effectiveFamilies * 4;
    const bondGdpCut = (bondCapitalB / 610) * 100;

    document.getElementById("val-w-families").textContent =
      `${dw.families.toLocaleString("en-US")} ${t.wFamiliesUnit}`;
    document.getElementById("w-out-tax").textContent =
      state.lang === "fr"
        ? `+${annualFlatTaxB.toFixed(1)} Md€ / an`
        : `+€${annualFlatTaxB.toFixed(1)}${bnUnit} ${yrSuffix}`;
    document.getElementById("w-out-bonds").textContent =
      state.lang === "fr" ? `${bondCapitalB.toFixed(1)} Md€` : `€${bondCapitalB.toFixed(1)}${bnUnit}`;
    document.getElementById("w-out-jobs").textContent = `+${localJobs.toLocaleString("en-US")}`;
    document.getElementById("w-out-boost").textContent = `-${bondGdpCut.toFixed(1)}% ${t.gdpUnit}`;

    const wBanner = document.getElementById("w-status-banner");
    if (switchesOn === 3) {
      wBanner.className = "ep-status-pill good";
      wBanner.textContent = t.wRankTop;
    } else if (switchesOn >= 1) {
      wBanner.className = "ep-status-pill warn";
      wBanner.textContent = t.wRankMid;
    } else {
      wBanner.className = "ep-status-pill bad";
      wBanner.textContent = t.wRankLow;
    }

    // 2. €645B (105.7% GDP) 15-Year Debt Trajectory
    document.getElementById("val-d-priv").textContent =
      state.lang === "fr" ? `${dw.privB} Md€` : `€${dw.privB}${bnUnit}`;
    document.getElementById("val-d-realestate").textContent =
      state.lang === "fr" ? `${dw.realEstateB} Md€` : `€${dw.realEstateB}${bnUnit}`;
    document.getElementById("val-d-surplus").textContent = `${dw.surplusPct.toFixed(2)}%`;

    const upFrontCutB = dw.privB + dw.realEstateB + bondCapitalB * 0.55; // privatizations + real estate + zero-coupon sovereign conversion
    const upFrontPct = (upFrontCutB / 610) * 100;

    const be1Pts = [];
    const be2Pts = [];
    let be1Ratio = 105.7;
    let be2DebtB = Math.max(0, 645 - upFrontCutB);
    let be2GdpB = 610;
    let yearFree = null;
    let yr12Ratio = 0;

    // SVG plot coords: x from 44..504 across y=0..20; y: 145% -> 22, 0% -> 142
    const mapX = (yr) => 44 + (yr / 20) * 460;
    const mapY = (pct) => 142 - (Math.max(-12, Math.min(148, pct)) / 145) * 120;

    for (let yr = 0; yr <= 20; yr++) {
      if (yr > 0) {
        be1Ratio += 2.05; // BE 1.0 structural deficit + aging spiral (~106% -> ~136.5%)
        // BE 2.0: 3.4% real GDP growth + 1.8% inflation = 5.2% nominal denominator growth,
        // minus annual sinking fund + HNWI flat tax surplus + interest saved
        be2GdpB *= 1.042;
        const annualPaydownB = be2GdpB * (dw.surplusPct / 100) + annualFlatTaxB + (645 - be2DebtB) * 0.028;
        be2DebtB = Math.max(0, be2DebtB - annualPaydownB);
      }

      const curBe2Ratio = yr === 0 ? 105.7 : (be2DebtB / be2GdpB) * 100;
      if (yr > 0 && curBe2Ratio <= 0.5 && yearFree === null) {
        yearFree = yr;
      }
      if (yr === 12) {
        yr12Ratio = curBe2Ratio;
      }

      be1Pts.push(`${mapX(yr).toFixed(1)},${mapY(be1Ratio).toFixed(1)}`);
      be2Pts.push(`${mapX(yr).toFixed(1)},${mapY(curBe2Ratio).toFixed(1)}`);
    }

    document.getElementById("debt-line-be1").setAttribute("points", be1Pts.join(" "));
    document.getElementById("debt-line-be2").setAttribute("points", be2Pts.join(" "));

    document.getElementById("d-out-day1").textContent =
      state.lang === "fr"
        ? `-${Math.round(upFrontCutB)} Md€ (-${upFrontPct.toFixed(1)}%)`
        : `-€${Math.round(upFrontCutB)}${bnUnit} (-${upFrontPct.toFixed(1)}%)`;

    document.getElementById("d-out-yearfree").textContent =
      yearFree !== null ? `${t.dYearWord} ${yearFree}` : t.dNeverWord;

    const intSavedYr10 = Math.min(14.5, ((105.7 - yr12Ratio) / 105.7) * 14.2);
    document.getElementById("d-out-intsaved").textContent =
      state.lang === "fr"
        ? `+${intSavedYr10.toFixed(1)} Md€ / an`
        : `+€${intSavedYr10.toFixed(1)}${bnUnit} ${yrSuffix}`;

    document.getElementById("d-out-yr12").textContent = `${yr12Ratio.toFixed(1)}% ${t.gdpUnit}`;
  }

  // --- Macro GDP Budget Renderer ---
  function renderMacroBudget() {
    const t = dict().ui;
    const b = state.budget;

    document.getElementById("val-admin").textContent = `${b.admin.toFixed(1)}%`;
    document.getElementById("val-subsidies").textContent = `${b.subsidies.toFixed(1)}%`;
    document.getElementById("val-welfare").textContent = `${b.welfare.toFixed(1)}%`;
    document.getElementById("val-health").textContent = `${b.health.toFixed(1)}%`;
    document.getElementById("val-edu").textContent = `${b.edu.toFixed(1)}%`;
    document.getElementById("val-justice").textContent = `${b.justice.toFixed(1)}%`;
    document.getElementById("val-infra").textContent = `${b.infra.toFixed(1)}%`;
    document.getElementById("val-revenue").textContent = `${b.revenue.toFixed(1)}%`;

    const totalSpend =
      b.admin + b.subsidies + b.welfare + b.health + b.edu + b.justice + b.infra;
    const balance = b.revenue - totalSpend;
    const euroBillions = Math.abs(balance * 6.1).toFixed(1);
    const privateShare = Math.max(0, 100 - totalSpend);

    const card = document.getElementById("debt-brake-card");
    const titleEl = document.getElementById("debt-brake-title");
    const subEl = document.getElementById("debt-brake-sub");
    const figEl = document.getElementById("debt-brake-figure");

    if (balance >= 0) {
      card.className = "debt-brake-banner surplus";
      titleEl.textContent = balance === 0 ? t.debtExactTitle : t.debtSurplusTitle;
      subEl.textContent = t.debtSurplusSub.replace("{eur}", euroBillions);
      figEl.textContent = `+${balance.toFixed(1)}% ${t.gdpUnit}`;
    } else {
      card.className = "debt-brake-banner deficit";
      titleEl.textContent = t.debtDeficitTitle;
      subEl.textContent = t.debtDeficitSub.replace("{eur}", euroBillions);
      figEl.textContent = `${balance.toFixed(1)}% ${t.gdpUnit}`;
    }

    const curPrefix = state.lang === "fr" ? "" : "€";
    document.getElementById("be2-gdp-total-label").textContent =
      `${totalSpend.toFixed(1)}% ${t.gdpUnit} (${balance >= 0 ? "+" : "-"}${curPrefix}${euroBillions} ${t.bnPerYr})`;
    document.getElementById("be2-gdp-bar").style.width = `${Math.min(100, totalSpend)}%`;
    document.getElementById("be2-private-share").textContent = t.privateShareVal.replace(
      "{pct}",
      privateShare.toFixed(1)
    );
    document.getElementById("be2-private-bar").style.width = `${privateShare}%`;
  }

  // --- Pillars Renderer ---
  function renderPillar() {
    const t = dict().ui;
    const p = window.B2_DATA.pillars[state.activePillar][state.lang];
    document.getElementById("pillar-detail-container").innerHTML = `
      <div class="pillar-detail-head">
        <h3>${p.title}</h3>
        <span class="inspiration-pill">${p.inspiration}</span>
      </div>
      <div class="before-after-split">
        <div class="ba-box old-be">
          <h4>${t.dysfunctionHeading}</h4>
          <ul>${p.oldList.map((item) => `<li>${item}</li>`).join("")}</ul>
        </div>
        <div class="ba-box new-be">
          <h4>${t.operatingRuleHeading}</h4>
          <ul>${p.newList.map((item) => `<li>${item}</li>`).join("")}</ul>
        </div>
      </div>
      <div class="articles-list">
        ${p.articles
          .map(
            (a) => `
          <div class="article-item">
            <h4>${a.head}</h4>
            <p>${a.body}</p>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  // --- Immigration & Veto Renderer ---
  function renderImmigration() {
    const t = dict().ui;
    const offer = Number(document.getElementById("imm-offer").value);
    const edu = Number(document.getElementById("imm-edu").value);
    const lang = Number(document.getElementById("imm-lang").value);
    const record = Number(document.getElementById("imm-record").value);

    const banner = document.getElementById("visa-banner");
    const title = document.getElementById("visa-verdict-title");
    const sub = document.getElementById("visa-verdict-sub");
    const scoreEl = document.getElementById("visa-points-display");

    if (record < 0) {
      banner.className = "visa-result-banner fail";
      title.textContent = t.visaFailTitle;
      sub.textContent = t.visaFailSub;
      scoreEl.textContent = t.visaBarredWord;
      return;
    }

    const total = offer + edu + lang + record;
    scoreEl.textContent = `${total} / 100`;

    if (offer >= 35 && total >= 75) {
      banner.className = "visa-result-banner pass";
      title.textContent = t.visaTalentTitle;
      sub.textContent = t.visaTalentSub;
    } else if (total >= 65) {
      banner.className = "visa-result-banner pass";
      title.textContent = t.visaStdTitle;
      sub.textContent = t.visaStdSub;
    } else {
      banner.className = "visa-result-banner review";
      title.textContent = t.visaReviewTitle;
      sub.textContent = t.visaReviewSub;
    }
  }

  function renderVeto() {
    const t = dict().ui;
    const btn = document.getElementById("sign-veto-btn");
    if (state.vetoSigned) {
      document.getElementById("sig-counter").textContent = "50,000 / 50,000";
      document.getElementById("sig-fill").style.width = "100%";
      document.getElementById("sig-status-note").textContent = t.vetoNoteSigned;
      btn.textContent = t.signVetoDone;
      btn.disabled = true;
    } else {
      document.getElementById("sig-counter").textContent = "49,999 / 50,000";
      document.getElementById("sig-fill").style.width = "99.9%";
      document.getElementById("sig-status-note").textContent = t.vetoNotePending;
      btn.textContent = t.signVetoBtn;
      btn.disabled = false;
    }
  }

  // --- Master Full-Page Translation Switcher ---
  function applyFullTranslation() {
    const t = dict().ui;
    document.title = t.pageTitle;
    document.documentElement.lang = state.lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (typeof t[key] === "string") {
        el.textContent = t[key];
      }
    });

    renderPaycheck();
    renderEmployerSim();
    renderCostAndFreelanceLab();
    renderDemographyPlots();
    renderMap();
    renderGame();
    renderEnergyLab();
    renderPowerGridMap();
    renderPrisonLab();
    renderChampions();
    renderEvolution();
    renderBenchmark();
    renderMacroBudget();
    renderDebtWealthLab();
    renderPillar();
    renderImmigration();
    renderVeto();
  }

  function exportCitizenDossier() {
    const t = dict().ui;
    const be1 = calculateBelgium1(state.be1NominalGross);
    const be2 = calculateBelgium2(state.be1NominalGross, state.basis);
    const totalSpend =
      state.budget.admin +
      state.budget.subsidies +
      state.budget.welfare +
      state.budget.health +
      state.budget.edu +
      state.budget.justice +
      state.budget.infra;
    const balance = state.budget.revenue - totalSpend;

    const pillarSummary = Object.keys(window.B2_DATA.pillars)
      .map((k) => {
        const p = window.B2_DATA.pillars[k][state.lang];
        return `### ${p.title}\n${p.newList.map((item) => `- ${item}`).join("\n")}`;
      })
      .join("\n\n");

    const md = `# ${t.pageTitle}

## 1. ${t.simTitle}
- **${t.grossLabel}:** ${formatEUR(state.be1NominalGross)} ${t.perMo}
- **${t.be1Name}:** ${be1.isInactive ? "~" + formatEUR(2050) : formatEUR(be1.netCash)} ${t.perMo}
- **${t.be2Name}:** ${be2.isInactive ? formatEUR(1650) : formatEUR(be2.netCashMo)} + ${formatEUR(be2.vaultMo)} B2-Vault = ${formatEUR(be2.totalWealthMo)} ${t.perMo}
- **${t.vault25Title}:** ${formatEUR(be2.vault25y)}

## 2. ${t.debtMonitorHeading}
- **${t.be2FootprintLabel}:** ${totalSpend.toFixed(1)}% GDP
- **${t.lblBTaxrate}:** ${state.budget.revenue.toFixed(1)}% GDP
- **Balance:** ${balance >= 0 ? "+" : ""}${balance.toFixed(1)}% GDP

## 3. ${t.pillarsSecTitle}
${pillarSummary}
`;

    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `belgium-2-0-dossier-${state.lang}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function init() {
    const urlLang = new URLSearchParams(window.location.search).get("lang");
    if (urlLang && window.B2_I18N[urlLang]) {
      state.lang = urlLang;
      document.querySelectorAll(".lang-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.lang === urlLang);
      });
    }

    // Language switcher
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        applyFullTranslation();
      });
    });

    // Salary slider & presets
    const grossSlider = document.getElementById("gross-slider");
    grossSlider.addEventListener("input", (e) => {
      state.be1NominalGross = Number(e.target.value);
      state.activePreset = state.be1NominalGross === 0 ? "inactive" : "custom";
      document.querySelectorAll(".preset-chip").forEach((b) => {
        b.classList.toggle("active", b.dataset.preset === state.activePreset);
      });
      renderPaycheck();
    });

    document.querySelectorAll(".preset-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.preset;
        state.activePreset = key;
        state.be1NominalGross = PRESET_SALARIES[key];
        grossSlider.value = String(state.be1NominalGross);
        document.querySelectorAll(".preset-chip").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderPaycheck();
      });
    });

    document.querySelectorAll(".seg-btn[data-basis]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.basis = btn.dataset.basis;
        document.querySelectorAll(".seg-btn[data-basis]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderPaycheck();
      });
    });

    // Employer Simulator listeners
    document.getElementById("emp-base-slider").addEventListener("input", (ev) => {
      state.empSim.baseMo = Number(ev.target.value);
      renderEmployerSim();
    });
    document.getElementById("emp-tenure").addEventListener("change", (ev) => {
      state.empSim.tenure = Number(ev.target.value);
      renderEmployerSim();
    });
    document.getElementById("emp-scenario").addEventListener("change", (ev) => {
      state.empSim.scenario = ev.target.value;
      renderEmployerSim();
    });
    document.getElementById("emp-headcount-slider").addEventListener("input", (ev) => {
      state.empSim.headcount = Number(ev.target.value);
      renderEmployerSim();
    });

    // Cost-of-Living & Freelancer listeners
    document.getElementById("col-household").addEventListener("change", (ev) => {
      state.costFree.household = ev.target.value;
      renderCostAndFreelanceLab();
    });
    document.getElementById("col-grocery-slider").addEventListener("input", (ev) => {
      state.costFree.groceryMo = Number(ev.target.value);
      renderCostAndFreelanceLab();
    });
    document.getElementById("col-home-check").addEventListener("change", (ev) => {
      state.costFree.buyHome = ev.target.checked;
      renderCostAndFreelanceLab();
    });
    document.getElementById("free-rev-slider").addEventListener("input", (ev) => {
      state.costFree.freeRev = Number(ev.target.value);
      renderCostAndFreelanceLab();
    });
    document.getElementById("free-exp-slider").addEventListener("input", (ev) => {
      state.costFree.freeExpPct = Number(ev.target.value);
      renderCostAndFreelanceLab();
    });

    // 11.82M Demography & Fiscal Dependency listeners
    document.querySelectorAll("[data-demopreset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.demopreset;
        state.demo.preset = mode;
        const val = mode === "be2" ? 100 : 0;
        state.demo.adminPct = val;
        state.demo.activePct = val;
        state.demo.vaultPct = val;
        document.getElementById("demo-sl-admin").value = String(val);
        document.getElementById("demo-sl-active").value = String(val);
        document.getElementById("demo-sl-vault").value = String(val);
        renderDemographyPlots();
      });
    });

    [
      ["demo-sl-admin", "adminPct"],
      ["demo-sl-active", "activePct"],
      ["demo-sl-vault", "vaultPct"]
    ].forEach(([id, key]) => {
      document.getElementById(id).addEventListener("input", (ev) => {
        state.demo[key] = Number(ev.target.value);
        state.demo.preset =
          state.demo.adminPct === 100 && state.demo.activePct === 100 && state.demo.vaultPct === 100
            ? "be2"
            : state.demo.adminPct === 0 && state.demo.activePct === 0 && state.demo.vaultPct === 0
            ? "be1"
            : "custom";
        renderDemographyPlots();
      });
    });

    // Map regime switch & Canton polygon click
    document.querySelectorAll(".map-mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mapMode = btn.dataset.mapmode;
        document.querySelectorAll(".map-mode-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderMap();
      });
    });

    document.querySelectorAll(".canton-poly").forEach((poly) => {
      poly.addEventListener("click", () => {
        state.selectedRegion = poly.dataset.region;
        renderMap();
      });
    });

    // Port Scanner mode toggle
    document.querySelectorAll(".seg-btn[data-scanmode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.scannerMode = btn.dataset.scanmode;
        document.querySelectorAll(".seg-btn[data-scanmode]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    // Game restart
    document.getElementById("restart-game-btn").addEventListener("click", () => {
      state.game = {
        roundIndex: 0,
        netPay: 2831,
        safety: 38,
        budget: -4.5,
        trust: 34,
        lastOutcome: null,
        lastPositive: true
      };
      renderGame();
    });

    // Energy Grid Lab sliders & presets
    const eSliders = [
      ["e-nuc", "nuc"],
      ["e-smr", "smr"],
      ["e-hydro", "hydro"],
      ["e-gas", "gas"]
    ];
    eSliders.forEach(([id, key]) => {
      document.getElementById(id).addEventListener("input", (ev) => {
        state.energy[key] = Number(ev.target.value);
        document.querySelectorAll("[data-epreset]").forEach((b) => b.classList.remove("active"));
        renderEnergyLab();
      });
    });

    document.querySelectorAll("[data-epreset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.epreset;
        state.energy =
          mode === "be1"
            ? { nuc: 2.0, smr: 0.0, hydro: 2.8, gas: 4.5 }
            : { nuc: 8.0, smr: 3.5, hydro: 6.5, gas: 0.0 };
        state.gridMapMode = mode;
        eSliders.forEach(([id, key]) => {
          document.getElementById(id).value = String(state.energy[key]);
        });
        document.querySelectorAll("[data-epreset]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderEnergyLab();
        renderPowerGridMap();
      });
    });

    document.querySelectorAll("[data-gridmode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.gridMapMode = btn.dataset.gridmode;
        renderPowerGridMap();
      });
    });

    // Prison Capacity Lab switches
    const pSwitches = [
      ["p-sw-treaty", "treaty"],
      ["p-sw-court", "court"],
      ["p-sw-detox", "detox"],
      ["p-sw-restitution", "restitution"],
      ["p-sw-workprison", "workprison"]
    ];
    pSwitches.forEach(([id, key]) => {
      document.getElementById(id).addEventListener("change", (ev) => {
        state.prisons[key] = ev.target.checked;
        renderPrisonLab();
      });
    });

    // Benchmark metric tabs
    document.getElementById("evo-year-slider").addEventListener("input", (ev) => {
      state.evo.yearIdx = Number(ev.target.value);
      renderEvolution();
    });

    document.querySelectorAll(".metric-tab[data-metric]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeMetric = btn.dataset.metric;
        document.querySelectorAll(".metric-tab[data-metric]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderBenchmark();
      });
    });

    // Macro budget sliders
    const sliderMap = [
      ["b-admin", "admin"],
      ["b-subsidies", "subsidies"],
      ["b-welfare", "welfare"],
      ["b-health", "health"],
      ["b-edu", "edu"],
      ["b-justice", "justice"],
      ["b-infra", "infra"],
      ["b-taxrate", "revenue"]
    ];

    sliderMap.forEach(([id, key]) => {
      document.getElementById(id).addEventListener("input", (e) => {
        state.budget[key] = Number(e.target.value);
        renderMacroBudget();
      });
    });

    document.getElementById("reset-budget-btn").addEventListener("click", () => {
      state.budget = {
        admin: 1.4,
        subsidies: 0.3,
        welfare: 5.8,
        health: 4.5,
        edu: 5.2,
        justice: 4.2,
        infra: 3.1,
        revenue: 25.0
      };
      sliderMap.forEach(([id, key]) => {
        document.getElementById(id).value = String(state.budget[key]);
      });
      renderMacroBudget();
    });

    // Pillar tabs
    document.querySelectorAll(".pillar-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activePillar = btn.dataset.pillar;
        document.querySelectorAll(".pillar-tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderPillar();
      });
    });

    // Debt & Wealth Magnet Lab listeners
    document.getElementById("d-priv").addEventListener("input", (ev) => {
      state.debtWealth.privB = Number(ev.target.value);
      renderDebtWealthLab();
    });
    document.getElementById("d-realestate").addEventListener("input", (ev) => {
      state.debtWealth.realEstateB = Number(ev.target.value);
      renderDebtWealthLab();
    });
    document.getElementById("d-surplus").addEventListener("input", (ev) => {
      state.debtWealth.surplusPct = Number(ev.target.value);
      renderDebtWealthLab();
    });
    document.getElementById("w-families").addEventListener("input", (ev) => {
      state.debtWealth.families = Number(ev.target.value);
      renderDebtWealthLab();
    });
    [
      ["w-sw-inherit", "inherit0"],
      ["w-sw-tob", "tob0"],
      ["w-sw-forfait", "forfait"]
    ].forEach(([id, key]) => {
      document.getElementById(id).addEventListener("change", (ev) => {
        state.debtWealth[key] = ev.target.checked;
        renderDebtWealthLab();
      });
    });

    // Immigration selects
    ["imm-offer", "imm-edu", "imm-lang", "imm-record"].forEach((id) => {
      document.getElementById(id).addEventListener("change", renderImmigration);
    });

    // Veto sign
    document.getElementById("sign-veto-btn").addEventListener("click", () => {
      state.vetoSigned = true;
      renderVeto();
    });

    // Export dossier
    document.getElementById("export-dossier-btn").addEventListener("click", exportCitizenDossier);

    // Boot
    applyFullTranslation();
    initPortScannerCanvas();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
