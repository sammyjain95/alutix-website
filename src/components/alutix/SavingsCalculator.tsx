"use client";

import { useMemo, useState } from "react";
import { ArrowRight, ArrowLeft, Calculator, Check, Phone } from "lucide-react";

export interface BuildingPreset {
  id: string;
  label: string;
  coolingShare: number;
  roofShare: number;
  hoursPerDay: number;
  recommended: string;
  blurb: string;
}

export const BUILDING_PRESETS: BuildingPreset[] = [
  {
    id: "warehouse",
    label: "Warehouse / Factory",
    coolingShare: 35,
    roofShare: 45,
    hoursPerDay: 12,
    recommended: "Alutix Classic",
    blurb: "Metal roof sheds where solar gain drives peak afternoon load.",
  },
  {
    id: "poultry",
    label: "Poultry Shed",
    coolingShare: 40,
    roofShare: 50,
    hoursPerDay: 24,
    recommended: "Alutix Victor",
    blurb: "Round-the-clock climate control for flock comfort and growth.",
  },
  {
    id: "banquet",
    label: "Banquet / Showroom",
    coolingShare: 55,
    roofShare: 40,
    hoursPerDay: 10,
    recommended: "Alutix Star",
    blurb: "Large-span halls that must feel cool the moment guests arrive.",
  },
  {
    id: "residential",
    label: "Residential Building",
    coolingShare: 45,
    roofShare: 35,
    hoursPerDay: 14,
    recommended: "Alutix Classic",
    blurb: "Top-floor rooms directly under a sun-baked roof.",
  },
  {
    id: "sports",
    label: "Sports Complex",
    coolingShare: 50,
    roofShare: 45,
    hoursPerDay: 12,
    recommended: "Alutix Classic",
    blurb: "Stable court temperatures without overloading cooling.",
  },
];

/** Placeholder rates — confirm with Alutix (labelled in UI). */
const PRODUCT_COST = 85; // ₹/m²
const INSTALL_COST = 25; // ₹/m²
const USD_RATE = 83; // indicative ₹ per $

