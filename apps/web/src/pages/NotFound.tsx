import type { ReactElement } from 'react';
import { Link } from 'wouter';
import { Motif } from '../components/Geometry.tsx';
import { EmptyState } from '../components/ui.tsx';

export function NotFound(): ReactElement {
  return (
    <EmptyState level={1} title="That page is not here" art={<Motif kind="triangle" seed={3} />} action={<Link href="/" className="btn btn-primary no-underline">Go home</Link>}>
      The link may be from a newer version, or mistyped. Search with Ctrl K to find what you need.
    </EmptyState>
  );
}
