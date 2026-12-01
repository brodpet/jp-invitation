import Chapter from './Chapter';
import { massOfferers, principalSponsors, secondarySponsors } from '@/lib/content';

function RoleList({ title, items }: { title: string; items: { role: string; names: string[] }[] }) {
  return (
    <div>
      <h3 className="sub">{title}</h3>
      <ul className="couples couples-secondary">
        {items.map((s) => (
          <li key={s.role}>
            <b>{s.role}</b>
            {s.names.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Sponsors() {
  return (
    <Chapter
      id="sponsors"
      number="05"
      title={
        <>
          Our <em>Sponsors</em>
        </>
      }
      side={
        <p className="chapter-note">
          With deep gratitude to those who have blessed this union with their love and generosity.
        </p>
      }
    >
      <h3 className="sub">Principal Sponsors</h3>
      <ul className="couples">
        {principalSponsors.map(([a, b]) => (
          <li key={a + b}>
            {a} <span>&amp;</span> {b}
          </li>
        ))}
      </ul>
      <div className="offerings">
        <RoleList title="Secondary Sponsors" items={secondarySponsors} />
        <RoleList title="Mass Offerers" items={massOfferers} />
      </div>
    </Chapter>
  );
}
