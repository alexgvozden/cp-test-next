'use client';

import { useEffect, useState } from 'react';

type ProduceItem = {
  name: string;
  season: string;
  tip: string;
};

type ProduceGuide = {
  updated: string;
  items: ProduceItem[];
};

export default function SeasonalList() {
  const [guide, setGuide] = useState<ProduceGuide | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/data/produce.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Produce request failed with status ${response.status}`);
        }
        return response.json() as Promise<ProduceGuide>;
      })
      .then((data) => {
        if (active) {
          setGuide(data);
        }
      })
      .catch(() => {
        if (active) {
          setFailed(true);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  if (failed) {
    return <p className="notice">Couldn&apos;t load seasonal produce.</p>;
  }

  if (!guide) {
    return <p className="loading">Loading seasonal produce…</p>;
  }

  return (
    <>
      <p className="updated">Updated {guide.updated}</p>
      <table className="produce-table">
        <thead>
          <tr>
            <th>Produce</th>
            <th>Season</th>
            <th>Tip</th>
          </tr>
        </thead>
        <tbody>
          {guide.items.map((item) => (
            <tr key={item.name}>
              <td>{item.name}</td>
              <td>{item.season}</td>
              <td>{item.tip}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
