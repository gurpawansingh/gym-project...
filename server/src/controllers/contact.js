import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';

const enquiriesDirectory = new URL('../../.data/enquiries/', import.meta.url);
const topics = new Set(['gym', 'equipment', 'academy', 'software', 'apparel', 'franchise', 'careers']);

export async function createEnquiry(request, response) {
  const fields = request.body ?? {};
  const readField = (key) => typeof fields[key] === 'string' ? fields[key].trim() : '';
  const name = readField('name');
  const email = readField('email');
  const phone = readField('phone').replace(/[\s().-]/g, '');
  const topic = readField('topic');
  const city = readField('city');
  const interest = readField('interest');

  if (name.length < 2 || name.length > 80) {
    return response.status(400).json({ error: 'Enter a name between 2 and 80 characters.' });
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return response.status(400).json({ error: 'Enter a valid email address.' });
  }
  if (!/^\+?\d{7,15}$/.test(phone)) {
    return response.status(400).json({ error: 'Enter a valid phone number with 7 to 15 digits.' });
  }
  if (!topics.has(topic) || city.length > 80 || interest.length > 120) {
    return response.status(400).json({ error: 'Choose a valid topic and check the length of your details.' });
  }

  const id = randomUUID();
  const entry = { id, name, email, phone, topic, city, interest, createdAt: new Date().toISOString() };

  try {
    await mkdir(enquiriesDirectory, { recursive: true });
    await writeFile(new URL(`${id}.json`, enquiriesDirectory), JSON.stringify(entry, null, 2) + '\n', {
      flag: 'wx',
      mode: 0o600,
    });
  } catch {
    return response.status(503).json({ error: 'The enquiry could not be saved. Please try again.' });
  }

  return response.status(201).json({ id });
}
