import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import CaseStudy from '@/components/CaseStudy';
import ContactForm from '@/components/ContactForm';
import Shot from '@/components/Shot';
import { POST } from '@/app/api/contact/route';
import { projects } from '@/content/site';
import { visible } from '@/lib/content';

afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.unstubAllEnvs(); });
const good = { name: 'A', email: 'a@b.co', message: 'Hello there, friend' };
const post = (b: unknown) => POST(new Request('http://x', { method: 'POST', body: JSON.stringify(b) }));

test('every project links to its live https destination', () => {
  for (const p of projects) {
    render(<CaseStudy p={p} />);
    expect(screen.getByRole('link', { name: p.linkText }).getAttribute('href')).toBe(p.url);
    expect(p.url).toMatch(/^https:/);
    cleanup();
  }
});
test('unfilled TODOs are hidden in production', () => {
  expect(visible('TODO: x', true)).toBe(false);
  expect(visible('TODO: x', false)).toBe(true);
});
test('missing screenshot shows a fallback', () => {
  render(<Shot src="/no.png" name="Demo" />);
  fireEvent.error(screen.getByRole('img'));
  expect(screen.getByRole('img', { name: 'Demo preview unavailable' })).toBeTruthy();
});
test.each([[true, /Message sent/], [false, /Email me at/]])('form handles ok=%s', async (ok, text) => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok, json: async () => ({}) }));
  const { container } = render(<ContactForm email="me@x.co" />);
  fireEvent.submit(container.querySelector('form')!);
  expect(await screen.findByText(text)).toBeTruthy();
});
test('API rejects bad input and reports missing config', async () => {
  vi.stubEnv('RESEND_API_KEY', '');
  expect((await post({})).status).toBe(400);
  expect((await post(good)).status).toBe(503);
});
