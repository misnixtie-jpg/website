<?php
if(isset($_GET['success'])){
    echo '<div class="success">Your message has been sent successfully.</div>';
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Us | Liberty Power Works</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    

<header>

<nav class="navbar">

<div class="logo">

<img src="logo.jpeg" class="logo2">
<h2>LIBERTY
    <span>POWER WORKS</span></h2>

</div>

<ul class="nav-links">

<li><a href="index.php" class="active">Home</a></li>

<li><a href="about.php">About</a></li>

<li><a href="services.php">Services</a></li>

<li><a href="products.php">Products</a></li>

<li><a href="projects.php">Projects</a></li>

<li><a href="contact.php">Contact</a></li>

</ul>

<div class="menu-btn">

<i class="fa-solid fa-bars"></i>

</div>

</nav>

</header>


<section class="contact-section">

    <div class="contact-container">

        <h2>Contact Us</h2>

        <form action="contact-form.php" method="POST" id="contactForm">

            <input type="text" name="name" id="name" placeholder="Your Name" required>

            <input type="email" name="email" id="email" placeholder="Email Address" required>

            <input type="text" name="phone" placeholder="Phone Number">

            <input type="text" name="subject" placeholder="Subject">

            <textarea name="message" id="message" rows="6" placeholder="Write your message..." required></textarea>

            <button type="submit" name="submit" class="btn">
                Send Message
            </button>

        </form>

    </div>

</section>

</body>
</html>