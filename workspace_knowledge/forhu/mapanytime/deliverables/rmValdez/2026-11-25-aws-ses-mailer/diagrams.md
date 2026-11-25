# Diagrams & Stakeholder Guide: AWS SES SDK Mailer

**Developer:** `rmValdez`  
**Date:** 2026-11-25  
**Feature:** AWS SES Direct SDK Transporter (`feat/aws-ses-mailer`)  
**Issue:** [FORHU/mapanytime-api#199](https://github.com/FORHU/mapanytime-api/issues/199)  

---

## 1. Architecture Flow

```mermaid
flowchart TD
    App[MapAnytime API / Worker Services] --> Mailer[src/utils/mailer.ts]
    
    Mailer --> DriverCheck{MAIL_DRIVER == 'ses'?}
    
    DriverCheck -- "Yes (Production/Staging)" --> SESClient[AWS SES v2 Client]
    SESClient --> IAM[AWS EC2 / ECS IAM Role Chain]
    IAM --> AWSSES[AWS Simple Email Service API]
    AWSSES --> UserInbox[(Recipient Inbox)]
    
    DriverCheck -- "No (Local Development / Fallback)" --> SMTPPool[Nodemailer SMTP Pool]
    SMTPPool --> Ethereal[Ethereal / Dev SMTP Server]
    Ethereal --> PreviewURL[Web Preview Link in Logs]
```

---

## 2. Email Dispatch Sequence

```mermaid
sequenceDiagram
    autonumber
    actor Caller as Service (Auth / Order / Payout)
    participant Mailer as src/utils/mailer.ts
    participant Transporter as Nodemailer SESTransport
    participant SES as AWS SES v2 API
    
    Caller->>Mailer: sendEmail({ to, subject, html, text })
    Mailer->>Mailer: Compile template & construct MIME payload
    Mailer->>Transporter: sendMail(options)
    Transporter->>SES: SendEmailCommand(Content.Raw, Destination, From)
    SES-->>Transporter: MessageId: 0100018...
    Transporter-->>Mailer: SentMessageInfo (messageId)
    Mailer-->>Caller: Delivery Success Confirmation
```

---

## 3. Plain-Language Stakeholder Summary

### What is this change?
We are modernizing how the MapAnytime backend sends transactional emails (like login verification codes, order receipts, and delivery updates). Instead of requiring a username and password to log in to an external mail server every time, the backend now talks directly to Amazon Web Services' Simple Email Service (AWS SES) using secure cloud permissions.

### Why does it matter?
1. **Zero Password Maintenance:** Eliminates static email passwords that can be stolen, leaked, or expire without warning.
2. **Higher Reliability & Speed:** Direct cloud API calls are significantly faster and more reliable than traditional SMTP network connections.
3. **Local Safety:** Developers on their local laptops automatically continue using safe preview inboxes (Ethereal) so test emails are never sent to real customers by mistake.
