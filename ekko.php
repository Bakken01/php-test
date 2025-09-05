<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="index.js"></script>
    <title>APP2000</title>
</head>

<body>

    <h1>Velkommen til Ekko (en lat webtjener)</h1>
	   <h2>Registrering</h2>

    <input type="text" id="bruker" placeholder="Brukernavn"/>
    <input type="text" id="epost" placeholder="Epost"/>
    <input type="text" id="passord" placeholder="Passord"/>
   <button type = "button" id="Knapp">Opprett Bruker</button>
    <div id = "mindiv">
    </div>
    <?php

    echo "<p>Du sendte meg følgende forespørsel:</p>";
	echo "<pre>";
    print_r($_REQUEST);
	echo "</pre>";


// Get the raw POST data
$json = file_get_contents('php://input');

// Decode JSON to PHP array
$data = json_decode($json, true);

// Save the data to a JSON file (overwrite each time)
file_put_contents('users.json', json_encode($data, JSON_PRETTY_PRINT));

// Respond to the client
echo "Data saved to users.json!";
    
    ?>

</body>

</html>