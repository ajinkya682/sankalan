export function DataTable({ columns, rows, emptyLabel = 'माहिती उपलब्ध नाही' }) {
  if (!rows.length) {
    return <div className="rounded-3xl bg-white p-6 text-center text-slate-500 shadow-card">{emptyLabel}</div>;
  }

  return (
    <div className="overflow-hidden rounded-[28px] bg-white shadow-card">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="px-4 py-3 font-medium">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={row._id || row.id || index} className="border-t border-slate-100">
                {columns.map((column) => (
                  <td key={column.key} className="px-4 py-3 align-top text-ink">
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
