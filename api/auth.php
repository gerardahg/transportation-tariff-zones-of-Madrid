<?php

    ini_set('display_errors', 0);
    ini_set('log_errors', 1);
    ini_set('error_log', __DIR__ . '/errors.log');

    require "../vendor/autoload.php";
    use Firebase\JWT\JWT;
    use Firebase\JWT\Key;
    
    function verifyJWT()
    {
        try
        {
            //Si no existe la cookie es que no existe el Token, devolvemos null
            if(!isset($_COOKIE['token']))
            {
                return null;
            }

            //Si exite la cookie devolvemos la ID almacenada
            $dotenv = Dotenv\Dotenv::createImmutable(__DIR__ . '/../');
            $dotenv->load();

            $key = $_ENV['JWT_SECRET'];
            $decoded = JWT::decode($_COOKIE['token'], new Key($key, 'HS256'));
            return $decoded->id;
        }
        catch(Exception $e)
        {
            http_response_code(401); //No autorizado 401
            echo json_encode(["error" => "Token inválido o expirado". $e->getMessage()]);
            return null;
        }
    }
?>