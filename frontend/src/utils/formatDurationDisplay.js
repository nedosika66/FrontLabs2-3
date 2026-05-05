export function formatDurationDisplay(value) {
    if (value === null || value === undefined || value === '') {
        return '—';
    }
    return String(value);
}
