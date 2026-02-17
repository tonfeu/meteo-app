const express = require ("express");
const app = express();
const PORT = 3000;

const API_KEY = "2595fb433eaacae8b6284950d40888c0";
// ROUTE PRINCIPALLE
app.get("/meteo", async(req, res) => {
    const ville = req.query.ville;

    if(!ville){
        return res.send("Veillez entrer une ville");

    }

    try{
       const url = `https://api.openweathermap.org/data/2.5/weather?q=${ville}&appid=${API_KEY}&units=metric&lang=fr`;
       const reponse = await axios.get(url);
       const data = response.data;
       res.json({
        ville: data.name,
        temperature: data.main.temp,
        description: data.weather[0].description,
        pays: data.sys.country,
       });

    
    } catch (error){
        res.send("ville non trouver");
    }
    
});

app.get("/", (req, res) => {
  res.send("Bienvenue sur mon application météo 🌤️");
});
 // LANCER LE SERVEUR

 app.listen(PORT, () =>{
    console.log(`Serveur lance sur le port ${PORT} `);
 })
