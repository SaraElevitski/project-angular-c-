import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet,RouterModule } from '@angular/router';
import {Service} from './service'



@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 
// public displayUserName = this.Service.getCurrentCustomerId; // ✅ קורא מה-Service
    
//     constructor(private service: Service) {}

//     ngOnInit(): void {
//         // ה-AuthService כבר טוען את המשתמש ב-constructor שלו
//     }
  
}
