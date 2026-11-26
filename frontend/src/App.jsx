import Students from './assets/components/Students.jsx';
import Register from './assets/components/hooks/Register.jsx';
import Users from './assets/components/hooks/user.jsx';
import InteractiveFeatures from './assets/components/InteractiveFeatures.jsx';
import './App.css';

const App = () => {
  const name = "sudharsanan";
  return (
    <>
      <div>
        Welcome to Sudharsanan Application!!
      </div>
      <h1>This is {name}</h1> 
      <Register />
      <InteractiveFeatures />
      <p className="test-message">This is test</p>
      <Students name="user" age={20} />
      <Users />
    </>
  )
}

export default App