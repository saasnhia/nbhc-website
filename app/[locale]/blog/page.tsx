import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";
import Nav from "../../../components/Nav";
import Footer from "../../../components/Footer";
import VisuelDemo from "../../../components/da/VisuelDemo";
import { localeCanonical } from "../../../lib/schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isFr = locale === "fr";
  const title = isFr
    ? "Blog · NBHC — Logiciels métier et outils sur mesure"
    : "Blog · NBHC — Business software and custom tools";
  const description = isFr
    ? "Articles et guides pratiques sur les tâches répétitives des TPE et PME, et sur nos produits Devizly et Vlogyz."
    : "Articles and practical guides on the repetitive tasks of small businesses, and on our products Devizly and Vlogyz.";

  return {
    title,
    description,
    alternates: localeCanonical(locale, "/blog"),
    openGraph: {
      title,
      description,
      url: `https://www.nbhc.fr/${locale}/blog`,
      type: "website",
      siteName: "NBHC",
      locale: isFr ? "fr_FR" : "en_US",
      images: [{ url: "https://www.nbhc.fr/og-image.png", width: 1200, height: 630, alt: "NBHC Blog" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://www.nbhc.fr/og-image.png"],
    },
  };
}

interface BlogPost {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
}

function getAllPosts(): BlogPost[] {
  const contentDir = path.join(process.cwd(), "content", "blog");
  const files = fs.readdirSync(contentDir).filter((f) => f.endsWith(".mdx"));

  const posts: BlogPost[] = files.map((file) => {
    const raw = fs.readFileSync(path.join(contentDir, file), "utf-8");
    const { data } = matter(raw);
    return {
      slug: file.replace(/\.mdx$/, ""),
      title: data.title as string,
      date: data.date as string,
      description: data.description as string,
      tags: (data.tags as string[]) || [],
    };
  });

  posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return posts;
}

function formatDateFR(dateStr: string): string {
  const months = [
    "janvier", "février", "mars", "avril", "mai", "juin",
    "juillet", "août", "septembre", "octobre", "novembre", "décembre",
  ];
  const d = new Date(dateStr);
  const day = d.getUTCDate().toString().padStart(2, "0");
  const month = months[d.getUTCMonth()];
  const year = d.getUTCFullYear();
  return `${day} ${month} ${year}`;
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const posts = getAllPosts();

  return (
    <>
    <Nav />
    <main
      lang={locale === "en" ? "fr" : undefined}
      style={{
        maxWidth: 900,
        margin: "0 auto",
        padding: "140px 40px 96px",
        background: "var(--bg)",
        color: "var(--text-muted)",
        lineHeight: 1.8,
      }}
    >
      <style>{`
        @media (max-width: 600px) {
          main { padding: 112px 20px 64px !important; }
        }
        .blog-card {
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 32px;
          background: var(--surface);
          transition: border-color 150ms ease-out;
        }
        .blog-card:hover {
          border-color: var(--gold-border);
        }
        .blog-tag {
          display: inline-block;
          padding: 2px 10px;
          border-radius: 999px;
          font-size: 0.8125rem;
          background: var(--gold-dim);
          color: var(--gold-light);
          border: 1px solid var(--gold-border);
        }
      `}</style>



      <h1
        style={{
          fontFamily: "var(--font-syne)",
          fontSize: "clamp(1.75rem, 4.2vw, 3rem)",
          fontWeight: 560,
          color: "var(--text)",
          lineHeight: 1.1,
          marginBottom: 48,
        }}
      >
        Blog
      </h1>
      {locale === "en" && (
        <p lang="en" style={{ fontSize: "0.875rem", color: "var(--text-muted)", marginBottom: 24 }}>
          {"The articles are in French."}
        </p>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 24,
        }}
      >
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/${locale}/blog/${post.slug}`}
            style={{ textDecoration: "none" }}
          >
            <div className="blog-card">
              <div
                style={{
                  fontSize: "0.8125rem",
                  color: "var(--text-dim)",
                  marginBottom: 8,
                }}
              >
                {formatDateFR(post.date)}
              </div>
              <h2
                style={{
                  fontFamily: "var(--font-syne)",
                  fontSize: "1.0625rem",
                  fontWeight: 700,
                  color: "var(--text)",
                  marginBottom: 12,
                  lineHeight: 1.3,
                }}
              >
                {post.title}
              </h2>
              <p
                style={{
                  fontSize: "0.875rem",
                  color: "var(--text-muted)",
                  marginBottom: 16,
                  lineHeight: 1.6,
                }}
              >
                {post.description}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {post.tags.map((tag) => (
                  <span key={tag} className="blog-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
    <VisuelDemo sorte="projet" fr={locale !== "en"} />
    <Footer />
    </>
  );
}
