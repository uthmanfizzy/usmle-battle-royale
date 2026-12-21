export default function PrayerEnds({ sunrise, midnight }) {
  return <footer className="prayer-ends">
    {sunrise && <span>Fajr ends at sunrise <b>{sunrise}</b></span>}
    {midnight && <span title="Halfway between sunset and the next Fajr">Isha ends at Islamic midnight <b>{midnight}</b></span>}
  </footer>;
}
