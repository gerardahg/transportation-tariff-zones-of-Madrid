//Una constante la cual es un objeto con los atributos a, b1, etc. Cada uno contiene un array con sus respectivas zonas
const madridZones = {
    a: [
        "madrid"
    ],
    b1: [
        "pozuelodealarcón",
        "alcorcón",
        "leganés",
        "getafe",
        "rivas-vaciamadrid",
        "sanfernandodehenares",
        "coslada",
        "paracuellosdejarama",
        "alcobendas",
        "sansebastiándelosreyes"
    ],
    b2: [
        "trescantos",
        "lasrozasdemadrid",
        "majadahonda",
        "boadilladelmonte",
        "villaviciosadeodón",
        "móstoles",
        "fuenlabrada",
        "parla",
        "pinto",
        "velilladesanantonio",
        "mejoradadelcampo",
        "torrejóndeardoz",
        "ajalvir"
    ],
    b3: [
        "alcaládehenares", "algete", "argandadelrey", 
        "arroyomolinos", "brunete", "ciempozuelos", 
        "cobeña", "colladovillalba", "colmenarviejo", 
        "colmenarejo", "daganzodearriba", "galapagar", 
        "griñón", "hoyodemanzanares", "humanesdemadrid", 
        "loeches", "moralejadeenmedio", "navalcarnero", 
        "sanagustíndelguadalix", "sanmartíndelavega", 
        "sansebastiándelosreyes", "urbanizaciónciudalcampo", 
        "torrejóndealzada", "torrejóndevelasco", 
        "torrelodones", "valdemoro", 
        "villanuevadelacañada", "villanuevadelpardillo", "moralzarzal",
        "torrejóndelacalzada"
    ],
    c1: [
        "elálamo", "alpedrete", "anchuelo",
        "aranjuez", "batres", "becerrildelasierra",
        "elboalo-cerceda-mataelpino", "camarmadeesteruelas", "camporeal",
        "casarrubuelos", "colladomediano", "cubasdelasagra",
        "chinchón", "elescorial", "fuenteelsazdejarama",
        "guadarrama", "manzanareselreal", "meco",
        "elmolar", "moralzarzal", "moratadetajuña",
        "pedrezuela", "peralesdetajuña", "pozuelodelrey",
        "quijorna", "ribatejada", "sanlorenzodeelescorial",
        "lossantosdelahumosa", "serranillosdelvalle", "sevillalanueva",
        "sotodelreal", "titulcia", "torresdelaalameda",
        "valdeavero", "valdemorillo", "valdeolmos-alalpardo",
        "valdetorresdejarama", "valverdedealcalá", "villaconejos",
        "villalbilla", "elboalo", "jurisdicciónmacomunadadeelbo", "fresnodetorote"
    ],
    c2: [
        "laacebeda", "alamedadelvalle", "aldeadelfresno", "ambite", "elatazar", 
        "belmontedetajo", "elberrueco", "berzosadellozoya", "braojos", "breadetajo", 
        "buitragodellozoya", "bustarviejo", "cabanillasdelasierra", "lacabrera", 
        "cadalsodelosvidrios", "canenciadelasierra", "carabaña", "cenicientos", "cercedilla", 
        "cerveradebuitrago", "chapinería", "colmenardeoreja", "colmenardelarroyo", "corpa", 
        "estremera", "fresnedillasdelaoliva", "fuentidueñadetajo", "gargantadelosmontes", 
        "gargantilladellozoyaypinilla", "gascones", "guadalixdelasierra", "lahiruela", "horcajodelasierra", 
        "horcajuelodelasierra", "lozoya", "lozoyuela-navas-sieteiglesias", "madarcos", 
        "mirafloresdelasierra", "losmolinos", "montejodelasierra", "navacerrada", "navalafuente", 
        "navalagamella", "navarredondaysanmamés", "navasdelrey", "nuevobaztán", "olmedadelasfuentes", 
        "oruscodetajuña", "patones", "pelayosdelapresa", "pezueladelastorres", "pinilladelvalle", 
        "pinuécar-gandullas", "prádenadelrincón", "puebladelasierra", "puentesviejas", "rascafría", 
        "redueña", "robledillodelajara", "robledodechavela", "robregordo", "rozasdepuertoreal", 
        "sanmartíndevaldeiglesias", "santamaríadelaalameda", "santorcaz", "lasernadelmonte", 
        "somosierra", "talamancadejarama", "tielmes", "torrelaguna", "torremochadejarama", 
        "valdaracete", "valdelaguna", "valdemanco", "valdemaqueda", "valdepiélagos", 
        "valdilecha", "elvellón", "venturada", "villadelprado", "villamanriquedetajo", 
        "villamanta", "villamantilla", "villanuevadeperales", "villardelolmo", "villarejodesalvanés", 
        "villaviejadellozoya", "zarzalejo", "canencia", "jurisdicciónmancomunadadecerd"
    ],
    e1: [
        "alamedadelasagra", "alovera", "añoverdetajo",
        "azuquecadehenares", "borox", "cabañasdelasagra",
        "camarena", "carranque", "casarrubiosdelmonte",
        "cedillodelcondado", "ciruelos", "cobeja",
        "elcasar", "elvisodesanjuan", "esquivias",
        "guadalajara", "illescas", "méntrida",
        "mesones(elcasar)", "numanciadelasagra", "ontígola",
        "palomeque", "pantoja", "pioz",
        "pozodeguadalajara", "seseña", "seseñanuevo",
        "torrejóndeley", "uceda", "ugena",
        "urbanizacióncalypofado(casarrubiosdelmonte)", "valdenuñofernández", "valmojado",
        "lasventasderetamosa", "villaluengadelasagra", "yeles",
        "yuncler", "yuncos", "torrejóndelrey"
    ],
    e2: [
        "ajofrín", "albares", "almoguera",
        "almorox", "arcicóllar", "argés",
        "azucaica", "bargas", "belinchón",
        "burguillosdetoledo", "camarenilla", "casadeuceda",
        "chozasdecanales", "cobisa", "dosbarrios",
        "elcubillodeuceda", "escalona", "fuensalida",
        "fuentesdelaalcarria", "gerindote", "guadamur",
        "huertadevaldecarábanos", "laguardia", "latorredeestebanhambrán",
        "layos", "lominchar", "magán",
        "maqueda", "matarrubia", "mocejón",
        "mondéjar", "nambroca", "noblejas",
        "novés", "ocaña", "olíasdelrey",
        "paredesdeescalona", "portillodetoledo", "quismondo",
        "recas", "sanjoaquín", "santacruzdelazarza",
        "santacruzdelretamar", "santaolalla", "santodomingo-caudilla",
        "taracena", "tarancón", "toledo",
        "torija", "torrijos", "trijueque",
        "urbanizaciónsansebastián", "valdenoches", "villamieldetoledo",
        "villarrubiadesantiago", "villasecadelasagra", "villatobas",
        "viñuelas", "yepes", "yunclillos",
        "zarzadetajo", "cabañasdeyepes", "illana"
    ]
};

