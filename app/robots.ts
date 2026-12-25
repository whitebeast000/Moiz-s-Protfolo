import { siteUrl } from '@/lib/url';
export default () => ({ rules: { userAgent: '*', allow: '/' }, sitemap: `${siteUrl}/sitemap.xml` });
