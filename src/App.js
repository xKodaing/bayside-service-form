import { useState } from "react";

const STEPS = [
  {
    id: "cart_info",
    title: "Cart Information",
    icon: "🛻",
    fields: [
      { id: "year", label: "Year", type: "text", placeholder: "e.g. 2019" },
      {
        id: "make",
        label: "Make",
        type: "select",
        options: ["Club Car", "EzGo", "Yamaha", "Star EV", "Advanced EV", "Icon", "Tomberlin", "Other"],
      },
      { id: "model", label: "Model", type: "text", placeholder: "e.g. Onward, RXV, Drive2" },
      {
        id: "battery_type",
        label: "Battery Type",
        type: "select",
        options: ["Lead Acid (flooded)", "AGM", "Lithium", "Unknown"],
      },
      { id: "voltage", label: "System Voltage", type: "select", options: ["36V", "48V", "72V", "Unknown"] },
      { id: "customer_name", label: "Customer Name", type: "text", placeholder: "Full name" },
      { id: "customer_phone", label: "Phone Number", type: "text", placeholder: "(850) 555-0000" },
      { id: "unit_number", label: "Unit / Tag #", type: "text", placeholder: "Optional – resort unit or cart tag" },
    ],
  },
  {
    id: "complaint",
    title: "Primary Complaint",
    icon: "⚠️",
    fields: [
      {
        id: "complaint_category",
        label: "What category best describes the issue?",
        type: "select",
        options: [
          "No start / no power",
          "Speed or performance loss",
          "Charging problem",
          "Strange noise",
          "Strange smell",
          "Vibration / shaking",
          "Electrical / lights / accessories",
          "Brake / mechanical",
          "Multiple issues",
          "Other",
        ],
      },
      {
        id: "complaint_description",
        label: "In the customer's own words — what's wrong?",
        type: "textarea",
        placeholder: "e.g. 'Cart won't move when I press the pedal, just beeps twice and stops'",
      },
    ],
  },
  {
    id: "when_where",
    title: "When & Where It Happens",
    icon: "🔍",
    fields: [
      {
        id: "when_occurs",
        label: "When does the issue occur?",
        type: "multicheck",
        options: [
          "Every time",
          "Intermittently / random",
          "Only on hills / inclines",
          "Only when fully loaded",
          "Only after driving a while (heat-related)",
          "Only when first starting (cold)",
          "Only after charging",
          "Only when charging",
        ],
      },
      {
        id: "how_long",
        label: "How long has this been happening?",
        type: "select",
        options: ["Just started today", "A few days", "1–2 weeks", "Several weeks", "1–3 months", "Longer than 3 months"],
      },
      {
        id: "getting_worse",
        label: "Is it getting worse over time?",
        type: "select",
        options: ["Yes, progressively worse", "No, stays the same", "Comes and goes", "Not sure"],
      },
      {
        id: "last_worked",
        label: "When did it last work normally?",
        type: "textarea",
        placeholder: "e.g. 'Worked fine two days ago, parked it overnight and now it won't move'",
      },
    ],
  },
  {
    id: "details",
    title: "Symptom Details",
    icon: "🔎",
    fields: [
      {
        id: "warning_lights",
        label: "Any warning lights, codes, or beep sequences?",
        type: "textarea",
        placeholder: "e.g. 'Flashes 3 times on the dash', 'Beeps twice then stops', 'Red light on charger'",
      },
      {
        id: "noise_description",
        label: "If there's a noise — describe it",
        type: "select",
        options: [
          "N/A – no noise",
          "Clicking",
          "Grinding",
          "Whining / high-pitched",
          "Clunking",
          "Buzzing / humming",
          "Popping",
          "Squealing (brakes)",
          "Multiple noises",
        ],
      },
      {
        id: "noise_location",
        label: "Where does the noise or symptom seem to come from?",
        type: "select",
        options: [
          "N/A",
          "Front of cart",
          "Rear of cart",
          "Under the seat (batteries/controller area)",
          "Pedal / floor area",
          "Wheels / axle",
          "Not sure",
        ],
      },
      {
        id: "smell_description",
        label: "If there's a smell — describe it",
        type: "select",
        options: [
          "N/A – no smell",
          "Burning plastic / electrical",
          "Rotten egg / sulfur (battery)",
          "Burning rubber",
          "Burning metal",
          "Chemical / acidic",
          "Not sure how to describe it",
        ],
      },
      {
        id: "recent_service",
        label: "Any recent service, repairs, or modifications before this started?",
        type: "textarea",
        placeholder: "e.g. 'Got new batteries 3 months ago', 'Someone installed a light kit', 'No recent work'",
      },
    ],
  },
  {
    id: "charging",
    title: "Charging & Battery",
    icon: "🔋",
    fields: [
      {
        id: "charges_normally",
        label: "Does the cart charge when plugged in?",
        type: "select",
        options: [
          "Yes, charges and finishes normally",
          "Charger clicks on then immediately shuts off",
          "Charger runs but never finishes / always on",
          "Charger shows error / red light",
          "Doesn't charge at all",
          "Haven't tried",
          "Unknown",
        ],
      },
      {
        id: "charge_frequency",
        label: "How often does the customer charge?",
        type: "select",
        options: [
          "Every night regardless of use",
          "Only when the battery meter is low",
          "Inconsistently / forgets to charge",
          "Unknown",
        ],
      },
      {
        id: "battery_age",
        label: "Approximate battery age",
        type: "select",
        options: ["Less than 1 year", "1–2 years", "2–3 years", "3–5 years", "5+ years", "Unknown"],
      },
      {
        id: "battery_issues",
        label: "Any known battery issues?",
        type: "textarea",
        placeholder: "e.g. 'One battery gets hot', 'Noticed corrosion on terminals', 'Range seems shorter lately'",
      },
    ],
  },
  {
    id: "additional",
    title: "Additional Notes",
    icon: "📝",
    fields: [
      {
        id: "customer_attempts",
        label: "Has the customer tried anything to fix it themselves?",
        type: "textarea",
        placeholder: "e.g. 'Reset the charger', 'Wiggled some wires', 'Nothing', 'Took it to someone else first'",
      },
      {
        id: "urgency",
        label: "Customer urgency",
        type: "select",
        options: [
          "ASAP – primary transportation in resort",
          "Moderate – would like it done this week",
          "Low – no rush, whenever you can",
        ],
      },
      {
        id: "authorization",
        label: "Pre-authorized diagnostic / repair limit?",
        type: "select",
        options: [
          "Diagnostic only – call before any work",
          "Up to $100 without calling",
          "Up to $250 without calling",
          "Up to $500 without calling",
          "Proceed with full repair – will trust recommendation",
        ],
      },
      {
        id: "extra_notes",
        label: "Anything else the tech should know?",
        type: "textarea",
        placeholder: "Any other context, customer concerns, or special instructions",
      },
    ],
  },
];

