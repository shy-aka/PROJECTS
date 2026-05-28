const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Package = require('./models/Package');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected for seeding');

  const existingUser = await User.findOne({ email: 'douglasshyaka@gmail.com' });
  if (!existingUser) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await User.create({ email: 'douglasshyaka@gmail.com', password: hashedPassword });
    console.log('Default user created: douglasshyaka@gmail.com / admin123');
  }

  const existingPackages = await Package.countDocuments();
  if (existingPackages === 0) {
    await Package.insertMany([
      { PackageNumber: 'PKG001', PackageName: 'Basic wash', PackageDescription: 'Exterior hand wash', PackagePrice: 5000 },
      { PackageNumber: 'PKG002', PackageName: 'Classic wash', PackageDescription: 'Interior hand wash', PackagePrice: 10000 },
      { PackageNumber: 'PKG003', PackageName: 'Premium wash', PackageDescription: 'Exterior and Interior hand wash', PackagePrice: 20000 }
    ]);
    console.log('Default packages created');
  }

  await mongoose.disconnect();
  console.log('Seed completed');
}

seed().catch(err => {
  console.error('Seed error:', err);
  process.exit(1);
});
