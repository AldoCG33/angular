import { Component, input, output } from '@angular/core';
import { IndexTask } from '../../../core/interface';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.component.html',
})
export class TaskListComponent {

  outputTaskID = output<number>();
  tasks = input.required<IndexTask[]>();

  deleteTask(id: number) {
    this.outputTaskID.emit(id);
  }

 }
