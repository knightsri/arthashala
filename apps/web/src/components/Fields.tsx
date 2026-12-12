import type { InputDef, Values } from '@arthashala/calculators';
import { ArrowDown, ArrowUp, Plus, X } from 'lucide-react';
import { type ReactElement, useEffect, useId, useState } from 'react';

const AFFIX: Partial<Record<InputDef['type'], { pre?: string; post?: string }>> = {
  money: { pre: '$' },
  percent: { post: '%' },
  months: { post: 'mo' },
  years: { post: 'yr' },
};

/** Numeric text box that keeps what the user is typing, and reports a number when it parses. */
export function NumberInput({
  id,
  value,
  onChange,
  type,
  invalid,
  describedBy,
  label,
  compact = false,
}: {
  id?: string;
  value: unknown;
  onChange: (v: number | '') => void;
  type: InputDef['type'];
  invalid?: boolean;
  describedBy?: string;
  label?: string;
  compact?: boolean;
}): ReactElement {
  const fmt = (v: unknown): string => (v === '' || v === null || v === undefined ? '' : String(v));
  const [text, setText] = useState(fmt(value));
  useEffect(() => {
    if (Number(text.replaceAll(',', '')) !== Number(value) || text === '') setText(fmt(value));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  const affix = AFFIX[type];
  const integer = type === 'integer' || type === 'year' || type === 'months';
  return (
    <div className="relative">
      {affix?.pre && (
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true">
          {affix.pre}
        </span>
      )}
      <input
        id={id}
        type="text"
        inputMode={integer ? 'numeric' : 'decimal'}
        autoComplete="off"
        className={`field num ${affix?.pre ? 'pl-7' : ''} ${affix?.post ? 'pr-10' : ''} ${compact ? 'min-h-9 py-1' : ''}`}
        value={text}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        aria-label={label}
        onChange={(e) => {
          const raw = e.target.value;
          setText(raw);
          const clean = raw.replaceAll(',', '').replaceAll('$', '').replaceAll('%', '').trim();
          if (clean === '') onChange('');
          else if (/^-?\d*\.?\d*$/.test(clean) && clean !== '-' && clean !== '.') onChange(Number(clean));
        }}
        onBlur={() => setText(fmt(value))}
      />
      {affix?.post && (
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted" aria-hidden="true">
          {affix.post}
        </span>
      )}
    </div>
  );
}

function rangeError(def: InputDef, v: unknown): string | null {
  if (def.type === 'select' || def.type === 'boolean' || def.type === 'list') return null;
  if (v === '' || v === undefined || v === null) return 'Enter a number.';
  const n = Number(v);
  if (!Number.isFinite(n)) return 'Enter a number.';
  if (def.min !== undefined && n < def.min) return `Use ${def.min} or more.`;
  if (def.max !== undefined && n > def.max) return `Use ${def.max} or less.`;
  if ((def.type === 'integer' || def.type === 'year') && !Number.isInteger(n)) return 'Use a whole number.';
  return null;
}

export function validateValues(inputs: InputDef[], values: Values): Record<string, string> {
  const out: Record<string, string> = {};
  for (const def of inputs) {
    if (def.showIf && !def.showIf.in.includes(String(values[def.showIf.id]))) continue;
    const e = rangeError(def, values[def.id]);
    if (e) out[def.id] = e;
  }
  return out;
}

export function InputField({
  def,
  value,
  onChange,
  error,
  filled,
}: {
  def: InputDef;
  value: unknown;
  onChange: (v: unknown) => void;
  error?: string;
  filled?: boolean;
}): ReactElement {
  const id = useId();
  const helpId = `${id}-help`;
  const errId = `${id}-err`;
  const described = [def.help ? helpId : '', error ? errId : ''].filter(Boolean).join(' ') || undefined;

  if (def.type === 'list') return <ListEditor def={def} value={Array.isArray(value) ? (value as Values[]) : []} onChange={onChange} />;

  if (def.type === 'boolean') {
    return (
      <label className="flex cursor-pointer items-start gap-3 rounded-[var(--r-sm)] p-1">
        <input type="checkbox" className="mt-1 size-4 accent-[var(--c-primary)]" checked={value === true} onChange={(e) => onChange(e.target.checked)} aria-describedby={described} />
        <span>
          <span className="font-medium">{def.label}</span>
          {def.help && (
            <span id={helpId} className="hint block">
              {def.help}
            </span>
          )}
        </span>
      </label>
    );
  }

  return (
    <div>
      <label htmlFor={id} className="label flex items-center gap-2">
        {def.label}
        {filled && <span className="chip tone-info !py-0 !text-[0.68rem]">from household</span>}
      </label>
      {def.type === 'select' && def.options?.length ? (
        <select id={id} className="field" value={String(value ?? '')} onChange={(e) => onChange(e.target.value)} aria-describedby={described}>
          {def.options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : def.type === 'select' ? (
        <input id={id} className="field" value={String(value ?? '')} onChange={(e) => onChange(e.target.value)} aria-describedby={described} maxLength={80} />
      ) : (
        <NumberInput id={id} type={def.type} value={value} onChange={onChange} invalid={!!error} describedBy={described} />
      )}
      {def.help && (
        <p id={helpId} className="hint mt-1">
          {def.help}
        </p>
      )}
      {error && (
        <p id={errId} className="mt-1 text-sm font-medium text-concern">
          {error}
        </p>
      )}
    </div>
  );
}

function blankRow(fields: InputDef[]): Values {
  const r: Values = {};
  for (const f of fields) r[f.id] = structuredClone(f.default);
  return r;
}

export function ListEditor({ def, value, onChange }: { def: InputDef; value: Values[]; onChange: (v: Values[]) => void }): ReactElement {
  const fields = def.fields ?? [];
  const set = (i: number, f: string, v: unknown): void => onChange(value.map((r, j) => (j === i ? { ...r, [f]: v } : r)));
  const move = (i: number, dir: -1 | 1): void => {
    const j = i + dir;
    if (j < 0 || j >= value.length) return;
    const next = [...value];
    [next[i], next[j]] = [next[j]!, next[i]!];
    onChange(next);
  };
  return (
    <fieldset className="rounded-[var(--r-md)] border border-border p-3">
      <legend className="label px-1">{def.label}</legend>
      {def.help && <p className="hint mb-2">{def.help}</p>}
      <div className="flex flex-col gap-2">
        {value.length === 0 && <p className="hint py-2">Nothing added yet.</p>}
        {value.map((row, i) => (
          <div key={i} className="flex flex-wrap items-end gap-2 rounded-[var(--r-sm)] bg-surface2 p-2">
            {fields.map((f) => (
              <div key={f.id} className={`min-w-0 ${f.type === 'select' && !f.options?.length ? 'min-w-36 flex-[2]' : 'min-w-24 flex-1'}`}>
                <span className="hint mb-1 block truncate" aria-hidden="true">
                  {f.label}
                </span>
                {f.type === 'select' && f.options?.length ? (
                  <select className="field min-h-9 py-1" value={String(row[f.id] ?? '')} onChange={(e) => set(i, f.id, e.target.value)} aria-label={`${f.label}, row ${i + 1}`}>
                    {f.options.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                ) : f.type === 'select' ? (
                  <input className="field min-h-9 py-1" value={String(row[f.id] ?? '')} onChange={(e) => set(i, f.id, e.target.value)} aria-label={`${f.label}, row ${i + 1}`} maxLength={80} />
                ) : f.type === 'boolean' ? (
                  <input type="checkbox" className="size-4" checked={row[f.id] === true} onChange={(e) => set(i, f.id, e.target.checked)} aria-label={`${f.label}, row ${i + 1}`} />
                ) : (
                  <NumberInput type={f.type} value={row[f.id]} onChange={(v) => set(i, f.id, v)} label={`${f.label}, row ${i + 1}`} compact />
                )}
              </div>
            ))}
            <div className="flex gap-0.5">
              <button type="button" className="btn btn-ghost btn-sm !px-2" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move row ${i + 1} up`}>
                <ArrowUp className="size-3.5" aria-hidden="true" />
              </button>
              <button type="button" className="btn btn-ghost btn-sm !px-2" onClick={() => move(i, 1)} disabled={i === value.length - 1} aria-label={`Move row ${i + 1} down`}>
                <ArrowDown className="size-3.5" aria-hidden="true" />
              </button>
              <button type="button" className="btn btn-ghost btn-sm !px-2 text-concern" onClick={() => onChange(value.filter((_, j) => j !== i))} aria-label={`Remove row ${i + 1}`}>
                <X className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>
      <button type="button" className="btn btn-soft btn-sm mt-3" onClick={() => onChange([...value, blankRow(fields)])}>
        <Plus className="size-4" aria-hidden="true" />
        Add row
      </button>
    </fieldset>
  );
}
