const PANEL_SPECS = [
    {
        dataKey: 'genres_df',
        title: 'Топ жанрів',
        columns: [
            { key: 'genre__name', label: 'Жанр' },
            { key: 'total_songs', label: 'Пісень' },
        ],
    },
    {
        dataKey: 'years_df',
        title: 'Середня тривалість за роком',
        columns: [
            { key: 'release_year', label: 'Рік' },
            { key: 'avg_duration', label: 'Хв (сер.)' },
        ],
    },
    {
        dataKey: 'artists_df',
        title: 'Топ артистів',
        columns: [
            { key: 'nickname', label: 'Артист' },
            { key: 'filtered_song_count', label: 'Пісень' },
        ],
    },
    {
        dataKey: 'albums_df',
        title: 'Топ альбомів',
        columns: [
            { key: 'title', label: 'Альбом' },
            { key: 'filtered_track_count', label: 'Треків' },
        ],
    },
    {
        dataKey: 'countries_df',
        title: 'Країни артистів',
        columns: [
            { key: 'country', label: 'Країна' },
            { key: 'artist_count', label: 'Артистів' },
        ],
    },
    {
        dataKey: 'producers_df',
        title: 'Топ продюсерів',
        columns: [
            { key: 'nickname', label: 'Продюсер' },
            { key: 'filtered_prod_count', label: 'Пісень' },
        ],
    },
];

export function buildAnalyticsPanels(data) {
    if (!data) {
        return [];
    }
    return PANEL_SPECS
        .filter((spec) => data[spec.dataKey]?.length)
        .map((spec) => ({
            title: spec.title,
            rows: data[spec.dataKey],
            columns: spec.columns,
        }));
}
