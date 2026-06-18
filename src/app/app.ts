import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-tut');
  
  count:number = 0;

  handleIncrement() {
    this.count++;
  }
  handleDecrement() {
    if (this.count > 0) { // prevent negative count
      this.count--;
    }
  }
  handleReset() {
    this.count = 0;
  }
}
