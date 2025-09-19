import React from 'react';
import { useSelector } from 'react-redux';

const EmployeeCards = () => {
  const employees = useSelector(state => state.employee?.employees);
  console.log('Redux employees:', employees);


  if (!Array.isArray(employees)) {
    return <div className="text-danger">Employee data is not available or invalid.</div>;
  }

  return (
    <div className="container mt-4">
      <div className="row">
        {employees.map(emp => (
          <div className="col-md-4 mb-4" key={emp.id}>
            <div className="card h-100 shadow-sm">
              <img src={emp.photo} className="card-img-top" alt={emp.name} />
              <div className="card-body">
                <h5 className="card-title">{emp.name}</h5>
                <p className="card-text">{emp.position}</p>
                <p className="card-text">
                  <small className="text-muted">ID: {emp.id}</small>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployeeCards;