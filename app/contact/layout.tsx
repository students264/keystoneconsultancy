import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Keystone Consultancy | Website Development Kolkata",
  description:
    "Contact Keystone Consultancy to discuss a new website, redesign, online store or maintenance in Kolkata. Request your free consultation with a few details.",
};

export default function ContactLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
