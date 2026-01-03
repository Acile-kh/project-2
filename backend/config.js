import mysql from 'mysql2';

// Create MySQL connection pool
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',  
  database: 'tasty',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Get promise-based connection
const db = pool.promise();

// Test connection
pool.getConnection((err, connection) => {
  if (err) {
    console.error(' Database failed:', err.message);
  } else {
    console.log(' Database connected ');
    connection.release();
  }
});

export default db;
