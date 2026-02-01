import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db();
    
    // Test connection by listing collections
    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(col => col.name);
    
    return NextResponse.json({
      success: true,
      database: db.databaseName,
      collections: collectionNames,
      message: 'MongoDB is connected!'
    });
    
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'MongoDB connection failed: ' + error
    }, { status: 500 });
  }
}