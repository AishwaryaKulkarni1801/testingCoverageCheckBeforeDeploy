import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { EmployeeService } from './services/employee.service';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, FormsModule],
      declarations: [AppComponent],
      providers: [EmployeeService]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have the correct title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('Employee Management System');
  });

  it('should initialize with empty employees array', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.employees).toEqual([]);
    expect(app.filteredEmployees).toEqual([]);
  });

  it('should initialize with default newEmployee object', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.newEmployee).toEqual({
      name: '',
      email: '',
      department: '',
      position: '',
      salary: 0,
      joinDate: expect.any(Date),
      isActive: true
    });
  });

  it('should have departments array defined', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.departments).toBeDefined();
    expect(app.departments.length).toBeGreaterThan(0);
    expect(app.departments).toContain('Engineering');
    expect(app.departments).toContain('Marketing');
  });

  it('should render title in template', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Employee Management System');
  });

  it('should initialize stats object', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.stats).toBeDefined();
  });

  it('should call loadEmployees on ngOnInit', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    const loadEmployeesSpy = jest.spyOn(app, 'loadEmployees');
    
    app.ngOnInit();
    
    expect(loadEmployeesSpy).toHaveBeenCalled();
  });
});
