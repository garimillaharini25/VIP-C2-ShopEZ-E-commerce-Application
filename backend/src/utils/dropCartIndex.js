const mongoose = require('mongoose');
require('dotenv').config();

const fixIndexes = async () => {
  try {
    const connUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/shopez';
    await mongoose.connect(connUri);
    console.log('Connected to MongoDB.');

    const db = mongoose.connection.db;
    const collections = await db.listCollections({ name: 'carts' }).toArray();
    
    if (collections.length > 0) {
      console.log('Fetching indexes for carts collection...');
      const indexes = await db.collection('carts').indexes();
      console.log('Current indexes:', indexes);

      for (const idx of indexes) {
        if (idx.name !== '_id_') {
          console.log(`Dropping index: ${idx.name}`);
          await db.collection('carts').dropIndex(idx.name);
        }
      }
      console.log('All non-default indexes dropped on carts successfully.');
    } else {
      console.log('No carts collection found.');
    }

    await mongoose.disconnect();
    console.log('Disconnected.');
  } catch (err) {
    console.error('Error during index drop:', err);
    process.exit(1);
  }
};

fixIndexes();
