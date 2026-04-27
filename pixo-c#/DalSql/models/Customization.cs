using System;
using System.Collections.Generic;

namespace DalSql.models;

public partial class Customization
{
    public int Id { get; set; }

    public int OrderItemId { get; set; }

    public string? TextToPrint { get; set; }

    public string? ColorText { get; set; }

    public virtual OrderItem OrderItem { get; set; } = null!;
}
