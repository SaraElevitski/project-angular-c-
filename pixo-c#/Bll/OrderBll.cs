using Dto;
using IBll;
using IDal;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Bll
{
    public class OrderBll : IOrderBll
    {
        private readonly Iorder orderD;
        public OrderBll(Iorder order)
        {
            orderD = order;
        }

        public async Task<OrderDto?> AddOrder(OrderCreateDto dto)
        {

            if (dto.Items != null && dto.Items.Any())
            {
                //חישוב כולל של המחיר
                dto.TotalPrice = this.CalculateTotalPrice(dto.Items);
            }
            else
            {
                // אם אין פריטים, המחיר הכולל הוא 0
                dto.TotalPrice = 0;
            }

            //הוספת התאריך הנוכחי
               dto.OrderDate = DateTime.UtcNow;

            return await orderD.AddOrder(dto);
        }


        // פונקציה לחישוב מחיר סופי של כל המוצרים בהזמנה
        public decimal CalculateTotalPrice(ICollection<OrderItemCreateDto> items)
        {
            decimal total = 0;
            foreach (var item in items)
            {
                decimal price = item.PricePerUnit ?? 0;
                int quantity = item.Quantity ;

                total += price * quantity;
            }
            return total;

        }

        //הצגת כל ההזמנות
        public async Task<IEnumerable<OrderDto>> GetAllOrders()
        {
            return await orderD.GetAllOrders();
        }

    }
}

