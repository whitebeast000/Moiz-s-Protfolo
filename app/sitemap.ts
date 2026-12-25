import { siteUrl } from '@/lib/url';
export default () => ['', '/resume'].map(p => ({ url: siteUrl + p }));
