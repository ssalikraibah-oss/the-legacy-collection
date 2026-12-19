"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { assets } from "@/data/assets";
import { workProjects } from "@/data/work";

type Filter =
  | "all"
  | "websites"
  | "branding"
  | "social"
  | "photography"
  | "video"
  | "campaigns"
  | "advertising";

export function WorkGrid() {
  const t = useTranslations("work");
  const [filter, setFilter] = useState<Filter>("all");
  const projects =
    filter === "all"
      ? workProjects
      : workProjects.filter((project) => project.category === filter);

  return (
    <div>
      <div className="work-filters" role="group" aria-label={t("filterAll")}>
        {(
          [
            "all",
            "websites",
            "branding",
            "social",
            "photography",
            "video",
            "campaigns",
            "advertising",
          ] as Filter[]
        ).map((value) => (
          <button
            type="button"
            key={value}
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
          >
            {value === "all"
              ? t("filterAll")
              : value === "websites"
                ? t("filterWeb")
                : value === "branding"
                  ? t("filterBrand")
                  : value === "campaigns"
                    ? t("filterCampaign")
                    : value === "social"
                      ? "SOCIAL MEDIA"
                      : value === "photography"
                        ? "PHOTOGRAPHY"
                        : value === "video"
                          ? "VIDEO"
                          : "ADVERTISING"}
          </button>
        ))}
      </div>
      <div className="work-grid">
        {projects.map((project) => {
          const asset = assets.work[project.imageIndex];
          return (
            <Link className="work-card" href={`/work/${project.slug}`} key={project.key}>
              <div className="work-card__image">
                <Image
                  src={asset.src}
                  alt={asset.alt}
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
                <span>{t("concept")}</span>
              </div>
              <div>
                <h2>{t(project.key)}</h2>
                <p>{t(`${project.key}Description`)}</p>
                <span>{t("viewProject")} ↗</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
