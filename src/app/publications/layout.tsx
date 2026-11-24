import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  alternates: { canonical: "/publications/" },
};

export default function PublicationsLayout({ children }: { children: ReactNode }) {
  return children;
}
