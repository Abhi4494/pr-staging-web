import Banner from "../../common/CustomBanner";
// ImageComp = next/image with built-in fallback-on-error (2026-06-17): used so
// a profile_image URL that 404s at runtime degrades to the generic user icon
// instead of a broken <img>. Same primitive AuthorCard uses for its avatar.
import ImageComp from "../../common/defaults/ImageComp";

// Feature flag (2026-06-17, user request): the author headshot in the banner is
// PARKED for now. The wiring (prop + avatar render + page passing
// `profile_image`) is left fully in place, but this master switch keeps the
// avatar from ever rendering, so the banner shows exactly as it did before the
// image work — text-only, no photo, no layout reservation.
//
// To turn the image ON once the requirement lands: flip this to `true`. No other
// change is needed — the `image` prop already flows in from the detail page and
// `ImageComp` already handles the fallback-on-error case.
const SHOW_AUTHOR_BANNER_IMAGE = false;

type Props = {
  authorName?: string;
  description?: string;
  breadcrumb?: string;
  // Author headshot URL (2026-06-17, user request). OPTIONAL — the avatar is
  // rendered ONLY when a non-empty image is passed ("show image if it's
  // coming"). Missing/null/empty → no avatar block at all (not even a
  // placeholder), so authors without a photo keep the prior text-only banner
  // with zero layout reservation. The detail page sources this from the
  // envelope's `profile_image` field.
  image?: string;
};

function AuthorBanner({
  authorName = "Vishal Ranjan",
  description = "Welcome to Procurement Resource. By using our services, including purchasing reports, you agree to our terms. Our offerings are designed for your internal business use, focusing on delivering accurate market research insights, price trends and consulting Services.",
  // breadcrumb = "Efficient Market Research",
  image,
}: Props) {
  const breadcrumbsList = [
    { name: "Home", href: "/", isCurrent: false },
    // { name: "Author", href: "/blogs", isCurrent: false },
    { name: authorName, isCurrent: true },
  ];

  return (
    <Banner
      h1text="Author"
      defaultPadding={false}
      containerClassName="py-[30px] md:pt-[30px] md:pb-[50px] xl:pb-[80px]"
      headClassName="mb-0"
      breadcrumbsList={breadcrumbsList}
    >
      {/* 2026-06-17: the name + bio block is now a flex row so an optional
          author headshot can sit to its LEFT. When `image` is absent the
          avatar branch renders nothing and the text block is the only child —
          visually identical to the prior text-only banner (the flex wrapper +
          gap collapse to zero around a single child). On mobile the avatar
          stacks above the text (flex-col → flex-row at md+).
          OLD (preserved per repo rule "never delete old code"):
          <div className="mt-8 md:mt-10 space-y-3">
            <h2 className="text-lg md:text-2xl font-semibold text-white">
              {authorName}
            </h2>
            <p className="text-base md:text-lg text-white/80 leading-[30px]">
              {description}
            </p>
          </div>
      */}
      <div className="mt-8 md:mt-10 flex flex-col md:flex-row md:items-center gap-5 md:gap-7">
        {/* Avatar gated behind BOTH the master flag (parked → false for now)
            AND a non-empty image. With the flag off the branch renders nothing,
            so the text block is the only child and the banner is visually
            identical to the prior text-only version.
            OLD (preserved per repo rule "never delete old code") — image-only
            gate, before the parking flag was added:
            {!!image && ( */}
        {SHOW_AUTHOR_BANNER_IMAGE && !!image && (
          // Circular avatar on the dark gradient: white ring + soft shadow so
          // the photo reads cleanly against the banner. `shrink-0` keeps it
          // from squashing when the bio is long. Sizes: 96px mobile → 120px
          // md+. ImageComp falls back to the generic user icon if the URL errors.
          <div className="shrink-0 w-[96px] h-[96px] md:w-[120px] md:h-[120px] rounded-full overflow-hidden border-[3px] border-white/90 bg-white/10 shadow-[0_8px_16px_-4px_rgba(0,0,0,0.25)]">
            <ImageComp
              src={image}
              fallbackSrc="/generic_user_icon.webp"
              alt={`${authorName} profile photo`}
              width={120}
              height={120}
              customImageClassName="w-full h-full object-cover rounded-full"
            />
          </div>
        )}
        <div className="space-y-3">
          <h2 className="text-lg md:text-2xl font-semibold text-white">
            {authorName}
          </h2>
          <p className="text-base md:text-lg text-white/80 leading-[30px]">
            {description}
          </p>
        </div>
      </div>
    </Banner>
  );
}

export default AuthorBanner;
