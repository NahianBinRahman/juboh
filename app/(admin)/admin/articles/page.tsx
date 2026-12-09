import * as React from "react";
import Link from "next/link";
import { newsArticles } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Clock } from "lucide-react";

export default function AdminArticlesPage() {
  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <p className="text-[10px] uppercase tracking-kicker text-brand-brass font-semibold">
            Corporate Press &amp; Editorial
          </p>
          <h1 className="font-serif text-3xl text-white font-normal mt-1">
            Articles &amp; Market Insights
          </h1>
          <p className="text-xs text-white/55 mt-1">
            Published editorial articles and category filter records available on /news.
          </p>
        </div>

        <Link
          href="/news"
          target="_blank"
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs uppercase tracking-kicker font-semibold border border-white/15 bg-white/5 hover:border-brand-brass hover:text-brand-brass text-white rounded-[2px] transition-colors self-start sm:self-auto"
        >
          <span>View Public Insights</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Mobile Cards */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {newsArticles.map((article) => (
          <div
            key={article.slug}
            className="p-5 bg-brand-navy/70 border border-white/10 rounded-[2px] space-y-3"
          >
            <div className="flex items-center justify-between gap-2 text-[11px] text-white/60">
              <Badge variant="outline" className="text-[10px]">
                {article.category}
              </Badge>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3 text-brand-brass" />
                {article.readTime}
              </span>
            </div>

            <h2 className="font-serif text-xl text-white leading-snug">{article.title}</h2>
            <p className="text-xs text-white/65 line-clamp-2">{article.excerpt}</p>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-white/50">{article.date}</span>
              <Link
                href={`/news/${article.slug}`}
                target="_blank"
                className="text-brand-brass hover:text-white inline-flex items-center gap-1 font-medium"
              >
                <span>Read Live</span>
                <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block bg-brand-navy/70 border border-white/10 rounded-[2px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-white/5 border-b border-white/10 text-white/60 uppercase tracking-kicker text-[10px]">
              <tr>
                <th className="py-4 px-6">Article Title</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">Date</th>
                <th className="py-4 px-6">Read Time</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Public View</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              {newsArticles.map((article) => (
                <tr key={article.slug} className="hover:bg-white/5 transition-colors">
                  <td className="py-4 px-6 font-medium text-white max-w-sm truncate">
                    {article.title}
                  </td>
                  <td className="py-4 px-6">
                    <Badge variant="outline" className="text-[10px]">{article.category}</Badge>
                  </td>
                  <td className="py-4 px-6 text-white/60">{article.date}</td>
                  <td className="py-4 px-6 text-white/60">{article.readTime}</td>
                  <td className="py-4 px-6">
                    <Badge variant="navy" className="border-emerald-500/40 text-emerald-300">
                      PUBLISHED
                    </Badge>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <Link
                      href={`/news/${article.slug}`}
                      target="_blank"
                      className="text-brand-brass hover:text-white transition-colors inline-flex items-center gap-1"
                    >
                      <span>View</span>
                      <ExternalLink className="h-3 w-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
