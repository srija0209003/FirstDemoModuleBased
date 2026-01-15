import { Component } from '@angular/core';

@Component({
  selector: 'app-customer',
  standalone: false,
  templateUrl: './customer.html',
  styleUrl: './customer.css',
})
export class Customer {
  customerlist=[{id:1,name:"Atharva"},
    {id:2,name:"Sri"},
    {id:3,name:"Jack"}
  ]
  customerid:string="ALFKI";
  custname:string
  username:string
  password:string
  name:string="Anaya"
  email:string
  age:number=23
  isthere=true
  imagePath = 'assets/photo.jpg';
  showmessage(n:string){
    this.custname=n
    console.log("Hello"+this.custname)
  }

  print(custid:string){
    console.log(custid)
  }
  showSelectedCustomer(c:any){
    console.log(c)
  }
  oninput(event:any){
    console.log(event.target.value)
  }
  readusername(event:any){
    this.username=event.target.value
    console.log(this.username)
  }
}
