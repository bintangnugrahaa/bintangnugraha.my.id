import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import BlurFade from "@/components/magicui/blur-fade";
import { normalizePage, paginate } from "@/lib/pagination";
import { ChevronRight } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

interface Post {
  id: string;
  title: string;
  publishedAt: string;
}

interface BlogListProps {
  posts: Post[];
  pageSize: number;
}

export default function BlogList({ posts, pageSize }: BlogListProps) {
  const totalPages = Math.max(1, Math.ceil(posts.length / pageSize));
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const syncPageFromUrl = () => {
      const pageParam = new URLSearchParams(window.location.search).get("page") ?? undefined;
      setCurrentPage(normalizePage(pageParam, totalPages));
    };

    syncPageFromUrl();
    window.addEventListener("popstate", syncPageFromUrl);
    return () => window.removeEventListener("popstate", syncPageFromUrl);
  }, [totalPages]);

  const { items: paginatedPosts, pagination } = paginate(posts, {
    page: currentPage,
    pageSize,
  });

  const handlePageChange = (e: MouseEvent<HTMLAnchorElement>, targetPage: number) => {
    e.preventDefault();
    const nextUrl = targetPage <= 1 ? "/blog/" : `/blog/?page=${targetPage}`;
    window.history.pushState({}, "", nextUrl);
    setCurrentPage(targetPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="blog">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <h1 className="text-2xl font-semibold tracking-tight mb-4">
          Blog{" "}
          <span className="ml-1 bg-card border border-border rounded-md px-2 py-1 text-muted-foreground text-sm">
            {posts.length} posts
          </span>
        </h1>
        <p className="text-sm text-muted-foreground mb-8">
          My personal reflections about web development, life, and more.
        </p>
      </BlurFade>

      {paginatedPosts.length > 0 ? (
        <>
          <BlurFade delay={BLUR_FADE_DELAY * 2}>
            <div className="flex flex-col gap-5">
              {paginatedPosts.map((post, id) => {
                const indexNumber = (pagination.page - 1) * pageSize + id + 1;
                return (
                  <BlurFade delay={BLUR_FADE_DELAY * 3 + id * 0.05} key={post.id}>
                    <a
                      className="flex items-start gap-x-2 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      href={`/blog/${post.id}/`}
                    >
                      <span className="text-xs font-mono tabular-nums font-medium mt-[5px]">
                        {String(indexNumber).padStart(2, "0")}.
                      </span>
                      <div className="flex flex-col gap-y-2 flex-1">
                        <h2 className="tracking-tight text-lg font-medium">
                          <span className="group-hover:text-foreground transition-colors">
                            {post.title}
                            <ChevronRight
                              className="ml-1 inline-block size-4 stroke-3 text-muted-foreground opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
                              aria-hidden
                            />
                          </span>
                        </h2>
                        <time
                          dateTime={post.publishedAt}
                          className="text-xs text-muted-foreground"
                        >
                          {post.publishedAt}
                        </time>
                      </div>
                    </a>
                  </BlurFade>
                );
              })}
            </div>
          </BlurFade>

          {pagination.totalPages > 1 && (
            <BlurFade delay={BLUR_FADE_DELAY * 4}>
              <div className="flex gap-3 flex-row items-center justify-between mt-8">
                <div className="text-sm text-muted-foreground">
                  Page {pagination.page} of {pagination.totalPages}
                </div>
                <div className="flex gap-2 sm:justify-end">
                  {pagination.hasPreviousPage ? (
                    <a
                      href={pagination.page - 1 <= 1 ? "/blog/" : `/blog/?page=${pagination.page - 1}`}
                      onClick={(e) => handlePageChange(e, pagination.page - 1)}
                      className="h-8 w-fit px-2 flex items-center justify-center text-sm border border-border rounded-lg hover:bg-accent/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      Previous
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="h-8 w-fit px-2 flex items-center justify-center text-sm border border-border rounded-lg bg-muted/40 text-foreground/70 cursor-not-allowed"
                    >
                      Previous
                    </button>
                  )}
                  {pagination.hasNextPage ? (
                    <a
                      href={`/blog/?page=${pagination.page + 1}`}
                      onClick={(e) => handlePageChange(e, pagination.page + 1)}
                      className="h-8 w-fit px-2 flex items-center justify-center text-sm border border-border rounded-lg hover:bg-accent/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      Next
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="h-8 w-fit px-2 flex items-center justify-center text-sm border border-border rounded-lg bg-muted/40 text-foreground/70 cursor-not-allowed"
                    >
                      Next
                    </button>
                  )}
                </div>
              </div>
            </BlurFade>
          )}
        </>
      ) : (
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <div className="flex flex-col items-center justify-center py-12 px-4 border border-border rounded-xl">
            <p className="text-muted-foreground text-center">
              No blog posts yet. Check back soon!
            </p>
          </div>
        </BlurFade>
      )}
    </section>
  );
}
