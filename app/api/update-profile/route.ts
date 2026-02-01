import { NextResponse } from 'next/server';
import { hash } from 'bcryptjs';
import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function POST(request: Request) {
  try {
    const { userId, firstName, lastName, email, username, phone, newPassword } = await request.json();

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();

    // Check if username or email already exists (excluding current user)
    const existingUser = await db.collection('users').findOne({
      $and: [
        { _id: { $ne: new ObjectId(userId) } },
        { $or: [{ email }, { username }] }
      ]
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'Username or email already exists' },
        { status: 409 }
      );
    }

    // Prepare update data
    const updateData: any = {
      firstName,
      lastName,
      email,
      username,
      phone,
      firstLogin: false
    };

    // If new password provided, hash it
    if (newPassword) {
      updateData.password = await hash(newPassword, 12);
    }

    // Update user in database
    await db.collection('users').updateOne(
      { _id: new ObjectId(userId) },
      { $set: updateData }
    );

    return NextResponse.json({
      success: true,
      message: 'Profile updated successfully'
    });

  } catch (error) {
    console.error('Profile update error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}