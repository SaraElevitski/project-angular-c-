import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Service } from '../service';
import { CartItem } from '../models/product';
import { OrderCreateDto } from '../models/order';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
} from '@angular/forms';
import { OrderItemCreateDto } from '../models/order-item';
import { CustomizationCreateDto } from '../models/customization';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
  public showDetails: boolean = true;
  cartItems: CartItem[] = [];
  public myForm!: FormGroup;

  constructor(private service: Service) {}

  ngOnInit(): void {
    this.cartItems = this.service.getCart();
    this.orderDetails();
  }

  deleteItem(key:string){
    this.cartItems = this.cartItems.filter(a => a.cartItemId != key )
    localStorage.setItem('cartItems', JSON.stringify(this.cartItems));
  }

  orderDetails() {
    this.myForm = new FormGroup({
      firstName: new FormControl('', Validators.required),

      email: new FormControl('', [Validators.required, Validators.email]),

      address: new FormGroup({
        city: new FormControl('', Validators.required),
        house_number: new FormControl('', Validators.required),
        // כרטיס אשראי: 16 ספרות, מספר בלבד
        credit_card: new FormControl('', [
          Validators.required,
          Validators.pattern('^[0-9]{16}$'),
        ]),
      }),
      //  שדה הכרטיס נמצא בתוך ה-`address` כדי להתאים לתבנית ה-HTML
    });
  }

  buildOrderData(): OrderCreateDto {
    const dataJ = localStorage.getItem('cartItems');
    // לבדוק האם קיים משתנה כזה בלוקל
    if (!dataJ) {
      throw new Error('לא ניתן לבצע הזמנה: עגלת הקניות ריקה.');
    }

    const cartObject: { [key: string]: any } = JSON.parse(dataJ);

    const cartItems: any[] = Object.values(cartObject);

    // 2. בניית מערך הפריטים (Order Items)
    const itemsDto: OrderItemCreateDto[] = cartItems.map((cartItem) => {
      // בונים את ה-DTO של ההתאמה האישית
      let customizationDto: CustomizationCreateDto | undefined;

      // בדיקה: האם קיים אובייקט customization בתוך פריט העגלה?
      if (cartItem.customization && cartItem.customization.textToPrint) {
        customizationDto = {
          // שינוי קריטי: ניגשים לטקסט דרך אובייקט ה-customization
          textToPrint: cartItem.customization.textToPrint,
          // שינוי: אין שדה colorText גלוי בתמונה, אז נשתמש בערך ברירת מחדל או נשאיר ריק.
          colorText: cartItem.customization.colorText || 'שחור',
        };
      }

      // בניית ה-DTO של הפריט הבודד בהזמנה
      const itemDto: OrderItemCreateDto = {
        // שימוש ב-id שבתוך האובייקט כ-productId
        productId: cartItem.id,
        quantity: cartItem.quantity || 1, // אין quantity גלוי, מניחים 1 או משתמשים בכמות אם קיימת
        pricePerUnit: cartItem.price,
        customization: customizationDto, // שיבוץ ההתאמה האישית
      };
      return itemDto;
    });

    // 3. הרכבת ה-DTO הסופי
    const orderDto: OrderCreateDto = {
      customersId: this.service.getCurrentCustomerId(),
      orderDate: new Date().toISOString(),
      totalPrice: itemsDto.reduce(
        (sum, item) => sum + item.quantity * item.pricePerUnit,
        0
      ),
      items: itemsDto,
    };

    return orderDto;
  }

  onSubmit(): void {
    const newOrderData: OrderCreateDto = this.buildOrderData();

    // Debug: show payload in console to inspect what is sent to the server
    console.log('Order payload (before send):', newOrderData);

    // Build a payload object that also includes common alternative keys the backend might expect
    const payload: any = {
      ...newOrderData,
      // duplicate customersId as customerId in case backend expects the singular key
      customerId: newOrderData.customersId,
      // include credit card if present in the form (backend may expect payment info)
      creditCard: this.myForm.get('address.credit_card')?.value || null,
    };

    console.log('Final payload sent to API:', payload);

    this.service.createOrder(payload).subscribe({
      next: (createdOrder) => {
        console.log('ההזמנה נוצרה. ID:', createdOrder.id);
      },
      error: (error) => {
        // Enhanced error logging to surface HTTP status and server error body
        console.error('שגיאה ביצירת הזמנה - full error:', error);
        if (error && error.status) {
          console.error('HTTP status:', error.status);
        }
        if (error && error.error) {
          console.error('Server response body:', error.error);
        }
        alert(
          'אירעה שגיאה ביצירת ההזמנה. בדוק את הקונסול לקבלת פרטים (400 = בקשה שגויה).'
        );
      },
    });
  }
}
