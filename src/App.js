
import './App.css';
import AddTasks from './Components/AddTasks';
import ListTasks from './Components/ListTasks';

function App() {
  return (
    <div >
       <h1>TODO List</h1>
       <ListTasks/>
       <br/>
       <br/>
       <AddTasks/>
    </div>
  );
}

export default App;
