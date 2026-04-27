using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Dto;
using DalSql.models;

namespace DalSql.converters
{
    public class CustomizationConverters
    {

        public static Customization FromDto(CustomizationCreateDto dto)
        {
            if (dto == null)
            {
                return null;
            }

            return new Customization
            {
                // אין צורך למפות Id ב-Create, כי הוא נוצר ב-DB
                TextToPrint = dto.TextToPrint,
                ColorText = dto.ColorText
                
            };
        }

        public static CustomizationDto ToDto(Customization entity)
        {
            if (entity == null)
            {
                return null;
            }

            return new CustomizationDto
            {
                Id = entity.Id, 
                TextToPrint = entity.TextToPrint,
                ColorText = entity.ColorText
                
            };
        }
    }






}

