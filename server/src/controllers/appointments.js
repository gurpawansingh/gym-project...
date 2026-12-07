import { randomUUID } from 'node:crypto';
import { link, mkdir, readFile, readdir, unlink, writeFile } from 'node:fs/promises';

const directory = new URL('../../.data/appointments/', import.meta.url);
const timeZone = 'Asia/Kolkata';
const times = ['09:00', '10:30', '12:00', '15:00', '16:30', '18:00'];
const durationMinutes = 30;
const services = [
  { id: 'gym-tour', name: 'Gym tour', description: 'See the training floor and find out how to get started.' },
  { id: 'training', name: 'Training consultation', description: 'Discuss your goals and explore a training routine.' },
  { id: 'membership', name: 'Membership consultation', description: 'Compare membership options and ask about classes and access.' },
];
const localDate = new Intl.DateTimeFormat('en-CA', {
  timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
});
const localTime = new Intl.DateTimeFormat('en-GB', {
  timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

function dateString(now) {
  const parts = Object.fromEntries(localDate.formatToParts(now).map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function asDate(date) {
  return new Date(`${date}T00:00:00Z`);
}

function addDays(date, days) {
  const result = asDate(date);
  result.setUTCDate(result.getUTCDate() + days);
  return result.toISOString().slice(0, 10);
}

function bookingWindow(now) {
  const minDate = dateString(now);
  return { minDate, maxDate: addDays(minDate, 30) };
}

function validDate(date, { minDate, maxDate }) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date < minDate || date > maxDate) return false;
  const parsed = asDate(date);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
}

function timesFor(date, today, now) {
  if (asDate(date).getUTCDay() === 0) return [];
  if (date !== today) return times;
  const currentTime = localTime.format(now);
  return times.filter((time) => time > currentTime);
}

function filename(date, time) {
  return `${date}T${time.replace(':', '-')}.json`;
}

async function savedSlots() {
  try {
    return new Set(await readdir(directory));
  } catch (error) {
    if (error.code === 'ENOENT') return new Set();
    throw error;
  }
}

function bookingDetails(record) {
  return {
    id: record.id,
    service: services.find(({ id }) => id === record.serviceId).name,
    date: record.date,
    time: record.time,
    timeZone,
    durationMinutes,
  };
}

export async function getAvailability(request, response) {
  const now = new Date();
  const bounds = bookingWindow(now);
  let date = request.query.date;

  if (date === undefined) {
    date = bounds.minDate;
    while (timesFor(date, bounds.minDate, now).length === 0) date = addDays(date, 1);
  }
  if (!validDate(date, bounds)) {
    return response.status(400).json({ error: 'Choose a date within the next 30 days.' });
  }

  try {
    const occupied = await savedSlots();
    const slots = timesFor(date, bounds.minDate, now).map((time) => ({
      time,
      available: !occupied.has(filename(date, time)),
    }));
    return response.set('Cache-Control', 'no-store').json({ ...bounds, date, timeZone, durationMinutes, services, slots });
  } catch {
    return response.status(503).json({ error: 'Appointment times are unavailable. Please try again.' });
  }
}

export async function createAppointment(request, response) {
  const read = (key) => typeof request.body?.[key] === 'string' ? request.body[key].trim() : '';
  const serviceId = read('serviceId');
  const date = read('date');
  const time = read('time');
  const name = read('name');
  const email = read('email');
  const phone = read('phone').replace(/[\s().-]/g, '');
  const requestId = read('requestId');
  const now = new Date();
  const bounds = bookingWindow(now);

  if (!services.some(({ id }) => id === serviceId)) {
    return response.status(400).json({ error: 'Choose an appointment type.' });
  }
  if (!validDate(date, bounds) || !timesFor(date, bounds.minDate, now).includes(time)) {
    return response.status(400).json({ error: 'Choose an upcoming appointment date and time.' });
  }
  if (name.length < 2 || name.length > 80 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return response.status(400).json({ error: 'Enter your name and a valid email address.' });
  }
  if (phone && !/^\+?\d{7,15}$/.test(phone)) {
    return response.status(400).json({ error: 'Enter a valid phone number or leave it blank.' });
  }
  if (!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(requestId)) {
    return response.status(400).json({ error: 'The booking request is invalid. Refresh the page and try again.' });
  }

  const id = randomUUID();
  const record = { id, requestId, serviceId, date, time, name, email, phone, createdAt: now.toISOString() };
  const bookingFile = new URL(filename(date, time), directory);
  const pendingFile = new URL(`${id}.pending`, directory);

  try {
    await mkdir(directory, { recursive: true });
    await writeFile(pendingFile, JSON.stringify(record, null, 2) + '\n', { flag: 'wx', mode: 0o600 });
    try {
      // Publish a complete booking only if another request has not taken this slot.
      await link(pendingFile, bookingFile);
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
      const saved = JSON.parse(await readFile(bookingFile, 'utf8'));
      if (saved.requestId === requestId && saved.serviceId === serviceId && saved.name === name && saved.email === email && saved.phone === phone) {
        return response.json(bookingDetails(saved));
      }
      return response.status(409).json({ error: 'That time was just booked. Please choose another time.' });
    }
    return response.status(201).json(bookingDetails(record));
  } catch {
    return response.status(503).json({ error: 'The appointment could not be saved. Please try again.' });
  } finally {
    await unlink(pendingFile).catch(() => {});
  }
}
