import { Link } from 'react-router-dom';
import Students from '../assets/components/Students.jsx';
import Users from '../assets/components/hooks/user.jsx';
import InteractiveFeatures from '../assets/components/InteractiveFeatures.jsx';
import useAuth from '../context/useAuth.js';

const Home = () => {
  const { user } = useAuth();
  const name = 'sudharsanan';

  return (
    <>
      <main className="dashboard-page">
        <section className="dashboard-welcome">
          <p className="auth-eyebrow">Your workspace</p>
          <h1>Welcome back, {user.name}</h1>
          <p>You are signed in as {user.email}.</p>
        </section>
        <section className="dashboard-shortcuts" aria-label="Your workspace features">
          <Link to="/tasks"><strong>Tasks</strong><span>Plan and manage your work</span></Link>
          <Link to="/ai"><strong>AI assistant</strong><span>Ask questions and get help</span></Link>
          <Link to="/chat"><strong>Chat</strong><span>Message other signed-in users</span></Link>
        </section>
      </main>
      <div>Welcome to Sudharsanan Application!!</div>
      <h1>This is {name}</h1>
      <InteractiveFeatures />
      <p className="test-message">This is test</p>
      <Students name="user" age={20} />
      <Users />
    </>
  );
};

export default Home;
