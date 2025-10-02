import { Link } from 'react-router-dom'
import { Post } from '@/types'

interface BlogCardProps {
  post: Post
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
  })
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group rounded-xl border border-gray-200 bg-white overflow-hidden transition hover:shadow-md hover:-translate-y-0.5">
      <div className="relative overflow-hidden">
        <img
          src={post.cover_image || "/placeholder.svg"}
          alt={`Cover image for ${post.title}`}
          className="w-full h-52 object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <div className="mb-3">
          {post.category_slug && (
            <Link
              to={`/category/${encodeURIComponent(post.category_slug)}`}
              className="inline-block rounded bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700"
            >
              {post.category_name}
            </Link>
          )}
        </div>
        <h2 className="text-xl font-semibold leading-snug">
          <Link to={`/blog/${post.slug}`} className="hover:text-blue-600">
            {post.title}
          </Link>
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          By {post.author} • {formatDate(post.published_at)}
        </p>
        <p className="mt-4 text-gray-700 text-pretty">{post.excerpt}</p>
        <div className="mt-5">
          <Link
            to={`/blog/${post.slug}`}
            className="inline-block rounded border border-blue-600 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-600 hover:text-white transition"
          >
            Continue Reading
          </Link>
        </div>
      </div>
    </article>
  )
}