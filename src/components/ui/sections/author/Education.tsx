type EducationItem = {
  institution: string;
  degree: string;
};

type Props = {
  title?: string;
  items?: EducationItem[];
  authorName?: string;
  // linkedinUrl: string | null | undefined.
  //   Originally typed `string` only with a "#" default (see "Old default"
  //   note below). Widened to allow null/undefined so the consumer can
  //   omit it explicitly and the component can hide the CTA — instead of
  //   rendering a dead button pointing to "#".
  linkedinUrl?: string | null;
};

function LinkedInIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
      <g clipPath="url(#clip0_linkedin)">
        <path d="M17.0392 17.0433H14.0775V12.4025C14.0775 11.2958 14.055 9.87167 12.5342 9.87167C10.99 9.87167 10.7542 11.0758 10.7542 12.3208V17.0433H7.7925V7.5H10.6375V8.80083H10.6758C11.0733 8.05083 12.04 7.25917 13.4842 7.25917C16.485 7.25917 17.04 9.23417 17.04 11.805L17.0392 17.0433ZM4.4475 6.19417C3.49417 6.19417 2.72833 5.4225 2.72833 4.47333C2.72833 3.525 3.495 2.75417 4.4475 2.75417C5.3975 2.75417 6.1675 3.525 6.1675 4.47333C6.1675 5.4225 5.39667 6.19417 4.4475 6.19417ZM5.9325 17.0433H2.9625V7.5H5.9325V17.0433ZM18.5208 0H1.47583C0.66 0 0 0.645 0 1.44083V18.5592C0 19.3558 0.66 20 1.47583 20H18.5183C19.3333 20 20 19.3558 20 18.5592V1.44083C20 0.645 19.3333 0 18.5183 0H18.5208Z" fill="white"/>
      </g>
      <defs>
        <clipPath id="clip0_linkedin">
          <rect width="20" height="20" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}

function Education({
  title = "Education",
  items = [
    {
      institution: "Faculty of Management Studies, University of Delhi",
      degree: "MBA, General Administration Marketing (Hons)",
    },
    {
      institution: "Shivaji Institute of Foreign Trade",
      degree: "PGDM, Import-Export Management",
    },
  ],
  authorName = "Vishal",
  linkedinUrl = "#",
}: Props) {
  // First card has purple gradient, rest have gray gradient
  const cardStyles = [
    "rounded-[4px] border-[0.8px] border-[#E9D4FF] bg-gradient-to-br from-[#FAF5FF] to-[#EEF2FF]",
    "rounded-[4px] border-[0.8px] border-[#E5E7EB] bg-gradient-to-br from-[#F9FAFB] to-white",
  ];

  return (
    <section className="stn-pad-x pt-[40px] md:pt-[60px] pb-[60px] md:pb-[80px]">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        {/* Left — Title with accent bar */}
        <div className="md:col-span-4 lg:col-span-3">
          <div className="w-[80px] h-[4px] bg-[#9810FA] mb-2" />
          <h2 className="font-heading text-[36px] font-medium leading-[40px] text-[#101828]">
            {title}
          </h2>
        </div>

        {/* Right — Education cards + LinkedIn button */}
        <div className="md:col-span-8 lg:col-span-9 max-w-3xl">
          <div className="space-y-8">
            {items.map((item, idx) => (
              <div
                key={idx}
                className={`px-8 py-8 ${cardStyles[idx] ?? cardStyles[1]}`}
              >
                <p className="font-heading text-[24px] font-medium leading-[32px] text-[#101828]">
                  {item.institution}
                </p>
                <p className="text-[16px] text-[#4A5565] leading-[24px] mt-2">
                  {item.degree}
                </p>
              </div>
            ))}
          </div>

          {/* LinkedIn CTA — only render when a real URL is provided.
              Why the guard:
                Previously the prop defaulted to "#" so the button always
                rendered, even for authors with no LinkedIn. Clicking it
                navigated nowhere — UX called it out during D-4 testing
                on 2026-04-28. We now hide the button entirely when
                linkedinUrl is null/undefined/"" or the placeholder "#".
              Old (always-render) version preserved for reference:
              // <a
              //   href={linkedinUrl}
              //   target="_blank"
              //   rel="noopener noreferrer"
              //   className="..."
              // >
              //   <LinkedInIcon />
              //   Find {authorName} on LinkedIn
              // </a>
          */}
          {linkedinUrl && linkedinUrl !== "#" && (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-[60px] inline-flex items-center gap-2.5 bg-[#2C0065] border-[0.8px] border-[#D1D5DC] text-white text-[16px] font-normal leading-[24px] px-6 py-3 rounded-lg hover:bg-[#3d0087] transition-colors"
            >
              <LinkedInIcon />
              Find {authorName} on LinkedIn
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export default Education;
