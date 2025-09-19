import React from 'react';
import EmployeeCards from './components/EmployeeCards';
import 'bootstrap/dist/css/bootstrap.min.css';  

function App() {
  return (
    <div>
      <h2 className="text-center mt-4">Employees List</h2>
      <EmployeeCards />
    </div>
  );
}

export default App;