"use client";

import { createPropsContext } from "../../common/new_context_providers/PropsContextProvider";
import BlogTagList from "./BlogTagListing";
import HashtagBanner from "./HashTagBanner";

type Props = {
  slug: string;
};

export const [BlogTagProvider, useBlogHashTagProps] =
  createPropsContext<Props>();

function BlogHashtagContainer(props: Props) {
  return (
    <>
      <BlogTagProvider {...props}>
        <HashtagBanner />
        <BlogTagList />
      </BlogTagProvider>
    </>
  );
}

export default BlogHashtagContainer;
