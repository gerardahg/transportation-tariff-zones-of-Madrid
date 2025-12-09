<?php

    include "config.php";
    require "../vendor/autoload.php";
    // Cargar variables de entorno para la clave del env

    use Firebase\JWT\JWT;
    //Manejo de errores
    ini_set('display_errors', 0);
    ini_set('log_errors', 1);
    ini_set('error_log', __DIR__ . '/errors.log');

    //decodificamos el json, true => objeto
    $data = json_decode(file_get_contents("php://input"), true);
    error_log(print_r($data, true)); //true => lo manda como string

    if(isset($data['email'], $data['password']))
    {
        try
        {
            $email = $data['email'];

            $query = $bd->prepare("SELECT * FROM users WHERE email=?");
            $query->execute([$email]);
            //Si la query da mas de una fila de resultados significa que se encontró al usuario
            if($query->rowCount() > 0)
            {
                $password = $data['password'];
                $user = $query->fetch(PDO::FETCH_ASSOC);
                //Verificamos la contraseña
                if(password_verify($password, $user['password']))
                {
                    //Creamos el token
                    $dotenv = Dotenv\Dotenv::createImmutable(__DIR__ . '/../');
                    $dotenv->load();

                    $key = $_ENV['JWT_SECRET'];
                    $payload = [
                        "id" => $user['id'],
                        "exp" => time() + (60 * 60) //Expira en una hora
                    ];
                    //En este caso almacenamos el token en una cookie ya que no hace falta enviarla al frontend
                    $jwt = JWT::encode($payload, $key, "HS256");
                    setcookie("token", $jwt, time() + 3600, "/");

                    http_response_code(200);
                    echo json_encode(["mensaje" => "Login Exitoso", "status" => true, "user" => $user['name']]);
                    exit;
                }
            }
            //Si se llega a este punto no se encontro el usuario o la contraseña es incorrecta
            echo json_encode(["mensaje" => "Usuario o contraseña incorrecta"]);
        }
        catch(PDOException $e)
        {
            http_response_code(400);
            echo json_encode(["error" => "Error con la base de datos en login.php: ". $e->getMessage()]);
        }
    }
    else
    {
        http_response_code(400);
        echo json_encode(["error" => "login.php permite: 'email' y 'password'"]);
    }

?>