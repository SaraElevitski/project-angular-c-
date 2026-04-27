using DalSql.models;
using Dto;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DalSql.converters
{
    public class OrderItemConverters
    {
        // המרת מוצר בודד
        public static OrderItem FromCreateDto(OrderItemCreateDto dto)
        {
            return new OrderItem
            {
                ProductId = dto.ProductId,
                Quantity = dto.Quantity,
                PricePerUnit = dto.PricePerUnit,
                // בגלל שיש קונוורטר לא צריך ככה המרה של ההתאמה האישית
                //Customizations = dto.Customization != null ? new models.Customization
                //{
                //    TextToPrint = dto.Customization.TextToPrint,
                //    ColorText = dto.Customization.ColorText
                //} : null


                Customization = CustomizationConverters.FromDto(dto.Customization)
            };
        }

        //קבלת רשימת מוצרים של הזמנה והמרתם לרשימת מודלים על ידי שימוש בפונקציה להמרת פריט יחידי
        public static List<OrderItem> FromCreateDtoList(List<OrderItemCreateDto> ldto)
        {
            return ldto.Select(FromCreateDto).ToList();
        }


        public static OrderItemDto ToDto(OrderItem itemEntity)
        {
            if (itemEntity == null)
            {
                return null;
            }

            return new OrderItemDto
            {
                // מיפוי שדות יחידניים
                Id = itemEntity.Id,
                OrderId = itemEntity.OrderId ?? 0, // נדרש כדי לקשר חזרה להזמנה
                ProductId = itemEntity.ProductId,
                Quantity = itemEntity.Quantity,
                PricePerUnit = itemEntity.PricePerUnit,

                // מיפוי מקונן של Customization (משתמש בממיר שהכנו)
                Customization = CustomizationConverters.ToDto(itemEntity.Customization)



            };
             }


        public static List<OrderItemDto> ToDtoList(ICollection<OrderItem> orderItems)
        {
            if (orderItems == null)
                return new List<OrderItemDto>();
            // השתמש ב-LINQ כדי להפעיל את הממיר היחידני על כל פריט באוסף
            return orderItems.Select(item => ToDto(item)).ToList();
        }


    }
}
