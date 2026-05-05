function toText(value) {
    return value === null || value === undefined ? '' : String(value);
}

function clearElement(element) {
    while (element.firstChild) {
        element.removeChild(element.firstChild);
    }
}

function parseNumber(value) {
    const parsed = Number(value);
    return Number.isNaN(parsed) ? 0 : parsed;
}

function parseDurationSeconds(value) {
    if (!value) {
        return 0;
    }
    const parts = String(value).split(':').map((part) => Number(part));
    if (parts.some((part) => Number.isNaN(part))) {
        return 0;
    }
    if (parts.length === 3) {
        return (parts[0] * 3600) + (parts[1] * 60) + parts[2];
    }
    if (parts.length === 2) {
        return (parts[0] * 60) + parts[1];
    }
    return 0;
}

async function fetchJson(url) {
    const response = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }
    return response.json();
}

function sortRows(rows, key, direction, modes, valueGetter) {
    const mode = modes[key] || 'string';
    const factor = direction === 'asc' ? 1 : -1;
    rows.sort((left, right) => {
        const leftValue = valueGetter(left, key);
        const rightValue = valueGetter(right, key);
        if (mode === 'number') {
            return factor * (parseNumber(leftValue) - parseNumber(rightValue));
        }
        return factor * toText(leftValue).localeCompare(toText(rightValue), 'uk');
    });
}

function setSortIcons(buttons, activeKey, direction) {
    buttons.forEach((button) => {
        const icon = button.querySelector('.sort-icon');
        const key = button.getAttribute('data-sort-key');
        if (!icon) {
            return;
        }
        if (key !== activeKey) {
            icon.textContent = '↕';
        } else {
            icon.textContent = direction === 'asc' ? '↑' : '↓';
        }
    });
}

function createSorter(buttons, rows, modes, valueGetter, onRender, defaultKey, defaultDirection) {
    let sortKey = defaultKey;
    let sortDirection = defaultDirection;

    const render = () => {
        sortRows(rows, sortKey, sortDirection, modes, valueGetter);
        setSortIcons(buttons, sortKey, sortDirection);
        onRender(rows);
    };

    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            const key = button.getAttribute('data-sort-key');
            if (!key) {
                return;
            }
            if (sortKey === key) {
                sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
            } else {
                sortKey = key;
                sortDirection = 'asc';
            }
            render();
        });
    });

    render();
}

function renderSongsRows(tbody, rows) {
    clearElement(tbody);
    if (!rows.length) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');
        cell.colSpan = 6;
        cell.style.textAlign = 'center';
        cell.textContent = 'Немає пісень';
        row.appendChild(cell);
        tbody.appendChild(row);
        return;
    }

    rows.forEach((song) => {
        const row = document.createElement('tr');

        const idCell = document.createElement('td');
        idCell.textContent = toText(song.song_id);
        row.appendChild(idCell);

        const titleCell = document.createElement('td');
        const titleLink = document.createElement('a');
        titleLink.className = 'song-link';
        titleLink.href = `/web/song/${encodeURIComponent(song.song_id)}/`;
        titleLink.textContent = toText(song.title);
        titleCell.appendChild(titleLink);
        row.appendChild(titleCell);

        const artistCell = document.createElement('td');
        artistCell.textContent = toText(song.main_artist);
        row.appendChild(artistCell);

        const albumCell = document.createElement('td');
        albumCell.textContent = toText(song.album);
        row.appendChild(albumCell);

        const yearCell = document.createElement('td');
        yearCell.textContent = toText(song.release_year);
        row.appendChild(yearCell);

        const durationCell = document.createElement('td');
        durationCell.textContent = toText(song.duration);
        row.appendChild(durationCell);

        tbody.appendChild(row);
    });
}

async function initSongsTable() {
    const table = document.querySelector('[data-songs-table]');
    const tbody = document.getElementById('songs-table-body');
    if (!table || !tbody) {
        return;
    }

    const endpoint = table.getAttribute('data-songs-endpoint') || '/api/songs/';
    const rows = await fetchJson(endpoint);
    const buttons = table.querySelectorAll('button[data-sort-key]');
    const modes = {
        song_id: 'number',
        title: 'string',
        main_artist: 'string',
        album: 'string',
        release_year: 'number',
        duration_seconds: 'number',
    };

    createSorter(
        buttons,
        Array.isArray(rows) ? rows : [],
        modes,
        (song, key) => (key === 'duration_seconds' ? parseDurationSeconds(song.duration) : song[key]),
        (sortedRows) => renderSongsRows(tbody, sortedRows),
        'song_id',
        'asc',
    );
}

