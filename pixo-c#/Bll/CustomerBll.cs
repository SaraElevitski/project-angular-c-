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
    public class CustomerBll : ICustomerBll
    {

        private readonly Icustomer customerD;
        public CustomerBll(Icustomer user)
        {
            customerD = user;
        }

        //הוספת משתמש
         public async Task<CustomerDto> AddUser(CustomerCreateDto dto)
        {
            return await customerD.AddUser(dto);
        }


        //מציאת המייל להתחברות 
        public async Task<CustomerDto?> FindUserByEmail(string email)
        {
            return await customerD.FindUserByEmail(email);
        }
    }

}
