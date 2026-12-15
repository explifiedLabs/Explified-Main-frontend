import React, { useMemo } from "react";
import { useCMS } from "../../hooks/useCMS.jsx";

const GAME_ORDER = [
  {
    key: "coinscope",
    matches: ["coinscope"],
    accent: "#D6A64A",
    glow: "rgba(214,166,74,0.34)",
    gradient: "linear-gradient(145deg, #8A672E 0%, #392A17 62%, #101010 100%)",
  },
  {
    key: "launchcontrol",
    matches: ["launchcontrol"],
    accent: "#45B9F2",
    glow: "rgba(45,145,242,0.34)",
    gradient: "linear-gradient(145deg, #176CC0 0%, #102B53 62%, #101010 100%)",
  },
  {
    key: "oddoneout",
    matches: ["oddoneout"],
    accent: "#A9D88D",
    glow: "rgba(136,204,119,0.32)",
    gradient: "linear-gradient(145deg, #719B5F 0%, #243D2A 62%, #101010 100%)",
  },
  {
    key: "rockpaperscissors",
    matches: ["rockpaperscissor"],
    accent: "#79A7FF",
    glow: "rgba(71,119,238,0.36)",
    gradient: "linear-gradient(145deg, #4568C8 0%, #202C5A 62%, #101010 100%)",
  },
  {
    key: "memorymatch",
    matches: ["memorymatch"],
    accent: "#69D5B0",
    glow: "rgba(50,190,145,0.32)",
    gradient: "linear-gradient(145deg, #197D63 0%, #143D34 62%, #101010 100%)",
  },
];

const normalize = (value = "") =>
  String(value).toLowerCase().replace(/[^a-z0-9]/g, "");

// Match the same Games menu structure that the Navbar reads from the CMS API.
const getGamesMenuItems = (gamesMenu) => {
  if (!gamesMenu || typeof gamesMenu !== "object") return [];

  const items = [];
  if (Array.isArray(gamesMenu.items)) items.push(...gamesMenu.items);

  Object.entries(gamesMenu).forEach(([key, value]) => {
    if (key === "url" || key === "openInNewTab") return;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      if (Array.isArray(value.items)) items.push(...value.items);
    }
  });

  const seen = new Set();
  return items.filter((item) => {
    if (!item || typeof item !== "object") return false;
    const identity = `${normalize(item.title || item.name)}|${item.url || ""}`;
    if (seen.has(identity)) return false;
    seen.add(identity);
    return true;
  });
};

