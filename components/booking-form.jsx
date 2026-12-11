"use client";

import { useState } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { createViewingEmailUrl } from "@/lib/booking-email";

function getTodayDateString() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

const initialValues = {
  name: "",
  email: "",
  phone: "",
  preferredDate: "",
  message: "",
};

export function BookingForm() {
  const [values, setValues] = useState(initialValues);
  const [status, setStatus] = useState("idle");

  function update(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function submit(event) {
    event.preventDefault();
    setStatus("email-opened");
    window.location.href = createViewingEmailUrl(values);
  }

  if (status === "email-opened") {
    return (
      <div className="form-success" role="status">
        <span><Mail size={19} /></span>
        <div>
          <strong>Your email draft is ready.</strong>
          <p>Review the request in your email app and press Send. If it didn’t open, <a href={createViewingEmailUrl(values)}>open the draft</a>.</p>
        </div>
        <button type="button" onClick={() => setStatus("idle")}>Back to the form</button>
      </div>
    );
  }

  return (
    <form className="booking-form" onSubmit={submit}>
      <div className="form-field-row">
        <label className="form-field">
          <span>YOUR NAME</span>
          <input name="name" autoComplete="name" required minLength={2} maxLength={100} value={values.name} onChange={(event) => update("name", event.target.value)} placeholder="e.g. Ananya Shah" />
        </label>
        <label className="form-field">
          <span>EMAIL ADDRESS</span>
          <input name="email" type="email" autoComplete="email" required maxLength={254} value={values.email} onChange={(event) => update("email", event.target.value)} placeholder="you@example.com" />
        </label>
      </div>
      <div className="form-field-row">
        <label className="form-field">
          <span>PHONE NUMBER</span>
          <input name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={25} value={values.phone} onChange={(event) => update("phone", event.target.value)} placeholder="+91 98765 43210" />
        </label>
        <label className="form-field">
          <span>PREFERRED DATE <small>OPTIONAL</small></span>
          <input name="preferredDate" type="date" min={getTodayDateString()} value={values.preferredDate} onChange={(event) => update("preferredDate", event.target.value)} />
        </label>
      </div>
      <label className="form-field">
        <span>A NOTE FOR US <small>OPTIONAL</small></span>
        <textarea name="message" rows={2} maxLength={1000} value={values.message} onChange={(event) => update("message", event.target.value)} placeholder="What would you like to know?" />
      </label>
      <button className="button button-dark form-submit" type="submit">
        Open email to request a viewing <ArrowRight size={15} />
      </button>
      <p className="form-privacy">Your details are only used to arrange your visit. We never share your information.</p>
    </form>
  );
}
