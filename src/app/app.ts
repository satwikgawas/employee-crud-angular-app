import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Employee } from '../models/employee.model';
import { EmployeeService } from './services/employee.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = 'Employee CRUD';
  // Form साठी signal state
  form = signal<{ id: number | null; name: string; age: number | string; position: string }>({
    id: null,
    name: '',
    age: '',
    position: '',
  });

  editing = signal(false);

  constructor(public empService: EmployeeService) {}

  // Save — Create किंवा Update
  save() {
    const f = this.form();
    if (!f.name) {
      alert('Please Enter Name!');
      return;
    }
    const empData = { name: f.name, age: Number(f.age), position: f.position };

    if (f.id === null) {
      this.empService.add(empData);
    } else {
      this.empService.update(f.id, empData);
    }
    // फॉर्म रिकामा करा
    this.form.set({ id: null, name: '', age: '', position: '' });
    this.editing.set(false);
  }

  edit(emp: Employee) {
    this.form.set({ id: emp.id, name: emp.name, age: emp.age, position: emp.position });
    this.editing.set(true);
  }

  delete(id: number) {
    if (confirm('खरंच delete करायचं का?')) this.empService.remove(id);
  }

  cancel() {
    this.form.set({ id: null, name: '', age: '', position: '' });
    this.editing.set(false);
  }
}
