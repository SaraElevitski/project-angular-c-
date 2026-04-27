import { Injectable,signal } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Product } from './models/product';
import { Observable,throwError, of} from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import {CustomerDto} from './models/customer';
import {CartItem} from './models/product'
import {OrderCreateDto, Order} from './models/order'



@Injectable({
  providedIn: 'root',
})
export class Service {
  private apiUrl = 'http://localhost:5183/api/'

  constructor(private http: HttpClient) {this.loadUserFromSession}

  getProducts(
    searchTerm: string | null,
    categoryId: string | null,
    minPrice: number | null,
    maxPrice: number | null
  ): Observable<Product[]> {
    let params = new HttpParams();

    if (searchTerm) {
      params = params.set('search', searchTerm);
    }

    if (categoryId && categoryId !== '0') {
      params = params.set('categoryId', categoryId);
    }

    if (minPrice !== null && minPrice >= 0) {
      // המרה למחרוזת לצורך שליחה ב-Query Param
      params = params.set('minPrice', minPrice.toString());
    }

    if (maxPrice !== null && maxPrice >= 0) {
      // המרה למחרוזת לצורך שליחה ב-Query Param
      params = params.set('maxPrice', maxPrice.toString());
    }

    return this.http.get<Product[]>(`${this.apiUrl}product`, { params: params });
  }

  getProductById(id: number): Observable<Product> {
    const url = `${this.apiUrl}product/${id}`;
    return this.http
      .get<Product>(url)
      // .pipe(tap((data) => console.log('📦 Data from server:', data)));
  }

   signup(dto: CustomerDto): Observable<string> {
    return this.http.post(`${this.apiUrl}customer/register`, dto, { responseType: 'text' }).pipe(
      catchError(this.handleError)
    );
  }

   emailExists(email: string): Observable<boolean> {
    const params = new HttpParams().set('email', email);
    return this.http.get<{ exists: boolean }>(`${this.apiUrl}customer/exists`, { params })
      .pipe(
        map(res => !!res && !!res.exists),
        catchError(() => of(false))
      );
  }

  getById(id: number): Observable<CustomerDto> {
    return this.http.get<CustomerDto>(`${this.apiUrl}customer/${id}`)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    const msg = error.error && error.error.message ? error.error.message : error.statusText || 'Server error';
    return throwError(() => new Error(msg));
  }


  addToCart(item: Product | CartItem): void {

    const storageKey = 'cartItems';
      const raw = localStorage.getItem(storageKey) || '[]';
      const cart: CartItem[] = JSON.parse(raw);
      const uniqueId = Date.now().toString() + Math.floor(Math.random() * 1000).toString();

      const cartItem: CartItem = {
        ...item as CartItem,
         cartItemId: uniqueId    
         };
       cart.push(cartItem);
       localStorage.setItem(storageKey, JSON.stringify(cart));
   
  }

  getCart(): CartItem[] {
  if (typeof window === 'undefined') {
    return []; // SSR - אין localStorage
  }

  const raw = localStorage.getItem('cartItems') || '[]';
  return JSON.parse(raw);
}


// שימוש בPOST ולא בGET כדי שהמייל לא יהיה חלק מהURL
  getUserByEmail(email: string) : Observable<CustomerDto | null>
  {
    const url = `${this.apiUrl}customer/find`
    return this.http.post<CustomerDto | null>(url , JSON.stringify(email)
      ,{headers: {'Content-Type': 'application/json'}}
      
    );
  }

  createOrder(orderData :OrderCreateDto ) : Observable<Order>
  {
     return this.http.post<Order>(`${this.apiUrl}order`, orderData);
  }


  getCurrentCustomerId() : number
{
  const currentUserJ = sessionStorage.getItem('user')
   if(!currentUserJ)
  {
    alert('אינך מחובר ,נא התחבר')
    throw new Error("אינך מחובר, אנא התחבר");
  }
  const currentUser = JSON.parse(currentUserJ);
   return Number(currentUser.id);

}



public readonly currentUserName = signal<string | null>(null);

    
    // פונקציה לטעינת שם המשתמש לאחר רענון
    loadUserFromSession(): void {
        const userJson = sessionStorage.getItem('user');
        if (userJson) {
            try {
                const userObject = JSON.parse(userJson);
                // 🚨 שימו לב: משתמשים ב-fullName
                if (userObject && userObject.fullName) {
                    this.currentUserName.set(userObject.fullName);
                }
            } catch (e) {
                console.error('Failed to parse user session', e);
            }
        }
    }
    
    // נקרא מתוך קומפוננטת הלוגין לאחר הצלחה
    public loginSuccess(customerData: any): void {
        // 1. שמור ב-Session Storage
        sessionStorage.setItem('user', JSON.stringify(customerData));
        // 2. עדכן את ה-Signal (מעדכן את כל התצוגה אוטומטית)
        this.currentUserName.set(customerData.fullName); 
    }






}
