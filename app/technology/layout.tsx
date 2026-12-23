import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technology Stack | Keystone Consultancy",
  description:
    "Explore the web, mobile, backend, and database technologies Keystone Consultancy uses to build reliable digital products.",
};

export default function TechnologyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
