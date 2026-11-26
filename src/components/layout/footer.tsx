"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/brand-logo";

const footerLinks = {
  Product: [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  Account: [
    { label: "Sign in", href: "/login" },
    { label: "Create a workspace", href: "/register" },
  ],
};

const footerlessRoutes = [
  "/dashboard",
  "/departments",
  "/members",
  "/invitations",
  "/organization",
  "/settings",
  "/assessments",
  "/reports",
  "/profile",
  "/onboarding",
  "/login",
  "/register",
  "/verify-email",
  "/verify-success",
];

export function Footer() {
  const pathname = usePathname();

  const hideFooter = footerlessRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  if (hideFooter) {
    return null;
  }

  return (
    <footer className="border-t border-[#36505D] bg-ink text-white" role="contentinfo">
      <div className="container-wide px-4 pb-10 pt-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4 w-fit"><BrandLogo inverse /></div>
            <p className="max-w-xs text-sm leading-6 text-[#CBD6DA]">
              A workspace for organising cybersecurity assessments, team workflows, and progress.
            </p>
          </div>
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-green-light">
                {category}
              </h2>
              <ul className="space-y-3" role="list">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="inline-flex min-h-8 items-center text-sm text-[#D8E0E3] transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-light"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-[#36505D]">
        <div className="container-wide px-4 py-5 sm:px-6 lg:px-8">
          <p className="text-xs text-[#CBD6DA]">
            &copy; {new Date().getFullYear()} CyberGuard. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
