import { type ReactElement, Suspense, lazy, useEffect } from 'react';
import { Route, Router, Switch } from 'wouter';
import { useRouteLocation } from './lib/hash.ts';
import { Layout } from './components/Layout.tsx';
import { useStore } from './lib/store.ts';
import { CalculatorPage } from './pages/Calculator.tsx';
import { Calculators } from './pages/Calculators.tsx';
import { Home } from './pages/Home.tsx';
import { Learn } from './pages/Learn.tsx';
import { Lesson } from './pages/Lesson.tsx';
import { LockScreen } from './pages/LockScreen.tsx';
import { NotFound } from './pages/NotFound.tsx';

const Household = lazy(() => import('./pages/Household.tsx').then((m) => ({ default: m.Household })));
const Report = lazy(() => import('./pages/Report.tsx').then((m) => ({ default: m.Report })));
const Settings = lazy(() => import('./pages/Settings.tsx').then((m) => ({ default: m.Settings })));
const Glossary = lazy(() => import('./pages/Glossary.tsx').then((m) => ({ default: m.Glossary })));
const Teaching = lazy(() => import('./pages/Teaching.tsx').then((m) => ({ default: m.Teaching })));
const Verify = lazy(() => import('./pages/Verify.tsx').then((m) => ({ default: m.Verify })));
const Privacy = lazy(() => import('./pages/Privacy.tsx').then((m) => ({ default: m.Privacy })));

function Loading(): ReactElement {
  return (
    <div className="flex min-h-[40vh] items-center justify-center" aria-busy="true">
      <div className="size-10 animate-spin rounded-full border-4 border-primary-soft border-t-primary" role="status" aria-label="Loading" />
    </div>
  );
}

export function App(): ReactElement {
  const phase = useStore((s) => s.phase);
  const error = useStore((s) => s.error);
  const init = useStore((s) => s.init);
  useEffect(() => {
    void init();
  }, [init]);

  if (phase === 'loading') return <Loading />;
  if (phase === 'locked') return <LockScreen />;
  if (phase === 'error')
    return (
      <div className="mx-auto max-w-lg p-8">
        <h1 className="text-2xl font-semibold">Local storage is unavailable</h1>
        <p className="mt-3 text-muted">{error}</p>
        <p className="mt-3 text-muted">Private browsing modes sometimes block storage. Try a normal window.</p>
      </div>
    );

  return (
    <Router hook={useRouteLocation}>
      <Layout>
        <Suspense fallback={<Loading />}>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/learn" component={Learn} />
            <Route path="/learn/:id">{(p) => <Lesson id={p.id} />}</Route>
            <Route path="/calculators" component={Calculators} />
            <Route path="/calculators/:id">{(p) => <CalculatorPage id={p.id} />}</Route>
            <Route path="/household" component={Household} />
            <Route path="/report" component={Report} />
            <Route path="/settings" component={Settings} />
            <Route path="/glossary" component={Glossary} />
            <Route path="/teaching">{() => <Teaching />}</Route>
            <Route path="/teaching/:id">{(p) => <Teaching caseId={p.id} />}</Route>
            <Route path="/verify" component={Verify} />
            <Route path="/privacy" component={Privacy} />
            <Route component={NotFound} />
          </Switch>
        </Suspense>
      </Layout>
    </Router>
  );
}
