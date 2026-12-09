import * as React from "react";
import Link from "next/link";
import { projectCaseStudies } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, MapPin, Briefcase, CheckCircle2 } from "lucide-react";

export default function AdminProjectsPage() {
  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <p className="text-[10px] uppercase tracking-kicker text-brand-brass font-semibold">
            Portfolio Management
          </p>
          <h1 className="font-serif text-3xl text-white font-normal mt-1">
            Projects &amp; Case Studies
          </h1>
          <p className="text-xs text-white/55 mt-1">
            Enriched records with location, JUBOH role, status, outcome, and verified image captions.
          </p>
        </div>

        <Link
          href="/projects"
          target="_blank"
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs uppercase tracking-kicker font-semibold border border-white/15 bg-white/5 hover:border-brand-brass hover:text-brand-brass text-white rounded-[2px] transition-colors self-start sm:self-auto"
        >
          <span>View Public Portfolio</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Mobile Card List */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {projectCaseStudies.map((project) => (
          <div
            key={project.slug}
            className="p-5 bg-brand-navy/70 border border-white/10 rounded-[2px] space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-kicker text-brand-brass font-semibold">
                  {project.discipline}
                </p>
                <h2 className="font-serif text-xl text-white">{project.title}</h2>
              </div>
              <Badge variant="outline" className="text-[10px] shrink-0">
                {project.status}
              </Badge>
            </div>

            <div className="space-y-1.5 text-xs text-white/70">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-brand-brass shrink-0" />
                <span>{project.location}</span>
              </p>
              <p className="flex items-center gap-2">
                <Briefcase className="h-3.5 w-3.5 text-brand-brass shrink-0" />
                <span>{project.role}</span>
              </p>
            </div>

            <div className="p-3 bg-white/5 border border-white/5 rounded-[2px] text-xs text-white/75 leading-relaxed">
              <span className="text-[10px] uppercase tracking-kicker text-brand-brass font-semibold block mb-1">
                Outcome / Milestone
              </span>
              {project.outcome}
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Metadata &amp; Captions Ready</span>
              </span>
              <Link
                href={`/projects/${project.slug}`}
                target="_blank"
                className="text-brand-brass hover:text-white inline-flex items-center gap-1 font-medium"
              >
                <span>Open Case Study</span>
                <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Projects Table */}
      <div className="hidden md:block bg-brand-navy/70 border border-white/10 rounded-[2px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-white/5 border-b border-white/10 text-white/60 uppercase tracking-kicker text-[10px]">
              <tr>
                <th className="py-4 px-6">Project &amp; Location</th>
                <th className="py-4 px-6">Discipline</th>
                <th className="py-4 px-6">JUBOH Role</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6">Outcome Summary</th>
                <th className="py-4 px-6 text-right">Public View</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              {projectCaseStudies.map((project) => (
                <tr key={project.slug} className="hover:bg-white/5 transition-colors align-top">
                  <td className="py-4 px-6">
                    <p className="font-medium text-white">{project.title}</p>
                    <p className="text-[11px] text-white/50 mt-0.5">{project.location}</p>
                  </td>
                  <td className="py-4 px-6 text-white/70">{project.discipline}</td>
                  <td className="py-4 px-6 text-white/80">{project.role}</td>
                  <td className="py-4 px-6">
                    <Badge variant="outline" className="text-[10px] whitespace-nowrap">
                      {project.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-6 text-white/65 max-w-xs leading-relaxed">
                    {project.outcome}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <Link
                      href={`/projects/${project.slug}`}
                      target="_blank"
                      className="text-brand-brass hover:text-white transition-colors inline-flex items-center gap-1 whitespace-nowrap"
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
