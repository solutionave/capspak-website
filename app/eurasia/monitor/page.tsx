import Link from "next/link";
import { Metadata } from "next";
import { eurasiaMonitorIssues } from "../../../lib/eurasiaMonitor";

export const metadata: Metadata = {
  title: "Eurasia Monitor",
  description:
    "CAPES-Eurasia News Monitor — political, diplomatic, economic and defence developments across Russia, Central Asia, the Caucasus and Eastern Europe.",
};

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function EurasiaMonitorPage() {
  return (
    <div className="w-full min-h-screen bg-[#f1f4f8] py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/eurasia"
          className="text-sm text-[#4d7a9e] hover:underline"
        >
          ← Eurasia Chapter
        </Link>

        <h1 className="mt-4 text-2xl md:text-3xl font-bold tracking-tight text-[#001D3D] uppercase">
          Eurasia Monitor
        </h1>
        <p className="mt-3 text-sm md:text-base text-neutral-600">
          Regional tracking of political, diplomatic, economic and defence
          developments across Eurasia.
        </p>

        {eurasiaMonitorIssues.map((issue) => (
          <article key={issue.id} className="mt-10">
            <header className="border-b border-[#669bbc]/40 pb-3">
              <h2 className="text-xl font-semibold text-[#001D3D]">
                {issue.title}
              </h2>
              <p className="text-sm text-neutral-500">
                Dated: {formatDate(issue.date)}
              </p>
              {issue.docUrl && (
                <a
                  href={issue.docUrl}
                  download
                  className="mt-2 inline-block text-sm font-medium text-[#4d7a9e] hover:underline"
                >
                  Download Word document ↓
                </a>
              )}
            </header>

            {issue.sections.map((section) => (
              <section key={section.category} className="mt-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-[#4d7a9e]">
                  {section.category}
                </h3>
                <ul className="mt-3 space-y-3">
                  {section.items.map((item) => (
                    <li
                      key={item.href}
                      className="rounded-md bg-white p-4 shadow-sm border border-black/5"
                    >
                      <p className="text-sm md:text-base text-neutral-800">
                        {item.text}
                      </p>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block text-sm text-[#4d7a9e] hover:underline"
                      >
                        Read source →
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </article>
        ))}
      </div>
    </div>
  );
}
