using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Dto
{
    public class OrderCreateDto
    {
        // פה משתנים רק שמגיעים מהשרת
        [Required] // מחייב שיגיע ערך אחרת נותן שגיאה
        public int? CustomerId { get; set; }

        // זה בודק מצב לא חוקי אם יש הזמנה בלי פריטים
        [Required]
        [MinLength(1, ErrorMessage = "ההזמנה חייבת להכיל לפחות פריט אחד.")]
        public List<OrderItemCreateDto> Items { get; set; } = new List<OrderItemCreateDto>();

        public decimal? TotalPrice { get; set; }
        public DateTime? OrderDate { get; set; }

    }
}
