import { useState } from 'react';
import { CalendarDays, ClipboardList, UsersRound } from 'lucide-react';

const sampleViews = [
  {
    name: 'Schedule',
    Icon: CalendarDays,
    columns: ['Session', 'Time', 'Capacity'],
    rows: [
      ['Strength fundamentals', '07:00', '8 of 12'],
      ['Group conditioning', '17:30', '10 of 14'],
      ['Mobility & recovery', '19:00', '5 of 10'],
    ],
  },
  {
    name: 'Memberships',
    Icon: UsersRound,
    columns: ['Plan', 'Sample members', 'Renewals due'],
    rows: [
      ['Open Gym', '48', '4'],
      ['All Access', '63', '6'],
      ['Personal Coaching', '18', '2'],
    ],
  },
  {
    name: 'Enquiries',
    Icon: ClipboardList,
    columns: ['Topic', 'Source', 'Status'],
    rows: [
      ['Free trial', 'Website', 'New'],
      ['Personal coaching', 'Front desk', 'Follow-up'],
      ['Group classes', 'Website', 'Replied'],
    ],
  },
];

export default function SoftwarePreview() {
  const [view, setView] = useState(sampleViews[0]);

  return (
    <section className="section">
      <div className="container">
        <h2 className="display-heading">Front-desk preview</h2>
        <p className="offering-section-note">Switch views to explore example gym operations.</p>
        <div className="software-preview">
          <div className="filters software-filters" role="group" aria-label="Software preview view">
            {sampleViews.map(({ name, Icon }, index) => (
              <button key={name} type="button" aria-pressed={view.name === name} onClick={() => setView(sampleViews[index])}>
                <Icon size={17} aria-hidden="true" /> {name}
              </button>
            ))}
          </div>
          <table className="software-table">
            <caption>Sample {view.name.toLowerCase()}</caption>
            <thead>
              <tr>{view.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr>
            </thead>
            <tbody>
              {view.rows.map(([label, middle, end]) => (
                <tr key={label}><th scope="row">{label}</th><td>{middle}</td><td>{end}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
