import { NextRequest, NextResponse } from 'next/server';

// Mock user database - Replace with your actual database
const users = [
  {
    id: 1,
    username: 'admin',
    password: 'admin123',
    role: 'admin',
    name: 'System Administrator',
    firstLogin: false
  },
  {
    id: 2,
    username: 'doctor1',
    password: 'password123',
    role: 'doctor',
    name: 'Dr. Michael Chen',
    firstLogin: false
  },
  {
    id: 3,
    username: 'nurse1',
    password: 'password123',
    role: 'nurse',
    name: 'Nurse Sarah Johnson',
    firstLogin: false
  },
  {
    id: 4,
    username: 'reception1',
    password: 'password123',
    role: 'receptionist',
    name: 'Emily Davis',
    firstLogin: false
  }
];

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    // Validate input
    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username and password are required' },
        { status: 400 }
      );
    }

    // Find user
    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid username or password' },
        { status: 401 }
      );
    }

    // Create user response (remove password from response)
    const { password: _, ...userWithoutPassword } = user;

    // Generate a simple token (in production, use JWT)
    const token = Buffer.from(JSON.stringify({ userId: user.id, role: user.role })).toString('base64');

    return NextResponse.json({
      success: true,
      user: userWithoutPassword,
      token: token
    });

  } catch (error) {
    console.error('Login API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}