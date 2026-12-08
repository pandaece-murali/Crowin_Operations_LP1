import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hospital Billing, Health Insurance & RCM Courses in India | COWRIN Academy",
  description:
    "Paid certification programs in hospital billing, health insurance claims and revenue cycle management for graduates from any stream.",
};

export default function AcademyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
