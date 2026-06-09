import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'employee-task-5';

  @ViewChild('employform') employform!:NgForm

  leaveArr=[
 " Casual",
"Sick",
"Annual",
"Maternity",
"Paternity",
"Bereavement",
"Compensatory",
"Study",
"Unpaid",
"Sabbatical",
]




  onemploysubmit(){
    if(this.employform.invalid){
      console.log(this.employform.control.markAllAsTouched);
      this.employform.control.markAllAsTouched()

      
    }else{
      this.employform.reset()
    }
  }
}
