import { useEffect, useRef, useState } from 'react';
import { CalendarDays, Check, Clock3 } from 'lucide-react';
import Dialog from '../../components/common/Dialog.jsx';
import { programs } from '../workouts/programs.js';

const times = ['07:00', '09:00', '17:30', '19:00'];

const dateFormat = new Intl.DateTimeFormat('en-IN', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

function today() {
  const date = new Date();
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return localDate.toISOString().slice(0, 10);
}

function TrialForm({ selection }) {
  const [details, setDetails] = useState(null);
  const [editing, setEditing] = useState(true);
  const focusTarget = useRef(null);

  useEffect(() => {
    focusTarget.current?.focus();
  }, [editing]);

  function showPreview(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setDetails({
      program: fields.get('program'),
      date: fields.get('date'),
      time: fields.get('time'),
    });
    setEditing(false);
  }

  if (!editing) {
    const workout = programs.find(({ id }) => id === details.program).name;
    const date = dateFormat.format(new Date(`${details.date}T12:00:00`));

    return (
      <div className="trial-preview">
        <p ref={focusTarget} tabIndex={-1} className="preview-status">
          <Check size={18} aria-hidden="true" /> Trial preview ready
        </p>
        <dl>
          <div><dt>Workout</dt><dd>{workout}</dd></div>
          <div><dt>Date</dt><dd>{date}</dd></div>
          <div><dt>Preferred time</dt><dd>{details.time}</dd></div>
          {selection.plan && <div><dt>Membership</dt><dd>{selection.plan}</dd></div>}
        </dl>
        <p>This is a preview using a sample schedule.</p>
        <button className="button button-secondary" type="button" onClick={() => setEditing(true)}>
          Edit trial details
        </button>
      </div>
    );
  }

  return (
    <form className="trial-form" onSubmit={showPreview}>
      <p>Choose a workout and a preferred time to preview your first visit.</p>
      {selection.plan && <p className="selected-plan">Selected membership <strong>{selection.plan}</strong></p>}
      <label>
        Workout
        <select ref={focusTarget} required name="program" defaultValue={details?.program ?? selection.program?.id ?? ''}>
          <option value="" disabled>Choose a workout</option>
          {programs.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
        </select>
      </label>
      <div className="form-row">
        <label>
          Preferred date
          <input type="date" name="date" min={today()} defaultValue={details?.date} required />
        </label>
        <label>
          Preferred time
          <select name="time" required defaultValue={details?.time ?? ''}>
            <option value="" disabled>Choose a time</option>
            {times.map((time) => <option key={time}>{time}</option>)}
          </select>
        </label>
      </div>
      <button type="submit" className="button button-primary">
        <CalendarDays size={18} aria-hidden="true" /> Preview my trial
      </button>
    </form>
  );
}

export default function TrainingDialog({ selection, onClose, onBook }) {
  const isProgram = selection.type === 'program';
  const program = selection.program;

  return (
    <Dialog title={isProgram ? program.name : 'Book a free trial'} onClose={onClose}>
      {isProgram ? (
        <div className="program-details">
          <span className="program-duration"><Clock3 size={16} aria-hidden="true" /> {program.duration}</span>
          <p>{program.session}</p>
          <p><strong>Who it’s for</strong><br />{program.suitableFor}</p>
          <button className="button button-primary" type="button" onClick={() => onBook({ program })}>
            Try this workout
          </button>
        </div>
      ) : <TrialForm selection={selection} />}
    </Dialog>
  );
}
