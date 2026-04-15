import AuthorBanner from "@/components/ui/sections/author/Banner";
import AuthorIntroduction from "@/components/ui/sections/author/Introduction";
import AreasOfExpertise from "@/components/ui/sections/author/AreasOfExpertise";
import PublishedReports from "@/components/ui/sections/author/PublishedReports";
import PastExperience from "@/components/ui/sections/author/PastExperience";
import Education from "@/components/ui/sections/author/Education";
import ContactCta from "@/components/ui/sections/author/ContactCta";

function AuthorPage() {
  return (
    <div>
      <AuthorBanner />
      <AuthorIntroduction />
      <AreasOfExpertise />
      <PublishedReports />
      <PastExperience />
      <Education />
      <ContactCta />
    </div>
  );
}

export default AuthorPage;
