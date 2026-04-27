import {OrderItemCreateDto} from './order-item'

export class Order {
  id: number;             // מזהה ההזמנה
  customersId: number;    // מזהה הלקוח
  orderDate: Date;        // תאריך ההזמנה
  totalPrice: number;     // מחיר כולל

  constructor(id: number,customersId: number,orderDate: Date,totalPrice: number) {
    this.id = id;
    this.customersId = customersId;
    this.orderDate = orderDate;
    this.totalPrice = totalPrice;
  }
}




//DTO הראשי שכולל הכל
export interface OrderCreateDto
{
 customersId: number;    // מזהה הלקוח
  orderDate: string;      // תאריך ההזמנה (או Date במידה שהשרת תומך)
  totalPrice: number;     // מחיר כולל (שימו לב: מומלץ לחשב נתון זה בשרת כדי למנוע טעויות)

  // שדה זה מייצג את "טבלת פרטי המוצר בהזמנה"
  // זהו מערך של פריטים (Order Item) שיכול להיות ריק או להכיל פריטים רבים.
  items: OrderItemCreateDto[]
  }

