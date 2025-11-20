import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Initialize Resend with your API key (if available)
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      phone,
      company,
      projectType,
      budgetRange,
      timeline,
      description,
    } = body;

    // Basic validation for required fields
    if (!name || !email || !phone || !projectType || !timeline || !description) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Try to send email using Resend (if configured)
    // If Resend is not configured, we still return success so payment flow continues
    if (resend) {
      try {
        const data = await resend.emails.send({
          from: 'NotTech Website <website@nottechltd.com>',
          to: ['asquarep@yahoo.com'],
          replyTo: email,
          subject: `New Consultation Request from ${name}`,
          html: `
            <h2>New Consultation Request</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Company / Organization:</strong> ${company || 'Not provided'}</p>
            <p><strong>Project Type:</strong> ${projectType}</p>
            <p><strong>Budget Range:</strong> ${budgetRange || 'Not provided'}</p>
            <p><strong>Timeline:</strong> ${timeline}</p>
            <p><strong>Description:</strong></p>
            <p>${description.replace(/\n/g, '<br>')}</p>
          `,
        });
        console.log('Consultation email sent successfully:', data);
      } catch (emailError) {
        // Log error but don't fail the request - payment flow should continue
        console.error('Error sending consultation email (payment will still proceed):', emailError);
      }
    } else {
      // Resend not configured - log for now, payment flow continues
      console.log('Resend API key not configured. Consultation data:', {
        name,
        email,
        phone,
        company,
        projectType,
        budgetRange,
        timeline,
        description,
      });
    }

    // Always return success so payment flow continues regardless of email status
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error processing consultation:', error);
    // Still return success to not block payment flow
    return NextResponse.json({ success: true });
  }
}
