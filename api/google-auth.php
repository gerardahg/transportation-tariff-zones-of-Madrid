<?php

    ini_set('display_errors', 0);
    ini_set('log_errors', 1);
    ini_set('error_log', __DIR__ . '/errors.log');

    require "config.php";
    require "../vendor/autoload.php";
    use Firebase\JWT\JWT;

    $clientId = "233544665412-fd5rdd3j2i1jogput655qfdnfgn04dd6.apps.googleusercontent.com";

    $idToken = json_decode(file_get_contents("php://input"), true)['token'];

    //Agarramos los datos del cliente de google
    $client = new Google_Client(["client_id" => $clientId]);
    $payload = $client->verifyIdToken($idToken);

    if($payload)
    {
        //Almacenamos sus datos en variables
        $google_id = $payload['sub'];
        $email = $payload['email'];
        $name = $payload['name'];

        //Revisamos si ya existe el usuario en la BD
        $query = $bd->prepare("SELECT * FROM users WHERE google_id=? OR email=?");
        $query->execute([$google_id, $email]);
        $userId = null;

        //Si no existe lo insertamos a la BD
        if(!$query->rowCount() > 0)
        {
            $query = $bd->prepare("INSERT INTO users(name, email, google_id) VALUES (?,?,?)");
            $query->execute([$name, $email, $google_id]);
            $userId = $bd->lastInsertId();
        }
        else
        {
            //Actualizamos los datos del usuario por si hace falta
            $user = $query->fetch(PDO::FETCH_ASSOC);
            $userId = $user['id'];
            if(!$user['google_id'])
            {
                $query = $bd->prepare("UPDATE users SET google_id=? WHERE id=?");
                $query->execute([$google_id, $userId]);
            }
        }
        
        $dotenv = Dotenv\Dotenv::createImmutable(__DIR__ . '/../');
        $dotenv->load();
        
        //Creamos la cookie con el token JWT
        $key = $_ENV['JWT_SECRET'];
        $payload = [
            "id" => $userId,
            "exp" => time() + (60 * 60) //Expira en una hora
        ];
        //En este caso almacenamos el token en una cookie ya que no hace falta enviarla al frontend
        $jwt = JWT::encode($payload, $key, "HS256");
        setcookie("token", $jwt, time() + 3600, "/");

        http_response_code(200);
        echo json_encode(["mensaje" => "Login Exitoso", "status" => true, "user" => $name]);
    }
    else
    {
        http_response_code(401);
        echo json_encode(["error" => "Token de Google invalido"]);
    }
?>