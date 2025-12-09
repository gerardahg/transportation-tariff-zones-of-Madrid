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
        //GET: Enviamos los favoritos del usuario
        case "GET":
            try
            {
                $query = $bd->prepare("SELECT * FROM bookmarks WHERE user_id=?");
                $query->execute([$user_id]);

                $bookmarks = $query->fetchAll(PDO::FETCH_ASSOC);
                error_log(print_r($bookmarks, true));

                http_response_code(200);
                echo json_encode($bookmarks);
            }
            catch(PDOException $e)
            {
                http_response_code(400);
                echo json_encode(["error" => "GET de bookmarkers.php: ". $e->getMessage()]);
            }
            break;
        //POST: Creamos un favorito y lo vinculamos con el usuario
        case "POST":
            try
            {
                $data = json_decode(file_get_contents("php://input"), true);
                if(isset($data['lat'], $data['lng'], $data['search_query']))
                {
                    $lat = $data['lat'];
                    $lng = $data['lng'];
                    $search_query = $data['search_query'];

                    $query = $bd->prepare("INSERT INTO bookmarks (user_id, lat, lng, search_query) VALUES (?,?,?,?)");
                    $query->execute([$user_id, $lat, $lng, $search_query]);
                    http_response_code(200);
                    echo json_encode(["mensaje" => "Bookmark almacenado exitosamente"]);
                }
                else
                {
                    http_response_code(400);
                    echo json_encode(["error" => "POST de bookmarks.php admite: 'lat', 'lng' y 'search_query'"]);
                }
            }
            catch(PDOException $e)
            {
                http_response_code(400);
                echo json_encode(["error" => "POST de bookmarkers.php: ". $e->getMessage()]);
            }
            break;
        //En este caso solo se modifia el nombre
        case "PUT":
            try
            {
                $data = json_decode(file_get_contents("php://input"), true);
                if(isset($data['name'], $data['id']))
                {
                    $name = $data['name'];
                    $id = $data['id'];

                    $query = $bd->prepare("UPDATE bookmarks SET name=? WHERE user_id=? AND id=?");
                    $query->execute([$name, $user_id, $id]);

                    http_response_code(200);
                    echo json_encode(["mensaje" => "bookmark modificado exitosamente"]);
                }
                else
                {
                    http_response_code(400);
                    echo json_encode(["error" => "bookmarks.php metodo PUT requiere: 'name' e 'id'"]);
                }
            }
            catch(PDOException $e)
            {
                http_response_code(400);
                echo json_encode(["error" => "PUT de bookmarkers.php: ". $e->getMessage()]);
            }
            break;
        case "DELETE":
            try
            {
                $data = json_decode(file_get_contents("php://input"), true);
                if(isset($data['id']))
                {
                    $id = $data['id'];

                    $query = $bd->prepare("DELETE FROM bookmarks WHERE id=? AND user_id=?");
                    $query->execute([$id, $user_id]);

                    http_response_code(200);
                    echo json_encode(["mensaje" => "bookmark eliminado exitosamente"]);
                }
                else
                {
                    http_response_code(400);
                    echo json_encode(["error" => "bookmarks.php metodo DELETE requiere: 'id'"]);
                }
            }
            catch(PDOException $e)
            {
                http_response_code(400);
                echo json_encode(["error" => "DELETE de bookmarkers.php: ". $e->getMessage()]);
            }   
            break;
        default:
            http_response_code(400);
            echo json_encode(["error" => "Métodos permitidos en bookmarkers.php: GET, POST, PUT y DELETE"]);
            break;
    }

?>