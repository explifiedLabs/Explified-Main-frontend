import React, { useMemo, useState } from "react";
import * as LucideIcons from "lucide-react";
import { useCMS } from "../../hooks/useCMS.jsx";

const BRAND_STYLES = [
  {
    accent: "#D6AF31",
    glow: "rgba(214,175,49,0.16)",
    iconBackground: "linear-gradient(145deg, #D8AC2D, #8D6813)",
  },
  {
    accent: "#4778F3",
    glow: "rgba(71,120,243,0.17)",
    iconBackground: "linear-gradient(145deg, #3569E8, #183DAF)",
  },
  {
    accent: "#E34848",
    glow: "rgba(227,72,72,0.16)",
    iconBackground: "linear-gradient(145deg, #E34444, #A51F28)",
  },
  {
    accent: "#9564E9",
    glow: "rgba(149,100,233,0.17)",
    iconBackground: "linear-gradient(145deg, #8951DA, #5427A5)",
  },
  {
    accent: "#2DBDB4",
    glow: "rgba(45,189,180,0.17)",
    iconBackground: "linear-gradient(145deg, #2DBDB4, #13877F)",
  },
];

const normalize = (value = "") =>
  String(value).toLowerCase().replace(/[^a-z0-9]/g, "");

// This follows the same nested-groups / flat-items structure used by Navbar.jsx.
const getBrandItems = (brandsMenu) => {
  if (!brandsMenu || typeof brandsMenu !== "object") return [];

  const groups = Object.entries(brandsMenu)
    .filter(([key, value]) => {
      if (key === "url" || key === "openInNewTab" || key === "items") {
        return false;
      }
      if (!value || typeof value !== "object" || Array.isArray(value)) {
        return false;
      }
      return (
        value.title ||
        Array.isArray(value.items) ||
        value.imageUrl ||
        value.iconUrl
      );
    })
    .map(([key, value]) => ({
      title: value.title || key,
      items: Array.isArray(value.items) ? value.items : [],
    }));

  const groupedItems = groups.flatMap((group) =>
    group.items.map((item) => ({
      ...item,
      platform:
        item.platform || item.category || item.channel || group.title,
    })),
  );

  const flatItems = Array.isArray(brandsMenu.items)
    ? brandsMenu.items.map((item) => ({
        ...item,
        platform:
          item.platform || item.category || item.channel || "Brand",
      }))
    : [];

  const sourceItems = groupedItems.length > 0 ? groupedItems : flatItems;
  const seen = new Set();

  return sourceItems.filter((item) => {
    if (!item || typeof item !== "object") return false;
    const title = item.title || item.name;
    if (!title) return false;

    const identity = `${normalize(title)}|${item.url || item.href || ""}`;
    if (seen.has(identity)) return false;
    seen.add(identity);
    return true;
  });
};

const getIconComponent = (item) => {
  const rawName = item.iconName || item.icon || "";
  if (typeof rawName !== "string" || !rawName) return null;

  const pascalName = rawName
    .replace(/[-_ ]+/g, " ")
    .split(" ")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

  return LucideIcons[rawName] || LucideIcons[pascalName] || null;
};

function BrandArtwork({ item, style }) {
  const [imageFailed, setImageFailed] = useState(false);
  const iconUrl = item.iconUrl || item.imageUrl || item.logoUrl;
  const Icon = getIconComponent(item);
  const title = item.title || item.name || "Brand";

  return (
    <div
      className="relative flex h-[76px] w-[76px] shrink-0 items-center justify-center overflow-hidden rounded-[19px] border border-white/10 shadow-[0_10px_28px_rgba(0,0,0,0.3)]"
      style={{ background: style.iconBackground }}
    >
      {iconUrl && !imageFailed ? (
        <img
          src={iconUrl}
          alt={`${title} icon`}
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-contain p-2.5"
        />
      ) : Icon ? (
        <Icon size={34} strokeWidth={1.8} className="text-white" />
      ) : (
        <span className="text-[25px] font-extrabold tracking-tight text-white">
          {title.trim().slice(0, 2).toUpperCase()}
        </span>
      )}
    </div>
  );
}

