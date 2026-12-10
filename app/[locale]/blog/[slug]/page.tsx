import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { notFound } from "next/navigation";
import Nav from "../../../../components/Nav";
import Footer from "../../../../components/Footer";
import VisuelDemo from "../../../../components/da/VisuelDemo";
import JsonLd from "../../../../components/JsonLd";
import {
  blogPostingSchema,
  breadcrumbSchema,
  localeCanonical,
} from "../../../../lib/schema";

const contentDir = path.join(process.cwd(), "content", "blog");

function getAllSlugs(): string[] {
  return fs
    .readdirSync(contentDir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

function getPost(slug: string) {
  const filePath = path.join(contentDir, `${slug}.mdx`);
  if (!/^[a-z0-9-]+$/.test(slug) || !fs.existsSync(filePath)) notFound();
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return {
    title: data.title as string,
    date: data.date as string,
    description: data.description as string,
    tags: (data.tags as string[]) || [],
    content,
  };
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

function renderMarkdown(md: string): string {
  const lines = md.split("\n");
  let html = "";
  let inList = false;
  let inTable = false;
  let tableHeader = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Skip empty lines
    if (line.trim() === "") {
      if (inList) {
        html += "</ul>";
        inList = false;
      }
      if (inTable) {
        html += "</tbody></table>";
        inTable = false;
        tableHeader = false;
      }
      continue;
    }

    // Table rows
    if (line.trim().startsWith("|")) {
      // Check if this is the separator row (|---|---|)
      if (/^\|[\s-|]+\|$/.test(line.trim())) {
        tableHeader = false;
        continue;
      }

      const cells = line
        .split("|")
        .filter((c) => c.trim() !== "")
        .map((c) => inlineFormat(c.trim()));

      if (!inTable) {
        inTable = true;
        tableHeader = true;
        html += '<table style="width:100%;border-collapse:collapse;margin:24px 0;font-size:0.875rem">';
        html += "<thead><tr>";
        cells.forEach((c) => {
          html += `<th style="text-align:left;padding:10px 16px;border-bottom:2px solid var(--border);color:var(--gold);font-family:var(--font-syne)">${c}</th>`;
        });
        html += "</tr></thead><tbody>";
      } else {
        html += "<tr>";
        cells.forEach((c) => {
          html += `<td style="padding:8px 16px;border-bottom:1px solid var(--border);color:var(--text-muted)">${c}</td>`;
        });
        html += "</tr>";
      }
      continue;
    }

    if (inTable) {
      html += "</tbody></table>";
      inTable = false;
      tableHeader = false;
    }

    // Headings
    if (line.startsWith("### ")) {
      if (inList) { html += "</ul>"; inList = false; }
      html += `<h3 style="font-family:var(--font-syne);font-size:1.0625rem;font-weight:600;color:var(--gold);margin:32px 0 12px">${inlineFormat(line.slice(4))}</h3>`;
      continue;
    }
    if (line.startsWith("## ")) {
      if (inList) { html += "</ul>"; inList = false; }
      html += `<h2 style="font-family:var(--font-syne);font-size:1.25rem;font-weight:600;color:var(--gold);margin:40px 0 16px">${inlineFormat(line.slice(3))}</h2>`;
      continue;
    }

    // Blockquote
    if (line.startsWith("> ")) {
      if (inList) { html += "</ul>"; inList = false; }
      html += `<blockquote style="border-left:3px solid var(--gold);padding:12px 20px;margin:20px 0;color:var(--text-muted);font-style:italic;background:var(--surface);border-radius:0 8px 8px 0">${inlineFormat(line.slice(2))}</blockquote>`;
      continue;
    }

    // List items
    if (line.startsWith("- ")) {
      if (!inList) {
        inList = true;
        html += '<ul style="margin:12px 0;padding-left:24px">';
      }
      html += `<li style="margin:6px 0;color:var(--text-muted)">${inlineFormat(line.slice(2))}</li>`;
      continue;
    }

    // Close list if open
    if (inList) {
      html += "</ul>";
      inList = false;
    }

    // Paragraph
    html += `<p style="margin:16px 0;color:var(--text-muted)">${inlineFormat(line)}</p>`;
  }

  if (inList) html += "</ul>";
  if (inTable) html += "</tbody></table>";

  return html;
}

function inlineFormat(text: string): string {
  // Bold
  text = text.replace(/\*\*(.+?)\*\*/g, '<strong style="color:var(--text)">$1</strong>');
  // Links
  text = text.replace(
    /\[(.+?)\]\((.+?)\)/g,
    '<a href="$2" style="color:var(--gold);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:0.2em;text-decoration-color:var(--or)" target="_blank" rel="noopener noreferrer">$1</a>'
  );
  return text;
}

/* Seuls les articles existants sont des pages : une adresse d'article inconnue
   n'est pas une route, et reçoit la 404 de tout le site (passe 10, C12). */
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(slug);
  const isFr = locale === "fr";
  return {
    title: `${post.title} — NBHC`,
    description: post.description,
    keywords: post.tags,
    alternates: localeCanonical(locale, `/blog/${slug}`),
    openGraph: {
      title: post.title,
      description: post.description,
      url: `https://www.nbhc.fr/${locale}/blog/${slug}`,
      type: "article",
      siteName: "NBHC",
      locale: isFr ? "fr_FR" : "en_US",
      publishedTime: post.date,
      authors: ["NBHC"],
      tags: post.tags,
      images: [{ url: "https://www.nbhc.fr/og-image.png", width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: ["https://www.nbhc.fr/og-image.png"],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = getPost(slug);
  // Liens internes de l'article : prefixe de langue (plus de redirection) et meme onglet.
  const htmlContent = renderMarkdown(post.content).replace(
    /<a href="\/(?!fr\/|en\/)([^"]*)"([^>]*?) target="_blank" rel="noopener noreferrer">/g,
    `<a href="/${locale}/$1"$2>`
  );
  const postUrl = `https://www.nbhc.fr/${locale}/blog/${slug}`;
  const blogIndexUrl = `https://www.nbhc.fr/${locale}/blog`;
  const homeUrl = `https://www.nbhc.fr/${locale}`;

  return (
    <>
    <Nav />
    <main
      lang={locale === "en" ? "fr" : undefined}
      style={{
        maxWidth: 800,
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



      <div
        style={{
          fontSize: "0.8125rem",
          color: "var(--text-dim)",
          marginBottom: 12,
        }}
      >
        {formatDateFR(post.date)}
      </div>

      <h1
        style={{
          fontFamily: "var(--font-syne)",
          fontSize: "clamp(1.75rem, 4.2vw, 3rem)",
          fontWeight: 560,
          color: "var(--text)",
          lineHeight: 1.15,
          marginBottom: 16,
        }}
      >
        {post.title}
      </h1>
      {locale === "en" && (
        <p lang="en" style={{ fontSize: "0.875rem", color: "var(--text-muted)", marginBottom: 24 }}>
          {"This article is in French."}
        </p>
      )}

      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 48 }}>
        {post.tags.map((tag) => (
          <span key={tag} className="blog-tag">
            {tag}
          </span>
        ))}
      </div>

      <article dangerouslySetInnerHTML={{ __html: htmlContent }} />

      <JsonLd
        data={[
          blogPostingSchema({
            title: post.title,
            description: post.description,
            datePublished: post.date,
            url: postUrl,
            tags: post.tags,
            locale: locale as "fr" | "en",
          }),
          breadcrumbSchema([
            { name: locale === "en" ? "Home" : "Accueil", url: homeUrl },
            { name: "Blog", url: blogIndexUrl },
            { name: post.title, url: postUrl },
          ]),
        ]}
      />
    </main>
    <VisuelDemo sorte={slug === "devis-automatique-artisans" ? "devizly" : slug === "montage-video-ia-createurs" ? "vlogyz" : "projet"} fr={locale !== "en"} />
    <Footer />
    </>
  );
}