function renderArtistsRows(tbody, rows) {
    clearElement(tbody);
    if (!rows.length) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');
        cell.colSpan = 5;
        cell.style.textAlign = 'center';
        cell.textContent = 'Немає артистів';
        row.appendChild(cell);
        tbody.appendChild(row);
        return;
    }

    rows.forEach((artist) => {
        const row = document.createElement('tr');

        const idCell = document.createElement('td');
        idCell.textContent = toText(artist.artist_id);
        row.appendChild(idCell);

        const nicknameCell = document.createElement('td');
        const nicknameLink = document.createElement('a');
        nicknameLink.className = 'bold-link';
        nicknameLink.href = `/web/artist/${encodeURIComponent(artist.artist_id)}/`;
        nicknameLink.textContent = toText(artist.nickname);
        nicknameCell.appendChild(nicknameLink);
        row.appendChild(nicknameCell);

        const realNameCell = document.createElement('td');
        realNameCell.textContent = toText(artist.real_name);
        row.appendChild(realNameCell);

        const countryCell = document.createElement('td');
        countryCell.textContent = toText(artist.country);
        row.appendChild(countryCell);

        const listenersCell = document.createElement('td');
        listenersCell.textContent = toText(artist.listeners || 0);
        row.appendChild(listenersCell);

        tbody.appendChild(row);
    });
}

async function initArtistsTable() {
    const table = document.querySelector('[data-artists-table]');
    const tbody = document.getElementById('artists-table-body');
    if (!table || !tbody) {
        return;
    }

    const endpoint = table.getAttribute('data-artists-endpoint') || '/api/artists/';
    const rows = await fetchJson(endpoint);
    const buttons = table.querySelectorAll('button[data-sort-key]');

    createSorter(
        buttons,
        Array.isArray(rows) ? rows : [],
        {
            artist_id: 'number',
            nickname: 'string',
            real_name: 'string',
            country: 'string',
            listeners: 'number',
        },
        (artist, key) => artist[key],
        (sortedRows) => renderArtistsRows(tbody, sortedRows),
        'artist_id',
        'asc',
    );
}

function setDashboardStatus(text, isError) {
    const status = document.getElementById('dashboard-load-status');
    if (!status) {
        return;
    }
    status.textContent = text;
    status.style.color = isError ? '#b00020' : '#166534';
}

function renderSimpleTableRows(tbody, rows, keys, emptyText) {
    clearElement(tbody);
    if (!rows.length) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');
        cell.colSpan = keys.length;
        cell.style.textAlign = 'center';
        cell.textContent = emptyText;
        row.appendChild(cell);
        tbody.appendChild(row);
        return;
    }
    rows.forEach((entry) => {
        const row = document.createElement('tr');
        keys.forEach((key) => {
            const cell = document.createElement('td');
            cell.textContent = toText(entry[key]);
            row.appendChild(cell);
        });
        tbody.appendChild(row);
    });
}

function getDashboardUrl() {
    const filterType = document.getElementById('filterTypeSelect');
    const minYear = document.getElementById('inputMin');
    const maxYear = document.getElementById('inputMax');
    const genre = document.getElementById('genreSelect');
    const country = document.getElementById('countrySelect');

    const type = filterType ? filterType.value : 'year';
    const params = new URLSearchParams({ filter_type: type });
    if (type === 'year' && minYear && maxYear) {
        params.set('min_year', minYear.value);
        params.set('max_year', maxYear.value);
    }
    if (type === 'genre' && genre && genre.value) {
        params.set('genre', genre.value);
    }
    if (type === 'country' && country && country.value) {
        params.set('country', country.value);
    }
    return `/web/dashboard/api/?${params.toString()}`;
}

