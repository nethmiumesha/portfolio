<?php
/**
 * PHP Contact Form Handler
 * Saves inquiries to data/messages.json
 */
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method Not Allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);

$name = trim($input['name'] ?? '');
$email = trim($input['email'] ?? '');
$subject = trim($input['subject'] ?? 'Portfolio Inquiry');
$message = trim($input['message'] ?? '');

if (empty($name) || empty($email) || empty($message)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Name, email, and message are required.']);
    exit;
}

$messagesFile = __DIR__ . '/../data/messages.json';
$messages = [];

if (file_exists($messagesFile)) {
    $existing = json_decode(file_get_contents($messagesFile), true);
    if (is_array($existing)) {
        $messages = $existing;
    }
}

$messages[] = [
    'name' => htmlspecialchars($name),
    'email' => filter_var($email, FILTER_SANITIZE_EMAIL),
    'subject' => htmlspecialchars($subject),
    'message' => htmlspecialchars($message),
    'timestamp' => date('c')
];

if (!is_dir(dirname($messagesFile))) {
    mkdir(dirname($messagesFile), 0755, true);
}

file_put_contents($messagesFile, json_encode($messages, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));

echo json_encode([
    'success' => true,
    'message' => "Thank you, {$name}! Your message has been received."
]);