function Field({ field, value, onChange }) {
  const base = {
    width: "100%",
    background: "#1f1f1f",
    border: "1px solid #3d3d3d",
    borderRadius: 8,
    padding: "10px 12px",
    color: "#e7e5e4",
    fontSize: 14,
    fontFamily: "Georgia, serif",
    boxSizing: "border-box",
    outline: "none",
  };

  if (field.type === "text") {
    return (
      <input
        style={base}
        placeholder={field.placeholder}
        value={value || ""}
        onChange={(e) => onChange(field.id, e.target.value)}
      />
    );
  }

  if (field.type === "textarea") {
    return (
      <textarea
        style={{ ...base, resize: "none", height: 80 }}
        placeholder={field.placeholder}
        value={value || ""}
        onChange={(e) => onChange(field.id, e.target.value)}
      />
    );
  }

  if (field.type === "select") {
    return (
      <select
        style={{ ...base, cursor: "pointer" }}
        value={value || ""}
        onChange={(e) => onChange(field.id, e.target.value)}
      >
        <option value="">— Select —</option>
        {field.options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    );
  }

  if (field.type === "multicheck") {
    const selected = value || [];
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {field.options.map((o) => (
          <label key={o} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: 4,
                border: selected.includes(o) ? "2px solid #f59e0b" : "2px solid #555",
                background: selected.includes(o) ? "#f59e0b" : "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                cursor: "pointer",
              }}
              onClick={() => {
                const next = selected.includes(o)
                  ? selected.filter((x) => x !== o)
                  : [...selected, o];
                onChange(field.id, next);
              }}
            >
              {selected.includes(o) && <span style={{ color: "#1c1400", fontSize: 12, fontWeight: 700 }}>✓</span>}
            </div>
            <span style={{ color: "#d4cfc9", fontSize: 14 }}>{o}</span>
          </label>
        ))}
      </div>
    );
  }

  return null;
}

