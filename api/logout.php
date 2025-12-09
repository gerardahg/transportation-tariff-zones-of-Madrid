<?php

    setcookie("token", "", time() - 3600, "/");
    http_response_code(200);
    echo json_encode(["mensaje" => "Sesión cerrada exitosamente"]);

?>