import BlogHashtagContainer from "@/components/ui/sections/blog-hashtag/BlogHashtagContainer";
import { UrlParams } from "@/types";

async function HashtagBlogs({ params }: UrlParams) {
  const { slug} = await params;

  return (
    <>
      <BlogHashtagContainer slug={slug} />
    </>
  );
}

export default HashtagBlogs;
