import Students from './assets/components/Students.jsx';

const App = () => {
  const name = "sudharsanan";
  return (
    <>
      <div>
        Welcome to Sudharsanan Application!!
      </div>
      <h1>This is {name}</h1> 
      <Students name={name} age={18} />
    </>
  )
}

export default App