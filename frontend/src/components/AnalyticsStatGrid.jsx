const statEntries = (stats) => {
    if (!stats) {
        return [];
    }
    return [
        { label: 'Усього пісень', value: stats.total_songs },
        { label: 'Усього артистів', value: stats.total_artists },
        { label: 'Усього альбомів', value: stats.total_albums },
        { label: 'Продюсерів', value: stats.total_producers },
        { label: 'Сер. тривалість (хв)', value: stats.mean },
        { label: 'Медіана (хв)', value: stats.median },
        { label: 'Мін. (хв)', value: stats.min },
        { label: 'Макс. (хв)', value: stats.max },
    ];
};

const AnalyticsStatGrid = ({ statistics }) => {
    const entries = statEntries(statistics);
    return (
        <div className="analytics-stat-grid">
            {entries.map((item) => (
                <div className="analytics-stat-card" key={item.label}>
                    <span className="analytics-stat-label">{item.label}</span>
                    <span className="analytics-stat-value">{item.value ?? '—'}</span>
                </div>
            ))}
        </div>
    );
};

export default AnalyticsStatGrid;
