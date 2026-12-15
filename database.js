const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const mongoose = require('mongoose');

const uri = 'mongodb://peterashraf1973_db_user:wXQKCXfgD2RYgRYE@ac-lksvjc8-shard-00-00.xq25njk.mongodb.net:27017,ac-lksvjc8-shard-00-01.xq25njk.mongodb.net:27017,ac-lksvjc8-shard-00-02.xq25njk.mongodb.net:27017/Lab9?tls=true&authSource=admin&retryWrites=true&w=majority';
const databaseConnect = async () => {
  try {
    await mongoose.connect(uri);
    console.log('Database connected successfully');
  } catch (error) {
    console.error('Database connection error:', error);
  }
};

module.exports = databaseConnect;