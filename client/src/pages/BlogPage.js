// client/src/pages/BlogPage.js
import React from 'react';
import { Link } from 'react-router-dom';

// Placeholder data for blog posts
const posts = [
  {
    id: 1,
    title: '5 Signs It\'s Time to Upgrade Your Commercial Oven',
    category: 'Equipment Tips',
    date: 'Aug 12, 2025',
    author: 'Jane Doe',
    excerpt: 'Is your oven keeping up with demand? Here are five key indicators that it might be time for a more efficient model.'
  },
  {
    id: 2,
    title: 'The ROI of a High-Efficiency Commercial Dishwasher',
    category: 'Business',
    date: 'Jul 28, 2025',
    author: 'John Smith',
    excerpt: 'Discover how investing in a modern dishwasher can save you thousands in water, energy, and labor costs annually.'
  }
];

const BlogPage = () => {
  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
            From the KitchenFlow Blog
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Insights and advice to help you run a more efficient and profitable kitchen.
          </p>
        </div>
        <div className="mt-12 max-w-lg mx-auto grid gap-8 lg:grid-cols-2 lg:max-w-none">
          {posts.map((post) => (
            <div key={post.id} className="flex flex-col rounded-lg shadow-lg overflow-hidden">
              <div className="flex-1 bg-white p-6 flex flex-col justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-indigo-600">
                    {post.category}
                  </p>
                  {/* FIX: Changed href="#" to a more meaningful link to resolve the warning. */}
                  <Link to={`/blog/${post.id}`} className="block mt-2">
                    <p className="text-xl font-semibold text-gray-900">{post.title}</p>
                    <p className="mt-3 text-base text-gray-500">{post.excerpt}</p>
                  </Link>
                </div>
                <div className="mt-6 flex items-center">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{post.author}</p>
                    <div className="flex space-x-1 text-sm text-gray-500">
                      <time dateTime={post.date}>{post.date}</time>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
