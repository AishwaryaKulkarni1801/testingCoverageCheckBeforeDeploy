import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Employee } from '../models/employee.interface';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private employees: Employee[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@company.com',
      department: 'Engineering',
      position: 'Senior Developer',
      salary: 85000,
      joinDate: new Date('2022-01-15'),
      isActive: true
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane.smith@company.com',
      department: 'Marketing',
      position: 'Marketing Manager',
      salary: 75000,
      joinDate: new Date('2021-08-20'),
      isActive: true
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike.johnson@company.com',
      department: 'Sales',
      position: 'Sales Representative',
      salary: 65000,
      joinDate: new Date('2023-03-10'),
      isActive: true
    },
    {
      id: 4,
      name: 'Sarah Wilson',
      email: 'sarah.wilson@company.com',
      department: 'HR',
      position: 'HR Specialist',
      salary: 60000,
      joinDate: new Date('2022-11-05'),
      isActive: false
    },
    {
      id: 5,
      name: 'David Brown',
      email: 'david.brown@company.com',
      department: 'Engineering',
      position: 'Frontend Developer',
      salary: 70000,
      joinDate: new Date('2023-06-01'),
      isActive: true
    }
  ];

  private employeesSubject = new BehaviorSubject<Employee[]>(this.employees);
  public employees$ = this.employeesSubject.asObservable();

  constructor() { }

  getAllEmployees(): Observable<Employee[]> {
    return this.employees$;
  }

  getActiveEmployees(): Observable<Employee[]> {
    return new Observable(observer => {
      observer.next(this.employees.filter(emp => emp.isActive));
      observer.complete();
    });
  }

  getEmployeeById(id: number): Employee | undefined {
    return this.employees.find(emp => emp.id === id);
  }

  addEmployee(employee: Omit<Employee, 'id'>): void {
    const newId = Math.max(...this.employees.map(e => e.id)) + 1;
    const newEmployee: Employee = { ...employee, id: newId };
    this.employees.push(newEmployee);
    this.employeesSubject.next([...this.employees]);
  }

  updateEmployee(id: number, updatedEmployee: Partial<Employee>): void {
    const index = this.employees.findIndex(emp => emp.id === id);
    if (index !== -1) {
      this.employees[index] = { ...this.employees[index], ...updatedEmployee };
      this.employeesSubject.next([...this.employees]);
    }
  }

  deleteEmployee(id: number): void {
    this.employees = this.employees.filter(emp => emp.id !== id);
    this.employeesSubject.next([...this.employees]);
  }

  toggleEmployeeStatus(id: number): void {
    const employee = this.employees.find(emp => emp.id === id);
    if (employee) {
      employee.isActive = !employee.isActive;
      this.employeesSubject.next([...this.employees]);
    }
  }

  getEmployeeStats() {
    const totalEmployees = this.employees.length;
    const activeEmployees = this.employees.filter(emp => emp.isActive).length;
    const departments = [...new Set(this.employees.map(emp => emp.department))];
    const averageSalary = Math.round(
      this.employees.reduce((sum, emp) => sum + emp.salary, 0) / totalEmployees
    );

    return {
      total: totalEmployees,
      active: activeEmployees,
      inactive: totalEmployees - activeEmployees,
      departments: departments.length,
      averageSalary
    };
  }
}