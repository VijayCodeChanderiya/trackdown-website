import { BlogPostForm } from "@/components/admin/blog-post-form";

export default function NewBlogPostPage() {
  return (
    <div>
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-signal">Blog Posts</span>
      <h1 className="font-display font-semibold text-2xl mt-2 mb-8">New post</h1>
      <BlogPostForm />
    </div>
  );
}
