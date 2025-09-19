import { createSlice } from '@reduxjs/toolkit';
import employeeData from '../data/employee.json';

const initialState = {
  employees: employeeData.employees // ✅ Access the array inside the object
};

const employeeSlice = createSlice({
  name: 'employee',
  initialState,
  reducers: {}
});

export default employeeSlice.reducer;