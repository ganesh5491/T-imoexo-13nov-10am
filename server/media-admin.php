<?php
require_once __DIR__ . '/cors.php';
require_once __DIR__ . '/db_config.php';

// Use the database connection function from db_config.php
$db = getDbConnection();

session_start();

// Check authentication
if (!isset($_SESSION['admin_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
    exit();
}

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        // Get all media
        $query = "SELECT * FROM media_library ORDER BY uploaded_at DESC";
        $stmt = $db->prepare($query);
        $stmt->execute();

        $media = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(['success' => true, 'data' => $media]);
        break;

    case 'POST':
        // Add new media
        $data = json_decode(file_get_contents("php://input"));

        if (isset($data->url) && isset($data->name)) {
            $query = "INSERT INTO media_library (name, url, file_type, file_size) VALUES (?, ?, ?, ?)";
            $stmt = $db->prepare($query);

            // Determine file type from URL
            $fileType = '';
            $pathInfo = pathinfo($data->url);
            if (isset($pathInfo['extension'])) {
                $fileType = $pathInfo['extension'];
            }

            $stmt->execute([$data->name, $data->url, $fileType, '']);

            if ($stmt->rowCount() > 0) {
                $id = $db->lastInsertId();
                echo json_encode(['success' => true, 'message' => 'Media added', 'id' => $id]);
            } else {
                http_response_code(500);
                echo json_encode(['success' => false, 'message' => 'Failed to add media']);
            }
        } else {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'URL and name required']);
        }
        break;

    case 'DELETE':
        // Delete media
        if (!isset($_GET['id'])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Media ID required']);
            exit();
        }

        $query = "DELETE FROM media_library WHERE id = ?";
        $stmt = $db->prepare($query);
        $stmt->execute([$_GET['id']]);

        if ($stmt->rowCount() > 0) {
            echo json_encode(['success' => true, 'message' => 'Media deleted']);
        } else {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Failed to delete media']);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(['success' => false, 'message' => 'Method not allowed']);
}
