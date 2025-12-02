import { blogList } from "@/src/api/blogsApi";
import BlogCard from "@/src/components/card/BlogCard";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="Container mt-6">
        <div className="grid xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-2 md:gap-6 gap-3">
          {blogList?.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default page;
