import { Route, Routes } from 'react-router-dom';

import AppShell from '../components/AppShell';
import ProtectedStaffRoute from '../components/ProtectedStaffRoute';
import AuthProvider from '../providers/AuthProvider';
import AnalyticsPage from '../pages/AnalyticsPage';
import ArtistsPage from '../pages/ArtistsPage';
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import SongsPage from '../pages/SongsPage';
import UserCreatePage from '../pages/UserCreatePage';
import UserDetailPage from '../pages/UserDetailPage';
import UserEditPage from '../pages/UserEditPage';
import UsersListPage from '../pages/UsersListPage';

const AppRoutes = () => (
    <AuthProvider>
        <Routes>
            <Route element={<AppShell />}>
                <Route element={<HomePage />} path="/" />
                <Route element={<LoginPage />} path="/login" />
                <Route element={<SongsPage />} path="/songs" />
                <Route element={<ArtistsPage />} path="/artists" />
                <Route element={<AnalyticsPage />} path="/analytics" />
                <Route element={<ProtectedStaffRoute />}>
                    <Route element={<UsersListPage />} path="/users" />
                    <Route element={<UserCreatePage />} path="/users/new" />
                    <Route element={<UserDetailPage />} path="/users/:id" />
                    <Route element={<UserEditPage />} path="/users/:id/edit" />
                </Route>
            </Route>
        </Routes>
    </AuthProvider>
);

export default AppRoutes;
