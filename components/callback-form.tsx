"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { PHONE, TEL } from "@/lib/site";
import { Lock } from "./icons";

type Field = { name: string; label: string; type?: string; placeholder?: string; autoComplete?: string; required?: boolean; options?: string[] };

const contact: Field[] = [
  { name: "name", label: "Full name", placeholder: "Jane Doe", autoComplete: "name", required: true },
  { name: "email", label: "Email", type: "email", placeholder: "you@email.com", autoComplete: "email", required: true },
  { name: "tel", label: "Phone", type: "tel", placeholder: "(555) 555-5555", autoComplete: "tel", required: true },
];
const insurance: Field[] = [
  { name: "payment", label: "Form of payment", options: ["Select one", "PPO Insurance", "POS Insurance", "EPO Insurance", "HMO Insurance", "Self Pay", "Medicaid / Medicare", "No Resources"] },
  { name: "company", label: "Insurance company", placeholder: "Company name", autoComplete: "off" },
  { name: "company-tel", label: "Insurance phone", type: "tel", placeholder: "(555) 555-5555", autoComplete: "off" },
];

function Form({ fields, button, children, columns }: { fields: Field[]; button: string; children: ReactNode; columns?: boolean }) {
  const [tried, setTried] = useState(false);
  /* TODO: connect to the clinic's intake system. Until then nothing is sent, and the visitor is told so. */
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
  };
  return (
    <form onSubmit={onSubmit} data-rv className="flex flex-col gap-4 rounded-[22px] bg-moss px-5 py-7 text-white lg:gap-5 lg:p-11">
      {children}
      <div className={`grid gap-4 lg:gap-5 ${columns ? "lg:grid-cols-2" : ""}`}>
        {fields.map(({ label, options, ...f }) => (
          <label key={f.name} className="field">
            {options ? <select name={f.name}>{options.map((o) => <option key={o}>{o}</option>)}</select> : <input type="text" {...f} />}
            <span>{label}</span>
          </label>
        ))}
      </div>
      <button type="submit" className="btn-clay mt-1 h-[54px] cursor-pointer text-[17px]">{button}</button>
      <div role="status" className="empty:absolute">
        {tried && (
          <p className="rounded-xl bg-white/10 px-4 py-3 text-[15px]">
            Online requests aren’t available yet and nothing was sent. Please call us at <a href={TEL} className="font-semibold text-white underline underline-offset-4">{PHONE}</a>, any time of day.
          </p>
        )}
      </div>
      <p className="flex items-center gap-1.5 text-[13px] text-[#dde1d3]"><Lock />Your information is kept confidential.</p>
    </form>
  );
}

export function CallbackForm() {
  return (
    <Form fields={contact} button="Request my callback">
      <div className="flex flex-col gap-1.5">
        <h2 className="font-serif text-[28px] leading-[1.15] font-medium lg:text-[36px] lg:leading-[1.1] lg:tracking-[-.01em]">Request a confidential callback</h2>
        <p className="text-[15px] text-[#e4e7dc]">Ready to get help? Leave your details and our team will call you.</p>
      </div>
    </Form>
  );
}

export function VerifyForm() {
  return (
    <Form fields={[...contact, ...insurance]} button="Verify my benefits" columns>
      <div className="flex flex-col gap-1.5">
        <h2 className="font-serif text-[28px] leading-[1.15] font-medium lg:text-[36px] lg:leading-[1.1] lg:tracking-[-.01em]">Verify insurance benefits</h2>
        <p className="text-[15px] text-[#e4e7dc]">Find out your personal options for treatment.</p>
      </div>
    </Form>
  );
}
