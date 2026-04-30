import { createUser } from '../../../../lib/db';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Name, email, and password are required' },
        { status: 400 }
      );
    }

    const user = createUser(email, name, password); 
    
    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    if (error.message === 'Email already exists') {
      return NextResponse.json({ error: error.message }, { status: 409 });
    }
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: 'Failed to create account' },
      { status: 500 }
    );
  }
}
