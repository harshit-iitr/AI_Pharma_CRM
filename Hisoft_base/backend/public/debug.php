<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

header('Content-Type: text/html; charset=utf-8');
?>
<!DOCTYPE html>
<html>
<head>
    <title>Laravel 500 Diagnostics</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; }
        .card { background: #1e293b; border-radius: 8px; padding: 20px; margin-bottom: 16px; border: 1px solid #334155; }
        h1, h2, h3 { color: #38bdf8; margin-top: 0; }
        .ok { color: #4ade80; font-weight: bold; }
        .err { color: #f87171; font-weight: bold; }
        .warn { color: #fbbf24; font-weight: bold; }
        pre { background: #020617; padding: 12px; border-radius: 6px; overflow-x: auto; color: #e2e8f0; font-size: 13px; }
    </style>
</head>
<body>
    <h1>🔍 Laravel Server Diagnostic Tool</h1>

    <div class="card">
        <h2>1. PHP Environment</h2>
        <p>PHP Version: <b><?= phpversion(); ?></b> (<?= version_compare(phpversion(), '8.2.0', '>=') ? '<span class="ok">OK (>= 8.2)</span>' : '<span class="err">OUTDATED: Laravel 12 needs PHP >= 8.2</span>'; ?>)</p>
        <?php
        $exts = ['pdo', 'pdo_mysql', 'mbstring', 'openssl', 'tokenizer', 'xml', 'ctype', 'json', 'bcmath'];
        $missing = [];
        foreach ($exts as $ext) {
            if (!extension_loaded($ext)) $missing[] = $ext;
        }
        if (empty($missing)) {
            echo '<p class="ok">✓ All required PHP extensions loaded.</p>';
        } else {
            echo '<p class="err">✗ Missing extensions: ' . implode(', ', $missing) . '</p>';
        }
        ?>
    </div>

    <div class="card">
        <h2>2. Configuration (.env)</h2>
        <?php
        $baseDir = __DIR__;
        if (basename($baseDir) === 'public') {
            $baseDir = dirname($baseDir);
        }
        $envFile = $baseDir . '/.env';
        function parseEnvFile($file) {
            $env = [];
            if (!file_exists($file)) return $env;
            $lines = file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
            foreach ($lines as $line) {
                $line = trim($line);
                if ($line === '' || $line[0] === '#') continue;
                if (strpos($line, '=') !== false) {
                    list($key, $val) = explode('=', $line, 2);
                    $key = trim($key);
                    $val = trim($val, " \t\n\r\0\x0B\"'");
                    $env[$key] = $val;
                }
            }
            return $env;
        }
        if (!file_exists($envFile)) {
            echo '<p class="err">✗ .env file is MISSING at ' . htmlspecialchars($envFile) . '</p>';
            $env = [];
        } else {
            echo '<p class="ok">✓ .env file found.</p>';
            $env = parseEnvFile($envFile);
            echo '<ul>';
            echo '<li>APP_ENV: <b>' . htmlspecialchars($env['APP_ENV'] ?? 'NOT SET') . '</b></li>';
            echo '<li>APP_DEBUG: <b>' . htmlspecialchars($env['APP_DEBUG'] ?? 'NOT SET') . '</b> ' . (($env['APP_DEBUG'] ?? '') === 'true' ? '<span class="ok">(Debug ON)</span>' : '<span class="warn">(Debug OFF - Set to true to see errors on screen)</span>') . '</li>';
            echo '<li>APP_KEY: ' . (!empty($env['APP_KEY']) ? '<span class="ok">✓ Present</span>' : '<span class="err">✗ MISSING (Generate with php artisan key:generate)</span>') . '</li>';
            echo '<li>APP_URL: <b>' . htmlspecialchars($env['APP_URL'] ?? 'NOT SET') . '</b></li>';
            echo '<li>SESSION_DRIVER: <b>' . htmlspecialchars($env['SESSION_DRIVER'] ?? 'NOT SET') . '</b></li>';
            echo '<li>DB_CONNECTION: <b>' . htmlspecialchars($env['DB_CONNECTION'] ?? 'NOT SET') . '</b></li>';
            echo '<li>DB_HOST: <b>' . htmlspecialchars($env['DB_HOST'] ?? 'NOT SET') . '</b></li>';
            echo '<li>DB_DATABASE: <b>' . htmlspecialchars($env['DB_DATABASE'] ?? 'NOT SET') . '</b></li>';
            echo '<li>DB_USERNAME: <b>' . htmlspecialchars($env['DB_USERNAME'] ?? 'NOT SET') . '</b></li>';
            echo '<li>DB_PASSWORD: ' . (!empty($env['DB_PASSWORD']) ? '<span class="ok">✓ Set (Hidden)</span>' : '<span class="err">✗ EMPTY PASSWORD</span>') . '</li>';
            echo '</ul>';
        }
        ?>
    </div>

    <div class="card">
        <h2>3. Database Connection Test</h2>
        <?php
        $dbHost = $env['DB_HOST'] ?? 'localhost';
        $dbPort = $env['DB_PORT'] ?? '3306';
        $dbName = $env['DB_DATABASE'] ?? '';
        $dbUser = $env['DB_USERNAME'] ?? '';
        $dbPass = $env['DB_PASSWORD'] ?? '';

        if (empty($dbName) || empty($dbUser)) {
            echo '<p class="warn">DB details not found in .env</p>';
        } else {
            try {
                $dsn = "mysql:host=$dbHost;port=$dbPort;dbname=$dbName;charset=utf8mb4";
                $pdo = new PDO($dsn, $dbUser, $dbPass, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_TIMEOUT => 3]);
                echo '<p class="ok">✓ Database connected successfully to ' . htmlspecialchars($dbName) . '!</p>';

                // Check sessions table if session driver is database
                if (($env['SESSION_DRIVER'] ?? '') === 'database') {
                    $q = $pdo->query("SHOW TABLES LIKE 'sessions'");
                    if ($q->fetch()) {
                        echo '<p class="ok">✓ `sessions` table exists.</p>';
                    } else {
                        echo '<p class="err">✗ `sessions` table is MISSING! Since SESSION_DRIVER=database, this causes 500 error on every request. Change SESSION_DRIVER=file or run migrations.</p>';
                    }
                }
            } catch (PDOException $e) {
                echo '<p class="err">✗ Database connection FAILED: ' . htmlspecialchars($e->getMessage()) . '</p>';
                if (($env['SESSION_DRIVER'] ?? '') === 'database') {
                    echo '<p class="err"><b>CRITICAL:</b> SESSION_DRIVER is set to "database". Because MySQL connection failed, Laravel cannot start session and crashes with 500!</p>';
                }
            }
        }
        ?>
    </div>

    <div class="card">
        <h2>4. File Permissions</h2>
        <?php
        $dirs = [
            'storage' => $baseDir . '/storage',
            'storage/logs' => $baseDir . '/storage/logs',
            'storage/framework' => $baseDir . '/storage/framework',
            'storage/framework/views' => $baseDir . '/storage/framework/views',
            'storage/framework/sessions' => $baseDir . '/storage/framework/sessions',
            'bootstrap/cache' => $baseDir . '/bootstrap/cache',
        ];
        echo '<ul>';
        foreach ($dirs as $label => $path) {
            if (!file_exists($path)) {
                echo "<li>$label: <span class='err'>✗ Directory does not exist (creating...)</span></li>";
                @mkdir($path, 0775, true);
            }
            $writable = is_writable($path);
            echo "<li>$label: " . ($writable ? "<span class='ok'>✓ Writable</span>" : "<span class='err'>✗ NOT writable (chmod 775 or 777 needed)</span>") . "</li>";
        }
        echo '</ul>';
        ?>
    </div>

    <div class="card">
        <h2>5. Vite Production Build Files</h2>
        <?php
        $manifest = $baseDir . '/public/build/manifest.json';
        $frontendManifest = $baseDir . '/../frontend/public/build/manifest.json';
        $targetManifest = file_exists($manifest) ? $manifest : $frontendManifest;
        if (file_exists($targetManifest)) {
            $data = json_decode(file_get_contents($targetManifest), true);
            if (is_array($data)) {
                echo '<p class="ok">✓ manifest.json found at <b>' . htmlspecialchars(realpath($targetManifest)) . '</b> with ' . count($data) . ' entries.</p>';
            } else {
                echo '<p class="err">✗ manifest.json is invalid JSON!</p>';
            }
        } else {
            echo '<p class="err">✗ manifest.json NOT FOUND in either backend/public/build or frontend/public/build!</p>';
        }
        ?>
    </div>

    <div class="card">
        <h2>6. Latest Laravel Log Errors</h2>
        <?php
        $logFile = $baseDir . '/storage/logs/laravel.log';
        if (file_exists($logFile)) {
            $lines = file($logFile);
            $last = array_slice($lines, -25);
            echo '<pre>' . htmlspecialchars(implode('', $last)) . '</pre>';
        } else {
            echo '<p class="warn">No storage/logs/laravel.log found yet.</p>';
        }
        ?>
    </div>

    <div class="card">
        <h2>7. Laravel Boot & Request Test</h2>
        <?php
        try {
            require_once $baseDir . '/vendor/autoload.php';
            $app = require_once $baseDir . '/bootstrap/app.php';
            $kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);
            $request = Illuminate\Http\Request::create('/', 'GET');
            $response = $kernel->handle($request);
            echo '<p class="ok">✓ Laravel booted successfully! Status: <b>' . $response->getStatusCode() . '</b></p>';
            if ($response->getStatusCode() === 500) {
                if (method_exists($response, 'exception') && $response->exception) {
                    echo '<p class="err">Exception: ' . htmlspecialchars($response->exception->getMessage()) . '</p>';
                    echo '<pre>' . htmlspecialchars($response->exception->getTraceAsString()) . '</pre>';
                }
            }
        } catch (\Throwable $e) {
            echo '<p class="err">✗ FATAL ERROR during boot: ' . htmlspecialchars($e->getMessage()) . '</p>';
            echo '<pre>' . htmlspecialchars($e->getTraceAsString()) . '</pre>';
        }
        ?>
    </div>
</body>
</html>
