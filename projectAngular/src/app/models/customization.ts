export class Customization {
  id: number;             // מזהה ההתאמה
  productId: number;      // מזהה המוצר
  textToPrint: string;    // טקסט להדפסה
  colorText: string;      // צבע טקסט

  constructor(
    id: number,
    productId: number,
    textToPrint: string,
    colorText: string
  ) {
    this.id = id;
    this.productId = productId;
    this.textToPrint = textToPrint;
    this.colorText = colorText;
  }
}


export interface CustomizationCreateDto {
  // נתוני ההתאמה האישית שצריך לשמור
  textToPrint: string;    // טקסט להדפסה
  colorText: string;      // צבע טקסט
}