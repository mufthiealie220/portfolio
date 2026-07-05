// app/api/send-email/route.ts
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Validasi input
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: 'All fields are required' },
        { status: 400 }
      );
    }

    // Konfigurasi transporter SMTP
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
      // Tambahkan ini untuk debugging
      debug: process.env.NODE_ENV === 'development',
    });

    // Verifikasi koneksi
    await transporter.verify();

    // Email options
    const mailOptions = {
      from: `"${name}" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      to: process.env.RECEIVER_EMAIL || 'mufthiealie01@gmail.com',
      replyTo: email,
      subject: `New Contact Message from ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px; }
              .header { background: #f8f9fa; padding: 20px; border-radius: 8px 8px 0 0; border-bottom: 3px solid #4CAF50; }
              .header h2 { margin: 0; color: #2c3e50; }
              .content { padding: 20px; }
              .field { margin-bottom: 15px; }
              .field-label { font-weight: bold; color: #2c3e50; }
              .field-value { margin-top: 5px; padding: 10px; background: #f8f9fa; border-radius: 4px; }
              .message-content { white-space: pre-wrap; }
              .footer { margin-top: 20px; padding: 15px; background: #f8f9fa; border-radius: 4px; font-size: 12px; color: #666; text-align: center; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h2>📧 New Contact Message</h2>
              </div>
              <div class="content">
                <div class="field">
                  <div class="field-label">👤 Name</div>
                  <div class="field-value">${name}</div>
                </div>
                <div class="field">
                  <div class="field-label">📧 Email</div>
                  <div class="field-value"><a href="mailto:${email}">${email}</a></div>
                </div>
                <div class="field">
                  <div class="field-label">💬 Message</div>
                  <div class="field-value message-content">${message}</div>
                </div>
              </div>
              <div class="footer">
                This message was sent from your portfolio website contact form.
                <br>
                Sent at: ${new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })}
              </div>
            </div>
          </body>
        </html>
      `,
      text: `
        New Contact Message
        
        Name: ${name}
        Email: ${email}
        
        Message:
        ${message}
        
        ---
        This message was sent from your portfolio website contact form.
        Sent at: ${new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })}
      `,
    };

    // Kirim email
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.messageId);

    return NextResponse.json({
      success: true,
      message: 'Email sent successfully',
      messageId: info.messageId,
    }, { status: 200 });

  } catch (error) {
    console.error('Error sending email:', error);
    
    // Error handling yang lebih detail
    let errorMessage = 'Failed to send email';
    if (error instanceof Error) {
      errorMessage = error.message;
    }

    return NextResponse.json({
      success: false,
      message: errorMessage,
    }, { status: 500 });
  }
}