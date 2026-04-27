using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using System.Text;
using System.Threading.Tasks;
using Dto;

namespace IDal
{
    public interface Iorder
    {
        Task<OrderDto> AddOrder(OrderCreateDto dto);
        Task<IEnumerable<OrderDto>> GetAllOrders();  
    }
}
