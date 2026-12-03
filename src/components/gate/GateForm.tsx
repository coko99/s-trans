"use client";

import { useState, type FormEvent } from "react";
import { useI18n } from "@/i18n/provider";
import type { GateErrorCode } from "@/i18n/types";

export function GateForm({ nextPath }: { nextPath: string }) {
  const { dict } = useI18n();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/zugang", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, next: nextPath }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: GateErrorCode; next?: string };
      if (data.ok) {
        window.location.assign(data.next || "/de");
        return;
      }
      setError(data.error ? dict.gate.errors[data.error] : dict.gate.errors.wrong);
      setPending(false);
    } catch {
      setError(dict.gate.errors.connection);
      setPending(false);
    }
  }

  return (
    <form className="mt-8" onSubmit={onSubmit}>
      <label className="field">
        <span className="field-label text-white/70">{dict.gate.label}</span>
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          inputMode="numeric"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          className="!bg-white/80"
        />
      </label>
      {error ? (
        <p className="mt-3 text-sm text-[#f0c7c2]" role="alert">
          {error}
        </p>
      ) : null}
      <button type="submit" className="btn btn-light mt-5 w-full" disabled={pending}>
        {pending ? dict.gate.checking : dict.gate.open}
      </button>
    </form>
  );
}
