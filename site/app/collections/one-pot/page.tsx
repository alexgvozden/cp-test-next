import type { Metadata } from 'next';
import CollectionContent from './CollectionContent';

export const metadata: Metadata = {
  title: 'One-pot dinners | Pantry Notes',
};

export default function OnePotCollectionPage() {
  return (
    <section className="panel">
      <CollectionContent />
    </section>
  );
}
