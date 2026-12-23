
const Contact = require('../models/contactmodel');
const { Resend } = require('resend');

const resend = new Resend(process.env.RESEND_API_KEY);

async function contactcontroller(req, res){
    try {
        const name = typeof req.body.name === 'string' ? req.body.name.trim() : "";
        const email = typeof req.body.email === 'string' ? req.body.email.trim() : "";
        const subject = typeof req.body.subject === 'string' ? req.body.subject.trim() : "";
        const message = typeof req.body.message === 'string' ? req.body.message.trim() : "";

        if (!name || !email || !subject || !message) {
            return res.status(400).send("All fields are required");
        }

        const emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailpattern.test(email)) {
            return res.status(400).send("Please enter a valid email address");
        }

        if (name.length > 100 || email.length > 254 || subject.length > 150 || message.length > 5000) {
            return res.status(400).send("One or more fields exceed the maximum allowed length");
        }

        const contact = await Contact.create({
            name: name,
            email: email,
            subject: subject,
            message: message
        });

        const { data, error } = await resend.emails.send({
            from: 'Portfolio <onboarding@resend.dev>',
            to: ['workplacesatya@gmail.com'],
            replyTo: contact.email,
            subject: contact.subject,
            text: `New portfolio contact message

Name: ${contact.name}
Email: ${contact.email}
Subject: ${contact.subject}

Message:
${contact.message}

Received at: ${contact.createdAt}`
        });

        if (error) {
            console.log('Email sending failed:', error);
            return res.status(500).send("Message saved, but email notification failed");
        }

        res.send("Your message has been submitted successfully");
    }
    catch(error) {
        console.log(error);
        res.status(500).send('Something went wrong');
    }
}

module.exports = contactcontroller;
