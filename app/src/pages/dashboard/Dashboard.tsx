import Header from '../../component/Header';
import './Dashboard.css'; // You'll need to create this file

const Dashboard = () => {
    return (
        <>
            <Header />
            <main className="dashboard-container">
                <h1 className="dashboard-title">Dashboard</h1>
                <div className="dashboard-grid">
                    <div className="dashboard-card">
                        <h3>WAB</h3>
                    </div>
                    <div className="dashboard-card">
                        <h3>RTOW</h3>
                    </div>
                </div>
            </main>
        </>
    );
}

export default Dashboard;