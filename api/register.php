<?php

    include "config.php";
    //Manejo de errores
    ini_set('display_errors', 0);
    ini_set('log_errors', 1);
    ini_set('error_log', __DIR__ . '/errors.log');

    //Decodificamos el json, true => lo convierte en un objeto
    $data = json_decode(file_get_contents("php://input"), true);
    error_log(print_r($data, true)); //true => lo manda como string

    if(isset($data['name'], $data['email'], $data['password']))
    {
        try
        {
            $name = $data['name'];
            $email = $data['email'];
            $password = password_hash($data['password'], PASSWORD_DEFAULT); //hasheamos la contraseña
            
            //Preparamos la query y ejecutamos
            $query = $bd->prepare("INSERT INTO users (name, email, password) VALUES (?,?,?)");
            $query->execute([$name, $email, $password]);

            http_response_code(201); //201 => Creado
            echo json_encode(["mensaje" => "Usuario Creado", "status" => true]);
        }
        catch(PDOException $e)
        {
            if($e->getCode() == 23000) //23000 es duplicidad de algun dato unico como la primary key o en este caso el correo
            {
                http_response_code(409); //409 conflicto con entre datos en la base de datos
                echo json_encode(["mensaje" => "Ya existe un usuario con ese correo", "status" => false]);
            }
            else
            {
                http_response_code(400);
                echo json_encode(["error" => "Error de base de datos en register.php: ". $e->getMessage()]);
            }
        }
    }
    else
    {
        http_response_code(400);
        echo json_encode(["error" => "register.php requiere: name, email y password"]);
    }
?>