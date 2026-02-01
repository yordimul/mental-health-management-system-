import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db();

    // Get all staff members (exclude patients if you have them)
    const staff = await db.collection('users')
      .find({ 
        role: { $in: ['doctor', 'nurse', 'receptionist', 'admin'] } 
      })
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json({
      success: true,
      staff: staff.map(member => ({
        _id: member._id,
        firstName: member.firstName,
        lastName: member.lastName,
        email: member.email,
        username: member.username,
        role: member.role,
        phone: member.phone,
        age: member.age,
        isActive: member.isActive,
        createdAt: member.createdAt
      }))
    });

  } catch (error) {
    console.error('Staff fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch staff' },
      { status: 500 }
    );
  }
}