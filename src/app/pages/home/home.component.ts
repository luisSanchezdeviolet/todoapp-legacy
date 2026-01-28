import { Component, computed, signal, effect } from '@angular/core';
import { NgFor, JsonPipe, NgIf } from '@angular/common';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

import {Task} from '../../models/task.model';

@Component({
  selector: 'app-home',
  imports: [NgFor, JsonPipe, NgIf, ReactiveFormsModule],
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

  filter = signal<'all' | 'pending' | 'completed'>('all');
  taskByFilter = computed(() => {
    const filter = this.filter();
    const tasks = this.tasks();

    if(filter === 'pending') {
      return tasks.filter(task => !task.completed)
    }

    if(filter === 'completed') {
      return tasks.filter(task => task.completed)
    }
    
    return tasks;

  })

  newTaskCtrl = new FormControl('', {
    nonNullable: true,
    validators: [
      Validators.required,
    ]
  });


  constructor() {
    effect(() => {
      const tasks = this.tasks();
      localStorage.setItem('tasks', JSON.stringify(tasks))
    })
  }

  changeHandler() {
    if(this.newTaskCtrl.valid) {
      const value = this.newTaskCtrl.value.trim();
      if(value !== '') {
        this.addTask(value);
        this.newTaskCtrl.setValue('');
      }
      
    }
    
    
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

  updateTaskEditingMode(i: number) {
    this.tasks.update((tasks) => { 
      return tasks.map((task, position) => {
        if(position === i) {
          return {
            ...task,
            editing: true
          }
        }
        return {
          ...task,
          editing: false
        };
      })
    })
  }


  updateTaskText(i: number, event: Event) {
    const input = event.target as HTMLInputElement;
    this.tasks.update((tasks) => { 
      return tasks.map((task, position) => {
        if(position === i) {
          return {
            ...task,
            title: input.value,
            editing: false
          }
        }
        return task;
      })
    })
  }


  changeFilter(filter: 'all' | 'pending' | 'completed') {
    this.filter.set(filter);
  }

}
