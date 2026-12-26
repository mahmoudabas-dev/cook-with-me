<?php
/**
 * Contact form endpoint for the Hostinger build (PHP hosting).
 *
 * Not used by the Node build and not part of the static snapshot. Publish this
 * file next to the site on the host and point the form's action at it, or POST
 * JSON to it. Set the recipient below, or define CONTACT_TO in the environment.
 *
 * It answers JSON: {"ok":true} only after mail() accepted the message, so the
 * page can tell the difference between sent and not sent.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

const DEFAULT_TO = 'hello.tedweb@gmail.com';
const MAX_LENGTH = 5000;

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Use POST for this endpoint.']);
    exit;
}

$raw = file_get_contents('php://input') ?: '';
$data = json_decode($raw, true);
if (!is_array($data)) {
    $data = $_POST;
}

$clean = static function ($value): string {
    return trim((string) ($value ?? ''));
};

$name = mb_substr($clean($data['name'] ?? ''), 0, 120);
$email = mb_substr($clean($data['email'] ?? ''), 0, 200);
$message = mb_substr($clean($data['message'] ?? ''), 0, MAX_LENGTH);
$honeypot = $clean($data['website'] ?? '');

// Honeypot: no person fills this in. Answer success so a bot learns nothing.
if ($honeypot !== '') {
    echo json_encode(['ok' => true]);
    exit;
}

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'A name, a valid email address and a message are required.']);
    exit;
}

$to = getenv('CONTACT_TO') ?: DEFAULT_TO;

// The visitor's address goes in Reply-To, never in From: a From on their domain
// gets the message rejected by SPF and DMARC at the receiving end.
$subject = 'Cook With Me — new message';
$body = "New message from the Cook With Me contact form\n\n"
    . "Name: {$name}\n"
    . "Email: {$email}\n"
    . "Received: " . gmdate('Y-m-d H:i:s') . " UTC\n\n"
    . $message . "\n";

$host = $_SERVER['HTTP_HOST'] ?? 'localhost';
$host = preg_replace('/[^a-z0-9.\-]/i', '', $host) ?: 'localhost';

$headers = [
    'From: Cook With Me <no-reply@' . $host . '>',
    'Reply-To: ' . $name . ' <' . $email . '>',
    'Content-Type: text/plain; charset=utf-8',
    'MIME-Version: 1.0',
    'X-Mailer: cook-with-me-contact',
];

$sent = mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers));

if (!$sent) {
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => 'The mail server refused the message.']);
    exit;
}

echo json_encode(['ok' => true]);
