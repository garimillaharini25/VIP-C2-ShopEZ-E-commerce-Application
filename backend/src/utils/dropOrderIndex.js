const mongoose = require('mongoose');
require('dotenv').config();

const fixOrderIndexes = async () => {
  try {
    const connUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/shopez';
    await mongoose.connect(connUri);
    console.log('Connected to MongoDB.');

    const db = mongoose.connection.db;
    const collections = await db.listCollections({ name: 'orders' }).toArray();
    
    if (collections.length > 0) {
      console.log('Fetching indexes for orders collection...');
      const indexes = await db.collection('orders').indexes();
      console.log('Current indexes:', indexes);

      for (const idx of indexes) {
        if (idx.name !== '_id_') {
          console.log(`Dropping index: ${idx.name}`);
          await db.collection('orders').dropIndex(idx.name);
        }
      }
      console.log('All non-default indexes dropped on orders successfully.');
    } else {
      console.log('No orders collection found.');
    }

    await mongoose.disconnect();
    console.log('Disconnected.');
  } catch (err) {
    console.error('Error during index drop:', err);
    process.exit(1);
  }
};

fixOrderIndexes();
