import { Component, inject } from '@angular/core';
import { TaskService } from '../../core/service/task.service';
import { IndexTask } from '../../core/interface';
import { TaskComponent } from "../../shared/components/task/task.component";
import { TaskListComponent } from '../../shared/components/task-list/task-list.component';

@Component({
  selector: 'app-service-page',
  imports: [TaskComponent, TaskListComponent],
  templateUrl: './service-page.component.html',
})
export class ServicePageComponent { 

  taskServices = inject(TaskService);

  addnewTask(task:IndexTask){
    this.taskServices.addTask(task);

  }
  removeTask(id:number){
    this.taskServices.removeTask(id);
  }
}
