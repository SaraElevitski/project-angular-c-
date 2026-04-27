using Dto;
using IBll;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrderController : ControllerBase
    {

        private readonly IOrderBll orderB;
        
        public OrderController(IOrderBll o)
        {
            orderB = o;
         
        }

        //הוספת הזמנה
        [HttpPost]
         public async Task<ActionResult<OrderDto>> CreateOrder([FromBody] OrderCreateDto dto)
        {
                // זה 201 postכי זה סטטוס 200 ו  ok לא החזרנו 
                OrderDto createdOrder = await orderB.AddOrder(dto);
                return StatusCode(201, createdOrder);
            }



        // הצגת כל ההזמנות
        [HttpGet]
        public async Task<ActionResult<IEnumerable<OrderDto>>> GetAllOrders()
        {

            var orders = await orderB.GetAllOrders();

       
            return Ok(orders);

        }


    }
}
