import { NextResponse } from 'next/server';
import { hash } from 'bcryptjs';
import clientPromise from '@/lib/mongodb';

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db();

    console.log('Creating admin user...');

    // Create admin user data
    const adminUser = {
      firstName: 'System',
      lastName: 'Admin',
      email: 'admin@hospital.com',
      username: 'admin',
      password: await hash('admin123', 12),
      phone: '555-0001',
      age: 35,
      role: 'admin',
      isActive: true,
      firstLogin: true,
      createdAt: new Date()
    };

    // Insert the admin user
    const result = await db.collection('users').insertOne(adminUser);

    console.log('Admin user created with ID:', result.insertedId);

    return NextResponse.json({
      success: true,
      message: 'Admin user created successfully!',
      credentials: {
        username: 'admin',
        password: 'admin123',
        role: 'admin'
      },
      userId: result.insertedId
    });

  } catch (error: any) {
    console.error('Admin creation error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to create admin: ' + error.message
    }, { status: 500 });
  }
}