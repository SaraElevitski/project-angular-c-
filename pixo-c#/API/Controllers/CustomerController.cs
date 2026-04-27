using Bll;
using Dto;
using IBll;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CustomerController : ControllerBase
    {

        private readonly ICustomerBll customerB;

        //נאתחל אותו בבנאי שמקבל מופע שלו בהזרקה
        public CustomerController(ICustomerBll c)
        {
            customerB = c;

        }

        //הרשמה
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] CustomerCreateDto dto)
        {
            await customerB.AddUser(dto);
            return Ok("המשתמש נוצר בהצלחה");
        }

        //מציאת לקוח - בשביל התחברות
        [HttpPost("find")]
        public async Task<IActionResult> FindUserByEmail([FromBody] string email)
        {
            var customer = await customerB.FindUserByEmail(email);
            if (customer == null)
                return NotFound("המשתמש לא נמצא");
            return Ok(customer);
        }



    }
}
