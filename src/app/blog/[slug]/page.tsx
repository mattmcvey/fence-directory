import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BLOG_POSTS, getBlogPost } from '@/lib/blog-data';
import { ogMeta } from '@/lib/seo';
import { ArrowLeft } from 'lucide-react';
import AverageFenceCosts from './posts/average-fence-costs';
import FiveQuestions from './posts/five-questions';
import BestFenceForDogs from './posts/best-fence-for-dogs';
import CheapFenceIdeasPrivacy from './posts/cheap-fence-ideas-privacy';
import MetalVsWoodFenceComparison from './posts/metal-vs-wood-fence-comparison';
import HowToPrepareYourYardForFenceInstallation from './posts/how-to-prepare-your-yard-for-fence-installation';
import FenceStylesThatIncreaseHomeValue from './posts/fence-styles-that-increase-home-value';
import BestFenceForNoiseReduction from './posts/best-fence-for-noise-reduction';
import TemporaryFenceSolutionsForRenters from './posts/temporary-fence-solutions-for-renters';
import RanchAndFarmFencingOptions from './posts/ranch-and-farm-fencing-options';
import BestFenceForHotClimates from './posts/best-fence-for-hot-climates';
import FenceLightingIdeasForSecurityAndCurbAppeal from './posts/fence-lighting-ideas-for-security-and-curb-appeal';
import CompositeFencingProsAndCons from './posts/composite-fencing-pros-and-cons';
import HowToFixALeaningFence from './posts/how-to-fix-a-leaning-fence';
import BestFenceOptionsForCornerLots from './posts/best-fence-options-for-corner-lots';
import AluminumFenceVsWroughtIron from './posts/aluminum-fence-vs-wrought-iron';
import FenceStainingAndPaintingGuide from './posts/fence-staining-and-painting-guide';
import WhatToKnowAboutFenceEasementsAndPropertyLines from './posts/what-to-know-about-fence-easements-and-property-lines';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: 'Post Not Found — FenceFind' };
  return {
    title: `${post.title} | FenceFind Blog`,
    description: post.metaDescription,
    ...ogMeta({
      title: `${post.title} | FenceFind Blog`,
      description: post.metaDescription,
      path: `/blog/${slug}`,
      type: 'article',
    }),
  };
}

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

const POST_CONTENT: Record<string, React.ReactNode> = {
  'what-to-know-about-fence-easements-and-property-lines': <WhatToKnowAboutFenceEasementsAndPropertyLines />,
  'fence-staining-and-painting-guide': <FenceStainingAndPaintingGuide />,
  'aluminum-fence-vs-wrought-iron': <AluminumFenceVsWroughtIron />,
  'best-fence-options-for-corner-lots': <BestFenceOptionsForCornerLots />,
  'how-to-fix-a-leaning-fence': <HowToFixALeaningFence />,
  'composite-fencing-pros-and-cons': <CompositeFencingProsAndCons />,
  'fence-lighting-ideas-for-security-and-curb-appeal': <FenceLightingIdeasForSecurityAndCurbAppeal />,
  'best-fence-for-hot-climates': <BestFenceForHotClimates />,
  'ranch-and-farm-fencing-options': <RanchAndFarmFencingOptions />,
  'temporary-fence-solutions-for-renters': <TemporaryFenceSolutionsForRenters />,
  'best-fence-for-noise-reduction': <BestFenceForNoiseReduction />,
  'fence-styles-that-increase-home-value': <FenceStylesThatIncreaseHomeValue />,
  'how-to-prepare-your-yard-for-fence-installation': <HowToPrepareYourYardForFenceInstallation />,
  'metal-vs-wood-fence-comparison': <MetalVsWoodFenceComparison />,
  'best-fence-for-dogs': <BestFenceForDogs />,
  'cheap-fence-ideas-for-privacy': <CheapFenceIdeasPrivacy />,
  'average-fence-installation-costs-2026': <AverageFenceCosts />,
  '5-questions-before-hiring-fence-contractor': <FiveQuestions />,
};

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const content = POST_CONTENT[slug];
  if (!content) notFound();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: post.metaDescription,
            author: { '@type': 'Organization', name: 'FenceFind' },
            publisher: { '@type': 'Organization', name: 'FenceFind', url: 'https://getfencefind.com' },
            datePublished: post.isoDate,
            dateModified: post.isoDate,
            mainEntityOfPage: `https://getfencefind.com/blog/${slug}`,
          }),
        }}
      />

      <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-green-600 mb-8">
        <ArrowLeft className="w-4 h-4" /> Back to Blog
      </Link>

      <article>
        <div className="flex items-center gap-3 mb-4">
          <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
            {post.category}
          </span>
          <time className="text-sm text-gray-400">{post.date}</time>
          <span className="text-sm text-gray-400">{post.readTime}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 leading-tight">
          {post.title}
        </h1>

        <div className="prose prose-lg prose-green max-w-none text-gray-700">
          {content}
        </div>
      </article>

      <div className="mt-12 border-t pt-8">
        <h3 className="font-bold text-gray-900 mb-4">Keep Reading</h3>
        <div className="grid gap-4">
          {BLOG_POSTS.filter((p) => p.slug !== slug)
            .slice(0, 2)
            .map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors"
              >
                <p className="font-semibold text-gray-900">{p.title}</p>
                <p className="text-sm text-gray-500 mt-1">{p.excerpt}</p>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}
