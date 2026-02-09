import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-start md:justify-between md:text-left">
          <div className="max-w-md">
            <p className="text-sm font-medium text-foreground">Registered.co.zw</p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Registered.co.zw is an independent verification platform operated by
            Ngaatec and is not affiliated with the Government of Zimbabwe. For
            official government services, please contact the relevant
            Zimbabwean authorities directly.
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-6 md:justify-end" aria-label="Footer navigation">
            <Link
              href="/privacy"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Terms
            </Link>
            <Link
              href="/disclaimer"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Disclaimer
            </Link>
          </nav>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center">
          <p className="text-xs text-muted-foreground">
           &copy; {new Date().getFullYear()} {"Ngaatec. All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  );
}
