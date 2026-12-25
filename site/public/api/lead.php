<?php
// Receives enquiries from the website form, saves them to a CSV outside the public folder, then sends an email.
// Leads file on Hostinger: domains/trackdown.in/trackdown-leads/leads.csv (hPanel > File Manager).
declare(strict_types=1);

const NOTIFY_TO = 'trackdown.in@gmail.com';
const MAIL_FROM = 'website@trackdown.in'; // must be a mailbox or alias on this domain
const MAX_PER_HOUR = 8;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function reply(int $code, array $data): void {
    http_response_code($code);
    echo json_encode($data);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reply(405, ['ok' => false, 'error' => 'method']);
}
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '')) {
    reply(403, ['ok' => false, 'error' => 'origin']);
}
$raw = file_get_contents('php://input', false, null, 0, 20000);
$in = json_decode((string) $raw, true);
if (!is_array($in)) reply(400, ['ok' => false, 'error' => 'format']);

function clean($value, int $max, bool $lines = false): string {
    if (!is_scalar($value)) return '';
    $text = (string) $value;
    if (!preg_match('//u', $text)) return '';
    $text = preg_replace($lines ? '/[^\P{C}\n]+/u' : '/\p{C}+/u', ' ', $text);
    preg_match('/^.{0,' . $max . '}/us', trim($text), $m);
    return $m[0] ?? '';
}

$name = clean($in['name'] ?? '', 120);
$phone = preg_replace('/\D+/', '', clean($in['phone'] ?? '', 30));
if (strlen($phone) === 11 && $phone[0] === '0') $phone = substr($phone, 1);
if ($name === '' || strlen($phone) < 10 || strlen($phone) > 15) reply(422, ['ok' => false, 'error' => 'fields']);

// Bots fill the hidden field. Answer as normal so they do not try again.
if (clean($in['website'] ?? '', 50) !== '') reply(200, ['ok' => true]);

$dir = dirname(rtrim((string) $_SERVER['DOCUMENT_ROOT'], '/\\')) . '/trackdown-leads';
if (!is_dir($dir) && !@mkdir($dir, 0700, true) && !is_dir($dir)) {
    error_log('lead.php: cannot create the leads folder');
    reply(500, ['ok' => false, 'error' => 'storage']);
}

// Limit repeated posts from one address. Only a hash of the address is kept, for one hour.
$lock = @fopen($dir . '/limits.json', 'c+');
if ($lock && flock($lock, LOCK_EX)) {
    $now = time();
    $seen = json_decode((string) stream_get_contents($lock), true) ?: [];
    foreach ($seen as $k => $times) {
        $seen[$k] = array_values(array_filter((array) $times, fn($t) => $t > $now - 3600));
        if (!$seen[$k]) unset($seen[$k]);
    }
    $key = substr(hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . $dir), 0, 16);
    $blocked = count($seen[$key] ?? []) >= MAX_PER_HOUR;
    if (!$blocked) $seen[$key][] = $now;
    ftruncate($lock, 0);
    rewind($lock);
    fwrite($lock, (string) json_encode($seen));
    flock($lock, LOCK_UN);
    fclose($lock);
    if ($blocked) reply(429, ['ok' => false, 'error' => 'limit']);
}

$source = is_array($in['source'] ?? null) ? $in['source'] : [];
$lead = [
    'Received (IST)' => (new DateTime('now', new DateTimeZone('Asia/Kolkata')))->format('Y-m-d H:i'),
    'Name' => $name,
    'Phone' => $phone,
    'Company' => clean($in['company'] ?? '', 120),
    'City' => clean($in['city'] ?? '', 120),
    'Solution' => clean($in['service'] ?? '', 80),
    'Vehicles' => preg_replace('/\D+/', '', clean($in['vehicles'] ?? '', 8)),
    'Message' => clean($in['message'] ?? '', 1500, true),
    'Page' => clean($in['page'] ?? '', 150),
    'First page' => clean($source['landing'] ?? '', 150),
    'Came from' => clean($source['utm_source'] ?? $source['referrer'] ?? '', 150),
    'Campaign' => clean($source['utm_campaign'] ?? '', 150),
    'Ad click' => clean($source['gclid'] ?? $source['fbclid'] ?? '', 150),
    'Status' => 'New',
];

// A cell that starts with = + - or @ would run as a formula in Excel.
$cells = array_map(fn($v) => preg_match('/^[=+\-@\t\r]/', $v) ? "'" . $v : $v, array_values($lead));
$file = $dir . '/leads.csv';
$fh = @fopen($file, 'a');
$saved = false;
if ($fh && flock($fh, LOCK_EX)) {
    clearstatcache(true, $file);
    if (filesize($file) === 0) {
        fwrite($fh, "\xEF\xBB\xBF"); // lets Excel read Hindi correctly
        fputcsv($fh, array_keys($lead), ',', '"', '');
    }
    $saved = fputcsv($fh, $cells, ',', '"', '') !== false && fflush($fh);
    flock($fh, LOCK_UN);
}
if ($fh) fclose($fh);
if (!$saved) {
    error_log('lead.php: could not write the leads file');
    reply(500, ['ok' => false, 'error' => 'storage']);
}

// The lead is safe on disk. A mail problem must not show the visitor an error.
$lines = '';
foreach ($lead as $label => $value) if ($value !== '' && $label !== 'Status') $lines .= "$label: $value\n";
$lines .= "\nCall: tel:+" . (strlen($phone) === 10 ? '91' : '') . "$phone\nWhatsApp: https://wa.me/" . (strlen($phone) === 10 ? '91' : '') . $phone . "\n";
$subject = 'New enquiry: ' . ($lead['Solution'] ?: 'Website') . ' - ' . $name;
$sent = @mail(
    NOTIFY_TO,
    '=?UTF-8?B?' . base64_encode($subject) . '?=',
    $lines,
    ['From' => 'Trackdown Website <' . MAIL_FROM . '>', 'Content-Type' => 'text/plain; charset=UTF-8'],
    '-f' . MAIL_FROM
);
if (!$sent) error_log('lead.php: lead saved but the email was not sent');

reply(200, ['ok' => true]);
