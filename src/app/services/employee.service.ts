import { Injectable, signal } from '@angular/core';
import { Employee } from '../../models/employee.model';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  // सुरुवातीला काही मस्त उदाहरण कर्मचारी
  private _employees = signal<Employee[]>([
    { id: 1, name: 'राहुल', age: 25, position: 'Developer' },
    { id: 2, name: 'नील', age: 30, position: 'Designer' },
  ]);

  // वाचनासाठी सिग्नलचा वापर
  employees = this._employees.asReadonly();

  // Create
  add(emp: Omit<Employee, 'id'>) {
    const list = this._employees();
    const id = list.length ? Math.max(...list.map((e) => e.id)) + 1 : 1;
    this._employees.update((curr) => [...curr, { id, ...emp }]);
  }

  // Update
  update(id: number, changes: Partial<Employee>) {
    this._employees.update((curr) => curr.map((e) => (e.id === id ? { ...e, ...changes } : e)));
  }

  // Delete
  remove(id: number) {
    this._employees.update((curr) => curr.filter((e) => e.id !== id));
  }

  // Get single
  getById(id: number) {
    return this._employees().find((e) => e.id === id) ?? null;
  }
}
