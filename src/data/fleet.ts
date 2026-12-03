/**
 * Fuhrpark.
 * Keine Nutzlasten, Laderaummaße oder Temperaturbereiche hinterlegen,
 * solange sie nicht vom Unternehmen bestätigt sind.
 *
 * Eigene Fotos: Dateien nach public/images/eigen/ legen,
 * hier mit kind "eigen" eintragen.
 */

export type PhotoKind = "platzhalter" | "eigen";

export type FleetPhoto = {
  src: string;
  alt: string;
  kind: PhotoKind;
};

export const vehicles = [
  { id: "transporter", image: "/images/transporter-35t.webp" },
  { id: "solo", image: "/images/fuhrpark/solo.webp" },
  { id: "curtain", image: "/images/fuhrpark/plane.webp" },
  { id: "reefer", image: "/images/leistungen/kuehl.webp" },
  { id: "drawbar", image: "/images/fuhrpark/haenger.webp" },
  { id: "swap", image: "/images/leistungen/wab.webp" },
] as const;

export const loadingOptions = [
  { id: "side", image: "/images/seitliche-beladung.webp" },
  { id: "top", image: "/images/beladung-von-oben.webp" },
  { id: "tail", image: "/images/ladebordwand.webp" },
  { id: "flexible" },
] as const;

export const ownFleetPhotos: FleetPhoto[] = [];
