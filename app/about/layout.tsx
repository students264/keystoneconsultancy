import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Keystone Consultancy | Website Developers in Kolkata",
  description:
    "Learn how Keystone Consultancy plans, designs and builds clear, mobile-friendly websites for startups, local businesses and growing companies in Kolkata.",
};

export default function AboutLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
