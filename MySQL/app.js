import mysql from 'mysql2/promise'

const db = await mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"mysql_db"
})

console.log("Database connected successfully")

await  db.execute("Create database if not exists mysql_db")

// console.log( await db.execute("show databases"))

await db.execute(`CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE
);`)

// await db.execute(`
//     insert into users (username, email) values('Ikrash Farooqi','ikrashfarooqi@example.com')`)

 await db.execute(`
    insert into users (username, email) values(?,?)`,['Farooqi','farooqi@example.com'])

const rows = await db.execute("select * from users")

console.log(rows[0])