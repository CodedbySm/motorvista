import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, ArrowRight } from "lucide-react";

interface ArticleCardProps {
  href: string;
  title: string;
  summary: string;
  badge: string;
  publishedDate: string;
  lastUpdated: string;
  image?: string;
}

export function ArticleCard({
  href,
  title,
  summary,
  badge,
  publishedDate,
  lastUpdated,
  image,
}: ArticleCardProps) {
  return (
    <article className="waterglass-card flex h-full flex-col overflow-hidden rounded-2xl">
      {image ? (
        <div className="relative aspect-video w-full overflow-hidden bg-[#0C1C2A]">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
          <span className="absolute top-3 left-3 rounded-full border border-[#67DCEB]/40 bg-[#07121C]/85 px-2.5 py-0.5 text-[11px] font-semibold text-[#67DCEB] backdrop-blur-md">
            {badge}
          </span>
        </div>
      ) : null}

      <div className="flex flex-1 flex-col p-5">
        {!image ? (
          <span className="mb-2 inline-block w-fit rounded-full border border-[#67DCEB]/35 bg-[#67DCEB]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#67DCEB]">
            {badge}
          </span>
        ) : null}

        <h3 className="font-display text-base font-bold leading-snug text-[#F4FAFF]">
          <Link href={href} className="hover:text-[#67DCEB]">
            {title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#A5B8C8]">
          {summary}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[11px] text-[#A5B8C8]">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3 text-[#38CDBB]" aria-hidden="true" />
              Pub: {publishedDate} · Upd: {lastUpdated}
            </span>
            <Link
              href={href}
              className="inline-flex items-center gap-1 font-semibold text-[#67DCEB] hover:underline"
            >
              Read
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
