import { Component, OnInit } from '@angular/core';
import { Employee } from './models/employee.interface';
import { EmployeeService } from './services/employee.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'Employee Management System';
  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];
  searchTerm = '';
  selectedEmployee: Employee | null = null;
  showAddForm = false;
  stats: any = {};

  newEmployee: Omit<Employee, 'id'> = {
    name: '',
    email: '',
    department: '',
    position: '',
    salary: 0,
    joinDate: new Date(),
    isActive: true
  };

  departments = ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations'];

  constructor(private employeeService: EmployeeService) {}

  ngOnInit() {
    this.loadEmployees();
    this.loadStats();
  }

  loadEmployees() {
    this.employeeService.getAllEmployees().subscribe(employees => {
      this.employees = employees;
      this.filteredEmployees = employees;
      this.loadStats();
    });
  }

  loadStats() {
    this.stats = this.employeeService.getEmployeeStats();
  }

  filterEmployees() {
    if (!this.searchTerm) {
      this.filteredEmployees = this.employees;
    } else {
      this.filteredEmployees = this.employees.filter(emp =>
        emp.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        emp.department.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        emp.position.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  }

  selectEmployee(employee: Employee) {
    this.selectedEmployee = { ...employee };
    this.showAddForm = false;
  }

  showAddEmployeeForm() {
    this.showAddForm = true;
    this.selectedEmployee = null;
    this.newEmployee = {
      name: '',
      email: '',
      department: '',
      position: '',
      salary: 0,
      joinDate: new Date(),
      isActive: true
    };
  }

  addEmployee() {
    if (this.isValidEmployee(this.newEmployee)) {
      this.employeeService.addEmployee(this.newEmployee);
      this.showAddForm = false;
      this.loadEmployees();
    }
  }

  updateEmployee() {
    if (this.selectedEmployee && this.isValidEmployee(this.selectedEmployee)) {
      this.employeeService.updateEmployee(this.selectedEmployee.id, this.selectedEmployee);
      this.selectedEmployee = null;
      this.loadEmployees();
    }
  }

  deleteEmployee(id: number) {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.deleteEmployee(id);
      this.selectedEmployee = null;
      this.loadEmployees();
    }
  }

  toggleEmployeeStatus(id: number) {
    this.employeeService.toggleEmployeeStatus(id);
    this.loadEmployees();
  }

  cancelEdit() {
    this.selectedEmployee = null;
    this.showAddForm = false;
  }

  private isValidEmployee(employee: Partial<Employee>): boolean {
    return !!(employee.name && employee.email && employee.department && 
             employee.position && employee.salary && employee.salary > 0);
  }
}