export default function GameAppsSection() {
  const { data, isLoading } = useCMS();

  const games = useMemo(() => {
    const header = data?.header || {};
    const gamesMenuKey = Object.keys(header).find(
      (key) => key.toLowerCase() === "games",
    );
    const menuItems = getGamesMenuItems(
      gamesMenuKey ? header[gamesMenuKey] : null,
    );

    return GAME_ORDER.map((definition) => {
      const item = menuItems.find((candidate) => {
        const name = normalize(candidate.title || candidate.name);
        const urlSlug = normalize(candidate.url || candidate.href || "");
        return definition.matches.some(
          (match) => name.includes(match) || urlSlug.includes(match),
        );
      });

      return item
        ? {
            ...definition,
            ...item,
            title: item.title || item.name,
            description: item.desc || item.description || "",
            icon: item.iconUrl || item.imageUrl || "",
            url: item.url || item.href || "",
          }
        : null;
    }).filter(Boolean);
  }, [data]);

  // Keep the section visible during the shared CMS request, then hide it only
  // when the request has completed and none of the requested games are configured.
  if (!isLoading && games.length === 0) return null;

  return (
    <section className="relative w-full overflow-hidden bg-[#050607] px-5 py-20 text-white sm:px-8 md:py-24">
      <style>{`
        @keyframes homepageCmsShimmer {
          0% { background-position: 100% 0; }
          100% { background-position: -100% 0; }
        }
      `}</style>
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute -top-32 left-[12%] h-72 w-72 rounded-full bg-[#23b5b5]/[0.06] blur-[110px]" />
        <div className="absolute -bottom-40 right-[8%] h-80 w-80 rounded-full bg-[#23b5b5]/[0.05] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-[1240px]">
        <div className="mb-10 md:mb-12">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-6 bg-[#23b5b5]" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#43c5c5]">
              Games
            </span>
          </div>

          <h2 className="max-w-[760px] text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[0.98] tracking-[-0.055em]">
            <span className="block text-white">Quick to learn.</span>
            <span className="block text-[#667176]">Hard to put down.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {isLoading
            ? Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={`game-skeleton-${index}`}
                  aria-hidden="true"
                  className="flex min-w-0 animate-pulse flex-col overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#0a1113]"
                >
                  <div
                    className="relative h-[228px] overflow-hidden"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(255,255,255,0.035) 0%, rgba(255,255,255,0.10) 50%, rgba(255,255,255,0.035) 100%)",
                      backgroundSize: "200% 100%",
                      animation: "homepageCmsShimmer 1.5s ease-in-out infinite",
                    }}
                  >
                    <div className="absolute bottom-4 left-4 h-5 w-16 rounded-md bg-white/[0.12]" />
                  </div>
                  <div className="flex min-h-[118px] flex-1 flex-col gap-3 p-4">
                    <div className="h-5 w-3/4 rounded-md bg-white/[0.12]" />
                    <div className="h-3 w-full rounded-md bg-white/[0.08]" />
                    <div className="h-3 w-2/3 rounded-md bg-white/[0.08]" />
                  </div>
                </div>
              ))
            : games.map((app) => {
            const Card = app.url ? "a" : "article";
            return (
              <Card
                key={`${app.key}-${app.url || app.title}`}
                href={app.url || undefined}
                target={app.openInNewTab ? "_blank" : undefined}
                rel={app.openInNewTab ? "noopener noreferrer" : undefined}
                className="group relative flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#0a1113] text-left transition duration-300 hover:-translate-y-1 hover:border-white/[0.2] hover:shadow-[0_18px_55px_rgba(0,0,0,0.38)]"
                style={{
                  textDecoration: "none",
                  cursor: app.url ? "pointer" : "default",
                }}
              >
                <div
                  className="relative flex h-[228px] items-center justify-center overflow-hidden"
                  style={{ background: app.gradient }}
                >
                  <div
                    className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[48px] transition duration-500 group-hover:scale-125"
                    style={{ backgroundColor: app.glow }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-white/[0.05] via-transparent to-black/35" />

                  {app.icon ? (
                    <img
                      src={app.icon}
                      alt={`${app.title} app icon`}
                      loading="lazy"
                      className="relative z-10 h-[92px] w-[92px] rounded-[22px] object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.38)] transition-transform duration-300 group-hover:scale-110"
                    />
                  ) : (
                    <div className="relative z-10 flex h-[92px] w-[92px] items-center justify-center rounded-[22px] border border-white/15 bg-black/20 text-2xl font-bold text-white/80">
                      {String(app.title || "").trim().slice(0, 2).toUpperCase()}
                    </div>
                  )}

                  <span className="absolute bottom-4 left-4 rounded-md border border-white/10 bg-black/35 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.1em] text-white/90 backdrop-blur-sm">
                    ANDROID
                  </span>
                </div>

                <div className="flex min-h-[118px] flex-1 flex-col p-4">
                  <h3 className="text-[17px] font-bold leading-snug tracking-tight text-white transition-colors group-hover:text-[#72d4d4]">
                    {app.title}
                  </h3>
                  {app.description ? (
                    <p className="mt-2 line-clamp-2 text-[13px] leading-[1.55] text-[#9aa5a8]">
                      {app.description}
                    </p>
                  ) : null}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
