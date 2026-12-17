async function createTables(pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS Suppliers (
      SupplierID INT AUTO_INCREMENT PRIMARY KEY,
      SupplierName VARCHAR(100) NOT NULL,
      ContactNumber VARCHAR(20)
    )
  `);

  // ProductName stays nullable here, the NOT NULL constraint is added from /schema
  await pool.query(`
    CREATE TABLE IF NOT EXISTS Products (
      ProductID INT AUTO_INCREMENT PRIMARY KEY,
      ProductName VARCHAR(100),
      Price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
      StockQuantity INT NOT NULL DEFAULT 0,
      SupplierID INT,
      CONSTRAINT fk_products_supplier FOREIGN KEY (SupplierID)
        REFERENCES Suppliers(SupplierID) ON DELETE SET NULL
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS Sales (
      SaleID INT AUTO_INCREMENT PRIMARY KEY,
      ProductID INT NOT NULL,
      QuantitySold INT NOT NULL,
      SaleDate DATE NOT NULL,
      CONSTRAINT fk_sales_product FOREIGN KEY (ProductID)
        REFERENCES Products(ProductID) ON DELETE CASCADE
    )
  `);
}

module.exports = { createTables };
