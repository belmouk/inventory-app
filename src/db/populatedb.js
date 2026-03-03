import { Client } from 'pg';

const main = async () => {
  const client = new Client({ connectionString: process.argv[2] });
  try {
    console.log('starting database setup...');

    await client.connect();
    await client.query('BEGIN');
    await client.query(`
    CREATE TABLE categories (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(255) NOT NULL UNIQUE
    );`);
    await client.query(`
    CREATE TABLE brands (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(255) NOT NULL UNIQUE
    );`);
    await client.query(`
    CREATE TABLE products (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR (255) NOT NULL,
    quantity_in_stock INTEGER DEFAULT 0 CHECK(quantity_in_stock >= 0),
    brand_id INTEGER REFERENCES brands(id),
    category_id INTEGER REFERENCES categories(id),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE (name, brand_id, category_id)
    );`);

    console.log('seeding brands...');
    await client.query(`
        INSERT INTO brands (name) VALUES ('Nike'), ('Zara'), ('Lenovo'); 
    `);

    console.log('seeding categories...');
    await client.query(`
        INSERT INTO categories (name) VALUES ('Shoes'), ('Clothes'), ('Computers');
    `);

    console.log('seeding products...');
    const brandsResult = await client.query('SELECT * FROM brands;');
    const categoriesResult = await client.query('SELECT * FROM categories;');
    const [brands, categories] = [brandsResult.rows, categoriesResult.rows];
    await client.query(`
        INSERT INTO products (name, quantity_in_stock, brand_id, category_id) 
        VALUES ('Hoodie', 10, ${brands.find((brand) => brand.name === 'Zara').id}, ${categories.find((category) => category.name === 'Clothes').id}), 
        ('Mercurial', 50, ${brands.find((brand) => brand.name === 'Nike').id}, ${categories.find((category) => category.name === 'Shoes').id}),
        ('ThinkPad', 5, ${brands.find((brand) => brand.name === 'Lenovo').id}, ${categories.find((category) => category.name === 'Computers').id});
    `);

    await client.query('COMMIT');

    console.log('database setup up and seeded successfully.');
  } catch (error) {
    await client.query('ROLLBACK');
    console.log(`Error setting up the database: ${error.message}`);
  } finally {
    await client.end();
  }
};

main();
