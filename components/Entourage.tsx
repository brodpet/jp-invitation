import Chapter from './Chapter';
import { officiants, parents, roles } from '@/lib/content';

function NameList({ names }: { names: string[] }) {
  return (
    <ul>
      {names.map((n) => (
        <li key={n}>{n}</li>
      ))}
    </ul>
  );
}

export default function Entourage() {
  const leads = roles.filter((r) => r.lead);
  const party = roles.filter((r) => !r.lead);
  return (
    <Chapter
      id="entourage"
      number="04"
      tint
      title={
        <>
          The <em>Entourage</em>
        </>
      }
    >
      <div className="parents">
        <div>
          <h2>Celebrant</h2>
          <NameList names={officiants.celebrant} />
        </div>
        <div>
          <h2>Concelebrants</h2>
          <NameList names={officiants.concelebrants} />
        </div>
      </div>

      <div className="parents">
        <div>
          <h2>Parents of the Bride</h2>
          <NameList names={parents.bride} />
        </div>
        <div>
          <h2>Parents of the Groom</h2>
          <NameList names={parents.groom} />
        </div>
      </div>

      <div className="parents parents-honor">
        {leads.map((r) => (
          <div key={r.title}>
            <h2>{r.title}</h2>
            <NameList names={r.names} />
          </div>
        ))}
      </div>

      <div className="roles">
        {party.map((r) => (
          <div className="role" key={r.title}>
            <h2>{r.title}</h2>
            <NameList names={r.names} />
          </div>
        ))}
      </div>
    </Chapter>
  );
}
