import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Keystone Consultancy | Start a Digital Project",
  description:
    "Contact Keystone Consultancy in Dum Dum, Kolkata to discuss website development, app development, custom software, AI, SEO, and digital marketing projects.",
};

export default function ContactLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
