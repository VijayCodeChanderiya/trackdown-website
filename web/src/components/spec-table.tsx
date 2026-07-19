export function SpecTable({ columns, rows }: { columns: string[]; rows: [string, ...string[]][] }) {
  return (
    <div className="overflow-x-auto border border-line rounded-sm">
      <table className="w-full min-w-[640px] text-sm">
        <thead>
          <tr className="border-b border-line bg-black-raised">
            <th className="text-left font-mono text-[11px] uppercase tracking-[0.1em] text-mist-dim px-4 py-3">Spec</th>
            {columns.map((c) => (
              <th key={c} className="text-left font-mono text-[11px] uppercase tracking-[0.1em] text-mist-dim px-4 py-3">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, ...cells]) => (
            <tr key={label} className="border-b border-line-soft last:border-b-0">
              <td className="px-4 py-3.5 text-white/80 font-medium whitespace-nowrap">{label}</td>
              {cells.map((cell, i) => (
                <td key={i} className="px-4 py-3.5 text-mist">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
