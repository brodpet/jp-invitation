import Chapter from './Chapter';
import { calendarHref, mapsHref } from '@/lib/calendar';
import { event, schedule, venues } from '@/lib/content';

export default function Details() {
  return (
    <Chapter
      id="details"
      number="02"
      title={
        <>
          The <em>Day</em>
        </>
      }
      side={
        <>
          <p className="chapter-note">{event.dateLabel}</p>
          <a className="link-line" href={calendarHref()} download="antonio-axzel-wedding.ics">
            Add to calendar
          </a>
        </>
      }
    >
      <div className="details">
        <div className="details-venues">
          <h2 className="sub">Where to be</h2>
          {venues.map((v) => (
            <a className="venue-card" href={mapsHref(v.mapsQuery!)} target="_blank" rel="noopener" key={v.label}>
              <span className="venue-card-label">
                {v.label} · {v.time} {v.meridiem}
              </span>
              <span className="venue-card-name">{v.venue}</span>
              <span className="venue-card-addr">{v.address}</span>
              <span className="link-line">Open in Maps</span>
            </a>
          ))}
        </div>

        <div>
          <h2 className="sub">Order of the day</h2>
          <ol className="timeline">
            {schedule.map((s) => (
              <li className="timeline-item" key={s.time + s.label}>
                <span className="time">
                  {s.time} <small>{s.meridiem}</small>
                </span>
                <div>
                  <h3>{s.label}</h3>
                  {s.venue && <p className="venue">{s.venue}</p>}
                  {s.note && <p className="addr">{s.note}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Chapter>
  );
}
