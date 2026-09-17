import BreadCrumb, { BreadCrumbs } from "@/components/ui/common/BreadCrumbs";
import WrittenBySection from "@/components/ui/common/WrittenBySection";
import Btn from "@/components/ui/common/Btn";
import { BarChart3, Globe2, FileText, Clock, ArrowUpRight } from "lucide-react";
import type { Author } from "@/lib/author/api";

export type DemoStat = { label: string; value: string; icon: "historical" | "regions" | "reports" | "updated" };

const STAT_ICON = {
  historical: BarChart3,
  regions: Globe2,
  reports: FileText,
  updated: Clock,
};

type Props = {
  productName: string;
  heading: string;
  breadcrumbLabel?: string;
  summaryLine?: string;
  authors?: Author[] | null;
  modifiedDate?: string;
  stats: DemoStat[];
  pricerequestHref: string;
};

const DemoBanner = ({
  productName,
  heading,
  breadcrumbLabel,
  summaryLine,
  authors = [],
  modifiedDate,
  stats,
  pricerequestHref,
}: Props) => (
  <section className="pr-gradient-1">
    <div className="stn-pad-x py-10 md:py-14">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        <div className="min-w-0">
          <BreadCrumbs>
            <BreadCrumb name="Home" href="/" classes="text-gray-2/100" />
            <BreadCrumb
              name="Price Trends"
              href="/price-trends"
              classes="text-gray-2/100"
            />
            <BreadCrumb name={breadcrumbLabel || productName} isCurrent />
          </BreadCrumbs>

          <h1 className="stn-h1 xl:!text-[38px] mt-4 text-white">
            {productName} {heading}
          </h1>

          {summaryLine ? (
            <p className="mt-4 max-w-3xl text-sm md:text-base text-white/80 leading-relaxed border-t border-white/15 pt-4">
              {summaryLine}
            </p>
          ) : null}

          {stats.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {stats.map((s) => {
                const Icon = STAT_ICON[s.icon];
                return (
                  <div
                    key={s.label}
                    className="flex items-center gap-3 rounded-xl bg-white/10 border border-white/15 px-4 py-3"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-white whitespace-nowrap">
                        {s.value}
                      </span>
                      <span className="block text-[11px] uppercase tracking-wide text-white/70 whitespace-nowrap">
                        {s.label}
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>
          ) : null}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Btn
              href={pricerequestHref}
              pressScale={0.97}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-purple-1 hover:bg-gray-1 transition-colors"
            >
              Enquire Now
            </Btn>
            <Btn
              href={pricerequestHref}
              pressScale={0.97}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Request Free Sample
            </Btn>
            <Btn
              href="/resource-center"
              pressScale={0.97}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-white transition-colors"
            >
              Browse All Reports
              <ArrowUpRight className="h-4 w-4" />
            </Btn>
          </div>
        </div>

        <div className="shrink-0 lg:text-right">
          <WrittenBySection
            authors={authors}
            lastUpdated={modifiedDate}
            showLastUpdated={!!modifiedDate}
          />
        </div>
      </div>
    </div>
  </section>
);

export default DemoBanner;
