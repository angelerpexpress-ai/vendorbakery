import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, message } = await request.json();

    // Validasi input
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Nama, email, dan pesan harus diisi' },
        { status: 400 }
      );
    }

    // Konfigurasi transporter email
    const transporter = nodemailer.createTransporter({
      service: 'gmail',
      auth: {
        user: 'angel.erpexpress@gmail.com',
        pass: 'zzjn tymg qlfa hjmz'
      }
    });

    // Email yang akan dikirim
    const mailOptions = {
      from: 'angel.erpexpress@gmail.com',
      to: 'angel.erpexpress@gmail.com',
      subject: `Pesan Baru dari ${name} - Kopabe`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #ed7519;">Pesan Baru dari Website Kopabe</h2>
          <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #333; margin-top: 0;">Informasi Pengirim:</h3>
            <p><strong>Nama:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Telepon:</strong> ${phone || 'Tidak diisi'}</p>
          </div>
          <div style="background-color: #fff; padding: 20px; border-left: 4px solid #ed7519; margin: 20px 0;">
            <h3 style="color: #333; margin-top: 0;">Pesan:</h3>
            <p style="line-height: 1.6;">${message.replace(/\n/g, '<br>')}</p>
          </div>
          <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
            <p style="color: #666; font-size: 14px;">
              Pesan ini dikirim dari website Kopabe<br>
              Timestamp: ${new Date().toLocaleString('id-ID')}
            </p>
          </div>
        </div>
      `
    };

    // Kirim email
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: 'Pesan berhasil dikirim' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat mengirim pesan' },
      { status: 500 }
    );
  }
}
