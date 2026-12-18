"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { SITE } from "@/lib/data";

const TABS = ["OPD Visit", "Admission", "Visitors"] as const;

export default function PatientsGuide() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = e.key === "ArrowRight" ? (i + 1) % TABS.length : e.key === "ArrowLeft" ? (i - 1 + TABS.length) % TABS.length : -1;
    if (n < 0) return;
    setActive(n);
    refs.current[n]?.focus();
  };

  return (
    <section className="section patients" id="patients">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Patients &amp; Visitors</p>
          <h2 className="h-display">
            Your visit, <br />
            <strong>made simple.</strong>
          </h2>
        </div>

        <div className="tabs" role="tablist" aria-label="Patient guide">
          {TABS.map((t, i) => (
            <button
              key={t}
              role="tab"
              id={`tab-${i}`}
              aria-controls={`panel-${i}`}
              aria-selected={active === i}
              tabIndex={active === i ? 0 : -1}
              ref={(el) => { refs.current[i] = el; }}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="tab-panel" role="tabpanel" id="panel-0" aria-labelledby="tab-0" hidden={active !== 0}>
          <ol className="steps">
            <li><span>1</span><div><h4>Book ahead</h4><p>Call {SITE.phoneLabel} or request a call back; our team confirms the doctor and time.</p></div></li>
            <li><span>2</span><div><h4>Arrive 15 minutes early</h4><p>Registration at the front desk takes a few minutes – carry a photo ID and your mobile number.</p></div></li>
            <li><span>3</span><div><h4>Bring your history</h4><p>Previous prescriptions, test reports, X-ray and CT films, and a list of current medicines.</p></div></li>
            <li><span>4</span><div><h4>Tests &amp; follow-up</h4><p>Laboratory, X-ray, ultrasound and CT are in-house; your doctor reviews the reports and plans next steps.</p></div></li>
          </ol>
        </div>

        <div className="tab-panel" role="tabpanel" id="panel-1" aria-labelledby="tab-1" hidden={active !== 1}>
          <div className="checklist">
            <h4>What to bring for admission</h4>
            <ul>
              <li>Doctor’s admission advice</li>
              <li>Photo ID of the patient and attendant</li>
              <li>All earlier medical records and current medicines</li>
              <li>Insurance card / TPA details, if applicable</li>
              <li>Comfortable clothing and basic toiletries</li>
            </ul>
            <p className="muted">Insurance, TPA and government scheme details will be shared here once confirmed.</p>
          </div>
        </div>

        <div className="tab-panel" role="tabpanel" id="panel-2" aria-labelledby="tab-2" hidden={active !== 2}>
          <div className="checklist">
            <h4>Helping patients rest and recover</h4>
            <ul>
              <li>One attendant may stay with the patient; visitor passes are issued at reception</li>
              <li>Visits to ICU, CCU and the BMT unit are restricted to protect patients</li>
              <li>Please wash or sanitise your hands before and after meeting a patient</li>
              <li>Children and anyone with a cough, cold or fever should avoid visiting</li>
            </ul>
            <p className="muted">Visiting hours will be shared here before opening.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
