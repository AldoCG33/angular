import { Component, output, signal} from '@angular/core';
import { IndexTask } from '../../../core/interface';


@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.component.html',
})
export class TaskComponent {

  text_field = signal('');
  message = signal('');
  outputTask = output<IndexTask>();

  resetTask(){
    this.text_field.set('');
    this.message.set('');
  
  }
   onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.text_field.set(input.value);
  }

  //agregar tereas
    addTask() {
      if(!this.text_field().trim()) {
        this.message.set('error: task name is required');
        return;
      }
      const newTask: IndexTask = {
        id: Math.floor(Math.random() * 10000),
        name: this.text_field(),
        
      };

      this.outputTask.emit(newTask);
      this.resetTask();
  
    }

}
