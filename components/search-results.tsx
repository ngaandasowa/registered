interface CompanyResult {
  status: "registered" | "not_found";
  companyName?: string;
  registrationNumber?: string;
  registrationDate?: string;
  entityType?: string;
  companyStatus?: string;
}

interface SearchResultsProps {
  result: CompanyResult;
  query: string;
}

export function SearchResults({ result, query }: SearchResultsProps) {
  if (result.status === "not_found") {
    return (
      <div className="rounded-md border border-border bg-background p-6 text-left">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-muted">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="8" cy="8" r="6" />
              <path d="M6 6l4 4M10 6l-4 4" />
            </svg>
          </span>
          <div>
            <p className="text-sm font-medium text-foreground">Not Found</p>
            <p className="text-sm text-muted-foreground">
              {'No registered company matching "'}{query}{'" was found in our records.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-md border border-border bg-background p-6 text-left">
      <div className="mb-5 flex items-center gap-3">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-background">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 8l3 3 5-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div>
          <p className="text-sm font-medium text-foreground">Registered</p>
          <p className="text-sm text-muted-foreground">
            This company is registered in Zimbabwe.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <ResultField label="Company Name" value={result.companyName} />
        <ResultField label="Registration Number" value={result.registrationNumber} />
        <ResultField label="Registration Date" value={result.registrationDate} />
        <ResultField label="Entity Type" value={result.entityType} />
        <ResultField label="Status" value={result.companyStatus} />
      </div>
    </div>
  );
}

function ResultField({ label, value }: { label: string; value?: string }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <p className="text-sm text-foreground">{value ?? "N/A"}</p>
    </div>
  );
}
