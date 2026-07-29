
<?php include 'db.php'; ?>

<!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">

<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>Products | Liberty Power Works</title>

<link rel="stylesheet" href="style.css">

<link rel="preconnect" href="https://fonts.googleapis.com">

<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css">

</head>

<body>

<header>

<nav class="navbar">

<div class="logo">
 <img src="logo.jpeg"  class="logo2">
<h2>LIBERTY
    <span>POWER WORKS</span></h2>

</div>

<ul class="nav-links">

<li><a href="index.php">Home</a></li>

<li><a href="about.php">About</a></li>

<li><a href="services.php">Services</a></li>

<li><a href="products.php" class="active">Products</a></li>

<li><a href="projects.php">Projects</a></li>

<li><a href="contact.php">Contact</a></li>

</ul>

<div class="menu-btn">

<i class="fa-solid fa-bars"></i>

</div>

</nav>

</header>

<section class="hero">

<div class="hero-content">

<h4>Industrial Generator Collection</h4>

<h1>Premium Generator Products</h1>

<p>

Browse our collection of diesel, silent, portable and industrial generators designed for homes, offices, hospitals and large industries.

</p>

<a href="contact.php" class="btn">

Request A Quote

</a>

</div>

<div class="hero-image">

<img src="productsC.jpeg" alt="Products">

</div>

</section>

<section class="products">

<div class="title">

<h5>Our Collection</h5>

<h2>Find The Perfect Generator</h2>

</div>

<div style="max-width:500px;margin:0 auto 40px;">

<input
type="text"
id="search"
placeholder="Search generators..."
style="width:100%;padding:18px;border-radius:50px;border:1px solid #ddd;font-size:16px;">

</div>

<div class="filter-buttons" style="text-align:center;margin-bottom:40px;">

<button class="btn filter-btn" data-filter="all">All</button>

<button class="btn filter-btn" data-filter="diesel">Diesel</button>

<button class="btn filter-btn" data-filter="silent">Silent</button>

<button class="btn filter-btn" data-filter="portable">Portable</button>

<button class="btn filter-btn" data-filter="industrial">Industrial</button>

</div>

<div class="product-grid">

<div class="card diesel">

<img src="diseal gen.webp">

<h3>Diesel Generator DG-250</h3>

<p>

250kVA industrial diesel generator with automatic start and low fuel consumption.

</p>

<a href="contact.php">Request Quote</a>

</div>

<div class="card silent">

<img src="silent gen2.webp">

<h3>Silent Generator SG-150</h3>

<p>

Silent generator specially designed for offices, hospitals and commercial buildings.

</p>

<a href="contact.php">Request Quote</a>

</div>

<div class="card portable">

<img src="portable gen2.webp">

<h3>Portable Generator PG-80</h3>

<p>

Compact portable generator ideal for homes, outdoor events and emergency backup.

</p>

<a href="contact.php">Request Quote</a>

</div>

<div class="card industrial">

<img src="industrial gen2.webp">

<h3>Industrial Generator IG-750</h3>

<p>

Heavy-duty industrial generator delivering continuous power for factories and plants.

</p>

<a href="contact.php">Request Quote</a>

</div>

</div>

</section>

<!-- ==========================================
FEATURED PRODUCTS
========================================== -->

<section class="products">

<div class="title">

<h5>Premium Collection</h5>

<h2>Featured Generator Series</h2>

</div>

<div class="product-grid">

<div class="card">

<img src="pm500.webp">

<h3>PowerMax 500 kVA</h3>

<p>

High-performance generator suitable for hospitals, shopping malls and industries.

</p>

<a href="contact.php">Request Quote</a>

</div>

<div class="card">

<img src="ecosilent.webp">

<h3>EcoSilent 200 kVA</h3>

<p>

Fuel-efficient silent generator with advanced soundproof technology.

</p>

<a href="contact.php">Request Quote</a>

</div>

<div class="card">

<img src="heavy duty.webp">

<h3>HeavyDuty 1000 kVA</h3>

<p>

Designed for factories, airports and large commercial facilities.

</p>

<a href="contact.php">Request Quote</a>

</div>

</div>

</section>

<!-- ==========================================
SPECIFICATIONS TABLE
========================================== -->

<section class="specifications">

<div class="title">

<h5>Technical Information</h5>

<h2>Generator Specifications</h2>

</div>

<table class="spec-table">

<thead>

<tr>

<th>Model</th>

<th>Power</th>

<th>Fuel</th>

<th>Voltage</th>

<th>Warranty</th>

</tr>

</thead>

<tbody>

<tr>

<td>DG-250</td>

<td>250 kVA</td>

<td>Diesel</td>

<td>400V</td>

<td>2 Years</td>

</tr>

<tr>

<td>SG-150</td>

<td>150 kVA</td>

<td>Diesel</td>

<td>400V</td>

<td>2 Years</td>

</tr>

<tr>

<td>PG-80</td>

<td>80 kVA</td>

<td>Petrol</td>

<td>230V</td>

<td>1 Year</td>

</tr>

<tr>

<td>IG-750</td>

<td>750 kVA</td>

<td>Diesel</td>

<td>440V</td>

<td>3 Years</td>

</tr>

</tbody>

</table>

</section>

<!-- ==========================================
TRUSTED BRANDS
========================================== -->

<section class="brands">

<div class="title">

<h5>Brands We Work With</h5>

<h2>Trusted Worldwide</h2>

</div>

<div class="service-grid">

<div class="service">

<i class="fa-solid fa-industry"></i>

<h3>Cummins</h3>

</div>

<div class="service">

<i class="fa-solid fa-bolt"></i>

<h3>Perkins</h3>

</div>

<div class="service">

<i class="fa-solid fa-gears"></i>

<h3>Caterpillar</h3>

</div>

<div class="service">

<i class="fa-solid fa-microchip"></i>

<h3>MTU</h3>

</div>

</div>

</section>

<!-- ==========================================
CALL TO ACTION
========================================== -->

<section class="cta">

<h2>

Need Help Choosing The Right Generator?

</h2>

<p>

Our experienced engineers will recommend the perfect generator according to your power requirements and budget.

</p>

<a href="contact.php" class="btn">

Get Free Consultation

</a>

</section>

<!-- ==========================================
FOOTER
========================================== -->

<footer>

<div class="footer-content">

<h2>Liberty Power Works</h2>

<p>

Industrial Generator Sales | Installation | Maintenance | Support

</p>

<div class="social">

<a href="#"><i class="fab fa-facebook-f"></i></a>

<a href="#"><i class="fab fa-instagram"></i></a>

<a href="#"><i class="fab fa-linkedin-in"></i></a>

<a href="#"><i class="fab fa-youtube"></i></a>

</div>

<p>

© <?php echo date("Y"); ?> Liberty Power Works. All Rights Reserved.

</p>

</div>

</footer>

<script src="script.js"></script>

</body>

</html>