function generateWriteUp(data) {
  const f = data;
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", { weekday: "short", year: "numeric", month: "short", day: "numeric" });
  const timeStr = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  const cartId = [f.year, f.make, f.model].filter(Boolean).join(" ") || "Golf Cart";
  const batteryInfo = [f.voltage, f.battery_type].filter(Boolean).join(" / ") || "Unknown battery config";
  const customerInfo = [f.customer_name, f.customer_phone, f.unit_number ? `Unit: ${f.unit_number}` : ""].filter(Boolean).join(" | ");
  const whenList = Array.isArray(f.when_occurs) && f.when_occurs.length ? f.when_occurs.join("; ") : "Not specified";

  let sections = [];

  sections.push(`DATE: ${dateStr} at ${timeStr}`);
  sections.push(`VEHICLE: ${cartId} | ${batteryInfo}`);
  if (customerInfo) sections.push(`CUSTOMER: ${customerInfo}`);
  sections.push("");

  sections.push("── COMPLAINT ─────────────────────────────────");
  sections.push(`Category: ${f.complaint_category || "Not specified"}`);
  if (f.complaint_description) sections.push(`Customer Statement: "${f.complaint_description}"`);
  sections.push("");

  sections.push("── SYMPTOM PROFILE ───────────────────────────");
  sections.push(`Occurrence: ${whenList}`);
  sections.push(`Duration: ${f.how_long || "Not specified"}`);
  sections.push(`Progression: ${f.getting_worse || "Not specified"}`);
  if (f.last_worked) sections.push(`Last Normal Operation: ${f.last_worked}`);
  sections.push("");

  if (f.noise_description && f.noise_description !== "N/A – no noise") {
    sections.push("── NOISE ─────────────────────────────────────");
    sections.push(`Type: ${f.noise_description}`);
    if (f.noise_location && f.noise_location !== "N/A") sections.push(`Location: ${f.noise_location}`);
    sections.push("");
  }

  if (f.smell_description && f.smell_description !== "N/A – no smell") {
    sections.push("── SMELL ─────────────────────────────────────");
    sections.push(`Type: ${f.smell_description}`);
    sections.push("");
  }

  if (f.warning_lights) {
    sections.push("── FAULT INDICATORS ──────────────────────────");
    sections.push(f.warning_lights);
    sections.push("");
  }

  sections.push("── CHARGING & BATTERY ────────────────────────");
  sections.push(`Charger Behavior: ${f.charges_normally || "Not specified"}`);
  sections.push(`Charge Habits: ${f.charge_frequency || "Not specified"}`);
  sections.push(`Battery Age (approx): ${f.battery_age || "Unknown"}`);
  if (f.battery_issues) sections.push(`Battery Notes: ${f.battery_issues}`);
  sections.push("");

  if (f.recent_service) {
    sections.push("── RECENT HISTORY ────────────────────────────");
    sections.push(f.recent_service);
    sections.push("");
  }

  if (f.customer_attempts) {
    sections.push("── CUSTOMER SELF-DIAGNOSIS / ATTEMPTS ────────");
    sections.push(f.customer_attempts);
    sections.push("");
  }

  sections.push("── AUTHORIZATION & PRIORITY ──────────────────");
  sections.push(`Urgency: ${f.urgency || "Not specified"}`);
  sections.push(`Auth Limit: ${f.authorization || "Not specified"}`);
  if (f.extra_notes) sections.push(`Additional Notes: ${f.extra_notes}`);

  return sections.join("\n");
}

