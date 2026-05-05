import axios from 'axios';

const dashboardClient = axios.create({
    withCredentials: true,
    headers: { Accept: 'application/json' },
});

export async function fetchDashboardData() {
    const { data } = await dashboardClient.get('/web/dashboard/api/');
    return data;
}
