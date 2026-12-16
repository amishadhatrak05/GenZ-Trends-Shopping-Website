<?php

$products = [

["Casual Shirt",25],
["Formal Shirt",30],
["Women Top",18],
["Crop Top",22],
["Blue Jeans",35],
["Black Jeans",40]

];

foreach($products as $p){

echo "<h2>".$p[0]."</h2>";
echo "<p>Price: $".$p[1]."</p><hr>";

}

?>
