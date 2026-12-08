import Link from "next/link";

export function ReviewSubnav({
  active,
}: {
  active: "students" | "bank";
}) {
  const tabs: Array<{
    id: "students" | "bank";
    label: string;
    href: string;
  }> = [
    { id: "students", label: "Students", href: "/review" },
    { id: "bank", label: "Question Bank", href: "/review/bank" },
  ];

  return (
    <nav
      aria-label="Review Quest sections"
      className="grid grid-cols-2 border-b border-border"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === active;
        return (
          <Link
            key={tab.id}
            href={tab.href}
            aria-current={isActive ? "page" : undefined}
            className={`relative -mb-px flex min-h-12 cursor-pointer items-center justify-center border-b-[3px] px-4 py-3 text-center text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-base ${
              isActive
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
