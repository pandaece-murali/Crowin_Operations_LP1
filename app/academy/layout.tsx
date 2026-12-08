import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hospital Billing, Health Insurance & RCM Courses in India | COWRIN Academy",
  description:
    "Paid certification programs in hospital billing, health insurance claims and revenue cycle management for graduates from any stream.",
};

export default function AcademyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className={plusJakartaSans.variable}>{children}</div>;
}
