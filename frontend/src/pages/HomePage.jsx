import HomeHero from '../components/HomeHero';
import HomeSessionCard from '../components/HomeSessionCard';
import HomeUserDirectoryCard from '../components/HomeUserDirectoryCard';
import useAuth from '../hooks/useAuth';

const HomePage = () => {
    const { roles, user } = useAuth();

    return (
        <section className="home-dashboard">
            <HomeHero />
            <div className="home-grid">
                <HomeSessionCard roleLabel={roles.label} user={user} />
                <HomeUserDirectoryCard
                    canViewUserDirectoryNav={roles.canViewUserDirectoryNav}
                    isAuthenticated={roles.isAuthenticated}
                />
            </div>
        </section>
    );
};

export default HomePage;