function setFilterSections(type) {
    const yearSection = document.getElementById('yearSection');
    const genreSection = document.getElementById('genreSection');
    const countrySection = document.getElementById('countrySection');
    if (!yearSection || !genreSection || !countrySection) {
        return;
    }
    yearSection.classList.toggle('active', type === 'year');
    genreSection.classList.toggle('active', type === 'genre');
    countrySection.classList.toggle('active', type === 'country');
}

function syncRangeLabels() {
    const minYear = document.getElementById('inputMin');
    const maxYear = document.getElementById('inputMax');
    const minLabel = document.getElementById('minDisplay');
    const maxLabel = document.getElementById('maxDisplay');
    const track = document.getElementById('sliderTrack');
    if (!minYear || !maxYear || !minLabel || !maxLabel || !track) {
        return;
    }

    let minValue = Number(minYear.value);
    let maxValue = Number(maxYear.value);
    if (maxValue < minValue) {
        const temp = minValue;
        minValue = maxValue;
        maxValue = temp;
        minYear.value = String(minValue);
        maxYear.value = String(maxValue);
    }

    minLabel.textContent = String(minValue);
    maxLabel.textContent = String(maxValue);

    const minBound = Number(minYear.min);
    const maxBound = Number(maxYear.max);
    const minPercent = ((minValue - minBound) / (maxBound - minBound)) * 100;
    const maxPercent = ((maxValue - minBound) / (maxBound - minBound)) * 100;
    track.style.left = `${minPercent}%`;
    track.style.width = `${maxPercent - minPercent}%`;
}

function initDashboardTable(tableName, rows, keys, defaultKey, modes) {
    const table = document.querySelector(`[data-dashboard-table="${tableName}"]`);
    const tbody = document.getElementById(`dashboard-${tableName}-body`);
    if (!table || !tbody) {
        return;
    }
    const buttons = table.querySelectorAll('button[data-sort-key]');
    createSorter(
        buttons,
        rows,
        modes,
        (entry, key) => entry[key],
        (sortedRows) => renderSimpleTableRows(tbody, sortedRows, keys, 'Дані відсутні'),
        defaultKey,
        'desc',
    );
}

async function loadDashboard() {
    setDashboardStatus('Завантаження...', false);
    const payload = await fetchJson(getDashboardUrl());
    initDashboardTable(
        'genres',
        Array.isArray(payload.genres_df) ? payload.genres_df : [],
        ['genre__name', 'total_songs'],
        'total_songs',
        { genre__name: 'string', total_songs: 'number' },
    );
    initDashboardTable(
        'artists',
        Array.isArray(payload.artists_df) ? payload.artists_df : [],
        ['nickname', 'filtered_song_count'],
        'filtered_song_count',
        { nickname: 'string', filtered_song_count: 'number' },
    );
    initDashboardTable(
        'albums',
        Array.isArray(payload.albums_df) ? payload.albums_df : [],
        ['title', 'filtered_track_count'],
        'filtered_track_count',
        { title: 'string', filtered_track_count: 'number' },
    );
    setDashboardStatus('Готово', false);
}

async function initDashboard() {
    const form = document.querySelector('[data-dashboard-filters]');
    if (!form) {
        return;
    }

    const filterType = document.getElementById('filterTypeSelect');
    const minYear = document.getElementById('inputMin');
    const maxYear = document.getElementById('inputMax');
    const genre = document.getElementById('genreSelect');
    const country = document.getElementById('countrySelect');

    const refresh = async () => {
        try {
            await loadDashboard();
        } catch (error) {
            setDashboardStatus(error.message || 'Помилка завантаження', true);
        }
    };

    if (filterType) {
        filterType.addEventListener('change', () => {
            setFilterSections(filterType.value);
            refresh();
        });
        setFilterSections(filterType.value || 'year');
    }

    [minYear, maxYear].forEach((input) => {
        if (!input) {
            return;
        }
        input.addEventListener('input', () => {
            syncRangeLabels();
            refresh();
        });
    });

    [genre, country].forEach((select) => {
        if (!select) {
            return;
        }
        select.addEventListener('change', refresh);
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        refresh();
    });

    syncRangeLabels();
    await refresh();
}

window.addEventListener('DOMContentLoaded', () => {
    initSongsTable().catch(() => undefined);
    initArtistsTable().catch(() => undefined);
    initDashboard().catch(() => undefined);
});
