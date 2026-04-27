CREATE DATABASE pixo;
GO

use pixo

--טבלת לקוחות
CREATE TABLE customers (
    Id INT IDENTITY PRIMARY KEY,
    FullName NVARCHAR(50),
    Email NVARCHAR(50) UNIQUE,
	birthday date,
    Phone NVARCHAR(20)
);

--טבלת קטגוריה
CREATE TABLE Categories (
    Id INT IDENTITY PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL
);

--טבלת מוצרים
CREATE TABLE Products (
    Id INT IDENTITY PRIMARY KEY,
    Name NVARCHAR(100),
    Description NVARCHAR(100),
    Price DECIMAL(10,2),
    ImageUrl NVARCHAR(50),
    CategoryId INT FOREIGN KEY REFERENCES Categories(Id)
);

--ALTER TABLE Products
--DROP COLUMN Description;

--טבלת מידות
CREATE TABLE Sizes (
    Id INT IDENTITY PRIMARY KEY,
    SizeName NVARCHAR(20)
);

--ALTER TABLE Products
--ADD SizeId INT;
 
--ALTER TABLE Products
--ADD CONSTRAINT FK_Products_Sizes
--FOREIGN KEY (SizeId) REFERENCES Sizes(Id);

ALTER TABLE Products
ADD Type NVARCHAR(20);

--הזמנה לכל הזמנה חיבור לפרטי הזמנה ובכל מוצר יש חיבור להתאמה האישית שלו

CREATE TABLE Customizations (
    Id INT IDENTITY PRIMARY KEY,
    ProductId INT FOREIGN KEY REFERENCES Products(Id),
    TextToPrint NVARCHAR(200),
    ColorText NVARCHAR(30),
    SizeText int
);

ALTER TABLE Customizations
DROP COLUMN FontName;


SELECT * FROM Customizations

CREATE TABLE Orders (
    Id INT IDENTITY PRIMARY KEY,
    customerId INT FOREIGN KEY REFERENCES customers(Id),
    OrderDate DATETIME DEFAULT GETDATE(),
    TotalPrice DECIMAL(10,2)
);

CREATE TABLE OrderItem (
    Id INT IDENTITY PRIMARY KEY,
    OrderId INT FOREIGN KEY REFERENCES Orders(Id),
    ProductId INT FOREIGN KEY REFERENCES Products(Id),
    Quantity INT,
    PricePerUnit DECIMAL(10,2)
);

create table Type(
 Id int IDENTITY PRIMARY KEY,
 Name NVARCHAR(20)
 )

EXEC sp_rename 'Products.Type', 'TypeId', 'COLUMN';


ALTER TABLE Products
ALTER COLUMN TypeId INT;


 ALTER TABLE Products
ADD CONSTRAINT FK_Products_Type
FOREIGN KEY (TypeId) REFERENCES Type(Id);



-- 👤 Customers
INSERT INTO Customers (FullName, Email, Birthday, Phone)
VALUES 
('נועה כהן', 'noa@example.com', '1998-05-21', '050-1234567'),
('דניאל לוי', 'daniel@example.com', '1995-10-02', '052-9876543');

-- 🏷️ Categories
INSERT INTO Categories (Name)
VALUES  ('לבוש ואופנה'),('גאדג׳טים ומתנות'),('לבית');

-- 📏 Sizes
INSERT INTO Sizes (SizeName)
VALUES ('S'), ('M'), ('L'), ('300ml'), ('500ml'),('oneSize');

INSERT INTO Type (Name)
VALUES ('חולצות'), ('כובעים'), ('כוסות'), ('מחזיקי מפתחות'), ('כריות'),('תיקים');


-- 🛍️ Products
INSERT INTO Products (Name, Price, ImageUrl, CategoryId, SizeId, TypeId)
VALUES
('חולצת לוגו', 59.90, 'images/shirt1.jpg', 1, 2,1),
('חולצת Oversize', 69.90, 'images/shirt2.jpg', 1, 3,2),
('כוס צבעונית', 39.90, 'images/cup1.jpg', 2, 4,2),
('תיק בד ממותג', 49.90, 'images/bag1.jpg', 3, NULL,2);





-- 🎨 Customizations
INSERT INTO Customizations (ProductId, TextToPrint, ColorText, FontName, SizeText)
VALUES
(1, 'Best Day Ever', 'שחור', 'Arial', 14),
(3, 'Coffee Time ☕', 'אדום', 'Calibri', 12);

--ALTER TABLE Customizations
--add  FontName nvarchar(20)

-- 🧾 Orders
INSERT INTO Orders (customerId, TotalPrice)
VALUES 
(1, 159.70),
(2, 89.90);

-- 📦 OrderItems
INSERT INTO OrderItems (OrderId, ProductId, CustomizationsId, Quantity, PricePerUnit)
VALUES
(1, 1, 1, 2, 59.90),
(1, 3, 2, 1, 39.90),
(2, 2, NULL, 1, 69.90),
(2, 4, NULL, 1, 49.90);

select * from Products

UPDATE Products
SET ImageUrl = '/images/shirt1.jpg'
WHERE Id = 1;


ALTER TABLE customers
ALTER COLUMN Email NVARCHAR(200) NOT NULL


ALTER TABLE customers
DROP CONSTRAINT UQ__customer__A9D1053453C1B422;


SELECT 
    name AS ConstraintName
FROM 
    sys.objects 
WHERE 
    type = 'UQ' -- אילוץ ייחודי (Unique)
    AND parent_object_id = OBJECT_ID('customers');

	ALTER TABLE Customers
ADD CONSTRAINT UQ_Customers_Email UNIQUE (Email);

DELETE FROM Customers 
WHERE Id = 2;  

select * from [Customizations]
select * from OrderItem
select * from Orders
select * from[dbo].[customers]
select * from[dbo].[Products]
select * from[dbo].[Sizes]
select * from[dbo].[Type]
select * from[dbo].[Categories]
SELECT TOP 10 * FROM OrderItem;

select * from[dbo].[Products]

UPDATE Products
SET ImageUrl = 'bag7.jpg'
WHERE Id = 45;
-------------------------------------------------------------------------------------------------------------------------------
--------------------------------------------------------------הכנסה חדשה-------------------------------------------------------
INSERT INTO Categories (Name)
VALUES  ('Clothing and fashion'),('Gadgets and gifts'),('for home');


INSERT INTO Sizes (SizeName)
VALUES ('S'), ('M'), ('L'), ('300ml'), ('500ml'),('oneSize');



INSERT INTO Type (Name)
VALUES('Shirts'), ('Hats'), ('Cups'), ('Keychains'), ('Pillows'), ('Bags');


DELETE FROM Products;
DBCC CHECKIDENT ('Products', RESEED, 0);


SELECT * FROM OrderItem
EXEC sp_rename 'OrderItems', 'OrderItem';


INSERT INTO Orders (CustomerId, OrderDate, TotalPrice)
VALUES 
(1, SYSDATETIME(), 200.00),
(1, SYSDATETIME(), 50.00);

insert into OrderItem(OrderId,ProductId,Quantity,PricePerUnit)
values
(21,9,3,14.90),
(21,17,1,49.90)

