"use client";

import { useRef, useState } from "react";

const types = ["Website", "Mobile App", "Ecommerce", "Custom Software", "AI", "UI & UX"];

export function Brief({ className = "action", children }: { className?: string; children?: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState("");
  return (
    <>
      <button className={className} onClick={() => dialog.current?.showModal()}>
        {children ?? <>Submit a brief <span aria-hidden>→</span></>}
      </button>
      <dialog ref={dialog} aria-label="Project brief" className="brief" data-lenis-prevent
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}>
        <div className="brief-panel">
          <button className="brief-close" aria-label="Close brief" onClick={() => dialog.current?.close()}>×</button>
          <h2>Tell us about your project.</h2>
          <form onInput={() => setDraft("")} onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const message = Array.from(new Set(data.keys()))
              .map(name => [name, data.getAll(name).join(", ")])
              .filter(([, value]) => value)
              .map(([name, value]) => name + ": " + value).join("\n");
            setDraft(message);
          }}>
            {["Name", "Company", "Email", "Phone", "Budget", "Timeline"].map(field => (
              <label key={field}>{field}
                <input name={field} type={field === "Email" ? "email" : field === "Phone" ? "tel" : "text"}
                  required={field === "Name" || field === "Email"} />
              </label>
            ))}
            <fieldset>
              <legend>Type of project</legend>
              {types.map(type => (
                <label key={type}><input type="checkbox" name="Project" value={type}/><span>{type}</span></label>
              ))}
            </fieldset>
            <label className="wide">Tell us about the project
              <textarea name="Details" required rows={4} />
            </label>
            <label className="wide">How did you hear about us?<input name="Referral" /></label>
            <div className="wide">
              <button className="action">Prepare email <span aria-hidden>→</span></button>
              {draft && (
                <div className="brief-preview" role="status">
                  <p>{draft}</p>
                  <a href={"mailto:studio@example.com?subject=Project%20brief&body=" + encodeURIComponent(draft)}>
                    Open email draft ↗
                  </a>
                </div>
              )}
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
}
