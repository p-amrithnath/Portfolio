import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiCalendar, FiClock, FiEye, FiHeart, FiShare2, FiTag, FiUser } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useCursor } from '../context/CursorContext';
import axios from 'axios';

const BlogPost = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const { mouseEnterHandler, mouseLeaveHandler } = useCursor();

  useEffect(() => {
    if (slug) {
      fetchBlogPost();
      fetchRelatedPosts();
    }
  }, [slug]);

  const fetchBlogPost = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/blog/${slug}`);
      setBlog(response.data.data);
    } catch (error) {
      console.error('Error fetching blog post:', error);
      toast.error('Blog post not found');
    } finally {
      setLoading(false);
    }
  };

  const fetchRelatedPosts = async () => {
    try {
      const response = await axios.get('/api/blog?limit=3');
      setRelatedPosts(response.data.data);
    } catch (error) {
      console.error('Error fetching related posts:', error);
    }
  };

  const handleLike = async () => {
    if (liked) {
      toast.info('You have already liked this post');
      return;
    }

    try {
      await axios.post(`/api/blog/${slug}/like`);
      setLiked(true);
      setBlog(prev => ({
        ...prev,
        likes: [...prev.likes, { timestamp: new Date() }]
      }));
      toast.success('Post liked! 👍');
    } catch (error) {
      if (error.response?.status === 400) {
        setLiked(true);
        toast.info('You have already liked this post');
      } else {
        toast.error('Failed to like post');
      }
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: blog.title,
        text: blog.excerpt,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatContent = (content) => {
    // Simple markdown-like formatting
    return content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`(.*?)`/g, '<code class="bg-gray-100 dark:bg-dark-300 px-2 py-1 rounded text-sm">$1</code>')
      .replace(/\n\n/g, '</p><p>')
      .replace(/\n/g, '<br>');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-dark-100 pt-24">
        <div className="container-custom">
          <div className="text-center py-20">
            <div className="spinner mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading blog post...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-white dark:bg-dark-100 pt-24">
        <div className="container-custom">
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📝</div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Blog Post Not Found</h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">The blog post you're looking for doesn't exist.</p>
            <Link
              to="/blog"
              className="inline-flex items-center px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
            >
              <FiArrowLeft className="mr-2" />
              Back to Blog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-dark-100 pt-24">
      <article className="container-custom max-w-4xl mx-auto">
        {/* Back Button */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            to="/blog"
            className="inline-flex items-center text-primary-500 hover:text-primary-600 transition-colors"
            onMouseEnter={() => mouseEnterHandler("Back to all posts")}
            onMouseLeave={mouseLeaveHandler}
          >
            <FiArrowLeft className="mr-2" />
            Back to Blog
          </Link>
        </motion.div>

        {/* Header */}
        <motion.header
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Category */}
          <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">
              {blog.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            {blog.title}
          </h1>

          {/* Excerpt */}
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
            {blog.excerpt}
          </p>

          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-6 text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-dark-300 pb-6">
            <div className="flex items-center">
              <FiUser className="w-4 h-4 mr-2" />
              <span>{blog.author}</span>
            </div>
            <div className="flex items-center">
              <FiCalendar className="w-4 h-4 mr-2" />
              <span>{formatDate(blog.publishedAt)}</span>
            </div>
            <div className="flex items-center">
              <FiClock className="w-4 h-4 mr-2" />
              <span>{blog.readTime} min read</span>
            </div>
            <div className="flex items-center">
              <FiEye className="w-4 h-4 mr-2" />
              <span>{blog.views} views</span>
            </div>
            <div className="flex items-center">
              <FiHeart className="w-4 h-4 mr-2" />
              <span>{blog.likes?.length || 0} likes</span>
            </div>
          </div>
        </motion.header>

        {/* Featured Image */}
        {blog.featuredImage && (
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img
              src={blog.featuredImage}
              alt={blog.title}
              className="w-full h-64 md:h-96 object-cover rounded-xl shadow-lg"
            />
          </motion.div>
        )}

        {/* Content */}
        <motion.div
          className="prose prose-lg dark:prose-invert max-w-none mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div 
            dangerouslySetInnerHTML={{ 
              __html: `<p>${formatContent(blog.content)}</p>`
            }}
            className="text-gray-700 dark:text-gray-300 leading-relaxed"
          />
        </motion.div>

        {/* Tags */}
        {blog.tags && blog.tags.length > 0 && (
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Tags</h3>
            <div className="flex flex-wrap gap-3">
              {blog.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-2 bg-gray-100 dark:bg-dark-300 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900 transition-colors cursor-pointer"
                  onMouseEnter={() => mouseEnterHandler(`View posts tagged with ${tag}`)}
                  onMouseLeave={mouseLeaveHandler}
                >
                  <FiTag className="w-4 h-4 mr-2" />
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Actions */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-12 p-6 bg-gray-50 dark:bg-dark-200 rounded-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="text-center sm:text-left">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Enjoyed this article?</h3>
            <p className="text-gray-600 dark:text-gray-400">Show your support and share with others!</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleLike}
              className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                liked
                  ? 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300'
                  : 'bg-white dark:bg-dark-300 text-gray-700 dark:text-gray-300 hover:bg-red-50 dark:hover:bg-red-900'
              }`}
              onMouseEnter={() => mouseEnterHandler("Like this post ❤️")}
              onMouseLeave={mouseLeaveHandler}
            >
              <FiHeart className={`w-4 h-4 mr-2 ${liked ? 'fill-current' : ''}`} />
              {liked ? 'Liked!' : 'Like'}
            </button>
            <button
              onClick={handleShare}
              className="flex items-center px-4 py-2 bg-white dark:bg-dark-300 text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-primary-900 rounded-lg transition-colors"
              onMouseEnter={() => mouseEnterHandler("Share this article")}
              onMouseLeave={mouseLeaveHandler}
            >
              <FiShare2 className="w-4 h-4 mr-2" />
              Share
            </button>
          </div>
        </motion.div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <motion.section
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Related Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.slice(0, 3).map((post, index) => (
                <Link
                  key={post._id}
                  to={`/blog/${post.slug}`}
                  className="group block bg-white dark:bg-dark-200 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300"
                  onMouseEnter={() => mouseEnterHandler("Read this related article")}
                  onMouseLeave={mouseLeaveHandler}
                >
                  {post.featuredImage && (
                    <div className="h-40 overflow-hidden">
                      <img
                        src={post.featuredImage}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors line-clamp-2">
                      {post.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between mt-3 text-xs text-gray-500 dark:text-gray-400">
                      <span>{formatDate(post.publishedAt)}</span>
                      <span>{post.readTime} min read</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.section>
        )}

        {/* Newsletter Signup */}
        <motion.div
          className="bg-primary-50 dark:bg-primary-900 rounded-2xl p-8 text-center border border-primary-200 dark:border-primary-800"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <h3 className="text-2xl font-bold text-primary-900 dark:text-primary-100 mb-4">
            Stay Updated
          </h3>
          <p className="text-primary-700 dark:text-primary-300 mb-6">
            Get notified when I publish new articles about web development and technology.
          </p>
          <button
            onClick={() => {
              const element = document.querySelector('#contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-semibold transition-colors"
            onMouseEnter={() => mouseEnterHandler("Let's stay in touch!")}
            onMouseLeave={mouseLeaveHandler}
          >
            Get In Touch
          </button>
        </motion.div>
      </article>
    </div>
  );
};

export default BlogPost; 