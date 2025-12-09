<?php
    include "auth.php";
    include "config.php";
    //Manejo de errores
    ini_set('display_errors', 0);
    ini_set('log_errors', 1);
    ini_set('error_log', __DIR__ . '/errors.log');

    $user_id = verifyJWT();

    switch($_SERVER['REQUEST_METHOD'])
    {
        //GET: Enviamos el historial del usuario
        case "GET":
            try
            {
                $query = $bd->prepare("SELECT * FROM search_history WHERE user_id=?");
                $query->execute([$user_id]);
    
                $search_history = $query->fetchAll(PDO::FETCH_ASSOC);
                error_log(print_r($search_history, true));
    
                http_response_code(200);
                echo json_encode($search_history);
            }
            catch(PDOException $e)
            {
                http_response_code(400);
                echo json_encode(["error" => "GET de search_history.php: ". $e->getMessage()]);
            }
            break;
        //POST: Creamos el historial y lo vinculamos con el usuario
        case "POST":
            try
            {
                //decodificamos el JSON y comprobamos que tiene los datos que necesitamos
                $data = json_decode(file_get_contents("php://input"), true);
                error_log(print_r($data, true));
                if(isset($data['search_query'], $data['lat'], $data['lng']))
                {
                    //Lo insertamos a la base de datos
                    $search_query = $data['search_query'];
                    $lat = $data['lat'];
                    $lng = $data['lng'];
                    $query = $bd->prepare("INSERT INTO search_history (user_id, search_query, lat, lng) VALUES (?,?,?,?)");
                    $query->execute([$user_id, $search_query, $lat, $lng]);

                    http_response_code(201);
                    echo json_encode(["mensaje" => "Historial almacenado"]);
                }
                else
                {
                    http_response_code(400);
                    echo json_encode(["error" => "POST de search_history.php requiere 'search_query' y 'latlng'"]);
                }
                
            }
            catch(PDOException $e)
            {
                http_response_code(400);
                echo json_encode(["error" => "POST de search_history.php: ". $e->getMessage()]);
            }
            break;
        //Solo se permitirá ver y crear historiales
        default:
            http_response_code(400);
            echo json_encode(["error" => "Métodos permitidos en search_history.php: GET y POST"]);
            break;
    }

?>