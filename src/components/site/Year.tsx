import { connection } from "next/server";
import { Suspense } from "react";

async function CurrentYear() {
  await connection();
  return <span>{new Date().getFullYear()}</span>;
}

export function Year() {
  return (
    <Suspense fallback={<span>2026</span>}>
      <CurrentYear />
    </Suspense>
  );
}
