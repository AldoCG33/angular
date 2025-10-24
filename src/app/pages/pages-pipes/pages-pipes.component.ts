import { Component, signal} from '@angular/core';
import { CurrencyPipe, DatePipe, DecimalPipe, JsonPipe, LowerCasePipe, PercentPipe, UpperCasePipe } from '@angular/common';


@Component({
  selector: 'app-pages-pipes',
  imports: [UpperCasePipe,LowerCasePipe,JsonPipe,DatePipe,DecimalPipe,CurrencyPipe,PercentPipe],
  templateUrl: './pages-pipes.component.html',
})
export class PagesPipesComponent {



  firstName = signal('john');
  lastName = signal('DOE');

  user = signal({
    id: 1,
    firstName: this.firstName(),
    lastName: this.lastName(),
    age: 35,
    email: 'john.doe@example.com'

  });
  currentDate = signal(new Date());
  birthDate = signal(new Date(2004, 2, 26));

  price = signal(1234.5656432);
  percentage = signal(0.756)
 }