export default function BrandsSection() {
  const { data, isLoading } = useCMS();

  const brands = useMemo(() => {
    const header = data?.header || {};
    const brandsKey = Object.keys(header).find(
      (key) => normalize(key) === "brands",
    );
    return getBrandItems(brandsKey ? header[brandsKey] : null);
  }, [data]);

  if (!isLoading && brands.length === 0) return null;

  return (
    <section className="relative w-full overflow-hidden bg-[#050607] px-5 py-20 text-white sm:px-8 md:py-24">
      <style>{`
        @keyframes homepageCmsShimmer {
          0% { background-position: 100% 0; }
          100% { background-position: -100% 0; }
        }
      `}</style>
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -top-32 left-[10%] h-72 w-72 rounded-full bg-[#23b5b5]/[0.055] blur-[115px]" />
        <div className="absolute -bottom-36 right-[8%] h-80 w-80 rounded-full bg-[#23b5b5]/[0.045] blur-[125px]" />
      </div>

      <div className="relative mx-auto max-w-[1240px]">
        <div className="mb-10 md:mb-12">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-6 bg-[#23b5b5]" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#43c5c5]">
              Brands
            </span>
          </div>

          <h2 className="max-w-[760px] text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[0.98] tracking-[-0.055em]">
            <span className="block text-white">Channels we grow</span>
            <span className="block text-[#667176]">for ourselves.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {isLoading
            ? Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={`brand-skeleton-${index}`}
                  aria-hidden="true"
                  className="relative flex min-h-[350px] min-w-0 animate-pulse flex-col overflow-hidden rounded-[24px] border border-white/[0.09] bg-[#0a1113] p-6"
                >
                  <div
                    className="h-[76px] w-[76px] rounded-[19px]"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0.13) 50%, rgba(255,255,255,0.045) 100%)",
                      backgroundSize: "200% 100%",
                      animation: "homepageCmsShimmer 1.5s ease-in-out infinite",
                    }}
                  />
                  <div className="mt-5 h-3 w-24 rounded-md bg-white/[0.10]" />
                  <div className="mt-5 h-5 w-4/5 rounded-md bg-white/[0.13]" />
                  <div className="mt-4 h-3 w-full rounded-md bg-white/[0.08]" />
                  <div className="mt-2 h-3 w-3/4 rounded-md bg-white/[0.08]" />
                  <div className="mt-auto pt-7">
                    <div className="h-4 w-12 rounded-md bg-white/[0.10]" />
                  </div>
                </div>
              ))
            : brands.map((brand, index) => {
            const style = BRAND_STYLES[index % BRAND_STYLES.length];
            const title = brand.title || brand.name;
            const description = brand.desc || brand.description || "";
            const url = brand.url || brand.href || "";
            const Card = url ? "a" : "article";

            return (
              <Card
                key={`${normalize(title)}-${url || index}`}
                href={url || undefined}
                target={brand.openInNewTab ? "_blank" : undefined}
                rel={brand.openInNewTab ? "noopener noreferrer" : undefined}
                className="group relative flex min-h-[350px] min-w-0 flex-col overflow-hidden rounded-[24px] border border-white/[0.09] bg-[#0a1113] p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-white/[0.19] hover:shadow-[0_18px_55px_rgba(0,0,0,0.38)]"
                style={{
                  textDecoration: "none",
                  cursor: url ? "pointer" : "default",
                }}
              >
                <div
                  className="pointer-events-none absolute -right-10 -top-12 h-44 w-44 rounded-full blur-[65px] transition duration-500 group-hover:scale-125"
                  style={{ backgroundColor: style.glow }}
                />

                <div className="relative z-10">
                  <BrandArtwork item={brand} style={style} />

                  <div className="mt-5 flex items-center gap-2.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: style.accent }}
                    />
                    <span className="text-[11px] font-bold uppercase tracking-[0.13em] text-[#879396]">
                      {brand.platform}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <h3 className="text-[19px] font-bold leading-snug tracking-tight text-white transition-colors group-hover:text-[#72d4d4]">
                      {title}
                    </h3>
                    {brand.tag ? (
                      <span className="inline-flex items-center rounded-md bg-[#23b5b5] px-2 py-1 text-[9px] font-extrabold uppercase leading-none tracking-wide text-[#041011]">
                        {brand.tag}
                      </span>
                    ) : null}
                  </div>

                  {description ? (
                    <p className="mt-4 line-clamp-3 text-[14px] leading-[1.65] text-[#9aa5a8]">
                      {description}
                    </p>
                  ) : null}
                </div>

                {url ? (
                  <span className="relative z-10 mt-auto inline-flex items-center gap-1 pt-7 text-[13px] font-bold text-[#43c5c5] transition-colors group-hover:text-[#8ce5e5]">
                    Visit
                    <LucideIcons.ArrowUpRight
                      size={15}
                      strokeWidth={2.4}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                ) : null}
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
