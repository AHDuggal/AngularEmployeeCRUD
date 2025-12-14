import { Component, ElementRef,  inject,  OnInit, ViewChild } from '@angular/core';
import {  FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Employee } from '../../models/employee';
import { consumerMarkDirty } from '@angular/core/primitives/signals'; 
import { EmployeeService } from '../../services/employee.service';
                                                                                                                                                                                                                                                               
@Component({
  selector: 'app-employee',
  imports: [ReactiveFormsModule],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css'
})
export class EmployeeComponent implements OnInit {

  employeeForm : FormGroup = new FormGroup({});  
  fb : FormBuilder = inject(FormBuilder);
  
  employeeService : EmployeeService = inject(EmployeeService);
  
  
  @ViewChild('popUpModal') popUpModal : ElementRef | undefined;

  addEditEmployee : Employee = {} as Employee;
  employees: Employee[] = []; 

  constructor() {    
  }

  ngOnInit(): void {
    this.setFormState();
    this.getAllEmployees();
  }

  setFormState(){
    this.employeeForm = this.fb.group({
      id: [0],
      name: ['' , [Validators.required]], 
      email : ['', [Validators.required]], 
      phone: ['' , [Validators.required]], 
      age: [0  , [Validators.required]], 
      salary: [0 , [Validators.required]],
      isActive: [false , [Validators.required]]
  }); 
  } 

  onSubmit(){
    console.log('form submitted.');
    if(this.employeeForm.valid ){

      this.addEditEmployee = this.employeeForm.value;      
      if(this.addEditEmployee.id && this.addEditEmployee.id > 0){
        // Edit employee logic here
        this.editEmployee(this.addEditEmployee);
        console.log('Editing employee with ID:', this.addEditEmployee.id);
        // You can call the editEmployee method from the service here
      }else{
        // Create new employee logic here
        console.log('Creating new employee');
        this.createNewEmployee(this.addEditEmployee);
      }    
    }
  }
 
  getAllEmployees(){
    this.employeeService.getEmployees().subscribe({
      next: (employees) => {  
        this.employees = employees;
        console.log('Employees fetched successfully:', employees);  
      },
      error: (error) => { 
        console.error('Error fetching employees:', error);
      }
    });
  }

  createNewEmployee(employee: Employee) {

     this.employeeService.createEmployee(this.addEditEmployee).subscribe({
        next: (employee) => {
          console.log('Employee created successfully:', employee);  
          this.closePopUpModal();
          this.getAllEmployees();
        },
        error: (error) => {
          console.error('Error creating employee:', error);
        }
      });     
  }
  

  openEditEmployeeModal(employeeId: number) {
    const emptoEdit = this.employees.find(e => e.id === employeeId);
    if (emptoEdit) {
      this.employeeForm.patchValue({
        id: emptoEdit.id,
        name: emptoEdit.name,
        email: emptoEdit.email,
        phone: emptoEdit.phone,
        age: emptoEdit.age,
        salary: emptoEdit.salary,
        isActive: emptoEdit.isActive
      });      
    }    
  }

  editEmployee( employee: Employee) {
    this.employeeService.editEmployee(employee.id, employee).subscribe({
      next: (response) => {
        console.log('Employee edited successfully:', response); 
        this.closePopUpModal();
        this.getAllEmployees();
      },
      error: (error) => { 
        console.error('Error editing employee:', error);
        this.openPopUpModal(employee.id);
      }
    });  
  }

  deleteEmployee(employeeId: number) {
    if(confirm("Are you sure to delete this employee ?")){
      // Call delete API here
      console.log('Deleting employee with ID:', employeeId);
      this.employeeService.deleteEmployee(employeeId).subscribe({
        next: (response) => {
          console.log('Employee deleted successfully:', response);  
          this.getAllEmployees();
        },
        error: (error) => { 
          console.error('Error deleting employee:', error);
        } 
      });
      // You can implement the deleteEmployee method in the service and call it here
    }

  }
  
  
  openPopUpModal (id :number = 0) {
    if(id > 0){
      this.openEditEmployeeModal(id);
    }
   // const addModal = document.getElementById('myModal');  
    if (this.popUpModal) {
      this.popUpModal.nativeElement.style.display = "block";
      }
    }
  closePopUpModal () {
   // const addModal = document.getElementById('myModal');  
    if (this.popUpModal) {
      this.popUpModal.nativeElement.style.display = "none";
      this.employeeForm.reset();
      this.setFormState();
      }
    }
}
