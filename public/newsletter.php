<?php
// Newsletter signup handler for gadzama.com (static Next export on Apache/PHP).
//
// Subscribers are appended to a CSV that lives OUTSIDE the web root:
//   ~/gadzama-private/subscribers.csv   (dir 0700, file 0600)
// public_html is ~/domains/gadzama.com/public_html, so the home directory is
// three levels above this file. Never write subscriber data under public_html.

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

$rawInput = file_get_contents('php://input', false, null, 0, 8192);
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

$email = is_string($data['email'] ?? null) ? trim($data['email']) : '';
$source = is_string($data['source'] ?? null) ? trim($data['source']) : 'website';

// Strip anything that could break a header line or a CSV row.
$email = str_replace(["\r", "\n", "\0"], '', $email);
$source = preg_replace('/[^A-Za-z0-9 _\-\/.]/', '', strip_tags($source));
$source = substr($source !== '' ? $source : 'website', 0, 60);

if ($email === '') {
    http_response_code(400);
    echo json_encode(['error' => 'Email address is required.']);
    exit;
}
if (strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid email address.']);
    exit;
}

// CSV-injection guard: a cell starting with = + - @ is treated as a formula by
// spreadsheet apps. Email addresses can legally start with some of these.
function gz_csv_cell(string $value): string
{
    if ($value !== '' && strpbrk($value[0], "=+-@\t") !== false) {
        $value = "'" . $value;
    }
    return '"' . str_replace('"', '""', $value) . '"';
}

$privateDir = dirname(__DIR__, 3) . '/gadzama-private';
$logFile = $privateDir . '/subscribers.csv';
$date = date('Y-m-d H:i:s');
$fileSaved = false;

if (!is_dir($privateDir)) {
    @mkdir($privateDir, 0700, true);
}
if (is_dir($privateDir)) {
    $isNew = !file_exists($logFile);
    $entry = gz_csv_cell($date) . ',' . gz_csv_cell($email) . ',' . gz_csv_cell($source) . "\n";
    $fileSaved = @file_put_contents($logFile, $entry, FILE_APPEND | LOCK_EX);
    if ($isNew && $fileSaved !== false) {
        @chmod($logFile, 0600);
    }
}
if ($fileSaved === false) {
    error_log('gadzama newsletter: could not write subscriber file');
}

// Notification email to the office. The visitor's address is only used as
// Reply-To after validation above (FILTER_VALIDATE_EMAIL rejects CR/LF).
$to = 'info@gadzama.com';
$subject = 'New Newsletter Subscriber via Gadzama.com';
$body = "You have a new newsletter subscriber from gadzama.com.\n\n" .
        "Email: $email\n" .
        "Source: $source\n" .
        "Date: $date\n\n" .
        "The subscriber list is stored privately on the server (outside the website folder).";

$headers = "From: Gadzama.com <no-reply@gadzama.com>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

$mailSent = @mail($to, $subject, $body, $headers);

if ($fileSaved !== false || $mailSent) {
    echo json_encode(['success' => true]);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Could not record subscription. Please contact info@gadzama.com directly.']);
}
