using Dto;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace IBll
{
    public interface IOrderBll
    {

        Task<OrderDto?> AddOrder(OrderCreateDto dto);
        Task<IEnumerable<OrderDto>> GetAllOrders();
    }
}
