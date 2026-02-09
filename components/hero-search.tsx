"use client";

import type React from "react";
import { useState } from "react";
import { Search } from "lucide-react";
import { SearchResults } from "@/components/search-results";

interface CompanyResult {
  status: "registered" | "not_found";
  companyName?: string;
  registrationNumber?: string;
  registrationDate?: string;
  entityType?: string;
  companyStatus?: string;
}

const MOCK_DATA: Record<string, CompanyResult> = {
  econet: {
    status: "registered",
    companyName: "Econet Wireless Zimbabwe Limited",
    registrationNumber: "ZW-2023-00481",
    registrationDate: "15 March 1998",
    entityType: "Private Limited Company",
    companyStatus: "Active",
  },
  delta: {
    status: "registered",
    companyName: "Delta Corporation Limited",
    registrationNumber: "ZW-1946-00012",
    registrationDate: "08 January 1946",
    entityType: "Public Limited Company",
    companyStatus: "Active",
  },
  ngaatec: {
    status: "registered",
    companyName: "Ngaatec (Private) Limited",
    registrationNumber: "ZW-2022-01274",
    registrationDate: "22 June 2022",
    entityType: "Private Limited Company",
    companyStatus: "Active",
  },
};

export function HeroSearch() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<CompanyResult | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setResult(null);

    setTimeout(() => {
      const normalizedQuery = query.toLowerCase().trim();
      const found = Object.entries(MOCK_DATA).find(
        ([key, val]) =>
          normalizedQuery.includes(key) ||
          val.registrationNumber?.toLowerCase() === normalizedQuery ||
          val.companyName?.toLowerCase().includes(normalizedQuery)
      );

      setResult(found ? found[1] : { status: "not_found" });
      setHasSearched(true);
      setIsSearching(false);
    }, 800);
  };

  return (
    <section id="verify" className="px-6 pb-16 pt-20 md:pb-24 md:pt-28">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="animate-fade-up text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-5xl">
          Verify Registered Companies in Zimbabwe
        </h1>
        <p className="mt-4 animate-fade-up text-base text-muted-foreground opacity-0 [animation-delay:150ms] md:text-lg">
          Check before you trust.
        </p>

        <form
          onSubmit={handleSearch}
          className="mt-10 animate-fade-up opacity-0 [animation-delay:300ms]"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="company-search" className="sr-only">
              Enter company name or registration number
            </label>
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="company-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter company name or registration number"
                className="w-full rounded-md border border-input bg-background py-3 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground transition-shadow focus:outline-none focus:ring-2 focus:ring-ring"
                autoComplete="off"
              />
            </div>
            <button
              type="submit"
              disabled={isSearching}
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50 disabled:active:scale-100"
            >
              {isSearching ? (
                <>
                  <svg
                    className="mr-2 h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                    <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
                  </svg>
                  Searching...
                </>
              ) : (
                "Verify"
              )}
            </button>
          </div>
        </form>

        {hasSearched && result && (
          <div className="mt-8 animate-scale-in">
            <SearchResults result={result} query={query} />
          </div>
        )}
      </div>
    </section>
  );
}
