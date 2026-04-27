using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Dto
{
    public class OrderItemCreateDto
    {
        //    זהו מפתח זר לטבלת Product.
        [Required]
        public int ProductId { get; set; }

        // 2. Quantity ( הכמות שהוזמנה מהמוצר.
        [Required]
        [Range(1, int.MaxValue, ErrorMessage = "כמות הפריט חייבת להיות חיובית.")]
        public int Quantity { get; set; }

        // 3. PricePerUnit: המחיר ליחידה כפי שנשלח מהלקוח (נאמת בשרת).
        public decimal? PricePerUnit { get; set; }

        // 4. Customization: אובייקט ה-DTO של ההתאמה האישית, אם ישנה.
        //    הוא ימופה ליצירת רשומה בטבלת Customization ויחזיר את CustomizationsId.
        public CustomizationCreateDto? Customization { get; set; }
    }
}
