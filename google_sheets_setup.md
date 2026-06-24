# Google Sheets & Email Contact Form Setup Guide

Follow these steps to connect your portfolio contact form to a Google Sheet database and send automated emails (a welcome email to the lead, and a notification email to you).

---

## Step 1: Create your Google Sheet
1. Open [Google Sheets](https://sheets.google.com) and create a **New Blank Spreadsheet**.
2. Name the sheet (e.g. `Portfolio Leads`). That's it! You don't need to type any headers—the script will automatically create them for you on the very first submission!

---

## Step 2: Create the Apps Script
1. In your Google Sheet, click on the top menu: **Extensions > Apps Script**.
2. Delete any code in the editor (`Code.gs`) and paste the code below:

```javascript
// Google Apps Script to handle Form submissions, save to Sheets, and send Emails
function doPost(e) {
  try {
    // Add CORS headers and process URL-encoded data
    var params = e.parameter;
    
    var name = params.name || "N/A";
    var email = params.email || "N/A";
    var mobile = params.mobile || "N/A";
    var subject = params.subject || "N/A";
    var message = params.message || "N/A";
    var date = new Date();
    
    // Extract first name for a warmer welcome email
    var firstName = name.trim().split(" ")[0];
    
    // 1. Log data to Google Sheet
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Auto-create headers on the very first submission if the sheet is blank
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Date", "Name", "Email", "Mobile", "Subject", "Message"]);
      sheet.getRange(1, 1, 1, 6).setFontWeight("bold");
    }
    
    sheet.appendRow([date, name, email, mobile, subject, message]);
    
    // 2. Email alert to Sree (YOU)
    // Automatically retrieves the email address of the account hosting this web app (no manual editing needed!)
    var myEmail = Session.getEffectiveUser().getEmail(); 
    
    var adminSubject = "🚨 New Portfolio Lead: " + name;
    var adminBody = "You received a new message on your portfolio:\n\n" +
                    "Name: " + name + "\n" +
                    "Email: " + email + "\n" +
                    "Mobile: " + mobile + "\n" +
                    "Subject: " + subject + "\n\n" +
                    "Message:\n" + message + "\n\n" +
                    "Reply directly to this email to get in touch with them.";
                    
    MailApp.sendEmail({
      to: myEmail,
      subject: adminSubject,
      body: adminBody,
      replyTo: email
    });
    
    // 3. Automated Welcome Email to the user with call-back next steps
    var userSubject = "Thanks for reaching out, " + firstName + "! [Call-Back Scheduled]";
    
    var userHtmlBody = 
      "<div style='font-family: sans-serif; padding: 24px; border: 4px solid #000; background-color: #FFFDF5; max-width: 600px; color: #000;'>" +
        "<h2 style='font-weight: 900; text-transform: uppercase; border-bottom: 4px solid #000; padding-bottom: 12px; margin-top: 0;'>Hello " + firstName + "!</h2>" +
        "<p style='font-size: 15px; line-height: 1.6;'>Thank you for getting in touch. I have successfully received your inquiry regarding <strong>\"" + subject + "\"</strong>.</p>" +
        
        "<div style='background-color: #C4B5FD; border: 3px solid #000; padding: 16px; margin: 20px 0;'>" +
          "<span style='font-weight: 900; text-transform: uppercase; font-size: 12px; display: block; margin-bottom: 6px;'>📞 Call-Back Instructions</span>" +
          "<p style='margin: 0; font-size: 14px; font-weight: bold;'>" +
            "I will contact you on your mobile number <strong>" + mobile + "</strong> to schedule our quick discovery call." +
          "</p>" +
        "</div>" +
        
        "<p style='font-size: 15px; line-height: 1.6;'><strong>Next steps in the meantime:</strong></p>" +
        "<ol style='font-size: 14px; line-height: 1.6; padding-left: 20px;'>" +
          "<li>I will review your message details: <em>\"" + message + "\"</em>.</li>" +
          "<li>If you have any initial designs, wireframes, or scope document links, feel free to reply directly to this email with them attached.</li>" +
        "</ol>" +
        
        "<p style='font-size: 15px; line-height: 1.6; margin-bottom: 0;'>Speak to you soon!</p>" +
        "<br/>" +
        "<p style='font-size: 14px; margin: 0;'>Best regards,</p>" +
        "<p style='font-size: 16px; font-weight: 900; margin: 4px 0 0 0;'>Buduru Sree Mohanesh</p>" +
        "<p style='font-size: 12px; text-transform: uppercase; font-weight: bold; color: #666; margin: 2px 0 0 0;'>AI & ML Student | Cross-Platform Developer</p>" +
      "</div>";
      
    MailApp.sendEmail({
      to: email,
      subject: userSubject,
      htmlBody: userHtmlBody,
      replyTo: myEmail
    });
    
    return ContentService.createTextOutput("Success").setMimeType(ContentService.MimeType.TEXT);
    
  } catch(error) {
    return ContentService.createTextOutput("Error: " + error.toString()).setMimeType(ContentService.MimeType.TEXT);
  }
}
```

---

## Step 3: Deploy as Web App
1. Click the **Save Project** icon (floppy disk) at the top of the Google Apps Script page.
3. Click the blue **Deploy** button at the top-right and select **New deployment**.
4. Click the gear icon next to "Select type" and select **Web app**.
5. Configure the settings exactly:
   - **Description**: `Portfolio Contact Form API`
   - **Execute as**: `Me (your-gmail-account@gmail.com)`
   - **Who has access**: `Anyone` (Crucial! Do not set to "Only myself" or the contact form will error out).
6. Click **Deploy**.
7. Google will ask you to authorize access. Click **Authorize access**, choose your Google account, click **Advanced**, click **Go to Untitled project (unsafe)**, and click **Allow**.
8. Copy the **Web App URL** provided under "URL". It looks like:
   `https://script.google.com/macros/s/AKfycb.../exec`

---

## Step 4: Configure in your Portfolio
1. Open `src/sections/Contact.tsx`.
2. Locate the line:
   ```typescript
   const scriptUrl = 'YOUR_GOOGLE_SCRIPT_URL_HERE';
   ```
3. Replace `'YOUR_GOOGLE_SCRIPT_URL_HERE'` with your copied **Web App URL**.
4. Save the file and test a submission in the browser!
