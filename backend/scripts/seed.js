require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

const { connectDatabase, closeDatabase } = require('../config/database');

async function seed() {
  await connectDatabase();
  const { getDatabase } = require('../config/database');
  const database = getDatabase();

  await Promise.all([
    database.collection('contact_messages').createIndex({ created_at: -1 }),
    database.collection('gallery').createIndex({ created_at: -1 }),
    database.collection('services').createIndex({ created_at: -1 }),
    database.collection('announcements').createIndex({ date: -1, created_at: -1 })
  ]);

  console.log('Public website database indexes created in MongoDB.');
}

seed()
  .catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(closeDatabase);
