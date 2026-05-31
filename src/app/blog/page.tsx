import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, ArrowRight, Tag, TrendingUp } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { DEMO_BLOG_POSTS } from '@/lib/seed-data';

export const metadata: Metadata = {
  title: 'Blog & Resources -- BeautyConnect',
  description: 'Career tips, industry insights, salary reports, and hiring guides for beauty professionals and salons.',
};

const CATEGORIES = ['All', 'Career Tips', 'Industry Insights', 'For Employers', 'Education', 'Interviews'];

export default function BlogPage() {
  const featured = DEMO_BLOG_POSTS[0];
  const rest = DEMO_BLOG_POSTS.slice(1);

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <div className="bg-gradient-luxury py-16 px-4">
          <div className="container-narrow text-center">
            <span className="badge bg-rose-500/20 text-rose-400 px-4 py-2 text-sm font-semibold mb-4 inline-block">
              BeautyConnect Resources
            </span>
            <h1 className="font-display text-display-md font-bold text-ivory mb-3">
              Insights for beauty professionals & salons
            </h1>
            <p className="text-champagne-400 max-w-lg mx-auto">
              Career tips, industry reports, salary guides, and expert advice -- curated for India&apos;s beauty community.
            </p>
          </div>
        </div>

        {/* Category filter */}
        <div className="bg-white dark:bg-obsidian-800 border-b border-[var(--border-default)] sticky top-16 z-20">
          <div className="container-wide py-3 flex gap-2 overflow-x-auto no-scrollbar">
            {CATEGORIES.map((cat, i) => (
              <button
                key={cat}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  i === 0
                    ? 'bg-rose-500 text-white'
                    : 'bg-champagne-100 dark:bg-obsidian-700 text-obsidian-600 dark:text-champagne-400 hover:bg-rose-50 dark:hover:bg-obsidian-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-champagne-50 dark:bg-obsidian-900">
          <div className="container-wide py-12">
            {/* Featured post */}
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp size={16} className="text-rose-500" />
                <span className="text-sm font-semibold text-rose-500">Featured Article</span>
              </div>
              <Link href={`/blog/${featured.slug}`} className="card card-hover overflow-hidden flex flex-col md:flex-row group">
                <div className="relative md:w-2/5 h-56 md:h-auto">
                  <Image
                    src={featured.cover_image!}
                    alt={featured.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <span className="absolute top-4 left-4 badge-rose">{featured.category}</span>
                </div>
                <div className="flex-1 p-8 flex flex-col justify-between">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-obsidian-900 dark:text-ivory mb-3 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors leading-snug">
                      {featured.title}
                    </h2>
                    <p className="text-obsidian-600 dark:text-champagne-400 leading-relaxed text-sm">{featured.excerpt}</p>
                  </div>
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-[var(--border-default)]">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full overflow-hidden">
                        <Image
                          src={`https://ui-avatars.com/api/?name=${encodeURIComponent(featured.author.name)}&background=C9956C&color=FAF7F4`}
                          alt={featured.author.name}
                          width={28}
                          height={28}
                        />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-obsidian-700 dark:text-champagne-300">{featured.author.name}</p>
                        <p className="text-[10px] text-obsidian-400">{featured.published_at}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-obsidian-400 flex items-center gap-1">
                        <Clock size={12} /> {featured.read_time} min read
                      </span>
                      <span className="text-rose-500 text-sm font-medium group-hover:gap-2 flex items-center gap-1 transition-all">
                        Read more <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>

            {/* Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="card card-hover overflow-hidden group flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={post.cover_image!}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 badge-rose">{post.category}</span>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-display text-lg font-semibold text-obsidian-900 dark:text-ivory mb-2 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-obsidian-600 dark:text-champagne-400 leading-relaxed flex-1">{post.excerpt}</p>

                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-[var(--border-default)]">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-rose flex items-center justify-center text-[10px] font-bold text-white">
                          {post.author.name[0]}
                        </div>
                        <span className="text-xs text-obsidian-500">{post.author.name}</span>
                      </div>
                      <span className="text-[10px] text-obsidian-400 flex items-center gap-1">
                        <Clock size={11} /> {post.read_time} min
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Newsletter CTA */}
            <div className="mt-16 card p-8 text-center bg-gradient-to-br from-obsidian-900 to-obsidian-800">
              <h3 className="font-display text-xl font-bold text-ivory mb-2">
                Get weekly industry insights
              </h3>
              <p className="text-champagne-400 text-sm mb-5">
                Join 8,000+ beauty professionals who read our weekly newsletter.
              </p>
              <div className="flex gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 bg-obsidian-800 border border-obsidian-700 rounded-full px-4 py-3 text-sm text-ivory placeholder-obsidian-500 focus:outline-none focus:border-rose-500"
                />
                <button className="btn-primary flex-shrink-0">Subscribe</button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
