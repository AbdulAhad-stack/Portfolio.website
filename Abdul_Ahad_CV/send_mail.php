<?php
/* ============================================================
   send_mail.php — Abdul Ahad Portfolio Contact Form Backend
   INSTRUCTIONS:
   1. Place this file in the SAME folder as index.html
   2. Upload both to PHP hosting (cPanel, Hostinger, etc.)
   3. That's it — your email is already set below
============================================================ */

/* ---------- Your email — messages arrive here ---------- */
define('MY_EMAIL', 'ab60789170@gmail.com');
define('MY_NAME',  'Abdul Ahad');
define('SITE',     'Abdul Ahad Portfolio');

/* ---------- Headers ---------- */
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');

/* ---------- Only allow POST requests ---------- */
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}

/* ---------- Helper: sanitize input ---------- */
function clean($val) {
    return htmlspecialchars(strip_tags(trim($val)), ENT_QUOTES, 'UTF-8');
}

/* ---------- Read inputs ---------- */
$sender_name  = clean(isset($_POST['sender_name'])  ? $_POST['sender_name']  : '');
$sender_email = clean(isset($_POST['sender_email']) ? $_POST['sender_email'] : '');
$sender_phone = clean(isset($_POST['sender_phone']) ? $_POST['sender_phone'] : '');
$subject      = clean(isset($_POST['subject'])      ? $_POST['subject']      : '');
$message      = clean(isset($_POST['message'])      ? $_POST['message']      : '');

/* ---------- Validation ---------- */
$errors = array();

if (empty($sender_name))                                      $errors[] = 'Name is required.';
if (empty($sender_email))                                     $errors[] = 'Email is required.';
if (!empty($sender_email) && !filter_var($sender_email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Invalid email address.';
if (empty($subject))                                          $errors[] = 'Subject is required.';
if (empty($message))                                          $errors[] = 'Message is required.';
if (!empty($message) && strlen($message) < 5)                 $errors[] = 'Message is too short.';

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => implode(' ', $errors)]);
    exit;
}

/* ---------- Build plain-text email body ---------- */
$text_body =
    "New message from your portfolio website.\n\n" .
    "--------------------------------------------\n" .
    "From    : " . $sender_name . "\n" .
    "Email   : " . $sender_email . "\n" .
    "Phone   : " . ($sender_phone ? $sender_phone : 'Not provided') . "\n" .
    "Subject : " . $subject . "\n" .
    "--------------------------------------------\n\n" .
    "Message:\n" . $message . "\n\n" .
    "--------------------------------------------\n" .
    "Sent via : " . SITE . "\n" .
    "Date     : " . date('Y-m-d H:i:s') . "\n";

/* ---------- Build HTML email body ---------- */
$phone_display = $sender_phone ? $sender_phone : '<span style="color:#9CA3AF;">Not provided</span>';

$html_body = '<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>New Contact Message</title></head>
<body style="margin:0;padding:0;background:#f4f4f0;font-family:Segoe UI,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f0;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:4px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">

        <!-- Header -->
        <tr>
          <td style="background:#0D1117;padding:36px 44px 32px;">
            <p style="margin:0;font-size:11px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:#1D9E75;">Portfolio Contact</p>
            <h1 style="margin:8px 0 0;font-size:26px;font-weight:400;color:#fff;font-family:Georgia,serif;">New Message Received</h1>
            <p style="margin:6px 0 0;font-size:12px;color:rgba(255,255,255,0.4);">' . date('l, d F Y \a\t H:i') . '</p>
          </td>
        </tr>

        <!-- Sender info -->
        <tr>
          <td style="padding:28px 44px 0;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td width="50%" style="padding-right:10px;vertical-align:top;">
                  <p style="margin:0 0 4px;font-size:10px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:#9CA3AF;">From</p>
                  <p style="margin:0;font-size:15px;font-weight:600;color:#0D1117;">' . $sender_name . '</p>
                </td>
                <td width="50%" style="padding-left:10px;vertical-align:top;">
                  <p style="margin:0 0 4px;font-size:10px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:#9CA3AF;">Email</p>
                  <p style="margin:0;font-size:15px;"><a href="mailto:' . $sender_email . '" style="color:#0F6E56;text-decoration:none;">' . $sender_email . '</a></p>
                </td>
              </tr>
              <tr>
                <td width="50%" style="padding-right:10px;padding-top:16px;vertical-align:top;">
                  <p style="margin:0 0 4px;font-size:10px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:#9CA3AF;">Phone</p>
                  <p style="margin:0;font-size:15px;color:#0D1117;">' . $phone_display . '</p>
                </td>
                <td width="50%" style="padding-left:10px;padding-top:16px;vertical-align:top;">
                  <p style="margin:0 0 4px;font-size:10px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:#9CA3AF;">Subject</p>
                  <p style="margin:0;font-size:15px;font-weight:600;color:#0D1117;">' . $subject . '</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Divider -->
        <tr><td style="padding:20px 44px 0;"><hr style="border:none;border-top:1px solid #E2E4E9;"></td></tr>

        <!-- Message -->
        <tr>
          <td style="padding:20px 44px 0;">
            <p style="margin:0 0 10px;font-size:10px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:#9CA3AF;">Message</p>
            <p style="margin:0;font-size:14px;line-height:1.8;color:#3D4451;">' . nl2br($message) . '</p>
          </td>
        </tr>

        <!-- Reply button -->
        <tr>
          <td style="padding:28px 44px 36px;">
            <a href="mailto:' . $sender_email . '?subject=Re: ' . $subject . '"
               style="display:inline-block;background:#0F6E56;color:#fff;font-size:13px;
                      font-weight:600;letter-spacing:1px;text-transform:uppercase;
                      text-decoration:none;padding:12px 28px;border-radius:2px;">
              Reply to ' . $sender_name . '
            </a>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#f4f4f0;padding:16px 44px;border-top:1px solid #E2E4E9;">
            <p style="margin:0;font-size:11px;color:#9CA3AF;">
              Sent via <strong style="color:#6B7280;">' . SITE . '</strong> contact form &nbsp;&middot;&nbsp; ' . MY_EMAIL . '
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>';

/* ---------- Mail headers (multipart HTML + plain text) ---------- */
$boundary = md5(uniqid(time()));

$headers  = 'From: ' . SITE . ' <' . MY_EMAIL . '>' . "\r\n";
$headers .= 'Reply-To: ' . $sender_name . ' <' . $sender_email . '>' . "\r\n";
$headers .= 'MIME-Version: 1.0' . "\r\n";
$headers .= 'Content-Type: multipart/alternative; boundary="' . $boundary . '"' . "\r\n";
$headers .= 'X-Mailer: PHP/' . phpversion() . "\r\n";
$headers .= 'X-Priority: 1' . "\r\n";

$body  = '--' . $boundary . "\r\n";
$body .= 'Content-Type: text/plain; charset=UTF-8' . "\r\n\r\n";
$body .= $text_body . "\r\n\r\n";
$body .= '--' . $boundary . "\r\n";
$body .= 'Content-Type: text/html; charset=UTF-8' . "\r\n\r\n";
$body .= $html_body . "\r\n\r\n";
$body .= '--' . $boundary . '--';

/* ---------- Subject line ---------- */
$subject_line = '[' . SITE . '] New message: ' . $subject;

/* ---------- Send ---------- */
$sent = mail(MY_EMAIL, $subject_line, $body, $headers);

if ($sent) {
    echo json_encode([
        'success' => true,
        'message' => 'Message sent! I will reply within 24 hours.'
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Mail server error. Please email me directly at ' . MY_EMAIL
    ]);
}
