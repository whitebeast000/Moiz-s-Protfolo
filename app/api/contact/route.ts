import { validate } from '@/lib/validate';
const reply = (status: number, error?: string) => Response.json(error ? { error } : { ok: true }, { status });

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object') return reply(400, 'The message could not be read.');
  if (body.company) return reply(200); // honeypot: bots fill hidden fields
  const { data, error } = validate(body);
  if (!data) return reply(400, error);
  const { RESEND_API_KEY: key, CONTACT_TO: to } = process.env;
  if (!key || !to) return reply(503, 'The form isn’t available right now.');
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST', signal: AbortSignal.timeout(8000),
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: 'Portfolio <onboarding@resend.dev>', to, reply_to: data.email,
        subject: `Portfolio message from ${data.name}`, text: `${data.message}\n\n${data.name} <${data.email}>` }),
    });
    return res.ok ? reply(200) : reply(502, 'The message was not sent.');
  } catch { return reply(502, 'The message was not sent.'); }
}
