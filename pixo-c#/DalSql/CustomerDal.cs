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
    public class CustomerDal :Icustomer
    {
        private readonly PixoContext pixoDB;
        public CustomerDal(PixoContext db)
        {
            pixoDB = db;
        }

        public async Task<CustomerDto> AddUser(CustomerCreateDto dto)
        {
            var model = CustomerConverters.FromCreateDto(dto);

            pixoDB.Customers.Add(model);
            await pixoDB.SaveChangesAsync();

            return CustomerConverters.ToDto(model);
        }



        public async Task<CustomerDto?> FindUserByEmail(string email)
        {

            var customer = await pixoDB.Customers.FirstOrDefaultAsync(c => c.Email == email); 

            if (customer == null)
                return null;

            return CustomerConverters.ToDto(customer);
        }

    }
    }

