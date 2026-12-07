import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import Dialog from '../common/Dialog.jsx';

const topics = [
  ['gym', 'Gym membership or a visit'],
  ['equipment', 'Gym equipment'],
  ['academy', 'Coach education'],
  ['software', 'Gym management software'],
  ['apparel', 'Training apparel'],
  ['franchise', 'Franchise partnership'],
  ['careers', 'Careers enquiry'],
];

export default function CallbackDialog({ selection, onClose }) {
  const [topic, setTopic] = useState(selection.topic ?? '');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');
  const confirmation = useRef(null);

  useEffect(() => {
    if (reference) confirmation.current?.focus();
  }, [reference]);

  async function submit(event) {
    event.preventDefault();
    if (pending) return;

    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setPending(true);
    setError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...fields,
          interest: topic === selection.topic ? selection.interest : undefined,
        }),
        signal: AbortSignal.timeout(10000),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error ?? 'The enquiry could not be saved. Please try again.');
        return;
      }
      setReference(data.id);
    } catch {
      setError('The enquiry service could not be reached. Please try again.');
    } finally {
      setPending(false);
    }
  }

  return (
    <Dialog title="Get a callback" onClose={onClose}>
      {reference ? (
        <div className="trial-preview">
          <p ref={confirmation} tabIndex={-1} className="preview-status">
            <Check size={18} aria-hidden="true" /> Enquiry saved locally
          </p>
          <p>Your reference is <strong>{reference.slice(0, 8).toUpperCase()}</strong>.</p>
          <form method="dialog">
            <button className="button button-secondary" type="submit">Done</button>
          </form>
        </div>
      ) : (
        <form className="trial-form callback-form" onSubmit={submit} aria-busy={pending}>
          <p>Leave your details and choose a topic. Enquiries are saved on this FitForge server.</p>
          {selection.interest && topic === selection.topic && (
            <p className="selected-plan">Interested in <strong>{selection.interest}</strong></p>
          )}
          <label>
            Name
            <input name="name" autoComplete="name" minLength={2} maxLength={80} required />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" maxLength={254} required />
          </label>
          <div className="form-row">
            <label>
              Phone
              <input name="phone" type="tel" autoComplete="tel" maxLength={24} required />
            </label>
            <label>
              City (optional)
              <input name="city" autoComplete="address-level2" maxLength={80} />
            </label>
          </div>
          <label>
            What are you interested in?
            <select name="topic" value={topic} onChange={(event) => setTopic(event.target.value)} required>
              <option value="" disabled>Choose a topic</option>
              {topics.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-primary" type="submit" disabled={pending}>
            {pending ? 'Saving enquiry…' : 'Send enquiry'}
          </button>
        </form>
      )}
    </Dialog>
  );
}
