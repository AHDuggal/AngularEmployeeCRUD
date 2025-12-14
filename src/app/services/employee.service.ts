import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Employee } from '../models/employee';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  
  baseApiURL = 'https://localhost:7282/api/Employees';
  httpClient : HttpClient = inject(HttpClient);

  constructor() { }
  getEmployees():Observable<Employee[]>   {
    const ApiURL = `${this.baseApiURL}/GetAllEmployee`;
    return this.httpClient.get<Employee[]>(ApiURL);
  }

  createEmployee(employee : Employee) : Observable<Employee>{
    console.log('In service - creating employee:', employee);
    const apiURL = `${this.baseApiURL}/CreateEmployee`;
    return this.httpClient.post<Employee>(apiURL, employee);
  }

  editEmployee(id : number , employee : Employee) : Observable<any>{
    const apiURL = `${this.baseApiURL}/EditEmployee/${id}`;    
    return this.httpClient.put<any>(apiURL, employee);
  }

  deleteEmployee(id : number) : Observable<any>{
    const apiURL = `${this.baseApiURL}/DeleteEmployee/${id}`;    
    return this.httpClient.delete<any>(apiURL);
  }

  
}
