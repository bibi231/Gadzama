<?php
// Contact form handler for gadzama.com (static Next export on Apache/PHP).
// Sends a plain-text enquiry to the office. Every value that reaches a mail
// header is validated and stripped of CR/LF so it cannot inject headers.

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

$allowedOrigins = ['https://gadzama.com', 'https://www.gadzama.com'];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $allowedOrigins, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($method !== 'POST') {
    http_response_code(405);
    header('Allow: POST, OPTIONS');
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$rawInput = file_get_contents('php://input', false, null, 0, 65536);
$data = json_decode((string) $rawInput, true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON input']);
    exit;
}

// Honeypot: real visitors never fill this hidden field.
if (!empty($data['website'])) {
    echo json_encode(['success' => true]);
    exit;
}

function gz_str($value): string
{
    return is_string($value) ? trim($value) : '';
}

// Single-line fields: remove control characters (incl. CR/LF) entirely.
$name = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', strip_tags(gz_str($data['name'] ?? '')));
$name = trim((string) $name);
$email = str_replace(["\r", "\n", "\0"], '', gz_str($data['email'] ?? ''));
// Message body: keep newlines, drop other control characters. Plain-text mail,
// so no HTML escaping is needed (it would show &amp; etc. to the reader).
$message = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', gz_str($data['message'] ?? ''));
$message = str_replace("\r\n", "\n", (string) $message);

if ($name === '' || $email === '' || $message === '') {
    http_response_code(400);
    echo json_encode(['error' => 'All fields are required.']);
    exit;
}
if (mb_strlen($name) > 120) {
    http_response_code(400);
    echo json_encode(['error' => 'Name is too long.']);
    exit;
}
if (strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid email address.']);
    exit;
}
if (mb_strlen($message) > 5000) {
    http_response_code(400);
    echo json_encode(['error' => 'Message is too long (5000 characters maximum).']);
    exit;
}

$to = 'info@gadzama.com';
$subject = 'New Enquiry via Gadzama.com Contact Form';
$body = "You have received a new message from the contact form on gadzama.com.\n\n" .
        "Name: $name\n" .
        "Email: $email\n\n" .
        "Message:\n$message\n";

$headers = "From: Gadzama.com <no-reply@gadzama.com>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

if (mail($to, $subject, $body, $headers)) {
    echo json_encode(['success' => true]);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Internal server error. Could not send email.']);
}