function inr(n: number): string {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

export function SavingsCalculator({
  onUseInQuote,
}: {
  onUseInQuote: (areaSqft: number, productName: string, message: string) => void;
}) {
  const [step, setStep] = useState(1);
  const [presetId, setPresetId] = useState("warehouse");
  const preset = BUILDING_PRESETS.find((p) => p.id === presetId) ?? BUILDING_PRESETS[0];

  const [areaSqft, setAreaSqft] = useState(10000);
  const [monthlyBill, setMonthlyBill] = useState(50000);
  const [coolingShare, setCoolingShare] = useState(35);
  const [roofShare, setRoofShare] = useState(45);
  const [reductionPct, setReductionPct] = useState(40);
  const [productCost, setProductCost] = useState(PRODUCT_COST);
  const [installCost, setInstallCost] = useState(INSTALL_COST);

  const pickPreset = (id: string) => {
    const p = BUILDING_PRESETS.find((x) => x.id === id);
    setPresetId(id);
    if (p) {
      setCoolingShare(p.coolingShare);
      setRoofShare(p.roofShare);
    }
  };

  const calc = useMemo(() => {
    const coolingAnnual = monthlyBill * 12 * (coolingShare / 100);
    const annualSaving = coolingAnnual * (roofShare / 100) * (reductionPct / 100);
    const monthlySaving = annualSaving / 12;
    const areaM2 = areaSqft / 10.7639;
    const investment = areaM2 * (productCost + installCost);
    const paybackMonths = monthlySaving > 0 ? investment / monthlySaving : 0;
    const net5yr = annualSaving * 5 - investment;
    return { coolingAnnual, annualSaving, monthlySaving, areaM2, investment, paybackMonths, net5yr };
  }, [monthlyBill, coolingShare, roofShare, reductionPct, areaSqft, productCost, installCost]);

  const summaryText = `Savings estimate (${preset.label}): area ${areaSqft.toLocaleString("en-IN")} sq ft, bill ${inr(monthlyBill)}/mo → est. saving ${inr(calc.monthlySaving)}/month (${inr(calc.annualSaving)}/year), payback ~${calc.paybackMonths > 0 ? Math.ceil(calc.paybackMonths) : "—"} months. Assumptions: cooling ${coolingShare}%, roof share ${roofShare}%, reduction ${reductionPct}%.`;

  const whatsappHref = `https://wa.me/918448583060?text=${encodeURIComponent(
    `Hi Alutix team, ${summaryText} Please share an exact quote.`
  )}`;

  const steps = ["Your building", "Your cooling costs", "Your estimate"];

  return (
    <section className="alx-section alx-calc-section" id="savings">
      <div className="alx-wrap">
        <div className="alx-section-head alx-reveal">
          <span className="alx-kicker">05 — Savings estimator</span>
          <h2 className="alx-section-title">
            What could <span className="alx-serifit hl">cooler</span> save you?
          </h2>
          <p className="alx-lead">
            Three quick steps. Slide to your building and your electricity bill —
            we’ll estimate the savings and payback with every assumption on the table.
          </p>
        </div>

        <div className="alx-calc alx-reveal">
          <div className="alx-calc-steps" role="tablist" aria-label="Calculator steps">
            {steps.map((label, i) => (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={step === i + 1}
                className={step === i + 1 ? "alx-calc-step active" : step > i + 1 ? "alx-calc-step done" : "alx-calc-step"}
                onClick={() => setStep(i + 1)}
              >
                <span className="alx-calc-step-num">{step > i + 1 ? <Check size={16} /> : i + 1}</span>
                {label}
              </button>
            ))}
          </div>

          {step === 1 ? (
            <div className="alx-calc-panel">
              <h3>What are you insulating?</h3>
              <div className="alx-calc-presets">
                {BUILDING_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={presetId === p.id}
                    className={presetId === p.id ? "alx-calc-preset active" : "alx-calc-preset"}
                    onClick={() => pickPreset(p.id)}
                  >
                    <b>{p.label}</b>
                    <small>{p.blurb}</small>
                  </button>
                ))}
              </div>
              <div className="alx-field" style={{ maxWidth: 560 }}>
                <div className="alx-calc-slider-head">
                  <label htmlFor="calc-area">
                    Roof / covered area — <b>{areaSqft.toLocaleString("en-IN")} sq ft</b> (≈ {Math.round(calc.areaM2).toLocaleString("en-IN")} m²)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={areaSqft}
                    onChange={(e) => setAreaSqft(Math.max(0, Number(e.target.value) || 0))}
                    aria-label="Area in square feet"
                    className="alx-calc-num"
                  />
                </div>
                <input
                  id="calc-area"
                  type="range"
                  min={500}
                  max={100000}
                  step={500}
                  value={areaSqft}
                  onChange={(e) => setAreaSqft(Number(e.target.value))}
                  aria-valuetext={`${areaSqft} square feet`}
                />
              </div>
              <p className="alx-calc-hint">Not sure of the area? Rough length × width of your shed roof is enough.</p>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="alx-calc-panel">
              <h3>What does cooling cost you today?</h3>
              <div className="alx-field">
                <div className="alx-calc-slider-head">
                  <label htmlFor="calc-bill">
                    Monthly electricity bill — <b>{inr(monthlyBill)}</b>
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={monthlyBill}
                    onChange={(e) => setMonthlyBill(Math.max(0, Number(e.target.value) || 0))}
                    aria-label="Monthly electricity bill in rupees"
                    className="alx-calc-num"
                  />
                </div>
                <input
                  id="calc-bill"
                  type="range"
                  min={5000}
                  max={500000}
                  step={1000}
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  aria-valuetext={`${monthlyBill} rupees per month`}
                />
              </div>
              <div className="alx-field">
                <div className="alx-calc-slider-head">
                  <label htmlFor="calc-cooling">
                    Share of that bill spent on cooling / AC — <b>{coolingShare}%</b>
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={80}
                    value={coolingShare}
                    onChange={(e) => setCoolingShare(Math.min(80, Math.max(5, Number(e.target.value) || 0)))}
                    aria-label="Cooling share percent"
                    className="alx-calc-num alx-calc-num-sm"
                  />
                </div>
                <input
                  id="calc-cooling"
                  type="range"
                  min={5}
                  max={80}
                  step={1}
                  value={coolingShare}
                  onChange={(e) => setCoolingShare(Number(e.target.value))}
                />
                <small className="alx-calc-hint">
                  Preset for {preset.label}: {preset.coolingShare}% — adjust if your AC load is heavier or lighter.
                </small>
              </div>
              <p className="alx-calc-hint">
                Tip: check your last electricity bill. Cooling is usually the largest single load in a metal-roof building.
              </p>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="alx-calc-panel">
              <h3>Your estimate — and what it assumes</h3>
              <div className="alx-calc-results" aria-live="polite">
                <div className="alx-calc-result main">
                  <span className="lbl">Estimated saving</span>
                  <span className="big">{inr(calc.monthlySaving)}<small>/month</small></span>
                  <span className="sub">{inr(calc.annualSaving)} / year · ≈ ${Math.round(calc.annualSaving / USD_RATE).toLocaleString("en-US")} / year (indicative @{USD_RATE} ₹/$)</span>
                </div>
                <div className="alx-calc-result">
                  <span className="lbl">Payback period</span>
                  <span className="big">{calc.paybackMonths > 0 ? `~${Math.ceil(calc.paybackMonths)}` : "—"}<small> months</small></span>
                  <span className="sub">on an estimated {inr(calc.investment)} investment</span>
                </div>
                <div className="alx-calc-result">
                  <span className="lbl">Net saving over 5 years</span>
                  <span className="big">{inr(calc.net5yr)}</span>
                  <span className="sub">after recovering the investment</span>
                </div>
                <div className="alx-calc-result">
                  <span className="lbl">Suggested start</span>
                  <span className="big" style={{ fontSize: 22 }}>{preset.recommended}</span>
                  <span className="sub">for a {preset.label.toLowerCase()}</span>
                </div>
              </div>

              <div className="alx-calc-assumptions">
                <div className="alx-field">
                  <label>Roof share of cooling load — <b>{roofShare}%</b></label>
                  <input type="range" min={10} max={80} step={1} value={roofShare} onChange={(e) => setRoofShare(Number(e.target.value))} aria-label="Roof share of cooling load percent" />
                </div>
                <div className="alx-field">
                  <label>Radiant heat blocked from roof — <b>{reductionPct}%</b></label>
                  <input type="range" min={10} max={80} step={1} value={reductionPct} onChange={(e) => setReductionPct(Number(e.target.value))} aria-label="Radiant heat reduction percent" />
                </div>
                <div className="alx-field-row">
                  <div className="alx-field">
                    <label htmlFor="calc-prod">Product cost ₹/m² (placeholder)</label>
                    <input id="calc-prod" type="number" min={0} value={productCost} onChange={(e) => setProductCost(Math.max(0, Number(e.target.value) || 0))} />
                  </div>
                  <div className="alx-field">
                    <label htmlFor="calc-inst">Install cost ₹/m² (placeholder)</label>
                    <input id="calc-inst" type="number" min={0} value={installCost} onChange={(e) => setInstallCost(Math.max(0, Number(e.target.value) || 0))} />
                  </div>
                </div>
              </div>

              <p className="alx-calc-disclaimer">
                Illustrative estimate only — actual savings depend on climate, ventilation, roof material and
                coverage. Rates marked placeholder are defaults to edit, not Alutix price quotes.
              </p>
            </div>
          ) : null}

          <div className="alx-calc-nav">
            {step > 1 ? (
              <button type="button" className="alx-btn alx-btn-ghost" onClick={() => setStep(step - 1)}>
                <ArrowLeft size={17} /> Back
              </button>
            ) : (
              <span />
            )}
            {step < 3 ? (
              <button type="button" className="alx-btn alx-btn-teal" onClick={() => setStep(step + 1)}>
                Continue <ArrowRight size={17} />
              </button>
            ) : (
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a className="alx-btn alx-btn-yellow" href={whatsappHref} target="_blank" rel="noreferrer">
                  <Phone size={16} /> Send my estimate on WhatsApp
                </a>
                <button
                  type="button"
                  className="alx-btn alx-btn-teal"
                  onClick={() => onUseInQuote(areaSqft, preset.recommended, summaryText)}
                >
                  <Calculator size={17} /> Use in quote form
                </button>
              </div>
            )}
          </div>
          {step === 3 ? (
            <p className="alx-calc-hint" style={{ marginTop: 14 }}>{summaryText}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
