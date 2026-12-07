import { useEffect, useRef, useState } from 'react';
import { CalendarDays, CheckCircle2, Clock3 } from 'lucide-react';
import { Link } from 'react-router';

const dayFormat = new Intl.DateTimeFormat('en-IN', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
});
const timeFormat = new Intl.DateTimeFormat('en-IN', {
  hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'UTC',
});

function displayTime(time) {
  return timeFormat.format(new Date(`2000-01-01T${time}:00Z`));
}

function Confirmation({ booking, onReset }) {
  const heading = useRef(null);

  useEffect(() => {
    heading.current.focus();
  }, []);

  return (
    <div className="appointment-panel appointment-confirmation">
      <CheckCircle2 size={36} aria-hidden="true" />
      <h2 ref={heading} tabIndex={-1}>Appointment booked</h2>
      <p>Your appointment is saved on this FitForge server.</p>
      <dl>
        <div><dt>Appointment</dt><dd>{booking.service}</dd></div>
        <div><dt>Date</dt><dd>{dayFormat.format(new Date(`${booking.date}T00:00:00Z`))}</dd></div>
        <div><dt>Time</dt><dd>{displayTime(booking.time)} IST · {booking.durationMinutes} minutes</dd></div>
        <div><dt>Booking reference</dt><dd className="appointment-reference">{booking.id}</dd></div>
      </dl>
      <div className="appointment-confirmation-actions">
        <button className="button button-secondary" type="button" onClick={onReset}>Book another appointment</button>
        <Link className="text-button" to="/">Back to FitForge</Link>
      </div>
    </div>
  );
}

export default function AppointmentsPage() {
  const [requestedDate, setRequestedDate] = useState('');
  const [refresh, setRefresh] = useState(0);
  const [schedule, setSchedule] = useState({ data: null, loading: true, error: '' });
  const [serviceId, setServiceId] = useState('');
  const [time, setTime] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [booking, setBooking] = useState(null);
  const requestKey = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    const query = requestedDate ? `?${new URLSearchParams({ date: requestedDate })}` : '';

    async function loadSchedule() {
      setSchedule((previous) => ({ ...previous, loading: true, error: '' }));
      try {
        const response = await fetch(`/api/appointments/availability${query}`, {
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Could not load appointment times.');
        if (!controller.signal.aborted) setSchedule({ data, loading: false, error: '' });
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setSchedule((previous) => ({
            ...previous,
            loading: false,
            error: loadError.name === 'Error' ? loadError.message : 'Could not reach the appointment service.',
          }));
        }
      }
    }

    loadSchedule();
    return () => controller.abort();
  }, [requestedDate, refresh]);

  const date = requestedDate || schedule.data?.date || '';
  const slots = schedule.data?.date === date ? schedule.data.slots : [];
  const selectedService = schedule.data?.services.find(({ id }) => id === serviceId);
  const selectedSlot = slots.find((slot) => slot.time === time && slot.available);

  async function submit(event) {
    event.preventDefault();
    if (pending || schedule.loading || schedule.error || !selectedSlot) return;

    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const key = JSON.stringify(fields);
    if (requestKey.current?.key !== key) requestKey.current = { key, id: crypto.randomUUID() };

    setPending(true);
    setError('');
    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, requestId: requestKey.current.id }),
        signal: AbortSignal.timeout(10000),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || 'The appointment could not be booked.');
        if (response.status === 409) {
          setTime('');
          setRefresh((count) => count + 1);
        }
        return;
      }
      setBooking(result);
    } catch {
      setError('Could not reach the appointment service. Please try again.');
    } finally {
      setPending(false);
    }
  }

  function resetBooking() {
    setBooking(null);
    setTime('');
    requestKey.current = null;
    setRefresh((count) => count + 1);
  }

  return (
    <section className="section appointment-page" aria-labelledby="appointment-title">
      <div className="container appointment-layout">
        <div className="appointment-intro">
          <p className="section-label">Visits & consultations</p>
          <h1 className="display-heading text-balance" id="appointment-title">Book an appointment.</h1>
          <p>Tour the gym, talk through your training goals, or get help choosing a membership.</p>
          <div className="appointment-visit-info">
            <span><Clock3 size={18} aria-hidden="true" /> 30-minute visits</span>
            <span><CalendarDays size={18} aria-hidden="true" /> Monday to Saturday</span>
          </div>
          <img src="/images/club.webp" alt="FitForge gym floor with benches, weight racks, and dumbbells" width="1536" height="1024" fetchPriority="high" />
        </div>

        {booking ? <Confirmation booking={booking} onReset={resetBooking} /> : (
          <form className="trial-form appointment-panel appointment-form" onSubmit={submit} aria-busy={pending}>
            <h2>Choose your visit</h2>
            <label>
              Appointment type
              <select name="serviceId" value={serviceId} disabled={!schedule.data || pending} required onChange={(event) => setServiceId(event.target.value)}>
                <option value="" disabled>Select an appointment type</option>
                {schedule.data?.services.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
              </select>
              {selectedService && <span className="appointment-field-note">{selectedService.description}</span>}
            </label>

            <label>
              Date
              <input
                type="date" name="date" value={date} min={schedule.data?.minDate} max={schedule.data?.maxDate}
                disabled={!schedule.data || pending} required
                onChange={(event) => {
                  setRequestedDate(event.target.value);
                  setTime('');
                  setError('');
                }}
              />
            </label>

            <fieldset className="appointment-time-field">
              <legend>Available times <span>IST</span></legend>
              {schedule.loading && <p className="appointment-field-note" role="status">Loading appointment times…</p>}
              {schedule.error && (
                <div className="appointment-availability-error">
                  <p role="alert">{schedule.error}</p>
                  <button className="text-button" type="button" onClick={() => setRefresh((count) => count + 1)}>Try again</button>
                </div>
              )}
              {!schedule.loading && !schedule.error && (
                <>
                  {!slots.some(({ available }) => available) && <p className="appointment-field-note" role="status">No appointment times are available on this date. Choose another date.</p>}
                  <div className="appointment-times">
                    {slots.map((slot) => (
                      <label className="appointment-slot" key={slot.time}>
                        <input
                          className="sr-only" name="time" type="radio" value={slot.time} checked={time === slot.time}
                          disabled={!slot.available || pending} required onChange={() => setTime(slot.time)}
                        />
                        <span>{displayTime(slot.time)}{!slot.available && <small>Booked</small>}</span>
                      </label>
                    ))}
                  </div>
                </>
              )}
            </fieldset>

            <fieldset className="appointment-contact">
              <legend>Your details</legend>
              <div className="form-row">
                <label>Name<input name="name" autoComplete="name" minLength={2} maxLength={80} required /></label>
                <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
              </div>
              <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={24} /></label>
            </fieldset>

            {error && <p className="appointment-error" role="alert">{error}</p>}
            <button className="button button-primary" type="submit" disabled={!selectedSlot || pending || schedule.loading || Boolean(schedule.error)}>
              <CalendarDays size={18} aria-hidden="true" /> {pending ? 'Booking appointment…' : 'Book appointment'}
            </button>
            <p className="appointment-field-note">Times follow the sample FitForge schedule. Appointments are saved locally.</p>
          </form>
        )}
      </div>
    </section>
  );
}
