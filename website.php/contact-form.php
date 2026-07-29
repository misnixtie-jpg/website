<?php

include 'db.php';

if(isset($_POST['submit'])){

$name = mysqli_real_escape_string($conn,$_POST['name']);
$email = mysqli_real_escape_string($conn,$_POST['email']);
$phone = mysqli_real_escape_string($conn,$_POST['phone']);
$subject = mysqli_real_escape_string($conn,$_POST['subject']);
$message = mysqli_real_escape_string($conn,$_POST['message']);

$sql = "INSERT INTO contacts
(name,email,phone,subject,message)
VALUES
('$name','$email','$phone','$subject','$message')";

if(mysqli_query($conn,$sql)){

header("Location: ../contact.php?success=1");

exit();

}

else{

echo "Database Error";

}

}

?>