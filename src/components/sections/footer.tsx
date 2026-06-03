import { business, navItems } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-[#eadfcf] bg-[#fffaf2] py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div>
          <p className="text-xl font-bold tracking-[0.18em]">{business.name}</p>
          <p className="mt-2 text-sm text-[#6d6257]">{business.tagline}</p>
        </div>
        <p className="text-sm text-[#6d6257]">
          Copyright 2026 {business.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
