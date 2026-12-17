# Store API

Node, Express and mysql2/promise on top of the Products, Suppliers and Sales tables.

## How to run

1. `npm install`
2. copy `.env.example` to `.env` and write your MySQL password in `DB_PASSWORD`
3. `npm start`

The first start creates the database (`store_db` by default) and the three tables if they are not there yet.

Then call `POST /seed` once to fill the data from question 6.

## Endpoints

| Method | Path | What it does |
| --- | --- | --- |
| POST | `/products` | create a product |
| GET | `/products` | all products |
| GET | `/products/:id` | one product |
| PUT | `/products/:id` | update a product |
| DELETE | `/products/:id` | delete a product |
| PATCH | `/products/bread/price` | set the price of Bread to 25.00 |
| DELETE | `/products/eggs` | delete the product Eggs |
| POST | `/suppliers` | create a supplier |
| GET | `/suppliers` | all suppliers |
| PUT | `/suppliers/:id` | update a supplier |
| DELETE | `/suppliers/:id` | delete a supplier |
| POST | `/sales` | record a sale |
| GET | `/sales` | all sales |
| GET | `/sales/product/:productId` | sales of one product |
| POST | `/schema/products/category` | add the Category column |
| DELETE | `/schema/products/category` | drop the Category column |
| PUT | `/schema/suppliers/contact-number` | ContactNumber becomes VARCHAR(15) |
| PUT | `/schema/products/product-name-not-null` | ProductName becomes NOT NULL |
| POST | `/seed` | FreshFoods, Milk, Bread, Eggs and one sale of Milk |
| GET | `/reports/total-quantity-sold` | quantity sold per product |
| GET | `/reports/highest-stock` | product with the biggest stock |
| GET | `/reports/suppliers-starting-with-f` | suppliers whose name starts with F |
| GET | `/reports/never-sold` | products that have no sales |
| GET | `/reports/sales-details` | sales joined with the product name |
| POST | `/admin/store-manager` | create the store_manager user and its grants |

The admin endpoint needs the header `x-admin-key` with the value of `ADMIN_KEY` from `.env`. The same statements are in `sql/store_manager.sql` if you prefer to run them from the MySQL shell.

## Files

- `server.js` starts express and connects everything
- `db/pool.js` creates the database and the connection pool
- `db/schema.js` creates the three tables
- `routes/` one file per group of endpoints
- `sql/store_manager.sql` the user and the grants of questions 14, 15 and 16
