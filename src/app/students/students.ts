import { Component } from '@angular/core';

@Component({
  selector: 'app-students',
  standalone: false,
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students {
  // isAttentive=true;
  available:boolean;
  name:string=""
  roll:number
  numberoftimesclicked:number=0;
  whenclicked(){
    this.numberoftimesclicked+=1
  }
  enable(){
    this.available=false
  }
  disable(){
    this.available=true
  }
  convertToUppercase(){
    this.name.toUpperCase()
  }
}