//Lo mismo que la constante pasada pero esta contiene los estilos de cada zona
const styleZones = {
    a: { color: "black", fillColor: "#ff0000", fillOpacity: 0.5,  weight: 1 },
    b1: { color: "black", fillColor: "#105401", fillOpacity: 0.5,  weight: 1 },
    b2: { color: "black", fillColor: "#1d9902", fillOpacity: 0.5,  weight: 1 },
    b3: { color: "black", fillColor: "#2ef002", fillOpacity: 0.5,  weight: 1 },
    c1: { color: "black", fillColor: "#f0ac02", fillOpacity: 0.5,  weight: 1 },
    c2: { color: "black", fillColor: "#f0e402", fillOpacity: 0.5,  weight: 1 },
    e1: { color: "black", fillColor: "#0236f0", fillOpacity: 0.5,  weight: 1 },
    e2: { color: "black", fillColor: "#4a9ef7", fillOpacity: 0.5,  weight: 1 },
    default: { color: "black", fillColor: "white", fillOpacity: 0.5, weight: 1 }
};

//Una funcion la cual devolverá el estilo correspondiente para el poligono que corresponde a esa zona
function getZoneStyle(name4)
{
    //Lo que hacemos es recorrer las zonas y si esa zona contiene el nombre del parametro devuelve el estilo que corresponde
    for (const zone in madridZones) {
        if (madridZones[zone].includes(name4)) {
            return styleZones[zone];
        }
    }
    //Si no se encuentra el nombre, salimos del foreach y devolvemos el color default
    return styleZones['default'];
}

//Aqui se crea el mapa el cual guardamos en la constante 'map', el primer parametro es el nombre del mapa el cual lo usamos como id en el <div>, el segundo parametro es un objeto (opciones) en donde especificamos donde se ubica, el zoom, si debe tener limite, etc.
const map = L.map('map', {
    center: [40.4168, -3.7038],
    zoom: 9,
    maxBounds: [[-47.04197736432626, -111.767845377755], [76.59793386573577, 174.0524701662613]], //limite del mapa: 1er array SW, 2do array NW
    maxboundsViscosity: 1 //Que tan estricto debe ser el limite
});

//Añade las casillas del mapa a través de la api de openstreetmap, o sea, se encarga de la parte visual del mapa
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);

const markers = []; //En este array almacenaremos los markers que se hagan en el mapa para luego poder gestionarlos

