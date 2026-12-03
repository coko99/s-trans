import type { de } from "./de";

type L10n<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends readonly (infer U)[]
      ? readonly L10n<U>[]
      : { [K in keyof T]: L10n<T[K]> };

export type Dictionary = L10n<typeof de>;
export type ServiceSlug = keyof typeof de.services;
export type VehicleId = keyof typeof de.vehicles;
export type LoadingId = keyof typeof de.loading;
export type FormErrorCode = keyof typeof de.form.errors;
export type GateErrorCode = keyof typeof de.gate.errors;
