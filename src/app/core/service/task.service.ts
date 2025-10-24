import { effect, Injectable, signal } from '@angular/core';
import { IndexTask } from './../interface/index';


@Injectable({
  providedIn: 'root'
})
export class TaskService {

  task = signal<IndexTask[]>([]);

  constructor() { 
    this.task.set(this.loadTaskLocalstorage());
  }

  addTask(task: IndexTask){
    this.task.update(tasks => [...tasks, task]);

  }

  removeTask(id: number){
    this.task.update(tasks => tasks.filter(task => task.id !== id));
  }
  saveTaskLocalstorage = effect(()=>{
    localStorage.setItem('task', JSON.stringify(this.task()));

  });

  loadTaskLocalstorage (){

  
    const task = localStorage.getItem('task');
    if(task){
      return JSON.parse(task) as IndexTask[];
    }else{
      return [];
    }
  }


}
