export function validate(d: Record<string, unknown>) {
  const s = (k: string) => (typeof d[k] === 'string' ? (d[k] as string).trim() : '');
  const name = s('name'), email = s('email'), message = s('message');
  if (!name || name.length > 100) return { error: 'Enter your name (up to 100 characters).' };
  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Enter a valid email address.' };
  if (message.length < 10 || message.length > 4000) return { error: 'Write a message of 10 to 4,000 characters.' };
  return { data: { name, email, message } };
}
