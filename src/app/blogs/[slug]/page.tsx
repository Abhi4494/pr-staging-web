import BlogHashtagContainer from "@/components/ui/sections/blog-hashtag/BlogHashtagContainer";
import { Category } from "@/interfaces";
import { fetchCategories } from "@/lib/common/api";
import { UrlParams } from "@/types";
import { notFound } from "next/navigation";

async function HashtagBlogs({ params }: UrlParams) {
  const { slug } = await params;
  let tag: Category | null = null;
  const response = await fetchCategories();

  const validtagLink = !!response
    ? response.data.filter((tag: Category) => tag.Url === slug)
    : [];

  tag = validtagLink.length === 1 ? validtagLink[0] : null;

  if (!tag) {
    notFound();
  }

  return (
    <>
      <BlogHashtagContainer slug={slug} tag={tag} />
    </>
  );
}

export default HashtagBlogs;
