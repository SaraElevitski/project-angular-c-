import { Component, OnInit } from '@angular/core';
import {
    Observable,
    Subject,
    switchMap,
    startWith,
    debounceTime,
    distinctUntilChanged,
    map,
    combineLatest
} from 'rxjs';
import { Service } from '../service';
import { Product } from '../models/product';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Params, RouterModule } from '@angular/router';

// 🚨 1. הגדרת ממשקי עזר (חיוני לקומפילציה)
interface Type {
    id: number;
    name: string;
    categoryId: number; 
}
interface Size {
    id: number;
    name: string;
}
// ------------------------------------

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  
    // לשורת חיפוש
    searchTerm: string = '';
    private searchTerms = new Subject<string>();
    
    //זרם המוצרים הסופי
    products$!: Observable<Product[]>;

    // סינון מחיר
    minPrice: number | null = null;
    maxPrice: number | null = null;
    private priceTerms = new Subject<{min: number | null, max: number | null}>(); 

    // 👈 סינון לפי סוג (צד לקוח)
    selectedTypeId: number | null = null;
    availableTypes: Type[] = [];
    private typeTerms = new Subject<number | null>(); 

    // 💰 מיון לפי מחיר (צד לקוח)
    sortOrder: 'asc' | 'desc' | null = null; // 'asc', 'desc', או null (ברירת מחדל)
    private sortTerms = new Subject<'asc' | 'desc' | null>();

    // 🚨 2. נתוני המידות (לצורך getSizeName)
    sizes: Size[] = [
        { id: 1, name: 'S' }, { id: 2, name: 'M' }, { id: 3, name: 'L' },
        { id: 4, name: '300ml' }, { id: 5, name: '500ml' }, { id: 6, name: 'One Size' }
    ];

    // 🚨 3. נתוני הסוגים הקבועים (לצורך סינון ה-Select)
    allTypes: Type[] = [
        { id: 1, name: 'Shirts', categoryId: 1 }, { id: 2, name: 'Hats', categoryId: 1 },
        { id: 6, name: 'Bags', categoryId: 1 }, { id: 3, name: 'Bottles and Travel Cups', categoryId: 2 }, 
        { id: 4, name: 'Keychains and Gadgets', categoryId: 2 }, 
        { id: 3, name: 'Mugs and Cups', categoryId: 3 }, { id: 5, name: 'Pillows', categoryId: 3 }
    ];

    constructor(private Service: Service, private route: ActivatedRoute) {}

    ngOnInit(): void {
        
        // 🔗 1. יצירת זרמי הקלט (Search & Price)
        const searchFlow$ = this.searchTerms.pipe(
            startWith(this.searchTerm),
            debounceTime(300),
            distinctUntilChanged(),
            map(term => term.trim()) // נשאר טקסט לשליחה לשרת
        );
        
        const priceFlow$ = this.priceTerms.pipe(
            startWith({ min: this.minPrice, max: this.maxPrice }),
            debounceTime(300),
            distinctUntilChanged((prev, curr) => prev.min === curr.min && prev.max === curr.max)
        );

        // 🏷️ 2. יצירת זרם מזהה הקטגוריה (מטפל בפרמטרים של ה-URL)
        const categoryIdFlow$ = this.route.queryParams.pipe(
            startWith({} as Params),
            map((params: Params) => {
                const id = params['categoryId'];
                const categoryId = (!id || String(id) === '0' || String(id) === 'null') ? null : String(id);
                return categoryId; // נשלח כמחרוזת לשרת
            })
        ); 
        
        // 🚨 תיקון NG0100: הרשמה נפרדת לעדכון availableTypes
        // אנו נרשמים לזרם ה-categoryIdFlow$ כדי להפעיל את הפונקציה updateAvailableTypes() 
        // בתוך subscribe(), וכך אנו מונעים את ה-ExpressionChangedAfterItHasBeenCheckedError.
        categoryIdFlow$.pipe(
            map(categoryId => categoryId ? Number(categoryId) : null),
            distinctUntilChanged()
        ).subscribe(categoryIdNumber => {
             this.updateAvailableTypes(categoryIdNumber);
        });
        
        
        // 👈 3. זרם ה-TypeId (הסינון המקומי)
        const typeIdFlow$ = this.typeTerms.pipe(
            startWith(this.selectedTypeId),
            distinctUntilChanged()
        );

         // זרם מיון לפי מחיר
        const sortFlow$ = this.sortTerms.pipe(
           startWith(this.sortOrder),
            distinctUntilChanged()
        );

        // ----------------------------------------------------
        // 4. יצירת זרם קריאת השרת (פועל רק על פרמטרי שרת)
        const productsFromServer$ = combineLatest([
            searchFlow$, 
            categoryIdFlow$,
            priceFlow$
        ] as const).pipe(
            // 🚨 קריאת שרת: מפעיל רק כאשר החיפוש/קטגוריה/מחיר משתנים
            switchMap(([term, categoryId, price]) =>
                this.Service.getProducts(term, categoryId, price.min, price.max)
            )
        );

        // 5. 🚨 שילוב הזרמים לביצוע סינון לקוח סופי
        this.products$ = combineLatest([
            productsFromServer$, // 👈 רשימה מצומצמת שהגיעה מהשרת
            typeIdFlow$,
            sortFlow$         // 👈 ה-ID לסינון מקומי
        ] as const).pipe(
            // מבצע סינון מקומי על הרשימה שהגיעה מהשרת
            map(([products, typeId, sortOrder]) => {

              let filteredProducts = products;
                if (typeId !== null) {
                   filteredProducts = products.filter(p => p.typeId === typeId);

                }


               if (sortOrder) {
            // יצירת עותק לפני המיון כדי לשמור על immutability (מניעת שינוי המערך המקורי)
            filteredProducts = [...filteredProducts]; 
            filteredProducts.sort((a, b) => {
                if (sortOrder === 'asc') {
                    return a.price - b.price; // מחיר עולה (מהזול ליקר)
                } else {
                    return b.price - a.price; // מחיר יורד (מהיקר לזול)
                }
            });
        }

        return filteredProducts;
            })
        );
    }
    
    // ----------------------------------------------------
    // 6. פונקציות קלט
    
    onSearchChange(): void {
        this.searchTerms.next(this.searchTerm.trim());
    }

    onPriceChange(): void {
        const min = this.minPrice ? Number(this.minPrice) : null;
        const max = this.maxPrice ? Number(this.maxPrice) : null;
        this.priceTerms.next({ min: min, max: max });
    }

    onTypeChange(): void {
        this.typeTerms.next(this.selectedTypeId);
    }

    // 🚨 7. לוגיקת עדכון הסוגים הזמינים ב-Select
    updateAvailableTypes(categoryId: number | null): void {
        if (categoryId === null) {
            // אם אין קטגוריה, הצג את כל הסוגים הייחודיים
            const uniqueTypes = new Map<number, Type>();
            this.allTypes.forEach(type => {
                if (!uniqueTypes.has(type.id)) {
                    uniqueTypes.set(type.id, type);
                }
            });
            this.availableTypes = Array.from(uniqueTypes.values());
        } else {
            // הצג רק את הסוגים הרלוונטיים לקטגוריה
            this.availableTypes = this.allTypes.filter(type => type.categoryId === categoryId);
        }
        
        // איפוס סינון הסוג אם ה-ID שנבחר לא קיים ברשימה החדשה
        if (this.selectedTypeId !== null && !this.availableTypes.find(t => t.id === this.selectedTypeId)) {
            this.selectedTypeId = null;
            this.onTypeChange(); // חיוני כדי לשדר את האיפוס של selectedTypeId
        }
    }
    
    // 🚨 8. פונקציית המיפוי לשם המידה (נשארת לטובת התצוגה)
    getSizeName(sizeId: number | string): string {
        const idAsNumber = Number(sizeId); 
        const size = this.sizes.find(s => s.id === idAsNumber);
        return size ? size.name : 'N/A';
    }
    
    addToCart(product: Product): void {
        this.Service.addToCart(product);
    }


    onSortChange(): void {
   this.sortTerms.next(this.sortOrder);
}
}

