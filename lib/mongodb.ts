import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/mydb';
const clientPromise = new MongoClient(uri).connect();

export default clientPromise;