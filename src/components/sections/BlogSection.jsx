import React, { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

const SITE_ID = "69c67e3f225219428111ab74";
const POSTS_API = "https://cmsapi-pf6diz22ka-uc.a.run.app/api/posts";
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=100&w=2564&auto=format&fit=crop";

export default function BlogSection() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const fetchLatestPosts = async () => {
      try {
        const response = await fetch(POSTS_API, {
          headers: { "x-site-id": SITE_ID },
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Unable to load blog posts (${response.status})`);
        }

        const data = await response.json();
        if (data?.success && Array.isArray(data.posts)) {
          // Match the published-post visibility and fields used by BlogPage.jsx.
          const latestPosts = data.posts
            .filter((post) => post && post.status !== "draft")
            .slice(0, 3)
            .map((post, index) => ({
              id: post._id || `post-${index}`,
              slug: post.slug || `article-${index}`,
              title: post.title || "Untitled Insight",
              excerpt:
                post.excerpt || "Read this article to discover more insights.",
              coverImage: post.coverImage || FALLBACK_IMAGE,
              category:
                post.categories && post.categories.length > 0
                  ? post.categories[0].toUpperCase()
                  : "GENERAL",
            }));

          setPosts(latestPosts);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error fetching homepage blog posts:", error);
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    fetchLatestPosts();
    return () => controller.abort();
  }, []);

  if (!isLoading && posts.length === 0) return null;

  return (
    <section className="relative w-full overflow-hidden bg-[#050607] px-5 py-20 text-white sm:px-8 md:py-24">
      <style>{`
        @keyframes homepageCmsShimmer {
          0% { background-position: 100% 0; }
          100% { background-position: -100% 0; }
        }
      `}</style>
      <div className="pointer-events-none absolute inset-0 opacity-35">
        <div className="absolute -top-32 left-[12%] h-72 w-72 rounded-full bg-[#23b5b5]/[0.045] blur-[115px]" />
        <div className="absolute -bottom-36 right-[8%] h-80 w-80 rounded-full bg-[#23b5b5]/[0.04] blur-[125px]" />
      </div>

      <div className="relative mx-auto max-w-[1240px]">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between md:mb-12">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-6 bg-[#23b5b5]" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#43c5c5]">
                From the blog
              </span>
            </div>

            <h2 className="max-w-[800px] text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[0.98] tracking-[-0.055em] text-white">
              Notes &amp; comparisons.
            </h2>
          </div>

          <Link
            to="/blog"
            className="group inline-flex shrink-0 items-center gap-2 self-start pb-1 text-[15px] font-semibold text-[#43c5c5] no-underline transition-colors hover:text-white sm:self-auto"
          >
            Read the blog
            <ArrowUpRight
              size={17}
              strokeWidth={2.2}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={`blog-skeleton-${index}`}
                  aria-hidden="true"
                  className="flex min-w-0 animate-pulse flex-col"
                >
                  <div
                    className="aspect-[16/10] w-full overflow-hidden rounded-[22px]"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0.13) 50%, rgba(255,255,255,0.045) 100%)",
                      backgroundSize: "200% 100%",
                      animation: "homepageCmsShimmer 1.5s ease-in-out infinite",
                    }}
                  />
                  <div className="mb-3 mt-5 h-5 w-32 rounded-full bg-white/[0.10]" />
                  <div className="h-6 w-11/12 rounded-md bg-white/[0.13]" />
                  <div className="mt-2 h-6 w-3/4 rounded-md bg-white/[0.13]" />
                  <div className="mt-4 h-3 w-full rounded-md bg-white/[0.08]" />
                  <div className="mt-2 h-3 w-11/12 rounded-md bg-white/[0.08]" />
                  <div className="mt-2 h-3 w-2/3 rounded-md bg-white/[0.08]" />
                </div>
              ))
            : posts.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="group flex min-w-0 flex-col text-left no-underline"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-white/[0.05]">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                />
                <div className="pointer-events-none absolute inset-0 rounded-[22px] ring-1 ring-inset ring-white/10" />
              </div>

              <div className="mb-3 mt-5">
                <span className="inline-flex rounded-full border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#c3cbce]">
                  {post.category}
                </span>
              </div>

              <h3 className="line-clamp-2 text-[21px] font-bold leading-[1.25] tracking-[-0.035em] text-white transition-colors duration-200 group-hover:text-[#43c5c5] md:text-[23px]">
                {post.title}
              </h3>

              <p className="mt-3 line-clamp-3 text-[15px] leading-[1.65] text-[#929da1]">
                {post.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
