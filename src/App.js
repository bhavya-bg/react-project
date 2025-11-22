// import { BrowserRouter, Route, Routes } from 'react-router-dom';
import "./App.css";
import StudentTable from "./StudentTable";
import CreateStudent from "./CreateStudent";
import { createBrowserRouter } from "react-router";
// const router = createBrowserRouter([
//   ,
//   { path: "/Student", Component: StudentTable },
//   , 
//   { path: "/Student/Create", Component: CreateStudent },
// ]);
function App() {
  return (
    <>
      hello
      {/* <BrowserRouter>
        <Routes>
          <Route path="/" element={<StudentTable />}></Route>
          <Route path="/Student/Create" element={<CreateStudent />}></Route>
        </Routes>
      </BrowserRouter> */}
    </>
  );
}

export default App;