export default function App() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({});
  const [writeUp, setWriteUp] = useState(null);
  const [copied, setCopied] = useState(false);

  const currentStep = STEPS[step];
  const isLast = step === STEPS.length - 1;
  const progress = ((step) / STEPS.length) * 100;

  function handleChange(id, val) {
    setData((prev) => ({ ...prev, [id]: val }));
  }

  function handleFinish() {
    setWriteUp(generateWriteUp(data));
  }

  function handleCopy(text) {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handlePrint() {
    window.print();
  }

  function handleReset() {
    setStep(0);
    setData({});
    setWriteUp(null);
  }

  if (writeUp) {
    return (
      <>
        <style>{`
          @media print {
            .no-print { display: none !important; }
            .print-show { display: block !important; }
            body { background: #fff !important; margin: 0; padding: 0; }
            .print-wrapper { background: #fff !important; padding: 32px !important; }
            .print-header { display: block !important; text-align: center; border-bottom: 2px solid #000; padding-bottom: 12px; margin-bottom: 20px; }
            .print-header h1 { color: #000 !important; font-size: 20px !important; margin: 4px 0 !important; font-family: Georgia, serif; }
            .print-header p { color: #444 !important; font-size: 12px !important; margin: 0 !important; }
            .print-body { color: #000 !important; background: #fff !important; font-size: 12px !important; line-height: 1.8 !important; padding: 0 !important; border: none !important; }
          }
        `}</style>

        <div className="print-wrapper" style={{ fontFamily: "Georgia, serif", background: "#111", minHeight: "100vh", padding: "24px 16px" }}>
          <div style={{ maxWidth: 680, margin: "0 auto" }}>

            {/* Screen-only header */}
            <div className="no-print" style={{ textAlign: "center", marginBottom: 28 }}>
              <div style={{ fontSize: 10, letterSpacing: 5, color: "#a16207", textTransform: "uppercase", marginBottom: 4 }}>BaySide Gulf Carts</div>
              <h1 style={{ fontSize: 24, fontWeight: 700, color: "#f5f0e8", margin: "0 0 4px" }}>Service Ticket Form</h1>
              <p style={{ color: "#78716c", fontSize: 13, margin: 0 }}>Copy and paste directly into Shopmonkey</p>
            </div>

            {/* Print-only header */}
            <div className="print-header" style={{ display: "none" }}>
              <h1>BaySide Gulf Carts</h1>
              <p>Service Ticket — Technician Work Order</p>
            </div>

            {/* Card */}
            <div style={{ background: "#1a1a1a", border: "1px solid #3d2b00", borderRadius: 14, overflow: "hidden", marginBottom: 16 }}>

              {/* Top toolbar */}
              <div className="no-print" style={{ background: "#1c1400", borderBottom: "1px solid #3d2b00", padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <span style={{ color: "#f59e0b", fontSize: 12, fontWeight: 700, letterSpacing: 2, fontFamily: "monospace" }}>
                  📋 REPAIR ORDER NOTES
                </span>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={handlePrint} style={{ background: "#292524", border: "1px solid #44403c", borderRadius: 8, color: "#e7e5e4", padding: "8px 16px", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "Georgia, serif" }}>
                    🖨️ Print
                  </button>
                  <button onClick={() => handleCopy(writeUp)} style={{ background: copied ? "#14532d" : "#f59e0b", border: "none", borderRadius: 8, color: copied ? "#86efac" : "#1c1400", padding: "8px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "Georgia, serif", transition: "all 0.2s" }}>
                    {copied ? "✓ Copied!" : "Copy to Clipboard"}
                  </button>
                </div>
              </div>

              {/* Write-up text */}
              <pre className="print-body" style={{ color: "#e7e5e4", fontSize: 13, lineHeight: 1.8, whiteSpace: "pre-wrap", margin: 0, padding: "24px", fontFamily: "monospace", background: "transparent" }}>
                {writeUp}
              </pre>

              {/* Bottom toolbar */}
              <div className="no-print" style={{ borderTop: "1px solid #292524", padding: "14px 20px", display: "flex", justifyContent: "flex-end", gap: 8 }}>
                <button onClick={handlePrint} style={{ background: "#292524", border: "1px solid #44403c", borderRadius: 8, color: "#e7e5e4", padding: "8px 16px", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "Georgia, serif" }}>
                  🖨️ Print
                </button>
                <button onClick={() => handleCopy(writeUp)} style={{ background: copied ? "#14532d" : "#f59e0b", border: "none", borderRadius: 8, color: copied ? "#86efac" : "#1c1400", padding: "8px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "Georgia, serif" }}>
                  {copied ? "✓ Copied!" : "Copy to Clipboard"}
                </button>
              </div>
            </div>

            <button className="no-print" onClick={handleReset} style={{ width: "100%", background: "transparent", border: "1px solid #44403c", borderRadius: 10, color: "#a8a29e", padding: "14px", fontSize: 14, cursor: "pointer", fontFamily: "Georgia, serif" }}>
              + Start New Work Order
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <div style={{ fontFamily: "Georgia, serif", background: "#111", minHeight: "100vh", padding: "24px 16px" }}>
      <div style={{ maxWidth: 620, margin: "0 auto" }}>

        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 10, letterSpacing: 5, color: "#a16207", textTransform: "uppercase", marginBottom: 4 }}>BaySide Gulf Carts</div>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: "#f5f0e8", margin: "0 0 4px" }}>Service Ticket Form</h1>
          <p style={{ color: "#78716c", fontSize: 13, margin: 0 }}>Collect details to generate a technician-ready work order</p>
        </div>

        <div style={{ marginBottom: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ color: "#78716c", fontSize: 11, letterSpacing: 1 }}>STEP {step + 1} OF {STEPS.length}</span>
            <span style={{ color: "#a16207", fontSize: 11 }}>{STEPS[step].icon} {STEPS[step].title}</span>
          </div>
          <div style={{ height: 3, background: "#292524", borderRadius: 99 }}>
            <div style={{ height: "100%", background: "linear-gradient(90deg, #92400e, #f59e0b)", borderRadius: 99, width: `${progress}%`, transition: "width 0.3s ease" }} />
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 10, justifyContent: "center" }}>
            {STEPS.map((s, i) => (
              <div key={i} onClick={() => i < step && setStep(i)} title={s.title} style={{ width: 28, height: 28, borderRadius: "50%", background: i < step ? "#92400e" : i === step ? "#f59e0b" : "#292524", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, cursor: i < step ? "pointer" : "default", transition: "background 0.2s", color: i === step ? "#1c1400" : "#fff", fontWeight: 700 }}>
                {i < step ? "✓" : s.icon}
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: "#1a1a1a", border: "1px solid #292524", borderRadius: 14, padding: 24, marginBottom: 20 }}>
          <h2 style={{ color: "#f5f0e8", fontSize: 18, margin: "0 0 20px", fontWeight: 600 }}>
            {currentStep.icon} {currentStep.title}
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {currentStep.fields.map((field) => (
              <div key={field.id}>
                <label style={{ display: "block", color: "#a8a29e", fontSize: 11, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>
                  {field.label}
                </label>
                <Field field={field} value={data[field.id]} onChange={handleChange} />
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          {step > 0 && (
            <button onClick={() => setStep((s) => s - 1)} style={{ flex: 1, background: "transparent", border: "1px solid #44403c", borderRadius: 10, color: "#a8a29e", padding: "13px", fontSize: 14, cursor: "pointer", fontFamily: "Georgia, serif" }}>
              ← Back
            </button>
          )}
          <button onClick={() => isLast ? handleFinish() : setStep((s) => s + 1)} style={{ flex: 2, background: "linear-gradient(135deg, #92400e, #b45309)", border: "none", borderRadius: 10, color: "#fef3c7", padding: "13px", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "Georgia, serif", letterSpacing: 0.5 }}>
            {isLast ? "Generate Work Order ⚡" : "Continue →"}
          </button>
        </div>

        <p style={{ textAlign: "center", color: "#57534e", fontSize: 11, marginTop: 14 }}>
          All fields optional — more detail = better tech write-up
        </p>
      </div>
    </div>
  );
}