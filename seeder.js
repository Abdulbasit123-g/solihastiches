const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./server/models/User');

// Load env vars
dotenv.config();
// Fallback
if (!process.env.MONGODB_URI) {
    dotenv.config({ path: './server/config/config.env' });
}

// Connect to DB
const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/soliha';
console.log(`🔌 Connecting to ${MONGO_URI}...`);

mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

const importData = async () => {
    try {
        // Check for args: node seeder.js -i <email> <password>
        // argv[0] = node, argv[1] = seeder.js, argv[2] = -i
        const email = process.argv[3] || 'admin@solihastitches.com';
        const password = process.argv[4] || 'password123';

        console.log(`🧹 Clearing old admin data for ${email}...`);
        // Remove existing user with that email to avoid duplicate error
        await User.deleteMany({ email: email });

        const adminUser = {
            name: 'Super Admin',
            email: email,
            password: password,
            phone: '2349045308990',
            role: 'admin',
            address: {
                street: 'Headquarters',
                city: 'Lagos',
                state: 'Lagos',
                zip: '100001',
                country: 'Nigeria'
            }
        };

        console.log('👤 Creating new Admin User...');
        await User.create(adminUser);

        console.log('✅ Admin Setup Complete!');
        console.log('------------------------------------------------');
        console.log(`📧 Email:    ${email}`);
        console.log(`🔑 Password: ${password}`);
        console.log('------------------------------------------------');
        console.log('👉 You can now login at admin-login.html');

        process.exit();
    } catch (err) {
        console.error('❌ Error:', err);
        process.exit(1);
    }
};

const deleteData = async () => {
    try {
        await User.deleteMany();
        console.log('💥 All Data Destroyed!');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

if (process.argv[2] === '-i') {
    importData();
} else if (process.argv[2] === '-d') {
    deleteData();
} else {
    console.log('Usage:');
    console.log('  Create Admin: node seeder.js -i "your@email.com" "yourpassword"');
    console.log('  Clear DB:     node seeder.js -d');
    process.exit();
}
