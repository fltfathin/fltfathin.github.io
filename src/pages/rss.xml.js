import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { DEMO_POST_IDS, SITE_DESCRIPTION, SITE_TITLE } from '../consts';

export async function GET(context) {
	const posts = (await getCollection('blog')).filter(({ id }) => !DEMO_POST_IDS.has(id));
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: posts.map((post) => ({
			...post.data,
			link: `/blog/${post.id}/`,
		})),
	});
}
