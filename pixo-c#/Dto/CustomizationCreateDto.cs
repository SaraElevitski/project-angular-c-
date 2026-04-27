using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Dto
{
    public class CustomizationCreateDto
    {

        //public int? ProductId { get; set; } לא צריך כי זה מגיע דרך ה OrderItemCreateDto שהוא האב שלי

        public string? TextToPrint { get; set; }

        public string? ColorText { get; set; }

    }
}
