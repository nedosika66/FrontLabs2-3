import AnalyticsMiniTable from '../components/AnalyticsMiniTable';
import AnalyticsStatGrid from '../components/AnalyticsStatGrid';
import useAnalyticsPage from '../hooks/useAnalyticsPage';
import { buildAnalyticsPanels } from '../utils/buildAnalyticsPanels';

const AnalyticsPage = () => {
    const {
        data,
        errorMessage,
        loading,
        reload,
    } = useAnalyticsPage();

    if (loading) {
        return <p className="catalog-loading">Завантаження аналітики…</p>;
    }

    const panels = buildAnalyticsPanels(data);

    return (
        <section className="catalog-page analytics-page">
            <header className="catalog-page-header">
                <h1>Аналітика</h1>
                <button onClick={reload} type="button">
                    Оновити
                </button>
            </header>
            {errorMessage ? (
                <p className="error" role="alert">
                    {errorMessage}
                </p>
            ) : null}
            {data?.statistics ? (
                <AnalyticsStatGrid statistics={data.statistics} />
            ) : null}
            <div className="analytics-panels">
                {panels.map((panel) => (
                    <AnalyticsMiniTable
                        key={panel.title}
                        columns={panel.columns}
                        rows={panel.rows}
                        title={panel.title}
                    />
                ))}
            </div>
        </section>
    );
};

export default AnalyticsPage;
