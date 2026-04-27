import { Component } from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms'; // נדרש לשגיאה הבאה (NG8002)
import { MatButtonModule } from '@angular/material/button';
import { Service } from '../service';
import { CommonModule } from '@angular/common';
import {CustomerCreateDto} from '../models/customer';
import {App} from '../app';


@Component({
  selector: 'app-signup',
  imports: [
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule, // חשוב מאוד!
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    CommonModule
  ],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  constructor(private service: Service ) {}
//משתנה להצגת התחברות או הרשמה
  isSigninMode: boolean = true;
  // האם המייל קיים או לא 
  isEmailExists: boolean = false;
  
  fullName: string = '';
  phone: string = '';
  email: string = '';
  birthday: Date | null = null;

  signup() {
    let birthdayString: string | null = null;

    if (this.birthday) {
      // המרה לפורמט 'YYYY-MM-DD' (הנדרש ל-DateOnly)
      // en-CA מבטיח את הפורמט הזה
      birthdayString = this.birthday.toLocaleDateString('en-CA', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      });
    }

    // יצירת ה-DTO
    const customerData: CustomerCreateDto = {
      email: this.email,
      fullName: this.fullName,
      phone: this.phone,
      birthday: birthdayString, // ⬅️ שולח מחרוזת קצרה
    };

    // ⬅️ חובה לבטל הערות כדי לראות אם יש שגיאת CORS/HTTP!
    this.service.signup(customerData).subscribe({
      next: (res) => {
        console.log('Registration successful! ID:', res);
        alert('נרשמת בהצלחה!');
      },
      error: (err) => {
        console.error('Registration failed:', err);
        alert(`שגיאת הרשמה: ${err.message}`);
      },
    });
  }

  checkEmailExists() {
  if (this.email) { // ודא שהאימייל אינו ריק
    this.service.getUserByEmail(this.email).subscribe({
      next: (customer) => {
        // אם השרת מחזיר משתמש (customer), סימן שהמייל קיים.
        this.isEmailExists = true; 
        console.log('מייל קיים:');
        sessionStorage.setItem('user', JSON.stringify(customer))
      },
      error: (err) => {
        // אם השרת החזיר NotFound (404), זה אומר שהמייל אינו קיים.
        // אם זו שגיאה אחרת (500), צריך לטפל בה.
        if (err.status === 404) {
             this.isEmailExists = false;
             console.log('מייל לא קיים')
             alert('המייל לא קיים במערכת, הרשם')
        } else {
             console.log('שגיאה בבדיקת מייל:', err);
             
        }
      }
    });
  }
}
}
