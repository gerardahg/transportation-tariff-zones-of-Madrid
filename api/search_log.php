<?php
    include "auth.php";
    include "config.php";
    //Manejo de errores
    ini_set('display_errors', 0);
    ini_set('log_errors', 1);
    ini_set('error_log', __DIR__ . '/errors.log');

    //Los datos los puede solicitar tanto una persona logeada o un admin en general
    $user_id = verifyJWT();

    if($_SERVER['REQUEST_METHOD'] == "GET" && isset($_GET['municipalities'])) //Si hace el método POST y se envia el dato 'municipios' por URL
    {
        try
        {
            //Esta query cuenta las municipalidades, por ej: Madrid: 23, Getafe: 15, etc. y no cuenta las entradas nulas
            $query = $bd->query("SELECT municipality AS label, COUNT(municipality) AS count FROM search_log WHERE municipality IS NOT NULL GROUP BY municipality;");
            $municipalities = $query->fetchAll(PDO::FETCH_ASSOC);
            http_response_code(200);
            echo json_encode($municipalities);
        }
        catch(PDOException $e)
        {
            http_response_code(400);
            echo json_encode(["error" => "Error con la BD en GET de 'zones' en search_log.php: ". $e->getMessage()]);
        }
    }

    if($_SERVER['REQUEST_METHOD'] == "GET" && isset($_GET['zones']))
    {
        try
        {
            //Lo mismo que la anterior solo que esta si muestra los datos nulos, para saber cuando se ha buscado fuera
            $query = $bd->query("SELECT zone AS label, COUNT(zone) AS count FROM search_log GROUP BY zone");
            $zones = $query->fetchAll(PDO::FETCH_ASSOC);
            http_response_code(200);
            echo json_encode($zones);
        }
        catch(PDOException $e)
        {
            http_response_code(400);
            echo json_encode(["error" => "Error con la BD en GET de 'zones' en search_log.php: ". $e->getMessage()]);
        }
    }

    if($_SERVER['REQUEST_METHOD'] == "POST")
    {
        try
        {
            $data = json_decode(file_get_contents("php://input"), true);
            
            $ip_address = "192.168.1.". rand(100, 200); //Simular una ip random en un caso real se usa $_SERVER['REMOTE_ADDR']
            $zone = $data['zone'];
            $municipality = isset($data['municipality']) ? $data['municipality'] : null;
            
            $query = $bd->prepare("INSERT INTO search_log(ip_address, zone, municipality, user_id) VALUES (?,?,?,?)");
            $query->execute([$ip_address, $zone, $municipality, $user_id]);

            http_response_code(201);
            echo json_encode(["mensaje" => "search_log creado"]);
        }
        catch(PDOException $e)
        {
            if($e->getCode() == 23000)
            {
                echo json_encode(["mensaje" => "Municipalidad ya buscada recientemente: "]);
            }
            else
            {
                http_response_code(400);
                echo json_encode(["error" => "Error con la BD en POST de search_log.php: ". $e->getMessage()]);
            }
        }
    }
?>