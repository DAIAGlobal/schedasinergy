import type { ReactNode } from "react";

/** Punto de entrada visual; solo composición de la interfaz. */
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="it"><body>{children}</body></html>;
}
