import Icon from '../../components/Icon'

// Small illustrative screens with sample data. Decorative: the text beside each one says the same thing.
const Proof = () => (
  <div className="art art--phone">
    <header>Point 14, ward 12 <span className="chip"><Icon name="check" size={16} /> Collected</span></header>
    <img src="/media/waste-640.webp" width="640" height="360" alt="" loading="lazy" />
    <dl>
      <div><dt>Time</dt><dd>06:42 am</dd></div>
      <div><dt>Proof</dt><dd>Photo and QR</dd></div>
      <div><dt>Vehicle</dt><dd>MP09 AB 1234</dd></div>
    </dl>
  </div>
)

const JOBS = [
  ['Ward 11', '6:00', '6:04', 100], ['Ward 12', '6:00', '6:10', 92], ['Ward 13', '6:15', '7:05', 61], ['Ward 14', '6:30', '6:31', 100],
]
const Jobs = () => (
  <div className="art">
    <header>Today’s rounds</header>
    <table>
      <thead><tr><th>Ward</th><th>Plan</th><th>Actual</th><th>Points</th></tr></thead>
      <tbody>
        {JOBS.map(([w, plan, act, pc]) => (
          <tr key={w}><td>{w}</td><td>{plan}</td><td>{act}</td>
            <td><span className="art__bar"><i style={{ width: `${pc}%` }} className={pc < 80 ? 'is-bad' : ''} /></span>{pc}%</td></tr>
        ))}
      </tbody>
    </table>
  </div>
)

const Wards = () => (
  <div className="art art--tree">
    <span className="node node--top">City office</span>
    <div><span className="node">Zone 1</span><span className="node">Zone 2</span></div>
    <div>{['Ward 11', 'Ward 12', 'Ward 13', 'Ward 14'].map(w => <span key={w} className={`node${w === 'Ward 13' ? ' is-bad' : ''}`}>{w}</span>)}</div>
  </div>
)

const Parent = () => (
  <div className="art art--phone">
    <header>Bus 14 <span className="chip">On time</span></header>
    <p className="art__eta"><b className="num">6 min</b> to your stop</p>
    <ul className="art__msgs">
      <li><Icon name="bell" size={22} /> <span>Tell me when the bus is <b>500 m</b> away</span></li>
      <li><Icon name="check" size={22} /> <span>Boarded yesterday at <b>7:21 am</b></span></li>
      <li><Icon name="pin" size={22} /> <span>Drop stop change: <b>waiting for school</b></span></li>
    </ul>
  </div>
)

const KIDS = [['Student A', 'IV-B', 'Boarded'], ['Student B', 'II-A', 'Boarded'], ['Student C', 'VI-C', 'Absent'], ['Student D', 'IV-B', 'Wrong bus']]
const Attendance = () => (
  <div className="art">
    <header>Stop 3, morning trip</header>
    <table>
      <tbody>
        {KIDS.map(([n, c, s]) => (
          <tr key={n}><td>{n}</td><td>{c}</td><td><span className={`chip${s === 'Absent' ? ' chip--mute' : s === 'Wrong bus' ? ' chip--bad' : ''}`}>{s === 'Boarded' && <Icon name="check" size={16} />}{s}</span></td></tr>
        ))}
      </tbody>
    </table>
  </div>
)

const Planner = () => (
  <div className="art">
    <header>Suggested routes</header>
    <ul className="art__routes">
      {[['Bus 11', 9, 38, 42], ['Bus 14', 7, 40, 42], ['Bus 16', 11, 29, 42]].map(([b, stops, seats, of]) => (
        <li key={b}><b>{b}</b><small>{stops} stops</small>
          <span className="art__bar"><i style={{ width: `${(seats / of) * 100}%` }} /></span><small>{seats} of {of} seats</small></li>
      ))}
    </ul>
  </div>
)

const ARTS = { proof: Proof, jobs: Jobs, wards: Wards, parent: Parent, attendance: Attendance, planner: Planner }

export default function Art({ name }) {
  const Item = ARTS[name]
  return <figure className="sample" aria-hidden="true"><Item /><figcaption>Sample screen</figcaption></figure>
}
