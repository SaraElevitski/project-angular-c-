import {CustomizationCreateDto} from './customization'


export class OrderItem {
  id: number;                // מזהה הפריט בהזמנה
  orderId: number;           // מזהה ההזמנה
  productId: number;         // מזהה המוצר
  customizationsId: number;  // מזהה ההתאמה
  quantity: number;          // כמות
  pricePerUnit: number;      // מחיר ליחידה

  constructor(id: number,
    orderId: number,
    productId: number,
    customizationsId: number,
    quantity: number,
    pricePerUnit: number
  ) {
    this.id = id;
    this.orderId = orderId;
    this.productId = productId;
    this.customizationsId = customizationsId;
    this.quantity = quantity;
    this.pricePerUnit = pricePerUnit;
  }
}


export interface OrderItemCreateDto {
  productId: number;      // מזהה המוצר (מהטבלה הראשית של המוצרים)
  quantity: number;       // כמות
  pricePerUnit: number;   // מחיר ליחידה (המחיר כפי שנקבע ברגע ההזמנה)

  // אם יש התאמה אישית, נשלח אותה בתוך ה-DTO של הפריט.
  /// הממשק נמצא בcustomization
  customization?: CustomizationCreateDto;
}



