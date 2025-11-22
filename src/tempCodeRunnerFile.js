import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import StudentTable from './StudentTable';
import CreateStudent from './CreateStudent';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentTable />}></Route>
        <Route path="/Student/Create" element={<CreateStudent />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;