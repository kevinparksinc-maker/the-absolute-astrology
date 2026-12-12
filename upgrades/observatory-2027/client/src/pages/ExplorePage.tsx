import { useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  Search,
  Orbit,
  Clock,
  Compass,
  Users,
  History,
  Telescope,
  Heart,
  ChartNoAxesCombined,
  Moon,
  X,
} from "lucide-react";
import { useProfileSession } from "@/contexts/ProfileSessionContext";
import { searchDirectory } from "@/config/appDirectory";

const icons: Record<string, typeof Orbit> = {
  "/profiles": Users,
  "/history": History,
  "/synastry": Heart,
  "/forecast": Clock,
  "/transit-sky": Orbit,
  "/sky": Telescope,
  "/zodiac-readings": Moon,
  "/sports-lab": ChartNoAxesCombined,
};
const GROUP_ORDER = ["Your Chart", "Timing", "Tools"] as const;

export default function ExplorePage() {
  const { profile } = useProfileSession();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const results = searchDirectory(query).filter(
    (item) => category === "All" || category === item.group,
  );
  const visibleGroups = GROUP_ORDER.filter((group) =>
    results.some((item) => item.group === group),
  );

  return (
    <main className="atlas-directory mx-auto max-w-5xl space-y-8 pb-20 pt-2 text-slate-100">
      <header className="atlas-banner atlas-moon space-y-1.5 border-b border-fuchsia-300/15 pb-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-rose-300">
          The Absolute · Directory
        </p>
        <h1 className="font-serif text-3xl font-semibold text-white sm:text-4xl">
          Explore the observatory
        </h1>
        <p className="max-w-xl text-sm leading-6 text-slate-300">
          Find a chart, compare two profiles or study the sky for a specific
          moment.
        </p>
      </header>

      <label className="block space-y-2">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
          Filter tools
        </span>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search profiles, timing, synastry, horary…"
            className="w-full rounded-xl border border-fuchsia-300/25 bg-[#0D0819] py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500"
          />
        </div>
      </label>

      <div className="atlas-filter" role="group" aria-label="Tool categories">
        {["All", ...GROUP_ORDER].map((name) => (
          <button
            key={name}
            aria-pressed={category === name}
            onClick={() => setCategory(name)}
          >
            {name}
          </button>
        ))}
        <span role="status">
          {results.length} {results.length === 1 ? "tool" : "tools"}
        </span>
      </div>
      <div className="space-y-8">
        {visibleGroups.map((group) => (
          <section key={group} className="space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#FDE68A]">
              {group}
            </h2>
            <div className="grid gap-3.5 sm:grid-cols-2">
              {results
                .filter((item) => item.group === group)
                .map((item) => {
                  const Icon = icons[item.href] ?? Compass;
                  return (
                    <Link
                      key={item.href}
                      href={
                        item.href === "/forecast" && !profile ? "/" : item.href
                      }
                      className="atlas-tool group flex flex-col justify-between gap-2 rounded-2xl border border-fuchsia-300/20 bg-[#140E24]/92 p-5 transition-colors hover:border-rose-300/45"
                    >
                      <Icon aria-hidden="true" />
                      <div className="space-y-1.5">
                        <h3 className="flex items-center justify-between gap-2 font-semibold text-white group-hover:text-[#FDE68A]">
                          <span>{item.title}</span>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-rose-300"
                            aria-hidden="true"
                          />
                        </h3>
                        <p className="text-sm leading-6 text-slate-400">
                          {item.href === "/forecast" && !profile
                            ? "Create a birth profile to view your forecast."
                            : item.description}
                        </p>
                      </div>
                    </Link>
                  );
                })}
            </div>
          </section>
        ))}
      </div>

      {!results.length && (
        <p
          role="status"
          className="rounded-xl border border-fuchsia-300/20 bg-[#140E24]/85 p-4 text-sm text-slate-400"
        >
          No matching tools.{" "}
          <button
            className="inline-flex items-center gap-1 text-amber-200"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
          >
            <X size={14} /> Clear filters
          </button>
        </p>
      )}
    </main>
  );
}
