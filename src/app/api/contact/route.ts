import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, businessName, phone, message, email } = body;

        // Validation
        if (!name || !email || !message) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // TODO: Integrate with email service (e.g., Resend, SendGrid, Nodemailer)
        // For now, we'll log it to the server console.
        console.log('Contact Form Submission:', {
            name,
            businessName,
            phone,
            email,
            message,
            timestamp: new Date().toISOString(),
        });

        // Simulating a delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        return NextResponse.json({ success: true, message: 'Message sent successfully' });
    } catch (error) {
        console.error('Contact API Error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