//Esta es una funcion que trae la api, un buscador para poder buscar lugares en el mapa
L.Control.geocoder({
    //Se puede dejar este valor como true y hará la función de buscar por defecto pero si queremos modificarla (como hacer lo del fetch y que no haga zoom) hay que poner el valor como falso y modificarlo con la segunda función
    defaultMarkGeocode: false
}).on('markgeocode', async function (e) {
    const latlng = e.geocode.center;
    let marker = L.marker(latlng).addTo(map).bindPopup(e.geocode.name).openPopup();
    markers.push(marker);
    map.setView(latlng);

    const lat = latlng.lat;
    const lng = latlng.lng;
    search_log(lng, lat); //Creamos el log de la busqueda independientemente de si se encuentra online o no el usuario
    
    //Hacemos un POST a search_history.php para almacenar la busqueda en el historial si se encuentra la sesión de usuario iniciada
    if(loggedIn)
    {
        //Enviar datos al backend
        const search_query = e.geocode.name;
        const response = await fetch("/api/search_history.php", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({search_query, lat, lng})
        });
        const data = await response.json();
        console.log(data);
    }

}).addTo(map);

//Necesitamos una función asincrona debido a que llamamos a los datos de un archivo externo, si usamos await fuera de una función asincrona da error
let geojsonLayer = null; //Aqui se almacena el layer del geojson para poder gestionarlo luego
async function getGeoJsonA()
{
    try
    {
        //Hacemos el fetch del archivo con los poligonos y en 'data' utilizamos el response.json()
        let response = await fetch("madrid-level4.json");
        let data = await response.json();
        console.log(data);
        //Aqui añadimos los poligonos al mapa a través de la función L.geoJSON, en el segundo parametro es el objeto option en donde especificamos que hacer con cada poligono
        geojsonLayer = L.geoJSON(data, {
            //filter: filtramos los poligonos que no necesitamos, el archivo de los poligonos son de España entera, solo necesitamos los de Madrid
            filter: function(feature) {
                let name = feature.properties.NAME_4.toLowerCase();
                //Recorremos las zonas, si el nombre del poligono se encuentra en nuestra constante 'madridZones' devuelve true activando el poligono, si no se cumple el if devuelve false desactivando el poligono
                for (let zone in madridZones) {
                    if (madridZones[zone].includes(name) && feature.properties.NAME_1 == "ComunidaddeMadrid" || madridZones[zone].includes(name) && feature.properties.NAME_1 == "Castilla-LaMancha") {
                        feature.properties.zone = zone.toUpperCase();
                        return true;
                    }
                }
                return false;
            },
            //style: le agregamos el estilo al poligono a través de la función anterior
            style: function(feature) {
                return getZoneStyle(feature.properties.NAME_4.toLowerCase());
            },
            //onEachFeature; añadimos un popup a cada poligono el cual muestra su información al hacerle hover
            onEachFeature: function(feature, layer) {
                // ToolTip: Muestra la info y el mouse no interfiere con el popup
                const popupContent = `${feature.properties.NAME_4} | Zona: ${feature.properties.zone}`;

                layer.bindTooltip(popupContent, {
                    permanent: false,
                    direction: 'center',
                    opacity: 0.9
                });

                // 'mouseover' al hacer mouseover se le aplica un estilo al layer (poligono)
                layer.on('mouseover', function (e) {
                    layer.setStyle({
                        weight: 4,
                        fillOpacity: 0.7
                    });
                });

                // 'mouseout' al sacar el mouse fuera del layer (poligono) se reinicia su estilo al original
                layer.on('mouseout', function (e) {
                    geojsonLayer.resetStyle(layer);
                    layer.closePopup();
                });

            }
        }).addTo(map);
    }
    catch(error)
    {
        console.log("Error cargando el GeoJSON: "+ error);
    }
}
getGeoJsonA();

//Esta funcion toma la latitud y longitud de una busqueda y crea el log de la misma
async function search_log(lng, lat)
{
    //Revisamos en que zona (poligono) cae la busqueda a través de turf.js
    const pointer = turf.point([lng, lat]); //Esto crea un puntero en el mapa a través de la latitud y longitud
    let zone = "Otros";
    let municipality = null;
    //Recorremos los layers del mapa a través de una función de leaflet
    geojsonLayer.eachLayer(layer => {
        //Esta función automaticamente maneja poligonos y multipoligonos a través de su .feature (objeto que indica que tipo de poligono es, contiene los arrays con las coordenadas, etc.)
        if(turf.booleanPointInPolygon(pointer, layer.feature))
        {
            zone = layer.feature.properties.zone;
            municipality = layer.feature.properties.NAME_4;
            console.log("Busqueda realizada: Zona "+ zone +" municipalidad: "+ municipality);
        }
    });
    //Enviamos los datos de la busqueda al log
    const response = await fetch("/api/search_log.php", {
        method: "POST",
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify({zone, municipality})
    });
    const data = await response.json();
    console.log(data);
}