
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
    service: 'gmail', // Use 'gmail' or configure host/port for other providers
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

export const sendPasswordResetEmail = async (email, resetUrl) => {
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Password Reset Request',
        html: `
            <p>You requested a password reset</p>
            <p>Click this link to reset your password:</p>
            <a href="${resetUrl}">${resetUrl}</a>
            <p>If you did not request this, please ignore this email.</p>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Password reset email sent to ${email}`);
    } catch (error) {
        console.log("CRITICAL: Error sending email:", {
            message: error.message,
            stack: error.stack,
            code: error.code,
            command: error.command
        });
        throw new Error("Error sending password reset email");
    }
};

export const sendEmail = async ({ to, subject, html }) => {
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to,
        subject,
        html
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Email sent to ${to}`);
    } catch (error) {
        console.error("Error sending email:", error.message);
        throw new Error(`Failed to send email to ${to}`);
    }
};

export const sendFormConfirmationEmails = async (formData, formType) => {
    const adminEmail = process.env.ADMIN_EMAIL || process.env.EMAIL_USER;
    const userEmail = formData.email;
    const userName = formData.fullname || "User";

    // 1. Send confirmation to sender
    const userMailOptions = {
        to: userEmail,
        subject: `Confirmation: ${formType} Received`,
        html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6;">
                <h2>Hello ${userName},</h2>
                <p>Thank you for reaching out to us. We have received your <strong>${formType}</strong> and our team will review it shortly.</p>
                <p>We will get back to you as soon as possible.</p>
                <p>Best regards,<br>The BTH Team</p>
            </div>
        `
    };

    // 2. Send notification to receiver (admin)
    const adminMailOptions = {
        to: adminEmail,
        subject: `New ${formType} Submission`,
        html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6;">
                <h2>New ${formType} Received</h2>
                <p>A new ${formType} has been submitted with the following details:</p>
                <table border="1" cellpadding="10" style="border-collapse: collapse; width: 100%;">
                    ${Object.entries(formData).map(([key, value]) => `
                        <tr>
                            <td style="background-color: #f4f4f4; font-weight: bold;">${key.replace(/_/g, ' ').toUpperCase()}</td>
                            <td>${value}</td>
                        </tr>
                    `).join('')}
                </table>
                <p>Please log in to the admin panel to review and manage this request.</p>
            </div>
        `
    };

    try {
        await Promise.all([
            sendEmail(userMailOptions),
            sendEmail(adminMailOptions)
        ]);
        console.log(`Confirmation emails sent for ${formType}`);
    } catch (error) {
        console.error("Error sending confirmation emails:", error.message);
        // We don't throw here to avoid failing the form submission if email fails
    }
};

export const sendVerificationEmail = async (email, verificationUrl) => {
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Email Verification',
        html: `
            <p>Welcome to BTH!</p>
            <p>Please click the link below to verify your email address:</p>
            <a href="${verificationUrl}">${verificationUrl}</a>
            <p>If you did not sign up for an account, please ignore this email.</p>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Verification email sent to ${email}`);
    } catch (error) {
        console.error("CRITICAL: Error sending verification email:", error.message);
        throw new Error("Error sending verification email");
    }
};