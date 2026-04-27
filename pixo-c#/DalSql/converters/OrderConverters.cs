using Dto;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DalSql.converters
{
    public class OrderConverters
    {

        public static models.Order FromCreateDto(OrderCreateDto dto)
        {

            // 1. יצירת האובייקט והמיפוי ההיררכי
            var orderEntity = new models.Order
            {
                CustomerId = dto.CustomerId,
                OrderDate = dto.OrderDate,
                TotalPrice = dto.TotalPrice,
                // המרה ראשונית: הילדים מכירים את המוצר וההתאמה האישית, אבל עדיין לא את האב (Order)
                OrderItems = OrderItemConverters.FromCreateDtoList(dto.Items)
            };

            // 2. חובה! יצירת קשר דו-כיווני (Backward Navigation)
            // קוד זה מכניס את ה-OrderEntity לתוך כל אחד מפריטי ההזמנה.
            foreach (var item in orderEntity.OrderItems)
            {
                item.Order = orderEntity;
            }

            return orderEntity;


        }

        public static OrderDto ToDto(models.Order orderEntity)
        {
            // ודא שה-Entity לא null לפני הגישה למאפיינים
            if (orderEntity == null)
            {
                return null;
            }

            return new OrderDto
            {
                // 1. מיפוי מאפייני האב (Order)
                Id = orderEntity.Id,             //  ID שנוצר על ידי ה-DB
                CustomerId = orderEntity.CustomerId,
                OrderDate = orderEntity.OrderDate,
                TotalPrice = orderEntity.TotalPrice,

                // 2. מיפוי מאפייני הילדים (OrderItems)
                // כאן אתה משתמש בממיר נפרד עבור אוסף פריטי ההזמנה
                Items = OrderItemConverters.ToDtoList(orderEntity.OrderItems)
            };
        }


        public static List<OrderDto> ToDtoList(List<models.Order> lp)
        {
            List<OrderDto> lpnew = new List<OrderDto>();
            foreach (var item in lp)
            {
                lpnew.Add(ToDto(item));
            }
            return lpnew;
        }



    }
}