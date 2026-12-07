import { Link } from 'react-router';

export default function Brand({ onClick }) {
  return (
    <Link className="brand" to="/" onClick={onClick} aria-label="FitForge home">
      <img src="/favicon.svg" width="34" height="34" alt="" />
      <span>FitForge</span>
    </Link>
  );
}
