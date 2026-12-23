import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Keystone Consultancy | Digital Solutions in Kolkata",
  description:
    "Meet Keystone Consultancy, a Kolkata-based technology partner for web and mobile development, custom software, AI, UI/UX design, and SEO.",
};

export default function AboutLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
