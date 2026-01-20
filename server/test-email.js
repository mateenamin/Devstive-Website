
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

console.log('Testing email with:');
console.log('USER:', process.env.EMAIL_USER);
console.log('PASS:', process.env.EMAIL_PASS ? '********' : 'MISSING');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

async function test() {
    try {
        console.log('Verifying transporter...');
        await transporter.verify();
        console.log('Transporter is ready to take our messages');

        console.log('Sending test email...');
        const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER, // Send to self
            subject: 'Test Email from BTH',
            text: 'If you see this, email configuration is correct!'
        });
        console.log('Message sent: %s', info.messageId);
    } catch (error) {
        console.error('Detailed Error:', error);
    }
}

test();
