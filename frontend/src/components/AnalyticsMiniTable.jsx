const AnalyticsMiniTable = ({ columns, rows, title }) => (
    <section className="analytics-mini-table">
        <h3>{title}</h3>
        <div className="catalog-table-wrap">
            <table className="data-table data-table-burgundy">
                <thead>
                    <tr>
                        {columns.map((col) => (
                            <th key={col.key} scope="col">
                                {col.label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row) => (
                        <tr
                            key={`${title}-${columns.map((col) => String(row[col.key])).join('|')}`}
                        >
                            {columns.map((col) => (
                                <td key={col.key}>
                                    {row[col.key] ?? '—'}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </section>
);

export default AnalyticsMiniTable;
