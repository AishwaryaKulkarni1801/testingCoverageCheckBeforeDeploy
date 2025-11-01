import { TestBed } from '@angular/core/testing';
import { EmployeeService } from './employee.service';
import { Employee } from '../models/employee.interface';

describe('EmployeeService', () => {
  let service: EmployeeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmployeeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return all employees', (done) => {
    service.getAllEmployees().subscribe(employees => {
      expect(employees).toBeDefined();
      expect(employees.length).toBeGreaterThan(0);
      expect(employees[0]).toHaveProperty('id');
      expect(employees[0]).toHaveProperty('name');
      expect(employees[0]).toHaveProperty('email');
      done();
    });
  });

  it('should return only active employees', (done) => {
    service.getActiveEmployees().subscribe(employees => {
      expect(employees).toBeDefined();
      employees.forEach(employee => {
        expect(employee.isActive).toBe(true);
      });
      done();
    });
  });

  it('should find employee by id', () => {
    const employee = service.getEmployeeById(1);
    expect(employee).toBeDefined();
    expect(employee?.id).toBe(1);
    expect(employee?.name).toBeDefined();
  });

  it('should return undefined for non-existent employee id', () => {
    const employee = service.getEmployeeById(999);
    expect(employee).toBeUndefined();
  });

  it('should add new employee', () => {
    const initialCount = service.getEmployeeStats().total;
    const newEmployee: Omit<Employee, 'id'> = {
      name: 'Test User',
      email: 'test@example.com',
      department: 'Testing',
      position: 'Test Engineer',
      salary: 50000,
      joinDate: new Date(),
      isActive: true
    };

    service.addEmployee(newEmployee);
    
    const finalCount = service.getEmployeeStats().total;
    expect(finalCount).toBe(initialCount + 1);
  });

  it('should update existing employee', () => {
    const originalEmployee = service.getEmployeeById(1);
    expect(originalEmployee).toBeDefined();

    const updatedName = 'Updated Name';
    service.updateEmployee(1, { name: updatedName });

    const updatedEmployee = service.getEmployeeById(1);
    expect(updatedEmployee?.name).toBe(updatedName);
  });

  it('should delete employee', () => {
    const initialCount = service.getEmployeeStats().total;
    const employeeToDelete = service.getEmployeeById(1);
    expect(employeeToDelete).toBeDefined();

    service.deleteEmployee(1);

    const finalCount = service.getEmployeeStats().total;
    const deletedEmployee = service.getEmployeeById(1);
    
    expect(finalCount).toBe(initialCount - 1);
    expect(deletedEmployee).toBeUndefined();
  });

  it('should toggle employee status', () => {
    const employee = service.getEmployeeById(2);
    expect(employee).toBeDefined();
    
    const originalStatus = employee!.isActive;
    service.toggleEmployeeStatus(2);
    
    const updatedEmployee = service.getEmployeeById(2);
    expect(updatedEmployee?.isActive).toBe(!originalStatus);
  });

  it('should return correct employee statistics', () => {
    const stats = service.getEmployeeStats();
    
    expect(stats).toBeDefined();
    expect(stats).toHaveProperty('total');
    expect(stats).toHaveProperty('active');
    expect(stats).toHaveProperty('inactive');
    expect(stats).toHaveProperty('departments');
    expect(stats).toHaveProperty('averageSalary');
    
    expect(typeof stats.total).toBe('number');
    expect(typeof stats.active).toBe('number');
    expect(typeof stats.inactive).toBe('number');
    expect(typeof stats.departments).toBe('number');
    expect(typeof stats.averageSalary).toBe('number');
    
    expect(stats.total).toBe(stats.active + stats.inactive);
  });

  it('should have consistent data in employee statistics', () => {
    const stats = service.getEmployeeStats();
    
    // Total should equal active + inactive
    expect(stats.total).toBe(stats.active + stats.inactive);
    
    // Should have positive numbers
    expect(stats.total).toBeGreaterThanOrEqual(0);
    expect(stats.active).toBeGreaterThanOrEqual(0);
    expect(stats.inactive).toBeGreaterThanOrEqual(0);
    expect(stats.departments).toBeGreaterThanOrEqual(0);
    expect(stats.averageSalary).toBeGreaterThanOrEqual(0);
  });
});