// Script to create an admin user
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'database.db');
const db = new sqlite3.Database(DB_PATH);

async function createAdminUser() {
    const email = 'admin@febrico.com';
    const password = 'admin123'; // Change this!
    const name = 'Admin User';

    try {
        // Hash password
        const passwordHash = await bcrypt.hash(password, 10);

        // Insert admin user
        db.run(
            'INSERT INTO users (email, password_hash, name, is_admin) VALUES (?, ?, ?, 1)',
            [email, passwordHash, name],
            function (err) {
                if (err) {
                    if (err.message.includes('UNIQUE')) {
                        console.log('❌ Admin user already exists!');
                    } else {
                        console.error('❌ Error creating admin user:', err);
                    }
                } else {
                    console.log('✅ Admin user created successfully!');
                    console.log('📧 Email:', email);
                    console.log('🔑 Password:', password);
                    console.log('\n⚠️  IMPORTANT: Change the password after first login!');
                    console.log('🌐 Access admin panel at: http://localhost:3000/admin.html');
                }
                db.close();
            }
        );
    } catch (error) {
        console.error('Error:', error);
        db.close();
    }
}

console.log('🔧 Creating admin user for Febrico Fragrance...\n');
setTimeout(() => {
    createAdminUser();
}, 1000); // Wait for database connection
