<?php
session_start();

if(!empty($_POST["usuario"]) and !empty($_POST["senha"])){
$conn = new PDO("pgsql:host=localhost;dbname=cadastro","postgres","root");

$sql = "SELECT nome, senha, pontos FROM usuarios where nome = '" . $_POST['usuario'] . "' and senha = '" . $_POST['senha'] . "'";

$result = $conn->query($sql);

$usuario = $result->fetch(PDO::FETCH_ASSOC);
if(!empty($usuario)){
$_SESSION["usuario"] = $usuario["nome"];
$_SESSION["email"] = $usuario["email"];
header("location: index.php");
}
}


/*session_start(); // Iniciar a sessão

if (!empty($_POST["usuario"]) && !empty($_POST["senha"])) {

    try {
        // Conectar ao banco de dados
        $conn = new PDO("pgsql:host=localhost;dbname=cadastro", "postgres", "root");
        $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION); // Habilitar exceções

        // Preparar a consulta para evitar SQL Injection
        $sql = "SELECT nome, senha, email, pontos FROM usuarios WHERE nome = :usuario";
        $stmt = $conn->prepare($sql);
        $stmt->bindParam(':usuario', $_POST['usuario'], PDO::PARAM_STR);
        $stmt->execute();

        // Verificar se o usuário existe
        $usuario = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($usuario) {
            // Verificar se a senha fornecida corresponde ao hash da senha armazenada
            if (password_verify($_POST['senha'], $usuario['senha'])) {
                // Se a senha for válida, criar as variáveis de sessão
                $_SESSION["usuario"] = $usuario["nome"];
                $_SESSION["email"] = $usuario["email"];
                $_SESSION["pontos"] = $usuario["pontos"]; // Exemplo de uso do ponto

                // Redirecionar para a página principal
                header("Location: index.php");
                exit; // Garantir que o código não continue após o redirecionamento
            }
        }
    }
}*/
?>

