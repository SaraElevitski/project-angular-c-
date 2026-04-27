using DalSql.converters;
using DalSql.models;
using Dto;
using IDal;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DalSql
{
    public class OrderDal: Iorder
    {
        private readonly PixoContext db;

        public OrderDal(PixoContext context)
        {
            db = context;
        }
        // הוספת הזמנה
        public async Task<OrderDto> AddOrder(OrderCreateDto dto)
        {
            var models = OrderConverters.FromCreateDto(dto);
            //db.Orders.AddRange(models);
            db.Orders.AddRange(models);
            await db.SaveChangesAsync();

            return OrderConverters.ToDto(models);
        }

        //הצגת כל ההזמנות
        public async Task<IEnumerable<OrderDto>> GetAllOrders()
        {
            var orderList = await db.Orders.Include(p => p.OrderItems).ToListAsync();

            return  converters.OrderConverters.ToDtoList(orderList);
        }


    }
}
