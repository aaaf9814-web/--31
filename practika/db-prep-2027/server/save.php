<?php
header('Content-Type: application/json; charset=utf-8');

// ===== Настройки подключения к базе =====
$host = 'localhost';
$db   = 'language_portal';
$user = 'root';      // ← свой пользователь
$pass = '';          // ← свой пароль (в XAMPP обычно пустой)
$charset = 'utf8mb4';

try {
  $pdo = new PDO(
    "mysql:host=$host;dbname=$db;charset=$charset",
    $user,
    $pass,
    [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
  );
} catch (PDOException $e) {
  echo json_encode(['ok' => false, 'errors' => ['server' => 'Ошибка подключения к базе']]);
  exit;
}

// ===== Получаем данные из JSON =====
$data = json_decode(file_get_contents('php://input'), true);

if (!$data) {
  echo json_encode(['ok' => false, 'errors' => ['server' => 'Некорректные данные']]);
  exit;
}

$fio      = trim($data['fio'] ?? '');
$phone    = trim($data['phone'] ?? '');
$email    = trim($data['email'] ?? '');
$courseId = (int)($data['course_id'] ?? 0);

// ===== Серверная валидация =====
$errors = [];

if (!preg_match('/^[А-Яа-яЁё\s]+$/u', $fio)) {
  $errors['fio'] = 'Только кириллица и пробелы';
}

if (!preg_match('/^\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}$/', $phone)) {
  $errors['phone'] = 'Формат +7(XXX)-XXX-XX-XX';
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  $errors['email'] = 'Некорректный e-mail';
}

if ($courseId <= 0) {
  $errors['course'] = 'Выберите курс';
}

if ($errors) {
  http_response_code(422);
  echo json_encode(['ok' => false, 'errors' => $errors]);
  exit;
}

// ===== Проверяем, что курс существует =====
$stmt = $pdo->prepare('SELECT id FROM courses WHERE id = ?');
$stmt->execute([$courseId]);

if (!$stmt->fetch()) {
  echo json_encode(['ok' => false, 'errors' => ['course' => 'Такого курса нет']]);
  exit;
}

// ===== Сохраняем заявку =====
$stmt = $pdo->prepare(
  'INSERT INTO applications (fio, phone, email, course_id) VALUES (?, ?, ?, ?)'
);
$stmt->execute([$fio, $phone, $email, $courseId]);

echo json_encode([
  'ok' => true,
  'id' => (int)$pdo->lastInsertId()
]);