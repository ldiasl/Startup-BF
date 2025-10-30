<?php 
$nome = $_POST["nome"];
$email = $_POST["email"];
$senha = $_POST["senha"];

try 
{
$conn = new PDO("pgsql:host=localhost;dbname=cadastro","postgres","root");
$sql = "INSERT INTO usuarios (nome, email, senha) VALUES ('$nome', '$email', '$senha')";
$result = $conn->query(query: $sql);
} 
catch (Exception $e) 
{
echo 'Possível Erro de Excessão:', $e->getMessage(), "\n";
}

$conn = null;
?>