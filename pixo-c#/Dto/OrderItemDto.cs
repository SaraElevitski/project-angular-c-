using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Dto
{
    public class OrderItemDto
    {

        public int Id { get; set; }

        public int OrderId { get; set; }

        public int? ProductId { get; set; }

        public int? Quantity { get; set; }

        public decimal? PricePerUnit { get; set; }

        public CustomizationDto? Customization { get; set; }


    }
}
