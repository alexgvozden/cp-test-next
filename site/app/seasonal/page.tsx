import type { Metadata } from 'next';
import SeasonalList from './SeasonalList';

export const metadata: Metadata = {
  title: 'Seasonal produce | Pantry Notes',
};

export default function SeasonalPage() {
  return (
    <section className="panel">
      <h1>Seasonal produce</h1>
      <p className="lead">What is at its best in the kitchen this month.</p>
      <SeasonalList />
    </section>
  );
}
