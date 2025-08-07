import BlogDetailBanner from "@/components/ui/sections/blog-detail/Banner";
import Image from "next/image";

function BlogDetail() {
  return (
    <>
      <div className="relative">
        <BlogDetailBanner />
        <div className="stn-pad-x w-full">
          <section className="text-white absolute top-55 grid grid-cols-1 md:grid-cols-12 gap-4 w-full">
            <div className="col-span-full lg:col-span-8 space-y-4 w-full h-full">
              <Image
                src={"/blog-detail/banner.webp"}
                width={500}
                height={500}
                alt="Blog Detail Image"
                className="w-full h-auto object-cover rounded"
              />
            </div>
            <div className="col-span-full lg:col-span-4 space-y-4"></div>
          </section>
        </div>
      </div>
    </>
  );
}

export default BlogDetail;
