const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static('public'));

const verificationCodes = {};

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'YOUR_EMAIL@gmail.com',
        pass: 'YOUR_APP_PASSWORD'
    }
});

app.post('/api/send-code', async (req, res) => {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'يرجى إدخال البريد الإلكتروني' });

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    verificationCodes[email] = code;

    const mailOptions = {
        from: '"فوكس زون - Focus Zone" <YOUR_EMAIL@gmail.com>',
        to: email,
        subject: 'رمز التحقق الخاص بك - فوكس زون',
        html: <h2 style="color: #2e8b57;">رمز التحقق الخاص بك هو: ${code}</h2>
    };

    try {
        await transporter.sendMail(mailOptions);
        res.json({ success: true, message: 'تم إرسال كود التحقق بنجاح!' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'حدث خطأ أثناء إرسال البريد' });
    }
});

app.post('/api/verify-code', (req, res) => {
    const { email, code } = req.body;
    if (verificationCodes[email] && verificationCodes[email] === code) {
        delete verificationCodes[email];
        res.json({ success: true, message: 'تم التحقق بنجاح!' });
    } else {
        res.status(400).json({ success: false, message: 'رمز التحقق غير صحيح!' });
    }
});

app.listen(3000, () => {
    console.log('السيرفر يعمل الآن على: http://localhost:3000');
});