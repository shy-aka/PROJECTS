const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    const existing = await User.findOne({ email: 'douglasshyaka@gmail.com' });
    if (existing) {
      console.log('User already exists');
      process.exit(0);
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);
    const user = new User({
      email: 'douglasshyaka@gmail.com',
      password: hashedPassword
    });
    await user.save();
    console.log('Default user created: douglasshyaka@gmail.com / admin123');
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
