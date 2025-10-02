import { useState, useEffect } from 'react'
import { postsApi } from '@/lib/api'
import { Post } from '@/types'
import BlogCard from '@/components/BlogCard'

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await postsApi.getAll(1, 6)
        setPosts(response.posts || [])
      } catch (error) {
        console.error('Failed to fetch posts:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  if (loading) {
    return <div className="max-w-6xl mx-auto px-4 py-8">Loading...</div>
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Welcome to EdBlogs2
      </h1>
      <p className="text-gray-600 mb-8">
        Educational content and insights for learners and educators.
      </p>
      
      <h2 className="text-2xl font-semibold mb-6">Recent Posts</h2>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  )
}