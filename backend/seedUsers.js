const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const users = [
  { name: 'Rahul' },
  { name: 'Kamal' },
  { name: 'Sanak' },
  { name: 'Bindas' },
  { name: 'Cool Roy' },
  { name: 'Mrs. Rajput' },
  { name: 'Pritesh' },
  { name: 'Mystery billionaire' },
  { name: 'Devil' },
  { name: 'Another User' }
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  const count = await User.countDocuments();
  if (count === 0) {
    await User.insertMany(users);
    console.log('Seeded 10 users!');
  } else {
    console.log('Users already exist, skipping seed.');
  }
  mongoose.disconnect();
}

seed(); 