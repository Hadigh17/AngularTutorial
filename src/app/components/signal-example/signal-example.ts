import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-signal-example',
  imports: [],
  templateUrl: './signal-example.html',
  styleUrl: './signal-example.css'
})
export class SignalExample {
  firstName: string = "Chetan";
  productName = "Moto";
  courseName = signal<string>("Angular");
  courseDuration = signal("15 Videos");
  courseDetail=computed(()=>this.courseName()+" - "+ this.courseDuration())

  constructor() {
    this.firstName = "Rahul"
    console.log(this.firstName)
    console.log(this.courseName())
    setTimeout(() => {
      this.courseName.set("React")
    }, 5000);
    console.log(this.courseName())
  }
}
