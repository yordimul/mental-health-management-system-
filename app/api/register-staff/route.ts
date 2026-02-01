import { NextResponse } from 'next/server';
import { hash } from 'bcryptjs';
import clientPromise from '@/lib/mongodb';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, username, password, phone, age, role } = body;

    // Validation
    if (!firstName || !lastName || !email || !username || !password || !phone || !age || !role) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db();

    // Check if user exists
    const existingUser = await db.collection('users').findOne({
      $or: [{ email }, { username }]
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email or username already exists' },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await hash(password, 12);

    // Create staff member
    const staff = {
      firstName,
      lastName,
      email,
      username,
      password: hashedPassword,
      phone,
      age: parseInt(age),
      role,
      createdAt: new Date(),
      isActive: true,
      firstLogin: true
    };

    const result = await db.collection('users').insertOne(staff);

    return NextResponse.json({
      success: true,
      message: 'Staff registered successfully',
      user: {
        id: result.insertedId,
        firstName,
        lastName,
        email,
        username,
        role,
        phone,
        age
      }
    });

  } catch (error) {
    console.error('Staff registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}