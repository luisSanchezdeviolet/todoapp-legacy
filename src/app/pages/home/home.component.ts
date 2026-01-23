import { Component, signal } from '@angular/core';
import { NgFor, JsonPipe } from '@angular/common';

import {Task} from '../../models/task.model';

@Component({
  selector: 'app-home',
  imports: [NgFor, JsonPipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
    tasks = signal<Task[]>([{
      id: Date.now(), title: 'Crear proyecto', completed: false
    },
    {
      id: Date.now(), title: 'Crear componentes', completed: false
    }

  ]);

  changeHandler(e: Event) {
    const input = e.target as HTMLInputElement;
    const newTask = input.value;

    this.addTask(newTask);
    
  }

  addTask(title: string) {
    const newTask = {
      id: Date.now(),
      title,
      completed: false
    }

    this.tasks.update((tasks) => [...tasks, newTask]);
  }

  deleteTask(i: number) {
    this.tasks.update((tasks) =>  tasks.filter((task, position) => position !== i));
  }

  updateTask(i: number) {
    this.tasks.update((tasks) => { 
      return tasks.map((task, position) => {
        if(position === i) {
          return {
            ...task,
            completed: !task.completed
          }
        }
        return task;
      })
    })
  }
}
