// Collection queries shared by pages, the header, and the sitemap.
import { getCollection, type CollectionEntry } from 'astro:content';

type Draftable = { data: { draft: boolean } };

/** Published entries only. Used wherever a draft must never leak (the sitemap). */
export const isPublished = ({ data }: Draftable) => !data.draft;

/** What pages render: drafts too under `astro dev`, so they can be previewed. */
const isVisible = (entry: Draftable) => import.meta.env.DEV || isPublished(entry);

const newestFirst = <T extends { data: { pubDate: Date } }>(a: T, b: T) =>
  b.data.pubDate.valueOf() - a.data.pubDate.valueOf();

/** Blog topics, in the order the blog page lists them. */
export const blogTopics = [
  { id: 'lean', label: 'Lean manufacturing', blurb: 'Value-stream mapping, 5S, flow and line balancing, sized for a small shop instead of a car plant.' },
  { id: 'scrap', label: 'Scrap & rework', blurb: 'Tracking down why parts get scrapped, and error-proofing the process so it stops happening.' },
  { id: 'setup', label: 'Setup & changeover', blurb: 'Cutting the time machines sit idle between jobs, and measuring where the hours actually go.' },
  { id: 'machines', label: 'Machines & fixtures', blurb: 'Design choices that make equipment easier to build, run, maintain and fix.' },
  { id: 'fluid-power', label: 'Pneumatics & hydraulics', blurb: 'Reading circuits, choosing components, and the usual reasons systems leak, stick or wear out.' },
  { id: 'automation', label: 'Automation', blurb: "When cobots, conveyors and sensors pay off for a small shop, and when they don’t." },
] as const;

export const topicLabel = (id: string) => blogTopics.find((t) => t.id === id)?.label ?? id;

export const getBlogPosts = async (): Promise<CollectionEntry<'blog'>[]> =>
  (await getCollection('blog', isVisible)).sort(newestFirst);

const loadCaseStudies = async (): Promise<CollectionEntry<'case-studies'>[]> =>
  (await getCollection('case-studies', isVisible)).sort(newestFirst);

// Every page’s header asks for case studies, and getCollection logs a warning
// on each call while the collection is empty. Cache for the build so it logs
// once; dev skips the cache so new files show up straight away.
let caseStudiesCache: ReturnType<typeof loadCaseStudies> | undefined;
export const getCaseStudies = () =>
  import.meta.env.DEV ? loadCaseStudies() : (caseStudiesCache ??= loadCaseStudies());
