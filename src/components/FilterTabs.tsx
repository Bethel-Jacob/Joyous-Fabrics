interface Props<T extends string> { options: readonly T[]; value: T; onChange: (v: T) => void }
export default function FilterTabs<T extends string>({ options, value, onChange }: Props<T>) {
  return (
    <div className="tabs" role="tablist">
      {options.map(o => (
        <button key={o} role="tab" aria-selected={o === value} className={o === value ? "on" : ""} onClick={() => onChange(o)}>{o}</button>
      ))}
    </div>
  );
}
