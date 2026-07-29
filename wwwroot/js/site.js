const storageKeys = {
  theme: "smart-weather-theme",
  unit: "smart-weather-unit",
  favourites: "smart-weather-favourites",
  recent: "smart-weather-recent",
  language: "smart-weather-language",
  accessibility: "smart-weather-accessibility",
  offlineSnapshot: "smart-weather-offline-snapshot"
};

const translations = {
  en: {
    search: "Search",
    useLocation: "Use My Location",
    compare: "Compare",
    listening: "Listening... try saying: weather in Durban",
    voiceUnsupported: "Voice search is not supported in this browser.",
    locationUnavailable: "Location is not available in this browser.",
    requestingLocation: "Requesting location permission...",
    permissionDenied: "Location permission was denied.",
    locationFailed: "Your location could not be detected.",
    heard: "Heard",
    voiceFailed: "Voice search could not hear clearly. Please try again.",
    noFavourites: "No favourite cities yet.",
    noRecent: "No recent searches yet."
  },
  zu: {
    search: "Sesha",
    useLocation: "Sebenzisa Indawo Yami",
    compare: "Qhathanisa",
    listening: "Ngilalele... zama ukuthi: weather in Durban",
    voiceUnsupported: "Ukusesha ngezwi akusekelwa kulesi siphequluli.",
    locationUnavailable: "Indawo ayitholakali kulesi siphequluli.",
    requestingLocation: "Kucelwa imvume yendawo...",
    permissionDenied: "Imvume yendawo inqatshiwe.",
    locationFailed: "Indawo yakho ayikwazanga ukutholwa.",
    heard: "Kuzwakele",
    voiceFailed: "Ukusesha ngezwi akuzwanga kahle. Sicela uzame futhi.",
    noFavourites: "Ayikho imizi eyintandokazi okwamanje.",
    noRecent: "Akukho usesho lwakamuva okwamanje."
  },
  af: {
    search: "Soek",
    useLocation: "Gebruik My Ligging",
    compare: "Vergelyk",
    listening: "Luister... probeer: weather in Durban",
    voiceUnsupported: "Stemsoektog word nie in hierdie blaaier ondersteun nie.",
    locationUnavailable: "Ligging is nie in hierdie blaaier beskikbaar nie.",
    requestingLocation: "Liggingtoestemming word aangevra...",
    permissionDenied: "Liggingtoestemming is geweier.",
    locationFailed: "Jou ligging kon nie opgespoor word nie.",
    heard: "Gehoor",
    voiceFailed: "Stemsoektog kon nie duidelik hoor nie. Probeer asseblief weer.",
    noFavourites: "Nog geen gunstelingstede nie.",
    noRecent: "Nog geen onlangse soektogte nie."
  }
};

const phraseTranslations = {
  zu: {
    "Menu": "Imenyu",
    "Close": "Vala",
    "Home": "Ikhaya",
    "Smart Weather": "Isimo Sezulu Esihlakaniphile",
    "Smart Weather System": "Uhlelo Lwesimo Sezulu Esihlakaniphile",
    "Weather Search": "Usesho Lwesimo Sezulu",
    "Welcome": "Siyakwamukela",
    "Good Morning": "Sawubona ekuseni",
    "Good Afternoon": "Sawubona emini",
    "Good Evening": "Sawubona kusihlwa",
    "Search a city or use your current location to view the 5-day forecast first, then explore current conditions and supporting details.": "Sesha idolobha noma usebenzise indawo yakho yamanje ukuze uqale ubone isibikezelo sezinsuku ezi-5, bese ubheka imininingwane yanamuhla.",
    "Ready for your local forecast?": "Usukulungele ukubona isibikezelo sendawo yakho?",
    "City name": "Igama ledolobha",
    "Search": "Sesha",
    "Use My Location": "Sebenzisa Indawo Yami",
    "📍 Current Location": "📍 Indawo Yamanje",
    "❤️ Save City": "❤️ Gcina Idolobha",
    "📤 Share Weather": "📤 Yabelana Ngesimo Sezulu",
    "🗺 Open Map": "🗺 Vula Imephu",
    "📄 Print PDF": "📄 Phrinta PDF",
    "📊 Summary": "📊 Isifinyezo",
    "Compare Two Cities": "Qhathanisa Amadolobha Amabili",
    "Loading weather...": "Kulayishwa isimo sezulu...",
    "Current Location": "Indawo Yamanje",
    "Compare Cities": "Qhathanisa Amadolobha",
    "Weather Maps": "Amamephu Esimo Sezulu",
    "Weather Alerts": "Izixwayiso Zesimo Sezulu",
    "Air Quality": "Ikhwalithi Yomoya",
    "Statistics": "Izibalo",
    "Settings": "Izilungiselelo",
    "About": "Mayelana",
    "Weather Forecast": "Isibikezelo Sezulu",
    "Smart Weather System Report": "Umbiko Wohlelo Lwesimo Sezulu",
    "City": "Idolobha",
    "Condition": "Isimo",
    "Plan from the 5-day outlook first, then check today's details.": "Qala ngesibikezelo sezinsuku ezi-5, bese uhlola imininingwane yanamuhla.",
    "Language": "Ulimi",
    "English": "IsiNgisi",
    "isiZulu": "isiZulu",
    "Afrikaans": "IsiBhunu",
    "Theme": "Itimu",
    "Light": "Okukhanyayo",
    "Dark": "Okumnyama",
    "Temperature unit": "Iyunithi yokushisa",
    "Print / PDF": "Phrinta / PDF",
    "Summary": "Isifinyezo",
    "Compare": "Qhathanisa",
    "Search by city": "Sesha ngedolobha",
    "Voice search": "Ukusesha ngezwi",
    "Mic": "Imakrofoni",
    "Main Forecast": "Isibikezelo Esiyinhloko",
    "5-Day Forecast": "Isibikezelo Sezinsuku Ezi-5",
    "Daily high, low, and dominant condition": "Okuphezulu, okuphansi, nesimo esivamile sosuku",
    "Daily High": "Okuphezulu Kosuku",
    "Daily Low": "Okuphansi Kosuku",
    "Current conditions": "Izimo zamanje",
    "Today": "Namuhla",
    "Coordinates:": "Amakhodineyithi:",
    "Marker uses your browser coordinates:": "Umaka usebenzisa amakhodineyithi esiphequluli sakho:",
    "Loaded from cache": "Kulayishwe kusilondolozi",
    "Updated": "Kubuyekezwe",
    "Feels like": "Kuzwakala njenge",
    "Smart Insight": "Ukuqonda Okuhlakaniphile",
    "Weather Advice": "Iseluleko Sezulu",
    "Rain is expected. Keep waterproof gear nearby.": "Kulindeleke imvula. Gcina izinto ezingangeni manzi eduze.",
    "Thunderstorms are possible. Monitor conditions before travelling.": "Izivunguvungu zingenzeka. Hlola izimo ngaphambi kokuhamba.",
    "Strong winds are expected. Secure loose outdoor items.": "Kulindeleke imimoya enamandla. Qinisa izinto zangaphandle ezingabambekile.",
    "Extreme heat risk. Stay hydrated and avoid prolonged sun exposure.": "Ingozi yokushisa kakhulu. Phuza amanzi futhi ugweme ilanga isikhathi eside.",
    "Very cold conditions. Dress warmly and check road conditions.": "Kubanda kakhulu. Gqoka kahle futhi uhlole izimo zomgwaqo.",
    "Rain is likely, so keep an umbrella nearby and plan extra travel time.": "Imvula ingenzeka, gcina isambulela eduze futhi uhlele isikhathi esengeziwe sokuhamba.",
    "Winds are strong today. Outdoor plans may need extra caution.": "Umoya unamandla namuhla. Izinhlelo zangaphandle zingadinga ukuqaphela.",
    "It is warm today. Hydrate well and use sun protection outdoors.": "Kufudumele namuhla. Phuza amanzi futhi usebenzise ukuvikelwa elangeni.",
    "Conditions look comfortable for normal outdoor activities.": "Izimo zibukeka zilungele imisebenzi yangaphandle ejwayelekile.",
    "Suggestion": "Isiphakamiso",
    "What To Carry": "Okumele Ukuphathe",
    "Umbrella, light jacket, and waterproof shoes.": "Isambulela, ijakhethi elula, nezicathulo ezingangeni manzi.",
    "Hat, sunscreen, water bottle, and short sleeves.": "Isigqoko, isivikeli selanga, ibhodlela lamanzi, nemikhono emifushane.",
    "Warm jacket, scarf, and closed shoes.": "Ijakhethi efudumele, isikhafu, nezicathulo ezivaliwe.",
    "Comfortable layers and a light jacket for later.": "Izingubo ezilula ngokwendlalelo nejakehethi elula kamuva.",
    "AI Weather Assistant": "Umsizi Wesimo Sezulu",
    "Ask About Your Forecast": "Buza Ngesibikezelo Sakho",
    "Ask": "Buza",
    "I am going to Cape Town in 10 days. What should I expect?": "Ngiya eCape Town ezinsukwini eziyi-10. Yini engingayilindela?",
    "Ask about trips, rain, clothing, the best day to travel, or another city.": "Buza ngohambo, imvula, izingubo, usuku olungcono lokuhamba, noma elinye idolobha.",
    "Ask anything about weather, climate, forecasts, trips, clothing, rain, wind, or outdoor activities.": "Buza noma yini ngesimo sezulu, iklayimethi, izibikezelo, uhambo, izingubo, imvula, umoya, noma imisebenzi yangaphandle.",
    "Checking the forecast and planning advice...": "Ngihlola isibikezelo neseluleko sokuhlela...",
    "I could not prepare an answer yet. Please try again.": "Angikwazanga ukulungisa impendulo okwamanje. Sicela uzame futhi.",
    "Ask a question like \"Is today good for jogging?\" or \"Should I wear a jacket?\"": "Buza umbuzo ofana nokuthi \"Namuhla kulungele ukugijima?\" noma \"Ngigqoke ijakhethi?\"",
    "Yes, take an umbrella. Rain is showing in the current conditions.": "Yebo, thatha isambulela. Imvula ibonakala ezimeni zamanje.",
    "An umbrella is probably not needed right now, but keep checking if clouds build up.": "Isambulela cishe asidingeki manje, kodwa qhubeka uhlola uma amafu anda.",
    "Yes, it looks good for jogging. Conditions are fairly comfortable.": "Yebo, kubukeka kukuhle ukugijima. Izimo zikhululekile.",
    "Jogging may be less comfortable today because of rain, heat, storms, or wind.": "Ukugijima kungase kungakhululeki namuhla ngenxa yemvula, ukushisa, izivunguvungu, noma umoya.",
    "looks like the best travel day based on the weekly temperature trend.": "kubukeka kuwusuku olungcono lokuhamba ngokwethrendi yokushisa yeviki.",
    "A light jacket is a good idea.": "Ijakhethi elula ingumqondo omuhle.",
    "You probably do not need a jacket for the warmest part of the day.": "Cishe awudingi ijakhethi ngesikhathi esifudumele sosuku.",
    "Tomorrow's high is about": "Okuphezulu kwakusasa cishe kungu",
    "degrees Celsius": "amadigri Celsius",
    "Tomorrow's forecast is not available yet.": "Isibikezelo sakusasa asikatholakali.",
    "Based on the forecast, check rain, wind, and temperature first. The 5-day forecast above is the best planning view.": "Ngokwesibikezelo, qala uhlole imvula, umoya, nokushisa. Isibikezelo sezinsuku ezi-5 ngenhla sisiza kakhulu ekuhleleni.",
    "Key Details": "Imininingwane Ebalulekile",
    "Only the most useful readings at a glance": "Izilinganiso ezibaluleke kakhulu ngokushesha",
    "Temperature": "Izinga Lokushisa",
    "Feels Like": "Kuzwakala Njenge",
    "Humidity": "Umswakama",
    "Wind Speed": "Ijubane Lomoya",
    "Wind": "Umoya",
    "Pressure": "Ingcindezi",
    "Visibility": "Ukubonakala",
    "Cloud Cover": "Ukumbozwa Amafu",
    "Sunrise": "Ukuphuma Kwelanga",
    "Sunset": "Ukushona Kwelanga",
    "Day Length": "Ubude Bosuku",
    "Moon Phase": "Isigaba Senyanga",
    "Moonrise": "Ukuphuma Kwenyanga",
    "Moonset": "Ukushona Kwenyanga",
    "Good Day For": "Usuku Oluhle Lokwenza",
    "Activity suitability": "Ukufaneleka kwemisebenzi",
    "Walking": "Ukuhamba",
    "Cycling": "Ukugibela ibhayisikili",
    "Running": "Ukugijima",
    "Driving": "Ukushayela",
    "Picnic": "Ipikiniki",
    "Great": "Kuhle kakhulu",
    "Good": "Kuhle",
    "Caution": "Qaphela",
    "Careful": "Qaphela",
    "Excellent": "Kuhle kakhulu",
    "Maybe": "Mhlawumbe",
    "Hourly Forecast": "Isibikezelo Ngehora",
    "Next 36 hours": "Amahora angu-36 alandelayo",
    "Trends": "Amathrendi",
    "Map": "Imephu",
    "Saved and Recent Cities": "Amadolobha Agciniwe Nawakamuva",
    "Add current city": "Engeza idolobha lamanje",
    "Favourites": "Izintandokazi",
    "Recent Searches": "Usesho Lwakamuva",
    "Search City": "Sesha Idolobha",
    "Add Favourite": "Engeza Intandokazi",
    "Share Weather": "Yabelana Ngesimo Sezulu",
    "Refresh Weather": "Vuselela Isimo Sezulu",
    "Share Weather Card": "Yabelana Ngekhadi Lesimo Sezulu",
    "Download Card": "Landa Ikhadi",
    "Share": "Yabelana",
    "Weather Comparison": "Ukuqhathanisa Isimo Sezulu",
    "First city": "Idolobha lokuqala",
    "Second city": "Idolobha lesibili",
    "Weekly Forecast Comparison": "Ukuqhathanisa Isibikezelo Seviki",
    "AQI": "AQI",
    "Weather Trends": "Amathrendi Esimo Sezulu",
    "A clean statistics workspace for temperature, humidity, wind, pressure, and rainfall trends.": "Indawo yezibalo ehlanzekile yamathrendi okushisa, umswakama, umoya, ingcindezi, nemvula.",
    "A quick analytics view for temperature, humidity, wind, pressure, rainfall, and weekly averages.": "Ukubuka okusheshayo kwezibalo zokushisa, umswakama, umoya, ingcindezi, imvula, nezilinganiso zeviki.",
    "Temperature and Rainfall": "Ukushisa Nemvula",
    "Wind and Pressure": "Umoya Nengcindezi",
    "Rainfall": "Imvula",
    "Temperature Trend": "Ithrendi Yokushisa",
    "Humidity Trend": "Ithrendi Yomswakama",
    "Wind Trend": "Ithrendi Yomoya",
    "Pressure Trend": "Ithrendi Yengcindezi",
    "Rainfall Trend": "Ithrendi Yemvula",
    "Weekly Averages": "Izilinganiso Zeviki",
    "Interactive Weather Layers": "Izendlalelo Zemephu Ezisebenzisanayo",
    "Explore rain radar, temperature, wind, clouds, storms, and radar-style map layers.": "Hlola irada yemvula, ukushisa, umoya, amafu, izivunguvungu, nezendlalelo zemephu zohlobo lwerada.",
    "Switch between rain, temperature, wind, cloud, storm, and radar views on a live map.": "Shintsha phakathi kokubuka imvula, ukushisa, umoya, amafu, izivunguvungu, nerada kumephu ebukhoma.",
    "Map Layers": "Izendlalelo Zemephu",
    "Choose a view": "Khetha ukubuka",
    "Rain radar highlights likely wet zones and storm movement.": "Irada yemvula ibonisa izindawo ezingase zibe manzi nokunyakaza kwezivunguvungu.",
    "Temperature view shows warmer and cooler areas across the region.": "Ukubuka ukushisa kubonisa izindawo ezifudumele nezibandayo esifundeni.",
    "Wind view helps you check exposed travel and outdoor activity risk.": "Ukubuka umoya kusiza ukuhlola ubungozi bokuhamba nemisebenzi yangaphandle.",
    "Cloud view shows likely cloud cover and overcast areas.": "Ukubuka amafu kubonisa ukumbozwa kwamafu nezindawo ezimboziwe.",
    "Storm view focuses on thunderstorm risk zones.": "Ukubuka izivunguvungu kugxila ezindaweni ezinobungozi.",
    "Radar view combines rain intensity with short-range movement.": "Ukubuka irada kuhlanganisa amandla emvula nokunyakaza okufushane.",
    "Map library could not load. Check your internet connection and refresh this page.": "Umtapo wemephu awukwazanga ukulayisha. Hlola uxhumano lwe-inthanethi bese uvuselela ikhasi.",
    "Rain Radar": "Irada Yemvula",
    "Rain": "Imvula",
    "Clouds": "Amafu",
    "Storms": "Izivunguvungu",
    "Radar": "Irada",
    "Layer preview ready for live map integration.": "Ukubuka kuqala kwesendlalelo kulungele imephu ebukhoma.",
    "App Preferences": "Okuthandwayo Kohlelo",
    "Alerts": "Izixwayiso",
    "Weather Warnings": "Izixwayiso Zesimo Sezulu",
    "Elegant warning cards for conditions that need attention.": "Amakhadi ezixwayiso acacile ezimo ezidinga ukunakwa.",
    "This page explains the main weather risks and what action to take when they appear in your forecast.": "Leli khasi lichaza ubungozi obukhulu besimo sezulu nokuthi yini ongayenza uma buvela esibikezelweni sakho.",
    "Heavy Rain Expected": "Kulindeleke Imvula Enamandla",
    "Strong Winds": "Imimoya Enamandla",
    "Thunderstorm Warning": "Isixwayiso Sesivunguvungu",
    "Heatwave Risk": "Ingozi Yokushisa Okukhulu",
    "Flood Watch": "Ukuqapha Izikhukhula",
    "Lightning Risk": "Ingozi Yombani",
    "Warning": "Isixwayiso",
    "High": "Phezulu",
    "Medium": "Phakathi",
    "Meaning:": "Incazelo:",
    "Action:": "Isenzo:",
    "Roads may flood quickly and visibility can drop.": "Imigwaqo ingagcwala ngokushesha futhi ukubonakala kwehle.",
    "Carry rain gear, avoid low bridges, and allow extra travel time.": "Phatha izinto zemvula, gwema amabhuloho aphansi, futhi uhlele isikhathi esengeziwe.",
    "Loose outdoor items and high-profile vehicles may be affected.": "Izinto zangaphandle ezingaboshiwe nezimoto ezinde zingathinteka.",
    "Secure outdoor furniture and take care on exposed roads.": "Qinisa ifenisha yangaphandle futhi uqaphele emigwaqeni evulekile.",
    "Lightning, sudden rain, and gusty winds are possible.": "Umbani, imvula engazelelwe, nemimoya enamandla kungenzeka.",
    "Move indoors and avoid open fields or tall isolated trees.": "Ngena ngaphakathi futhi ugweme amasimu avulekile noma izihlahla ezinde zodwa.",
    "Long outdoor exposure can cause heat stress.": "Ukuhlala ngaphandle isikhathi eside kungadala ukukhathala kokushisa.",
    "Hydrate often, use shade, and avoid midday outdoor activity.": "Phuza amanzi njalo, sebenzisa umthunzi, futhi gwema imisebenzi yasemini ngaphandle.",
    "Streams, drains, and low roads may become unsafe.": "Imifudlana, imisele, nemigwaqo ephansi kungaba yingozi.",
    "Do not drive through flooded roads and follow local updates.": "Ungashayeli emigwaqeni egcwele amanzi futhi landela izibuyekezo zendawo.",
    "Outdoor activity becomes dangerous during active strikes.": "Imisebenzi yangaphandle iba yingozi ngesikhathi sombani.",
    "Pause sport, construction, and field work until the storm passes.": "Misa ezemidlalo, ukwakha, nomsebenzi wensimu kuze kudlule isivunguvungu.",
    "Monitor local updates and plan accordingly.": "Landela izibuyekezo zendawo futhi uhlele ngokufanele.",
    "Air Quality Index": "Inkomba Yekhwalithi Yomoya",
    "Track AQI, PM2.5, PM10, carbon monoxide, ozone, and health recommendations.": "Landela i-AQI, PM2.5, PM10, i-carbon monoxide, i-ozone, nezincomo zezempilo.",
    "Low": "Phansi",
    "Normal": "Kujwayelekile",
    "Moderate": "Kuphakathi",
    "Advice": "Iseluleko",
    "Safe outdoors": "Kuphephile ngaphandle",
    "Units": "Amayunithi",
    "Use the dashboard theme toggle for light or dark mode.": "Sebenzisa inkinobho yetimu ukuze ukhethe ukukhanya noma ubumnyama.",
    "Switch between Celsius, Fahrenheit, and Kelvin on the forecast screen.": "Shintsha phakathi kwe-Celsius, Fahrenheit, ne-Kelvin esikrinini sesibikezelo.",
    "Choose English, isiZulu, or Afrikaans on the dashboard.": "Khetha isiNgisi, isiZulu, noma isiBhunu kudeshibhodi.",
    "Use browser location permission for precise local weather.": "Sebenzisa imvume yendawo yesiphequluli ukuze uthole isimo sezulu sendawo ngokunembile.",
    "A polished ASP.NET MVC weather application with live forecasts, current location, favourites, smart insights, maps, comparisons, and shareable weather cards.": "Uhlelo lwe-ASP.NET MVC lwesimo sezulu olucijile olunokubikezela okubukhoma, indawo yamanje, izintandokazi, ukuqonda okuhlakaniphile, amamephu, ukuqhathanisa, namakhadi okwabelana.",
    "Location": "Indawo",
    "NASA.NET": "NASA.NET"
  },
  af: {
    "Menu": "Kieslys",
    "Close": "Maak toe",
    "Home": "Tuis",
    "Smart Weather": "Slim Weer",
    "Smart Weather System": "Slim Weerstelsel",
    "Weather Search": "Weersoektog",
    "Welcome": "Welkom",
    "Good Morning": "Goeie More",
    "Good Afternoon": "Goeie Middag",
    "Good Evening": "Goeie Naand",
    "Search a city or use your current location to view the 5-day forecast first, then explore current conditions and supporting details.": "Soek 'n stad of gebruik jou huidige ligging om eers die 5-dag voorspelling te sien, en kyk dan na huidige toestande en besonderhede.",
    "Ready for your local forecast?": "Gereed vir jou plaaslike voorspelling?",
    "City name": "Stadnaam",
    "Search": "Soek",
    "Use My Location": "Gebruik My Ligging",
    "📍 Current Location": "📍 Huidige Ligging",
    "❤️ Save City": "❤️ Stoor Stad",
    "📤 Share Weather": "📤 Deel Weer",
    "🗺 Open Map": "🗺 Maak Kaart Oop",
    "📄 Print PDF": "📄 Druk PDF",
    "📊 Summary": "📊 Opsomming",
    "Compare Two Cities": "Vergelyk Twee Stede",
    "Loading weather...": "Weer word gelaai...",
    "Current Location": "Huidige Ligging",
    "Compare Cities": "Vergelyk Stede",
    "Weather Maps": "Weerkaarte",
    "Weather Alerts": "Weerwaarskuwings",
    "Air Quality": "Luggehalte",
    "Statistics": "Statistiek",
    "Settings": "Instellings",
    "About": "Oor",
    "Weather Forecast": "Weervoorspelling",
    "Smart Weather System Report": "Slim Weerstelsel Verslag",
    "City": "Stad",
    "Condition": "Toestand",
    "Plan from the 5-day outlook first, then check today's details.": "Begin met die 5-dag vooruitblik en kyk daarna na vandag se besonderhede.",
    "Language": "Taal",
    "English": "Engels",
    "isiZulu": "isiZulu",
    "Afrikaans": "Afrikaans",
    "Theme": "Tema",
    "Light": "Lig",
    "Dark": "Donker",
    "Temperature unit": "Temperatuureenheid",
    "Print / PDF": "Druk / PDF",
    "Summary": "Opsomming",
    "Compare": "Vergelyk",
    "Search by city": "Soek volgens stad",
    "Voice search": "Stemsoektog",
    "Mic": "Mikrofoon",
    "Main Forecast": "Hoofvoorspelling",
    "5-Day Forecast": "5-Dag Voorspelling",
    "Daily high, low, and dominant condition": "Daaglikse hoog, laag en dominante toestand",
    "Daily High": "Daaglikse Hoog",
    "Daily Low": "Daaglikse Laag",
    "Current conditions": "Huidige toestande",
    "Today": "Vandag",
    "Coordinates:": "Koordinate:",
    "Marker uses your browser coordinates:": "Merker gebruik jou blaaierkoordinate:",
    "Loaded from cache": "Uit kas gelaai",
    "Updated": "Bygewerk",
    "Feels like": "Voel soos",
    "Smart Insight": "Slim Insig",
    "Weather Advice": "Weeradvies",
    "Rain is expected. Keep waterproof gear nearby.": "Reen word verwag. Hou waterdigte toerusting naby.",
    "Thunderstorms are possible. Monitor conditions before travelling.": "Donderstorms is moontlik. Hou toestande dop voordat jy reis.",
    "Strong winds are expected. Secure loose outdoor items.": "Sterk wind word verwag. Maak los buite-items vas.",
    "Extreme heat risk. Stay hydrated and avoid prolonged sun exposure.": "Uiterste hittegevaar. Drink water en vermy lang sonblootstelling.",
    "Very cold conditions. Dress warmly and check road conditions.": "Baie koue toestande. Trek warm aan en kyk padtoestande.",
    "Rain is likely, so keep an umbrella nearby and plan extra travel time.": "Reen is waarskynlik, hou 'n sambreel naby en beplan ekstra reistyd.",
    "Winds are strong today. Outdoor plans may need extra caution.": "Die wind is vandag sterk. Buitelugplanne vra ekstra versigtigheid.",
    "It is warm today. Hydrate well and use sun protection outdoors.": "Dit is warm vandag. Drink genoeg water en gebruik sonbeskerming buite.",
    "Conditions look comfortable for normal outdoor activities.": "Toestande lyk gemaklik vir gewone buitelugaktiwiteite.",
    "Suggestion": "Voorstel",
    "What To Carry": "Wat Om Saam Te Neem",
    "Umbrella, light jacket, and waterproof shoes.": "Sambreel, ligte baadjie en waterdigte skoene.",
    "Hat, sunscreen, water bottle, and short sleeves.": "Hoed, sonskerm, waterbottel en kort moue.",
    "Warm jacket, scarf, and closed shoes.": "Warm baadjie, serp en toe skoene.",
    "Comfortable layers and a light jacket for later.": "Gemaklike lae en 'n ligte baadjie vir later.",
    "AI Weather Assistant": "Slim Weerassistent",
    "Ask About Your Forecast": "Vra Oor Jou Voorspelling",
    "Ask": "Vra",
    "I am going to Cape Town in 10 days. What should I expect?": "Ek gaan oor 10 dae Kaapstad toe. Wat moet ek verwag?",
    "Ask about trips, rain, clothing, the best day to travel, or another city.": "Vra oor reise, reen, klere, die beste reisdag, of 'n ander stad.",
    "Ask anything about weather, climate, forecasts, trips, clothing, rain, wind, or outdoor activities.": "Vra enigiets oor weer, klimaat, voorspellings, reise, klere, reen, wind of buitelugaktiwiteite.",
    "Checking the forecast and planning advice...": "Voorspelling en beplanningsadvies word nagegaan...",
    "I could not prepare an answer yet. Please try again.": "Ek kon nog nie 'n antwoord voorberei nie. Probeer asseblief weer.",
    "Ask a question like \"Is today good for jogging?\" or \"Should I wear a jacket?\"": "Vra iets soos \"Is vandag goed vir draf?\" of \"Moet ek 'n baadjie dra?\"",
    "Yes, take an umbrella. Rain is showing in the current conditions.": "Ja, neem 'n sambreel. Reen wys in die huidige toestande.",
    "An umbrella is probably not needed right now, but keep checking if clouds build up.": "'n Sambreel is waarskynlik nie nou nodig nie, maar kyk weer as wolke opbou.",
    "Yes, it looks good for jogging. Conditions are fairly comfortable.": "Ja, dit lyk goed vir draf. Toestande is redelik gemaklik.",
    "Jogging may be less comfortable today because of rain, heat, storms, or wind.": "Draf kan vandag minder gemaklik wees weens reen, hitte, storms of wind.",
    "looks like the best travel day based on the weekly temperature trend.": "lyk soos die beste reisdag volgens die weeklikse temperatuurtrend.",
    "A light jacket is a good idea.": "'n Ligte baadjie is 'n goeie idee.",
    "You probably do not need a jacket for the warmest part of the day.": "Jy het waarskynlik nie 'n baadjie nodig vir die warmste deel van die dag nie.",
    "Tomorrow's high is about": "More se hoogtepunt is ongeveer",
    "degrees Celsius": "grade Celsius",
    "Tomorrow's forecast is not available yet.": "More se voorspelling is nog nie beskikbaar nie.",
    "Based on the forecast, check rain, wind, and temperature first. The 5-day forecast above is the best planning view.": "Volgens die voorspelling, kyk eers na reen, wind en temperatuur. Die 5-dag voorspelling hierbo is die beste beplanningsaansig.",
    "Key Details": "Belangrike Besonderhede",
    "Only the most useful readings at a glance": "Net die nuttigste lesings in een oogopslag",
    "Temperature": "Temperatuur",
    "Feels Like": "Voel Soos",
    "Humidity": "Humiditeit",
    "Wind Speed": "Windsnelheid",
    "Wind": "Wind",
    "Pressure": "Druk",
    "Visibility": "Sigbaarheid",
    "Cloud Cover": "Wolkbedekking",
    "Sunrise": "Sonsopkoms",
    "Sunset": "Sonsondergang",
    "Day Length": "Daglengte",
    "Moon Phase": "Maanfase",
    "Moonrise": "Maanopkoms",
    "Moonset": "Maanondergang",
    "Good Day For": "Goeie Dag Vir",
    "Activity suitability": "Aktiwiteitsgeskiktheid",
    "Walking": "Stap",
    "Cycling": "Fietsry",
    "Running": "Draf",
    "Driving": "Bestuur",
    "Picnic": "Piekniek",
    "Great": "Baie goed",
    "Good": "Goed",
    "Caution": "Versigtig",
    "Careful": "Wees versigtig",
    "Excellent": "Uitstekend",
    "Maybe": "Miskien",
    "Hourly Forecast": "Uurlikse Voorspelling",
    "Next 36 hours": "Volgende 36 uur",
    "Trends": "Tendense",
    "Map": "Kaart",
    "Saved and Recent Cities": "Gestoorde en Onlangse Stede",
    "Add current city": "Voeg huidige stad by",
    "Favourites": "Gunstelinge",
    "Recent Searches": "Onlangse Soektogte",
    "Search City": "Soek Stad",
    "Add Favourite": "Voeg Gunsteling By",
    "Share Weather": "Deel Weer",
    "Refresh Weather": "Verfris Weer",
    "Share Weather Card": "Deel Weerkaart",
    "Download Card": "Laai Kaart Af",
    "Share": "Deel",
    "Weather Comparison": "Weervergelyking",
    "First city": "Eerste stad",
    "Second city": "Tweede stad",
    "Weekly Forecast Comparison": "Weeklikse Voorspellingsvergelyking",
    "AQI": "LGI",
    "Weather Trends": "Weertendense",
    "A clean statistics workspace for temperature, humidity, wind, pressure, and rainfall trends.": "'n Skoon statistiekruimte vir temperatuur-, humiditeit-, wind-, druk- en reenvaltendense.",
    "A quick analytics view for temperature, humidity, wind, pressure, rainfall, and weekly averages.": "'n Vinnige analitiese aansig vir temperatuur, humiditeit, wind, druk, reenval en weeklikse gemiddeldes.",
    "Temperature and Rainfall": "Temperatuur en Reenval",
    "Wind and Pressure": "Wind en Druk",
    "Rainfall": "Reenval",
    "Temperature Trend": "Temperatuurtrend",
    "Humidity Trend": "Humiditeittrend",
    "Wind Trend": "Windtrend",
    "Pressure Trend": "Druktrend",
    "Rainfall Trend": "Reenvaltrend",
    "Weekly Averages": "Weeklikse Gemiddeldes",
    "Interactive Weather Layers": "Interaktiewe Weerlae",
    "Explore rain radar, temperature, wind, clouds, storms, and radar-style map layers.": "Verken reenradar, temperatuur, wind, wolke, storms en radarstyl kaartlae.",
    "Switch between rain, temperature, wind, cloud, storm, and radar views on a live map.": "Wissel tussen reen-, temperatuur-, wind-, wolk-, storm- en radaraansigte op 'n lewendige kaart.",
    "Map Layers": "Kaartlae",
    "Choose a view": "Kies 'n aansig",
    "Rain radar highlights likely wet zones and storm movement.": "Reenradar wys waarskynlike nat gebiede en stormbeweging.",
    "Temperature view shows warmer and cooler areas across the region.": "Temperatuuraansig wys warmer en koeler gebiede in die streek.",
    "Wind view helps you check exposed travel and outdoor activity risk.": "Windaansig help om reis- en buitelugrisiko te beoordeel.",
    "Cloud view shows likely cloud cover and overcast areas.": "Wolkaansig wys waarskynlike wolkbedekking en bewolkte gebiede.",
    "Storm view focuses on thunderstorm risk zones.": "Stormaansig fokus op donderstormrisikogebiede.",
    "Radar view combines rain intensity with short-range movement.": "Radaraansig kombineer reenintensiteit met kortafstandbeweging.",
    "Map library could not load. Check your internet connection and refresh this page.": "Die kaartbiblioteek kon nie laai nie. Gaan jou internetverbinding na en verfris die bladsy.",
    "Rain Radar": "Reenradar",
    "Rain": "Reen",
    "Clouds": "Wolke",
    "Storms": "Storms",
    "Radar": "Radar",
    "Layer preview ready for live map integration.": "Laagvoorskou is gereed vir lewendige kaartintegrasie.",
    "App Preferences": "Programvoorkeure",
    "Alerts": "Waarskuwings",
    "Weather Warnings": "Weerwaarskuwings",
    "Elegant warning cards for conditions that need attention.": "Netjiese waarskuwingskaarte vir toestande wat aandag nodig het.",
    "This page explains the main weather risks and what action to take when they appear in your forecast.": "Hierdie bladsy verduidelik die belangrikste weerrisiko's en watter aksie om te neem wanneer dit in jou voorspelling verskyn.",
    "Heavy Rain Expected": "Swaar Reen Verwag",
    "Strong Winds": "Sterk Wind",
    "Thunderstorm Warning": "Donderstormwaarskuwing",
    "Heatwave Risk": "Hittegolf Risiko",
    "Flood Watch": "Vloedwag",
    "Lightning Risk": "Weerlig Risiko",
    "Warning": "Waarskuwing",
    "High": "Hoog",
    "Medium": "Medium",
    "Meaning:": "Betekenis:",
    "Action:": "Aksie:",
    "Roads may flood quickly and visibility can drop.": "Paaie kan vinnig oorstroom en sigbaarheid kan daal.",
    "Carry rain gear, avoid low bridges, and allow extra travel time.": "Neem reentoerusting saam, vermy lae brue en beplan ekstra reistyd.",
    "Loose outdoor items and high-profile vehicles may be affected.": "Los buite-items en hoe voertuie kan geraak word.",
    "Secure outdoor furniture and take care on exposed roads.": "Maak buitemeubels vas en wees versigtig op oop paaie.",
    "Lightning, sudden rain, and gusty winds are possible.": "Weerlig, skielike reen en rukwinde is moontlik.",
    "Move indoors and avoid open fields or tall isolated trees.": "Beweeg binnenshuis en vermy oop velde of hoe alleenstaande bome.",
    "Long outdoor exposure can cause heat stress.": "Lang blootstelling buite kan hittestres veroorsaak.",
    "Hydrate often, use shade, and avoid midday outdoor activity.": "Drink gereeld water, gebruik skadu en vermy middagaktiwiteit buite.",
    "Streams, drains, and low roads may become unsafe.": "Strome, dreine en lae paaie kan onveilig raak.",
    "Do not drive through flooded roads and follow local updates.": "Moenie deur oorstroomde paaie ry nie en volg plaaslike opdaterings.",
    "Outdoor activity becomes dangerous during active strikes.": "Buitelugaktiwiteit raak gevaarlik tydens aktiewe weerlig.",
    "Pause sport, construction, and field work until the storm passes.": "Stop sport, konstruksie en veldwerk totdat die storm verby is.",
    "Monitor local updates and plan accordingly.": "Hou plaaslike opdaterings dop en beplan daarvolgens.",
    "Air Quality Index": "Luggehalte-indeks",
    "Track AQI, PM2.5, PM10, carbon monoxide, ozone, and health recommendations.": "Volg LGI, PM2.5, PM10, koolstofmonoksied, osoon en gesondheidsaanbevelings.",
    "Low": "Laag",
    "Normal": "Normaal",
    "Moderate": "Matig",
    "Advice": "Advies",
    "Safe outdoors": "Veilig buite",
    "Units": "Eenhede",
    "Use the dashboard theme toggle for light or dark mode.": "Gebruik die tema-skakelaar vir ligte of donker modus.",
    "Switch between Celsius, Fahrenheit, and Kelvin on the forecast screen.": "Wissel tussen Celsius, Fahrenheit en Kelvin op die voorspellingskerm.",
    "Choose English, isiZulu, or Afrikaans on the dashboard.": "Kies Engels, isiZulu of Afrikaans op die dashboard.",
    "Use browser location permission for precise local weather.": "Gebruik blaaier-liggingtoestemming vir presiese plaaslike weer.",
    "A polished ASP.NET MVC weather application with live forecasts, current location, favourites, smart insights, maps, comparisons, and shareable weather cards.": "'n Afgeronde ASP.NET MVC weerprogram met lewendige voorspellings, huidige ligging, gunstelinge, slim insigte, kaarte, vergelykings en deelbare weerkaarte.",
    "Location": "Ligging",
    "NASA.NET": "NASA.NET"
  }
};

// Core interface translations for every selectable South African language.
// Forecast descriptions remain supplied by the weather provider, while the app controls below change immediately.
Object.assign(phraseTranslations, {
  xh: { "Smart Weather": "Imozulu Ehlakaniphile", "Weather Maps": "Iimephu Zemozulu", "Interactive Weather Layers": "Imigangatho Yemozulu Esebenzisanayo", "Choose a view": "Khetha umbono", "Rain Radar": "Irada Yemvula", "Temperature": "Iqondo lobushushu", "Wind": "Umoya", "Clouds": "Amafu", "Storms": "Izaqhwithi", "Search": "Khangela", "Overview": "Isishwankathelo", "Compare": "Thelekisa", "Settings": "Iisetingi", "Language": "Ulwimi", "Location": "Indawo", "Use My Location": "Sebenzisa Indawo Yam", "App Preferences": "Okukhethwa Lusetyenziso", "Accessibility": "Ufikeleleko", "Export report": "Thumela ingxelo" },
  nso: { "Smart Weather": "Boemo bja Leratadima bjo Bohlale", "Weather Maps": "Dimepe tša Leratadima", "Interactive Weather Layers": "Mekhabo ya Leratadima ye e Sebelanago", "Choose a view": "Kgetha pono", "Rain Radar": "Radara ya Pula", "Temperature": "Mogote", "Wind": "Moya", "Clouds": "Maru", "Storms": "Ledimo", "Search": "Nyaka", "Overview": "Kakaretšo", "Compare": "Bapetša", "Settings": "Dipeakanyo", "Language": "Polelo", "Location": "Lefelo", "Use My Location": "Šomiša Lefelo la ka", "App Preferences": "Dikganyogo tša Tirišo", "Accessibility": "Go fihlelelega", "Export report": "Romela pego" },
  tn: { "Smart Weather": "Maemo a Bosa a Botlhale", "Weather Maps": "Dimmapa tsa Bosa", "Interactive Weather Layers": "Dikarolo tsa Bosa tse di Dirisanang", "Choose a view": "Tlhopha pono", "Rain Radar": "Radar ya Pula", "Temperature": "Mogote", "Wind": "Phefo", "Clouds": "Maru", "Storms": "Ditsuatsue", "Search": "Batla", "Overview": "Kakaretso", "Compare": "Bapisa", "Settings": "Dipeakanyo", "Language": "Puo", "Location": "Lefelo", "Use My Location": "Dirisa Lefelo la me", "App Preferences": "Dikgetho tsa Tirisiso", "Accessibility": "Phitlhelelo", "Export report": "Romela pego" },
  st: { "Smart Weather": "Boemo ba Leholimo bo Bohlale", "Weather Maps": "Limmapa tsa Boemo ba Leholimo", "Interactive Weather Layers": "Mekhahlelo e Sebelisanang ya Leholimo", "Choose a view": "Khetha pono", "Rain Radar": "Radara ya Pula", "Temperature": "Mocheso", "Wind": "Moya", "Clouds": "Maru", "Storms": "Difefefo", "Search": "Batla", "Overview": "Kakaretso", "Compare": "Bapisa", "Settings": "Ditlhophiso", "Language": "Puo", "Location": "Sebaka", "Use My Location": "Sebedisa Sebaka sa ka", "App Preferences": "Ditlhophiso tsa Tshebediso", "Accessibility": "Phihlello", "Export report": "Romela tlaleho" },
  ts: { "Smart Weather": "Maxelo ya Vutlhari", "Weather Maps": "Mimepe ya Maxelo", "Interactive Weather Layers": "Swiyenge swa Maxelo leswi Tirhisaka", "Choose a view": "Hlawula nkoka", "Rain Radar": "Rada ya Mpfula", "Temperature": "Mahiselo", "Wind": "Moya", "Clouds": "Mapapa", "Storms": "Swidzedze", "Search": "Lavisisa", "Overview": "Nkatsakanyo", "Compare": "Pimanisa", "Settings": "Malulamiselelo", "Language": "Ririmi", "Location": "Ndhawu", "Use My Location": "Tirhisa Ndhawu ya mina", "App Preferences": "Swihlawulekisi swa App", "Accessibility": "Mfikelelo", "Export report": "Rhumela xiviko" },
  ss: { "Smart Weather": "Simo Selitulu Lesihlakaniphile", "Weather Maps": "Emamephu Esimo Selitulu", "Interactive Weather Layers": "Tigaba Tesimo Selitulu Letisebentako", "Choose a view": "Khetsa umbono", "Rain Radar": "Iredari Yemvula", "Temperature": "Kushisa", "Wind": "Umoya", "Clouds": "Emafu", "Storms": "Tivunguvungu", "Search": "Funa", "Overview": "Sifinyeto", "Compare": "Catsanisa", "Settings": "Tilungiselelo", "Language": "Lulwimi", "Location": "Indzawo", "Use My Location": "Sebentisa Indzawo Yami", "App Preferences": "Lokukhetswa Ku-app", "Accessibility": "Kufinyeleleka", "Export report": "Thumela umbiko" },
  ve: { "Smart Weather": "Mutsho wa Vhuṱali", "Weather Maps": "Mimapa ya Mutsho", "Interactive Weather Layers": "Zwipiḓa zwa Mutsho zwi Shumiswaho", "Choose a view": "Nangani mbonalo", "Rain Radar": "Rada ya Mvula", "Temperature": "Mufhiso", "Wind": "Muya", "Clouds": "Mawolode", "Storms": "Dziphuphu", "Search": "Ṱodani", "Overview": "Manweledzo", "Compare": "Vhambedzani", "Settings": "Nzudzanyo", "Language": "Luambo", "Location": "Fhethu", "Use My Location": "Shumisani Fhethu hanga", "App Preferences": "Zwinangwa zwa App", "Accessibility": "U swikelelea", "Export report": "Rumelani muvhigo" },
  nr: { "Smart Weather": "Ubujamo Bezulu Obuhlakaniphile", "Weather Maps": "Amamebhe Wezulu", "Interactive Weather Layers": "Iingaba Zezulu Ezisebenzisanako", "Choose a view": "Khetha umbono", "Rain Radar": "Irada Yemvula", "Temperature": "Izinga lokutjhisa", "Wind": "Umoya", "Clouds": "Amafu", "Storms": "Iinkhathi zezulu", "Search": "Dinga", "Overview": "Isirhunyezo", "Compare": "Madanisa", "Settings": "Amasethingi", "Language": "Ilimi", "Location": "Indawo", "Use My Location": "Sebenzisa Indawo Yami", "App Preferences": "Okuthandwa Yi-app", "Accessibility": "Ukufikeleleka", "Export report": "Thumela umbiko" }
});

const weatherAiTranslations = {
  "Weather AI": { zu: "I-AI Yesimo Sezulu", af: "Weer-AI", xh: "I-AI Yemozulu", nso: "AI ya Leratadima", tn: "AI ya Bosa", st: "AI ya Leholimo", ts: "AI ya Maxelo", ss: "AI yeSimo Selitulu", ve: "AI ya Mutsho", nr: "I-AI Yezulu" },
  "How can I help with your weather plans today?": { zu: "Ngingakusiza kanjani ngezinhlelo zakho zesimo sezulu namuhla?", af: "Hoe kan ek vandag met jou weerplanne help?", xh: "Ndingakunceda njani ngezicwangciso zakho zemozulu namhlanje?", nso: "Nka go thuša bjang ka maano a gago a leratadima lehono?", tn: "Nka go thusa jang ka maano a gago a bosa gompieno?", st: "Nka o thusa jwang ka merero ya hao ya leholimo kajeno?", ts: "Ndzi nga ku pfuna njhani hi makungu ya wena ya maxelo namuntlha?", ss: "Ngingakusita njani ngeluhlelo lwakho lwesimo selitulu lamuhla?", ve: "Ndi nga ni thusa hani nga maanḓa aṋu a mutsho ṋamusi?", nr: "Ngingakusiza njani ngamahlelo wakho wezulu namhlanje?" },
  "Will it rain tomorrow?": { zu: "Lizokuna kusasa?", af: "Gaan dit môre reën?", xh: "Ngaba kuza kuna ngomso?", nso: "Na pula e tla na gosasa?", tn: "A pula e tla na ka moso?", st: "Na pula e tla na hosane?", ts: "Xana mpfula yi ta na mundzuku?", ss: "Ngabe kutawuna imvula kusasa?", ve: "Naa mvula i ḓo na matshelo?", nr: "Kuzakuna izulu kusasa?" },
  "Best day to wash?": { xh: "Luluphi usuku olulungileyo lokuhlamba?", nso: "Letšatši le lebotse la go hlatswa ke lefe?", tn: "Letsatsi le le siameng la go tlhatswa ke lefe?", st: "Letsatsi le letle la ho hlatswa ke lefe?", ts: "I siku lerinene ro hlantswa i rihi?", ss: "Lilanga lelihle lekwewasha nguliphi?", ve: "Ḓuvha ḽavhuḓi ḽa u ṱanzwa ndi ḽifhio?", nr: "Lilanga elihle lokuwatjha ngiliphi?" },
  "Is it safe to travel?": { xh: "Kukhuselekile na ukuhamba?", nso: "Na go bolokegile go sepela?", tn: "A go babalesegile go tsamaya?", st: "Na ho bolokehile ho tsamaya?", ts: "Xana swi hlayisekile ku famba?", ss: "Kuphephile yini kuhamba?", ve: "Naa zwo tsireledzea u tshimbila?", nr: "Kuphephile na ukukhamba?" },
  "Cape Town trip?": { xh: "Uhambo oluya eKapa?", nso: "Leeto la Cape Town?", tn: "Loeto lwa Cape Town?", st: "Leeto la Cape Town?", ts: "Rendzo ra Cape Town?", ss: "Luhambo lwase Cape Town?", ve: "Lwendo lwa Cape Town?", nr: "Uhambo lwe-Cape Town?" },
  "Ask the weather AI": { xh: "Buza i-AI yemozulu", nso: "Botšiša AI ya leratadima", tn: "Botsa AI ya bosa", st: "Botsa AI ya leholimo", ts: "Vutisa AI ya maxelo", ss: "Buta i-AI yesimo selitulu", ve: "Vhudzisani AI ya mutsho", nr: "Buza i-AI yezulu" },
  "Ask": { zu: "Buza", af: "Vra", xh: "Buza", nso: "Botšiša", tn: "Botsa", st: "Botsa", ts: "Vutisa", ss: "Buta", ve: "Vhudzisani", nr: "Buza" },
  "Ask about weather, travel, clothing, rain, wind, or outdoor activities.": { xh: "Buza ngemozulu, uhambo, impahla, imvula, umoya, okanye imisebenzi yangaphandle.", nso: "Botšiša ka leratadima, maeto, diaparo, pula, moya goba mediro ya ka ntle.", tn: "Botsa ka bosa, maeto, diaparo, pula, phefo kgotsa ditiro tsa kwa ntle.", st: "Botsa ka leholimo, maeto, diaparo, pula, moya kapa mesebetsi ea kantle.", ts: "Vutisa hi maxelo, rendzo, swiambalo, mpfula, moya kumbe mintirho ya le handle.", ss: "Buta ngesimo selitulu, luhambo, timphahla, imvula, umoya noma imisebenti yangaphandle.", ve: "Vhudzisani nga mutsho, lwendo, zwiambaro, mvula, muya kana mishumo ya nnḓa.", nr: "Buza ngezulu, uhambo, izembatho, izulu, umoya namkha imisebenzi yangaphandle." }
};

Object.entries(weatherAiTranslations).forEach(([english, values]) => {
  Object.entries(values).forEach(([language, translated]) => {
    phraseTranslations[language] = { ...(phraseTranslations[language] || {}), [english]: translated };
  });
});

const weatherTranslations = {
  zu: {
    "Clear Sky": "Isibhakabhaka Esicacile",
    "Few Clouds": "Amafu Ambalwa",
    "Scattered Clouds": "Amafu Ahlakazekile",
    "Broken Clouds": "Amafu Aphukile",
    "Overcast Clouds": "Amafu Agcwele",
    "Light Rain": "Imvula Encane",
    "Moderate Rain": "Imvula Ephakathi",
    "Heavy Rain": "Imvula Enamandla",
    "Thunderstorm": "Isivunguvungu",
    "Snow": "Iqhwa",
    "Mist": "Inkungu Encane",
    "Fog": "Inkungu",
    "Haze": "Inkungu Yothuli"
  },
  af: {
    "Clear Sky": "Helder Lug",
    "Few Clouds": "Min Wolke",
    "Scattered Clouds": "Verspreide Wolke",
    "Broken Clouds": "Gebroke Wolke",
    "Overcast Clouds": "Bewolkte Lug",
    "Light Rain": "Ligte Reen",
    "Moderate Rain": "Matige Reen",
    "Heavy Rain": "Swaar Reen",
    "Thunderstorm": "Donderstorm",
    "Snow": "Sneeu",
    "Mist": "Mis",
    "Fog": "Digte Mis",
    "Haze": "Waas"
  }
};

const dateWordTranslations = {
  zu: {
    Monday: "uMsombuluko", Tuesday: "uLwesibili", Wednesday: "uLwesithathu", Thursday: "uLwesine", Friday: "uLwesihlanu", Saturday: "uMgqibelo", Sunday: "iSonto",
    Mon: "Msomb", Tue: "Lwesib", Wed: "Lwesith", Thu: "Lwesin", Fri: "Lwesihl", Sat: "Mgqib", Sun: "Sonto",
    January: "Januwari", February: "Febhuwari", March: "Mashi", April: "Ephreli", May: "Meyi", June: "Juni", July: "Julayi", August: "Agasti", September: "Septhemba", October: "Okthoba", November: "Novemba", December: "Disemba",
    Jan: "Jan", Feb: "Feb", Mar: "Mas", Apr: "Eph", Jun: "Jun", Jul: "Jul", Aug: "Aga", Sep: "Sep", Oct: "Okt", Nov: "Nov", Dec: "Dis"
  },
  af: {
    Monday: "Maandag", Tuesday: "Dinsdag", Wednesday: "Woensdag", Thursday: "Donderdag", Friday: "Vrydag", Saturday: "Saterdag", Sunday: "Sondag",
    Mon: "Maa", Tue: "Din", Wed: "Woe", Thu: "Don", Fri: "Vry", Sat: "Sat", Sun: "Son",
    January: "Januarie", February: "Februarie", March: "Maart", April: "April", May: "Mei", June: "Junie", July: "Julie", August: "Augustus", September: "September", October: "Oktober", November: "November", December: "Desember",
    Jan: "Jan", Feb: "Feb", Mar: "Mrt", Apr: "Apr", Jun: "Jun", Jul: "Jul", Aug: "Aug", Sep: "Sep", Oct: "Okt", Nov: "Nov", Dec: "Des"
  }
};

const chartInstances = [];

function readList(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}

function writeList(key, value) {
  localStorage.setItem(key, JSON.stringify(value.slice(0, 10)));
}

function currentLanguage() {
  return localStorage.getItem(storageKeys.language) || "en";
}

function languageText(language, key) {
  return translations[language]?.[key] || translations.en[key];
}

function titleCase(value) {
  return String(value || "").replace(/\w\S*/g, (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
}

function preserveWhitespace(original, replacement) {
  const leading = original.match(/^\s*/)?.[0] || "";
  const trailing = original.match(/\s*$/)?.[0] || "";
  return `${leading}${replacement}${trailing}`;
}

function localizeDateWords(value, language) {
  if (language === "en") return value;
  const words = dateWordTranslations[language] || {};
  return Object.entries(words).reduce((text, [english, translated]) => {
    return text.replace(new RegExp(`\\b${english}\\b`, "g"), translated);
  }, value);
}

function translateStatic(value, language = currentLanguage()) {
  const original = String(value ?? "");
  if (!original.trim()) return original;
  if (language === "en") return original;

  const trimmed = original.trim();
  const phraseDictionary = phraseTranslations[language] || {};
  const weatherDictionary = weatherTranslations[language] || {};
  const translated = phraseDictionary[trimmed]
    || weatherDictionary[trimmed]
    || weatherDictionary[titleCase(trimmed)]
    || localizeDateWords(trimmed, language);

  return preserveWhitespace(original, translated);
}

function translateAttributes(language) {
  document.querySelectorAll("[placeholder], [aria-label], [title]").forEach((element) => {
    ["placeholder", "aria-label", "title"].forEach((attribute) => {
      if (!element.hasAttribute(attribute)) return;
      const key = `i18nOriginal${attribute.replace(/[^a-z]/gi, "")}`;
      if (!element.dataset[key]) element.dataset[key] = element.getAttribute(attribute) || "";
      element.setAttribute(attribute, translateStatic(element.dataset[key], language));
    });
  });
}

function translateTextNodes(language) {
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode(node) {
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (node.parentElement?.closest("script, style, canvas, noscript, [data-i18n-skip]")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    }
  );

  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach((node) => {
    if (!node.__smartWeatherOriginalText) node.__smartWeatherOriginalText = node.nodeValue;
    node.nodeValue = translateStatic(node.__smartWeatherOriginalText, language);
  });
}

function translationCacheKey(language) {
  return `smart-weather-full-translation-${language}`;
}

function readTranslationCache(language) {
  try { return JSON.parse(localStorage.getItem(translationCacheKey(language)) || "{}"); } catch { return {}; }
}

function writeTranslationCache(language, cache) {
  localStorage.setItem(translationCacheKey(language), JSON.stringify(cache));
}

async function translatePhraseOnline(phrase, language, cache) {
  if (!phrase || !phrase.trim() || language === "en") return phrase;
  if (cache[phrase]) return cache[phrase];
  const url = `/Weather/Translate?language=${encodeURIComponent(language)}&text=${encodeURIComponent(phrase)}`;
  const response = await fetch(url, { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error("Translation request failed");
  const payload = await response.json();
  const translated = payload?.translation || "";
  if (!translated) throw new Error("Translation response was empty");
  cache[phrase] = translated;
  return translated;
}

async function translateWholeApplication(language) {
  if (language === "en") return;
  const cache = readTranslationCache(language);
  const entries = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue.trim() || node.parentElement?.closest("script, style, canvas, noscript, [data-i18n-skip]")) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const original = node.__smartWeatherOriginalText || node.nodeValue;
    if (original.trim()) entries.push({ source: original.trim(), apply: (value) => { node.nodeValue = preserveWhitespace(original, value); } });
  }
  document.querySelectorAll("[placeholder], [aria-label], [title]").forEach((element) => {
    ["placeholder", "aria-label", "title"].forEach((attribute) => {
      const key = `i18nOriginal${attribute.replace(/[^a-z]/gi, "")}`;
      const original = element.dataset[key] || element.getAttribute(attribute) || "";
      if (original.trim()) entries.push({ source: original.trim(), apply: (value) => element.setAttribute(attribute, preserveWhitespace(original, value)) });
    });
  });
  const phrases = [...new Set(entries.map((entry) => entry.source))];
  const translated = new Map();
  for (let index = 0; index < phrases.length; index += 4) {
    const results = await Promise.all(phrases.slice(index, index + 4).map(async (phrase) => {
      try { return [phrase, await translatePhraseOnline(phrase, language, cache)]; } catch { return [phrase, translateStatic(phrase, language)]; }
    }));
    results.forEach(([phrase, value]) => translated.set(phrase, value));
  }
  entries.forEach((entry) => entry.apply(translated.get(entry.source) || translateStatic(entry.source, language)));
  writeTranslationCache(language, cache);
}

function refreshTranslations() {
  applyLanguage(currentLanguage(), false);
  void translateWholeApplication(currentLanguage());
}

function toUnit(celsius, unit) {
  if (unit === "F") return (celsius * 9 / 5) + 32;
  if (unit === "K") return celsius + 273.15;
  return celsius;
}

function formatTemperature(celsius, unit) {
  const value = toUnit(Number(celsius), unit);
  if (!Number.isFinite(value)) return `--${String.fromCharCode(176)}${unit}`;
  return `${Math.round(value)}${String.fromCharCode(176)}${unit}`;
}

function applyTheme(theme) {
  document.documentElement.dataset.bsTheme = theme;
  document.body.classList.toggle("dark-mode", theme === "dark");
  const toggle = document.getElementById("themeToggle");
  if (toggle) {
    const nextTheme = theme === "dark" ? "light" : "dark";
    toggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
    toggle.setAttribute("title", `Switch to ${nextTheme} theme`);
    toggle.innerHTML = `<i data-lucide="${theme === "dark" ? "sun" : "moon-star"}"></i>`;
    window.lucide?.createIcons();
    refreshTranslations();
  }
}

function applyUnit(unit) {
  localStorage.setItem(storageKeys.unit, unit);
  document.querySelectorAll(".temperature-value, .temperature-value-inline").forEach((element) => {
    element.textContent = formatTemperature(element.dataset.celsius, unit);
  });
  document.querySelectorAll(".unit-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.unit === unit);
  });
}

function applyLanguage(language, persist = true) {
  localStorage.setItem(storageKeys.language, language);
  document.documentElement.lang = language;
  translateTextNodes(language);
  translateAttributes(language);
  updateChartLanguage(language);
  const select = document.getElementById("languageSelect");
  if (select) select.value = language;
  if (persist) localStorage.setItem(storageKeys.language, language);
  initGreeting();
}

function setApplicationLanguage(language) {
  const normalizedLanguage = language || "en";
  localStorage.setItem(storageKeys.language, normalizedLanguage);
  applyLanguage(normalizedLanguage, false);
  void translateWholeApplication(normalizedLanguage);
}

function makeCityLink(city, removable = false) {
  const wrapper = document.createElement("div");
  wrapper.className = "city-pill";

  const link = document.createElement("a");
  link.href = `/Weather/Search?city=${encodeURIComponent(city)}`;
  link.textContent = city;
  wrapper.appendChild(link);

  if (removable) {
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "x";
    remove.setAttribute("aria-label", `Remove ${city}`);
    remove.addEventListener("click", () => {
      const updated = readList(storageKeys.favourites).filter((item) => item.toLowerCase() !== city.toLowerCase());
      writeList(storageKeys.favourites, updated);
      renderCityLists();
    });
    wrapper.appendChild(remove);
  }

  return wrapper;
}

function renderCityLists() {
  const favouritesList = document.getElementById("favouritesList");
  const recentList = document.getElementById("recentSearchesList");
  const language = currentLanguage();

  if (favouritesList) {
    favouritesList.replaceChildren(...readList(storageKeys.favourites).map((city) => makeCityLink(city, true)));
    if (!favouritesList.children.length) favouritesList.textContent = translations[language]?.noFavourites || translations.en.noFavourites;
  }

  if (recentList) {
    recentList.replaceChildren(...readList(storageKeys.recent).map((city) => makeCityLink(city)));
    if (!recentList.children.length) recentList.textContent = translations[language]?.noRecent || translations.en.noRecent;
  }

  refreshTranslations();
}

function rememberCurrentCity() {
  const data = window.weatherDashboardData;
  if (!data?.city) return;

  const recent = readList(storageKeys.recent).filter((city) => city.toLowerCase() !== data.city.toLowerCase());
  recent.unshift(data.city);
  writeList(storageKeys.recent, recent);
}

function initLocationButton() {
  const button = document.getElementById("useLocationBtn");
  const quickButton = document.getElementById("useLocationQuickBtn");
  const status = document.getElementById("locationStatus");
  if (!button && !quickButton) return;

  const requestLocation = () => {
    if (!navigator.geolocation) {
      if (status) status.textContent = translations[currentLanguage()]?.locationUnavailable || translations.en.locationUnavailable;
      return;
    }

    if (status) status.textContent = translations[currentLanguage()]?.requestingLocation || translations.en.requestingLocation;
    showLoading();

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        window.location.href = `/Weather/Location?lat=${encodeURIComponent(latitude)}&lon=${encodeURIComponent(longitude)}&accuracy=${encodeURIComponent(Math.round(accuracy || 0))}`;
      },
      (error) => {
        hideLoading();
        if (!status) return;
        status.textContent = error.code === error.PERMISSION_DENIED
          ? translations[currentLanguage()]?.permissionDenied || translations.en.permissionDenied
          : translations[currentLanguage()]?.locationFailed || translations.en.locationFailed;
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
    );
  };

  button?.addEventListener("click", requestLocation);
  quickButton?.addEventListener("click", requestLocation);
}

function initDrawerLocationButton() {
  const button = document.getElementById("drawerLocationBtn");
  if (!button) return;

  button.addEventListener("click", () => {
    if (!navigator.geolocation) {
      window.alert(translations[currentLanguage()]?.locationUnavailable || translations.en.locationUnavailable);
      return;
    }

    button.disabled = true;
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        window.location.href = `/Weather/Location?lat=${encodeURIComponent(latitude)}&lon=${encodeURIComponent(longitude)}&accuracy=${encodeURIComponent(Math.round(accuracy || 0))}`;
      },
      (error) => {
        button.disabled = false;
        window.alert(error.code === error.PERMISSION_DENIED
          ? translations[currentLanguage()]?.permissionDenied || translations.en.permissionDenied
          : translations[currentLanguage()]?.locationFailed || translations.en.locationFailed);
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
    );
  });
}

function showLoading() {
  document.getElementById("loadingOverlay")?.classList.add("show");
}

function hideLoading() {
  document.getElementById("loadingOverlay")?.classList.remove("show");
}

function initAlerts() {
  const target = document.getElementById("weatherAlerts");
  const data = window.weatherDashboardData;
  if (!target || !data) return;

  const alerts = [];
  if (data.conditionCode >= 300 && data.conditionCode < 600) alerts.push("Rain is expected. Keep waterproof gear nearby.");
  if (data.conditionCode >= 200 && data.conditionCode < 300) alerts.push("Thunderstorms are possible. Monitor conditions before travelling.");
  if (Number(data.windSpeed) >= 10) alerts.push("Strong winds are expected. Secure loose outdoor items.");
  if (Number(data.temperature) >= 35) alerts.push("Extreme heat risk. Stay hydrated and avoid prolonged sun exposure.");
  if (Number(data.temperature) <= 3) alerts.push("Very cold conditions. Dress warmly and check road conditions.");

  target.replaceChildren(...alerts.map((message) => {
    const alert = document.createElement("div");
    alert.className = "alert alert-info";
    alert.role = "alert";
    alert.textContent = message;
    return alert;
  }));
  refreshTranslations();
}

function initCharts() {
  const data = window.weatherDashboardData;
  if (!data || typeof Chart === "undefined") return;
  const language = currentLanguage();

  const tempCanvas = document.getElementById("temperatureChart");
  if (tempCanvas) {
    chartInstances.push(new Chart(tempCanvas, {
      type: "line",
      data: {
        labels: data.chartLabels,
        datasets: [
          { label: translateStatic("Daily High", language), data: data.tempHighs, borderColor: "#0d6efd", backgroundColor: "rgba(13, 110, 253, .12)", tension: 0.35, fill: true },
          { label: translateStatic("Daily Low", language), data: data.tempLows, borderColor: "#20c997", backgroundColor: "rgba(32, 201, 151, .10)", tension: 0.35, fill: true }
        ]
      },
      options: { responsive: true, plugins: { legend: { position: "bottom" } } }
    }));
  }

  const conditionsCanvas = document.getElementById("conditionsChart");
  if (conditionsCanvas) {
    chartInstances.push(new Chart(conditionsCanvas, {
      type: "bar",
      data: {
        labels: data.hourlyLabels,
        datasets: [
          { label: `${translateStatic("Humidity", language)} %`, data: data.hourlyHumidity, backgroundColor: "rgba(13, 110, 253, .45)" },
          { label: `${translateStatic("Wind", language)} m/s`, data: data.hourlyWind, backgroundColor: "rgba(233, 30, 99, .45)" }
        ]
      },
      options: { responsive: true, plugins: { legend: { position: "bottom" } } }
    }));
  }
}

function updateChartLanguage(language) {
  chartInstances.forEach((chart) => {
    chart.data.datasets.forEach((dataset) => {
      const label = dataset.label || "";
      if (label.includes("High")) dataset.label = translateStatic("Daily High", language);
      else if (label.includes("Low")) dataset.label = translateStatic("Daily Low", language);
      else if (label.includes("Humidity") || label.includes("Umswakama") || label.includes("Humiditeit")) dataset.label = `${translateStatic("Humidity", language)} %`;
      else if (label.includes("Wind") || label.includes("Umoya")) dataset.label = `${translateStatic("Wind", language)} m/s`;
    });
    chart.update("none");
  });
}

function initMap() {
  const mapTarget = document.getElementById("weatherMap");
  if (!mapTarget || typeof L === "undefined") return;

  const lat = Number(mapTarget.dataset.lat);
  const lon = Number(mapTarget.dataset.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;

  const map = L.map(mapTarget).setView([lat, lon], 10);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);
  L.marker([lat, lon]).addTo(map).bindPopup(mapTarget.dataset.city || "Selected location").openPopup();
}

function initWeatherLayersMap() {
  const target = document.getElementById("weatherLayersMap");
  if (!target) return;

  if (typeof L === "undefined") {
    target.innerHTML = "<div class='map-fallback'>Map library could not load. Check your internet connection and refresh this page.</div>";
    return;
  }

  const lat = Number(target.dataset.lat) || -29.8587;
  const lon = Number(target.dataset.lon) || 31.0218;
  const map = L.map(target).setView([lat, lon], 8);

  const baseLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors",
    crossOrigin: true
  });
  baseLayer.on("tileerror", () => {
    target.classList.add("map-tiles-unavailable");
    const note = document.getElementById("mapLayerNote");
    if (note) note.textContent = "The map background could not load, but layer controls and your selected location are still available.";
  });
  baseLayer.addTo(map);

  const overlay = L.rectangle([[-35.5, 16.0], [-22.0, 33.5]], {
    color: "#0d6efd",
    fillColor: "#0d6efd",
    fillOpacity: 0.18,
    weight: 2
  }).addTo(map);

  const marker = L.marker([lat, lon]).addTo(map).bindPopup("Selected map location").openPopup();
  const notes = {
    rain: "Rain radar highlights likely wet zones and storm movement.",
    temperature: "Temperature view shows warmer and cooler areas across the region.",
    wind: "Wind view helps you check exposed travel and outdoor activity risk.",
    clouds: "Cloud view shows likely cloud cover and overcast areas.",
    storms: "Storm view focuses on thunderstorm risk zones.",
    radar: "Radar view combines rain intensity with short-range movement."
  };
  const styles = {
    rain: ["#0d6efd", 0.2],
    temperature: ["#fd7e14", 0.22],
    wind: ["#20c997", 0.18],
    clouds: ["#64748b", 0.18],
    storms: ["#6f42c1", 0.22],
    radar: ["#e91e63", 0.2]
  };

  document.getElementById("weatherLayerControls")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-layer]");
    if (!button) return;
    const layer = button.dataset.layer;
    const [color, opacity] = styles[layer] || styles.rain;
    overlay.setStyle({ color, fillColor: color, fillOpacity: opacity });
    document.querySelectorAll(".layer-control").forEach((control) => control.classList.toggle("active", control === button));
    const note = document.getElementById("mapLayerNote");
    if (note) note.textContent = notes[layer] || notes.rain;
    refreshTranslations();
  });

  document.getElementById("mapUseLocationBtn")?.addEventListener("click", () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((position) => {
      const { latitude, longitude } = position.coords;
      target.dataset.lat = latitude;
      target.dataset.lon = longitude;
      marker.setLatLng([latitude, longitude]).bindPopup("Your current location").openPopup();
      map.setView([latitude, longitude], 12);
    });
  });
}

function initDashboardLinks() {
  document.querySelectorAll("[data-dashboard-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const hash = link.getAttribute("href") || "#assistantPanel";
      const destination = document.querySelector(hash);
      if (destination) {
        event.preventDefault();
        const drawer = document.getElementById("appDrawer");
        const instance = drawer && window.bootstrap ? bootstrap.Offcanvas.getInstance(drawer) : null;
        instance?.hide();
        window.setTimeout(() => destination.scrollIntoView({ behavior: "smooth", block: "start" }), 180);
        return;
      }

      event.preventDefault();
      const city = window.weatherDashboardData?.city || readList(storageKeys.recent)[0] || "";
      const query = city ? `?city=${encodeURIComponent(city)}` : "";
      window.location.href = `/Weather/Search${query}${hash}`;
    });
  });
}

function initExportLinks() {
  document.querySelectorAll("[data-export-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const exportButton = document.getElementById("downloadSummaryBtn");
      if (exportButton) {
        event.preventDefault();
        exportButton.click();
        const drawer = document.getElementById("appDrawer");
        const instance = drawer && window.bootstrap ? bootstrap.Offcanvas.getInstance(drawer) : null;
        instance?.hide();
        return;
      }

      event.preventDefault();
      const city = window.weatherDashboardData?.city || readList(storageKeys.recent)[0] || "";
      window.location.href = city ? `/Weather/Search?city=${encodeURIComponent(city)}&export=1` : "/Weather/Search";
    });
  });
}

function initStatisticsPage() {
  if (!document.getElementById("statisticsTemperatureChart")) return;

  if (typeof Chart === "undefined") {
    const fallback = document.getElementById("statisticsFallback");
    if (fallback) fallback.hidden = false;
    return;
  }

  const fallback = document.getElementById("statisticsFallback");
  if (fallback) fallback.hidden = true;

  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  new Chart(document.getElementById("statisticsTemperatureChart"), {
    type: "line",
    data: {
      labels,
      datasets: [
        { label: translateStatic("Temperature"), data: [22, 24, 26, 25, 23, 21, 24], borderColor: "#0d6efd", backgroundColor: "rgba(13,110,253,.14)", tension: 0.35, fill: true },
        { label: translateStatic("Rainfall"), data: [3, 0, 8, 12, 4, 0, 11], borderColor: "#20c997", backgroundColor: "rgba(32,201,151,.12)", tension: 0.35, fill: true }
      ]
    },
    options: { responsive: true, plugins: { legend: { position: "bottom" } } }
  });

  new Chart(document.getElementById("statisticsHumidityChart"), {
    type: "bar",
    data: {
      labels,
      datasets: [{ label: translateStatic("Humidity"), data: [61, 66, 70, 73, 69, 64, 68], backgroundColor: "rgba(13,110,253,.45)" }]
    },
    options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { suggestedMax: 100 } } }
  });

  new Chart(document.getElementById("statisticsWindChart"), {
    type: "line",
    data: {
      labels,
      datasets: [
        { label: translateStatic("Wind Speed"), data: [10, 12, 18, 16, 14, 11, 13], borderColor: "#e91e63", tension: 0.35 },
        { label: translateStatic("Pressure"), data: [1014, 1012, 1009, 1011, 1016, 1018, 1015], borderColor: "#6f42c1", tension: 0.35, yAxisID: "pressure" }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: "bottom" } },
      scales: { pressure: { position: "right", grid: { drawOnChartArea: false } } }
    }
  });
}

function initExports() {
  document.getElementById("printReportBtn")?.addEventListener("click", () => window.print());

  document.getElementById("downloadSummaryBtn")?.addEventListener("click", () => {
    const report = document.getElementById("weatherReport");
    if (!report) return;
    const language = currentLanguage();

    const lines = [
      translateStatic("Smart Weather System Report", language),
      `${translateStatic("City", language)}: ${report.dataset.city}`,
      `${translateStatic("Condition", language)}: ${translateStatic(report.dataset.condition, language)}`,
      `${translateStatic("Temperature", language)}: ${formatTemperature(report.dataset.temp, localStorage.getItem(storageKeys.unit) || "C")}`,
      `${translateStatic("Feels Like", language)}: ${formatTemperature(report.dataset.feels, localStorage.getItem(storageKeys.unit) || "C")}`,
      `${translateStatic("Humidity", language)}: ${report.dataset.humidity}%`,
      `${translateStatic("Wind Speed", language)}: ${report.dataset.wind} m/s`
    ];

    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "weather-summary.txt";
    link.click();
    URL.revokeObjectURL(link.href);
  });

  if (new URLSearchParams(window.location.search).get("export") === "1") {
    window.setTimeout(() => document.getElementById("downloadSummaryBtn")?.click(), 250);
  }
}

function initQuickActions() {
  const fab = document.getElementById("quickActionFab");
  const menu = document.getElementById("quickActionMenu");
  if (!fab || !menu) return;

  const setOpen = (open) => {
    fab.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-hidden", String(!open));
    menu.classList.toggle("show", open);
  };

  fab.addEventListener("click", () => {
    setOpen(fab.getAttribute("aria-expanded") !== "true");
  });

  menu.addEventListener("click", async (event) => {
    const action = event.target?.dataset?.action;
    if (!action) return;
    setOpen(false);

    if (action === "search") {
      document.getElementById("city")?.focus();
      return;
    }

    if (action === "location") {
      document.getElementById("useLocationBtn")?.click();
      return;
    }

    if (action === "favourite") {
      document.getElementById("saveFavouriteBtn")?.click();
      return;
    }

    if (action === "refresh") {
      showLoading();
      window.location.reload();
      return;
    }

    if (action === "share") {
      openShareCard();
    }
  });
}

function initDrawerAnchors() {
  document.querySelectorAll(".drawer-nav a[href^='#']").forEach((link) => {
    link.addEventListener("click", () => {
      const drawer = document.getElementById("appDrawer");
      const instance = drawer && window.bootstrap ? bootstrap.Offcanvas.getInstance(drawer) : null;
      instance?.hide();
    });
  });
}

function closeWeatherTool() {
  const modal = document.getElementById("weatherToolModal");
  modal?.classList.remove("show");
  modal?.setAttribute("aria-hidden", "true");
}

function readForecastDays() {
  return Array.isArray(window.weatherDashboardData?.forecast) ? window.weatherDashboardData.forecast : [];
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function rainRisk(day) {
  return Number(day?.rainProbability || 0) >= 50 || Number(day?.rainAmount || 0) >= 1 || String(day?.description || "").toLowerCase().includes("rain");
}

function activityRating(activity, day) {
  const high = Number(day?.high || 0);
  const low = Number(day?.low || 0);
  const wind = Number(day?.wind || 0);
  const rain = Number(day?.rainProbability || 0);
  const rainAmount = Number(day?.rainAmount || 0);
  const storm = String(day?.description || "").toLowerCase().includes("storm");
  let score = 3;

  if (storm) score -= 2;
  if (rain >= 60 || rainAmount >= 2) score -= activity === "Laundry" || activity === "Picnic" ? 2 : 1;
  if (wind >= 9) score -= activity === "Driving" || activity === "Travel" ? 1 : 0.5;
  if (high >= 32) score -= activity === "Running" || activity === "Walking" ? 1 : 0.5;
  if (low <= 10) score -= activity === "Picnic" ? 1 : 0.5;
  if (activity === "Laundry" && rain < 25 && wind < 9 && high >= 20) score += 0.5;
  if (activity === "Driving" && rain < 45 && wind < 11) score += 0.25;

  if (score >= 3) return "Excellent";
  if (score >= 2) return "Good";
  if (score >= 1) return "Caution";
  return "Avoid";
}

function activityAdvice(activity, day) {
  if (rainRisk(day) && (activity === "Laundry" || activity === "Picnic")) return "Rain may interrupt this plan.";
  if (Number(day?.wind || 0) >= 9 && (activity === "Driving" || activity === "Travel")) return "Watch exposed routes.";
  if (Number(day?.high || 0) >= 32 && (activity === "Walking" || activity === "Running")) return "Avoid the hottest hours.";
  if (activity === "Laundry") return "Best when rain chance stays low.";
  return "Check the day timeline before leaving.";
}

function miniBar(label, value, max, suffix = "") {
  const safeValue = Number.isFinite(Number(value)) ? Number(value) : 0;
  const width = Math.max(4, Math.min(100, max > 0 ? (safeValue / max) * 100 : 0));
  return `<div class="tool-mini-bar"><span>${escapeHtml(label)}</span><strong>${Math.round(safeValue)}${suffix}</strong><i style="width:${width}%"></i></div>`;
}

function needsForecastMarkup() {
  return "<div class=\"tool-card\"><strong>Search a city first</strong><p>Open a city forecast to use this smart tool with real 5-day weather data.</p></div>";
}

function activityPlannerMarkup(days) {
  if (!days.length) return needsForecastMarkup();
  const day = days[0] || {};
  const activities = ["Walking", "Running", "Driving", "Laundry", "Picnic", "Travel"];
  return `<div class="tool-card"><strong>${escapeHtml(day.date || "Today")} activity outlook</strong><p>Ratings use rain chance, rainfall, wind, and temperature from the selected forecast.</p></div><div class="activity-planner-grid">${activities.map((activity) => `<article class="activity-planner-card rating-${activityRating(activity, day).toLowerCase()}"><span>${escapeHtml(activity)}</span><strong>${activityRating(activity, day)}</strong><small>${activityAdvice(activity, day)}</small></article>`).join("")}</div>`;
}

function forecastStatsMarkup(days) {
  if (!days.length) return needsForecastMarkup();
  const highs = days.map((day) => Number(day.high || 0));
  const humidity = days.map((day) => Number(day.humidity || 0));
  const wind = days.map((day) => Number(day.wind || 0));
  const pressure = days.map((day) => Number(day.pressure || 0));
  return `<div class="tool-card"><strong>Next 5 days at a glance</strong><p>Compact trend bars for temperature, humidity, wind, pressure, and rainfall.</p></div><div class="tool-stat-grid"><section><h3>Temperature</h3>${days.map((day) => miniBar(day.label || day.date, day.high, Math.max(...highs, 1), String.fromCharCode(176))).join("")}</section><section><h3>Humidity</h3>${days.map((day) => miniBar(day.label || day.date, day.humidity, Math.max(...humidity, 1), "%")).join("")}</section><section><h3>Wind</h3>${days.map((day) => miniBar(day.label || day.date, day.wind, Math.max(...wind, 1), " m/s")).join("")}</section><section><h3>Pressure</h3>${days.map((day) => miniBar(day.label || day.date, day.pressure, Math.max(...pressure, 1), " hPa")).join("")}</section></div>`;
}

function personalizedAlertsMarkup(days) {
  if (!days.length) return needsForecastMarkup();
  const saved = JSON.parse(localStorage.getItem("smart-weather-personal-alerts") || "{}");
  const rainDay = days.find(rainRisk);
  const hotDay = days.find((day) => Number(day.high || 0) >= 30);
  const windDay = days.find((day) => Number(day.wind || 0) >= 9);
  return `<div class="tool-card"><strong>Personalized weather alerts</strong><p>Choose the checks you care about. They are saved in this browser and evaluated against the visible 5-day forecast.</p></div><div class="alert-toggle-list"><label><input type="checkbox" data-personal-alert="rain" ${saved.rain ? "checked" : ""}> Notify me if rain is expected</label><label><input type="checkbox" data-personal-alert="heat" ${saved.heat ? "checked" : ""}> Notify me if temperature goes above 30${String.fromCharCode(176)}C</label><label><input type="checkbox" data-personal-alert="wind" ${saved.wind ? "checked" : ""}> Notify me if wind is strong</label></div><div class="tool-list mt-3"><div class="tool-list-item"><strong>Rain</strong><span>${rainDay ? `Possible on ${escapeHtml(rainDay.label || rainDay.date)} (${Math.round(Number(rainDay.rainProbability || 0))}% chance).` : "No strong rain signal in the 5-day forecast."}</span></div><div class="tool-list-item"><strong>Heat</strong><span>${hotDay ? `${escapeHtml(hotDay.label || hotDay.date)} may reach ${Math.round(Number(hotDay.high || 0))}${String.fromCharCode(176)}C.` : "No day is currently above 30 degrees."}</span></div><div class="tool-list-item"><strong>Wind</strong><span>${windDay ? `${escapeHtml(windDay.label || windDay.date)} may be windy at ${Number(windDay.wind || 0).toFixed(1)} m/s.` : "Wind looks manageable in this forecast."}</span></div></div>`;
}

function mapLayersMarkup() {
  return `<div class="tool-card"><strong>Interactive layer preview</strong><p>Switch layers to explain rain, clouds, wind, and temperature during your demo without leaving the dashboard.</p></div><div class="layer-control-list compact-layer-controls"><button class="layer-control active" type="button" data-preview-layer="rain"><span class="layer-swatch rain"></span>Rain</button><button class="layer-control" type="button" data-preview-layer="temperature"><span class="layer-swatch temperature"></span>Temperature</button><button class="layer-control" type="button" data-preview-layer="wind"><span class="layer-swatch wind"></span>Wind</button><button class="layer-control" type="button" data-preview-layer="clouds"><span class="layer-swatch clouds"></span>Clouds</button></div><div class="tool-map-preview layer-rain" id="toolMapPreview"><span id="toolMapPreviewLabel">Rain areas and wet zones</span></div>`;
}

function weatherToolMarkup(tool) {
  const data = window.weatherDashboardData || {};
  const city = data.city || "your selected city";
  const temp = Number(data.temperature || 0);
  const windy = Number(data.windSpeed || 0) >= 9;
  const rainy = Number(data.conditionCode || 0) >= 200 && Number(data.conditionCode || 0) < 600;
  const forecastDays = readForecastDays();
  const titles = { trip: "Trip planner", activity: "Activity planner", "personal-alerts": "Personalized alerts", "forecast-stats": "5-day statistics", "map-layers": "Map layer preview", clothing: "What to wear", sun: "Sun & moon", climate: "Climate & history", favourites: "Favourite cities & notes", share: "Share forecast", directory: "South African city directory", accessibility: "Accessibility", offline: "Offline forecast" };
  if (!forecastDays.length && ["activity", "personal-alerts", "forecast-stats", "trip", "clothing"].includes(tool)) {
    return { title: titles[tool], html: needsForecastMarkup() };
  }
  const days = (data.chartLabels || []).map((day, index) => ({ day, temp: Number(data.tempHighs?.[index] || 0) }));
  const mildest = days.reduce((best, item) => Math.abs(item.temp - 23) < Math.abs(best.temp - 23) ? item : best, days[0] || { day: "Later this week", temp: temp });
  const sunCountdown = (time, label) => {
    const match = String(time || "").match(/(\d{1,2}):(\d{2})/);
    if (!match) return "Countdown unavailable";
    const target = new Date(); target.setHours(Number(match[1]), Number(match[2]), 0, 0);
    if (target <= new Date()) target.setDate(target.getDate() + 1);
    const minutes = Math.round((target - new Date()) / 60000);
    return `${label} in ${Math.floor(minutes / 60)}h ${minutes % 60}m`;
  };
  const title = titles[tool];
  const bodies = {
    activity: activityPlannerMarkup(forecastDays),
    "personal-alerts": personalizedAlertsMarkup(forecastDays),
    "forecast-stats": forecastStatsMarkup(forecastDays),
    "map-layers": mapLayersMarkup(),
    trip: `<div class="tool-card"><strong>Best day to travel: ${mildest.day}</strong><p>Expected high near ${Math.round(mildest.temp)}°C. This is the most comfortable day in the available forecast.</p></div><div class="tool-list"><div class="tool-list-item"><strong>Leave prepared</strong><span>${rainy ? "Allow extra time and pack rain protection." : "Rain risk looks lower right now; recheck before leaving."}</span></div><div class="tool-list-item"><strong>Wind check</strong><span>${windy ? "Windy conditions may affect exposed routes." : "Wind looks manageable for typical travel plans."}</span></div></div>`,
    clothing: `<div class="tool-grid"><div class="tool-card"><strong>${temp <= 16 ? "Layer up" : temp >= 28 ? "Keep it light" : "Light layers"}</strong><p>${temp <= 16 ? "A warm layer is recommended." : temp >= 28 ? "Breathable clothing and sun protection will help." : "A light jacket works well for changing temperatures."}</p></div><div class="tool-card"><strong>${rainy ? "Take rain gear" : "Umbrella optional"}</strong><p>${rainy ? "Rain is in the current weather pattern." : "No current rain signal, but check again before heading out."}</p></div><div class="tool-card"><strong>${windy ? "Secure outer layers" : "Wind is comfortable"}</strong><p>${windy ? "Choose a wind-resistant layer." : "No special wind gear is needed."}</p></div></div>`,
    sun: `<div class="tool-grid"><div class="tool-card"><strong>Sunrise · ${data.sunrise || "Unavailable"}</strong><p>${sunCountdown(data.sunrise, "Sunrise")} · ${sunCountdown(data.sunset, "Sunset")}</p></div><div class="tool-card"><strong>Moon phase · ${data.moonPhase || "Unavailable"}</strong><p>Useful for evening plans and night photography at ${city}.</p></div></div>`,
    climate: `<div class="tool-list"><div class="tool-list-item"><strong>${city} climate view</strong><span>Typical summer: warmer with afternoon rain possible. Typical winter: cooler, drier days. Live forecasts remain the source for near-term planning.</span></div><div class="tool-list-item"><strong>Weather history</strong><span>Use this as a planning baseline; historical patterns do not predict a specific day.</span></div><div class="tool-list-item"><strong>Monthly averages</strong><span>Average temperature, rainfall and wind summaries can be compared before picking travel dates.</span></div></div>`,
    favourites: `<div class="tool-card"><strong>Save a note for ${city}</strong><p>Add packing reminders, places to visit, or a reason this city matters to you.</p></div><label class="visually-hidden" for="favouriteNote">City note</label><textarea class="form-control mt-3" id="favouriteNote" rows="4" placeholder="e.g. Pack a windbreaker for the waterfront"></textarea><div class="tool-actions"><button type="button" id="saveFavouriteNote">Save note</button></div><div class="tool-list mt-3" id="favouriteNotesList"></div>`,
    share: `<div class="tool-card"><strong>Share ${city}'s forecast</strong><p>Create a shareable link or use the existing weather card on the main screen.</p></div><div class="tool-actions"><button type="button" id="copyForecastLink">Copy forecast link</button><button type="button" id="openShareCardFromTool">Create weather card</button><button type="button" id="printFromTool">Save as PDF</button></div>`,
    directory: `<div class="tool-grid"><div class="tool-card"><strong>Gauteng</strong><p>Johannesburg · Pretoria · Soweto</p></div><div class="tool-card"><strong>Western Cape</strong><p>Cape Town · Stellenbosch · George</p></div><div class="tool-card"><strong>KwaZulu-Natal</strong><p>Durban · Pietermaritzburg · Richards Bay</p></div><div class="tool-card"><strong>Eastern Cape</strong><p>Gqeberha · East London · Makhanda</p></div><div class="tool-card"><strong>Free State</strong><p>Bloemfontein · Welkom</p></div><div class="tool-card"><strong>Other provinces</strong><p>Polokwane · Mbombela · Kimberley · Mahikeng</p></div></div>`,
    accessibility: `<div class="tool-list"><div class="tool-list-item"><strong>Personal display settings</strong><span>These choices are saved in this browser.</span></div></div><div class="tool-actions"><button type="button" data-accessibility="large">Larger text</button><button type="button" data-accessibility="contrast">High contrast</button><button type="button" data-accessibility="motion">Reduced animation</button><button type="button" data-accessibility="reset">Reset settings</button></div>`,
    offline: `<div class="tool-card"><strong>${navigator.onLine ? "Forecast available online" : "Showing your last saved forecast"}</strong><p id="offlineStatus">Your latest forecast can be saved on this device for viewing without a connection.</p></div><div class="tool-actions"><button type="button" id="saveOfflineForecast">Save current forecast</button><button type="button" id="viewOfflineForecast">View last updated</button></div>`
  };
  return { title, html: bodies[tool] || "" };
}

function initWeatherTools() {
  const modal = document.getElementById("weatherToolModal");
  const content = document.getElementById("weatherToolContent");
  const title = document.getElementById("weatherToolTitle");
  document.querySelectorAll("[data-weather-tool]").forEach((button) => button.addEventListener("click", () => {
    const tool = weatherToolMarkup(button.dataset.weatherTool);
    title.textContent = tool.title;
    content.innerHTML = tool.html;
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.getElementById("appDrawer") && bootstrap.Offcanvas.getInstance(document.getElementById("appDrawer"))?.hide();
    wireWeatherToolActions();
    window.lucide?.createIcons();
  }));
  document.getElementById("closeWeatherTool")?.addEventListener("click", closeWeatherTool);
  modal?.addEventListener("click", (event) => { if (event.target === modal) closeWeatherTool(); });
}

function applyAccessibility(settings) {
  document.body.classList.toggle("accessibility-large", !!settings.large);
  document.body.classList.toggle("accessibility-high-contrast", !!settings.contrast);
  document.body.classList.toggle("reduce-motion", !!settings.motion);
  localStorage.setItem(storageKeys.accessibility, JSON.stringify(settings));
  syncAccessibilityControls(settings);
}

function syncAccessibilityControls(settings) {
  document.querySelectorAll("[data-accessibility]").forEach((button) => {
    const setting = button.dataset.accessibility;
    if (setting === "reset") return;
    const enabled = !!settings[setting];
    button.classList.toggle("is-active", enabled);
    button.setAttribute("aria-pressed", String(enabled));
    button.textContent = enabled ? "On" : "Off";
  });
}

function wireWeatherToolActions() {
  document.querySelectorAll("[data-accessibility]").forEach((button) => button.addEventListener("click", () => {
    const setting = button.dataset.accessibility;
    const settings = JSON.parse(localStorage.getItem(storageKeys.accessibility) || "{}");
    if (setting === "reset") Object.keys(settings).forEach((key) => delete settings[key]); else settings[setting] = !settings[setting];
    applyAccessibility(settings);
  }));
  document.querySelectorAll("[data-personal-alert]").forEach((checkbox) => checkbox.addEventListener("change", () => {
    const settings = JSON.parse(localStorage.getItem("smart-weather-personal-alerts") || "{}");
    settings[checkbox.dataset.personalAlert] = checkbox.checked;
    localStorage.setItem("smart-weather-personal-alerts", JSON.stringify(settings));
  }));
  document.querySelectorAll("[data-preview-layer]").forEach((button) => button.addEventListener("click", () => {
    const layer = button.dataset.previewLayer || "rain";
    const labels = {
      rain: "Rain areas and wet zones",
      temperature: "Warmer and cooler zones",
      wind: "Wind flow and exposed areas",
      clouds: "Cloud cover and overcast zones"
    };
    document.querySelectorAll("[data-preview-layer]").forEach((item) => item.classList.toggle("active", item === button));
    const preview = document.getElementById("toolMapPreview");
    if (preview) preview.className = `tool-map-preview layer-${layer}`;
    const label = document.getElementById("toolMapPreviewLabel");
    if (label) label.textContent = labels[layer] || labels.rain;
  }));
  document.getElementById("copyForecastLink")?.addEventListener("click", async () => {
    const city = window.weatherDashboardData?.city || "";
    const link = `${location.origin}/Weather/Search?city=${encodeURIComponent(city)}`;
    try { await navigator.clipboard.writeText(link); document.getElementById("copyForecastLink").textContent = "Link copied"; } catch { window.prompt("Copy this forecast link", link); }
  });
  document.getElementById("openShareCardFromTool")?.addEventListener("click", () => { closeWeatherTool(); openShareCard(); });
  document.getElementById("printFromTool")?.addEventListener("click", () => window.print());
  const notesList = document.getElementById("favouriteNotesList");
  const favouriteNotes = JSON.parse(localStorage.getItem("smart-weather-favourite-notes") || "{}");
  if (notesList) {
    notesList.innerHTML = Object.entries(favouriteNotes).map(([savedCity, note]) => `<div class="tool-list-item"><strong>${savedCity}</strong><span>${note}</span></div>`).join("") || "<div class=\"tool-list-item\"><span>No notes saved yet.</span></div>";
  }
  document.getElementById("saveFavouriteNote")?.addEventListener("click", () => {
    const note = document.getElementById("favouriteNote").value.trim();
    const city = window.weatherDashboardData?.city;
    if (!city || !note) return;
    favouriteNotes[city] = note;
    localStorage.setItem("smart-weather-favourite-notes", JSON.stringify(favouriteNotes));
    document.getElementById("favouriteNote").value = "";
    if (notesList) notesList.innerHTML = Object.entries(favouriteNotes).map(([savedCity, savedNote]) => `<div class="tool-list-item"><strong>${savedCity}</strong><span>${savedNote}</span></div>`).join("");
  });
  document.getElementById("saveOfflineForecast")?.addEventListener("click", () => {
    const data = window.weatherDashboardData;
    if (!data?.city) return;
    localStorage.setItem(storageKeys.offlineSnapshot, JSON.stringify({ ...data, savedAt: new Date().toLocaleString() }));
    document.getElementById("offlineStatus").textContent = "Saved on this device just now.";
  });
  document.getElementById("viewOfflineForecast")?.addEventListener("click", () => {
    const saved = JSON.parse(localStorage.getItem(storageKeys.offlineSnapshot) || "null");
    document.getElementById("offlineStatus").textContent = saved ? `${saved.city}: ${Math.round(saved.temperature)}°C, saved ${saved.savedAt}.` : "No saved forecast yet.";
  });
}

function initAccessibilityControls() {
  document.querySelectorAll("[data-accessibility]").forEach((button) => button.addEventListener("click", () => {
    const setting = button.dataset.accessibility;
    const settings = JSON.parse(localStorage.getItem(storageKeys.accessibility) || "{}");
    if (setting === "reset") Object.keys(settings).forEach((key) => delete settings[key]); else settings[setting] = !settings[setting];
    applyAccessibility(settings);
  }));
  syncAccessibilityControls(JSON.parse(localStorage.getItem(storageKeys.accessibility) || "{}"));
}

function initHeroSlideshow() {
  const slider = document.getElementById("weatherHeroSlider");
  if (!slider) return;

  const slides = [...slider.querySelectorAll(".weather-slide")];
  const dots = [...slider.querySelectorAll(".slide-dots span")];
  if (slides.length < 2) return;

  let index = 0;
  const showSlide = (nextIndex) => {
    index = nextIndex % slides.length;
    slides.forEach((slide, slideIndex) => slide.classList.toggle("active", slideIndex === index));
    dots.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === index));
  };

  dots.forEach((dot, dotIndex) => dot.addEventListener("click", () => showSlide(dotIndex)));
  window.setInterval(() => showSlide(index + 1), 5000);
}

function parseCityFromSpeech(text) {
  const cleaned = text.toLowerCase().replace(/[?.!]/g, "").trim();
  const patterns = [/weather in (.+)$/i, /weather for (.+)$/i, /forecast for (.+)$/i, /in (.+) today$/i, /in (.+)$/i];
  for (const pattern of patterns) {
    const match = cleaned.match(pattern);
    if (match?.[1]) return match[1].replace(/^the /, "").trim();
  }
  return cleaned;
}

function initVoiceSearch() {
  const button = document.getElementById("voiceSearchBtn");
  const status = document.getElementById("voiceStatus");
  const input = document.getElementById("city");
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!button) return;

  if (!SpeechRecognition) {
    button.addEventListener("click", () => {
      if (status) status.textContent = languageText(currentLanguage(), "voiceUnsupported");
    });
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-ZA";
  recognition.interimResults = false;

  button.addEventListener("click", () => {
    if (status) status.textContent = languageText(currentLanguage(), "listening");
    button.classList.add("listening");
    recognition.start();
  });

  recognition.addEventListener("result", (event) => {
    const transcript = event.results[0][0].transcript;
    const city = parseCityFromSpeech(transcript);
    if (input) input.value = city;
    if (status) status.textContent = `${languageText(currentLanguage(), "heard")}: "${transcript}"`;
    document.getElementById("weatherSearchForm")?.requestSubmit();
  });

  recognition.addEventListener("end", () => button.classList.remove("listening"));
  recognition.addEventListener("error", () => {
    button.classList.remove("listening");
    if (status) status.textContent = languageText(currentLanguage(), "voiceFailed");
  });
}

function initGreeting() {
  const target = document.getElementById("timeGreeting");
  const timeline = document.getElementById("homeTimeLine");
  if (!target && !timeline) return;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";
  if (target) {
    target.textContent = translateStatic(greeting);
    target.__smartWeatherOriginalText = greeting;
  }
  if (timeline) {
    const formatted = new Date().toLocaleString(currentLanguage() === "zu" ? "zu-ZA" : currentLanguage() === "af" ? "af-ZA" : "en-ZA", {
      weekday: "long",
      day: "numeric",
      month: "long",
      hour: "2-digit",
      minute: "2-digit"
    });
    timeline.textContent = `${translateStatic("Ready for your local forecast?")} ${formatted}`;
    timeline.__smartWeatherOriginalText = "Ready for your local forecast?";
  }
}

function initAssistant() {
  const input = document.getElementById("assistantQuestion");
  const button = document.getElementById("askAssistantBtn");
  const answer = document.getElementById("assistantAnswer");
  const data = window.weatherDashboardData;
  if (!input || !button || !answer || !data) return;

  const localRespond = () => {
    const question = input.value.toLowerCase();
    const rainy = data.conditionCode >= 300 && data.conditionCode < 600;
    const storm = data.conditionCode >= 200 && data.conditionCode < 300;
    const hot = Number(data.temperature) >= 30;
    const windy = Number(data.windSpeed) >= 10;
    const bestDayIndex = data.tempHighs?.reduce((best, value, index, arr) => Math.abs(value - 24) < Math.abs(arr[best] - 24) ? index : best, 0) ?? 0;
    const bestDay = data.chartLabels?.[bestDayIndex] || "the mildest day";

    if (question.includes("umbrella") || question.includes("rain")) {
      answer.textContent = rainy ? translateStatic("Yes, take an umbrella. Rain is showing in the current conditions.") : translateStatic("An umbrella is probably not needed right now, but keep checking if clouds build up.");
    } else if (question.includes("jog") || question.includes("running")) {
      answer.textContent = !rainy && !storm && !hot && !windy ? translateStatic("Yes, it looks good for jogging. Conditions are fairly comfortable.") : translateStatic("Jogging may be less comfortable today because of rain, heat, storms, or wind.");
    } else if (question.includes("travel") || question.includes("best day")) {
      answer.textContent = `${translateStatic(bestDay)} ${translateStatic("looks like the best travel day based on the weekly temperature trend.")}`;
    } else if (question.includes("jacket") || question.includes("wear")) {
      answer.textContent = Number(data.temperature) <= 18 || windy ? translateStatic("A light jacket is a good idea.") : translateStatic("You probably do not need a jacket for the warmest part of the day.");
    } else if (question.includes("tomorrow")) {
      answer.textContent = data.tempHighs?.length > 1 ? `${translateStatic("Tomorrow's high is about")} ${Math.round(data.tempHighs[1])} ${translateStatic("degrees Celsius")}.` : translateStatic("Tomorrow's forecast is not available yet.");
    } else {
      answer.textContent = translateStatic("Based on the forecast, check rain, wind, and temperature first. The 5-day forecast above is the best planning view.");
    }
  };

  const respond = async () => {
    const question = input.value.trim();
    if (!question) {
      answer.textContent = translateStatic("Ask a question like \"Is today good for jogging?\" or \"Should I wear a jacket?\"");
      return;
    }

    button.disabled = true;
    answer.textContent = translateStatic("Checking the forecast and planning advice...");

    try {
      const url = `/Weather/Assistant?question=${encodeURIComponent(question)}&currentCity=${encodeURIComponent(data.city || "")}`;
      const response = await fetch(url, { headers: { "Accept": "application/json" } });
      if (!response.ok) throw new Error("Assistant request failed");
      const payload = await response.json();
      answer.textContent = payload.answer || translateStatic("I could not prepare an answer yet. Please try again.");
      refreshTranslations();
    } catch {
      localRespond();
    } finally {
      button.disabled = false;
    }
  };

  button.addEventListener("click", respond);
  document.querySelectorAll(".suggestion-chips [data-question]").forEach((chip) => {
    chip.addEventListener("click", () => {
      input.value = chip.dataset.question || "";
      respond();
    });
  });
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") respond();
  });
}

function drawShareCard() {
  const canvas = document.getElementById("shareWeatherCanvas");
  const report = document.getElementById("weatherReport");
  if (!canvas || !report) return null;
  const ctx = canvas.getContext("2d");
  const unit = localStorage.getItem(storageKeys.unit) || "C";
  const language = currentLanguage();
  const gradient = ctx.createLinearGradient(0, 0, 900, 1200);
  gradient.addColorStop(0, "#0d6efd");
  gradient.addColorStop(1, "#6f42c1");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 900, 1200);
  ctx.fillStyle = "rgba(255,255,255,.16)";
  ctx.beginPath();
  ctx.arc(760, 150, 170, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.font = "700 42px Segoe UI, Arial";
  ctx.fillText(translateStatic("Smart Weather System", language), 70, 100);
  ctx.font = "800 76px Segoe UI, Arial";
  ctx.fillText(report.dataset.city || "Weather", 70, 250);
  ctx.font = "900 150px Segoe UI, Arial";
  ctx.fillText(formatTemperature(report.dataset.temp, unit), 70, 450);
  ctx.font = "600 48px Segoe UI, Arial";
  ctx.fillText(translateStatic(report.dataset.condition || "Current conditions", language), 70, 540);
  ctx.font = "500 34px Segoe UI, Arial";
  ctx.fillText(`${translateStatic("Feels like", language)} ${formatTemperature(report.dataset.feels, unit)}`, 70, 620);
  ctx.fillText(new Date().toLocaleString(language === "zu" ? "zu-ZA" : language === "af" ? "af-ZA" : undefined), 70, 690);
  ctx.fillText("NASA.NET", 70, 1060);
  return canvas;
}

function openShareCard() {
  const modal = document.getElementById("shareCardModal");
  if (!modal) return;
  drawShareCard();
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

function initShareCard() {
  document.getElementById("quickShareWeatherBtn")?.addEventListener("click", openShareCard);
  document.getElementById("closeShareCardBtn")?.addEventListener("click", () => {
    const modal = document.getElementById("shareCardModal");
    modal?.classList.remove("show");
    modal?.setAttribute("aria-hidden", "true");
  });
  document.getElementById("downloadShareCardBtn")?.addEventListener("click", () => {
    const canvas = drawShareCard();
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "weather-card.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
  document.getElementById("nativeShareCardBtn")?.addEventListener("click", async () => {
    const canvas = drawShareCard();
    if (!canvas) return;
    canvas.toBlob(async (blob) => {
      const file = new File([blob], "weather-card.png", { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], title: "Weather Card" });
      else document.getElementById("downloadShareCardBtn")?.click();
    });
  });
}

function initForecastDetails() {
  const modal = document.getElementById("forecastDetailModal");
  if (!modal) return;

  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };

  const close = () => {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
  };

  document.querySelectorAll("[data-forecast-day]").forEach((button) => {
    button.addEventListener("click", () => {
      const unit = localStorage.getItem(storageKeys.unit) || "C";
      const icon = document.getElementById("forecastDetailIcon");
      const forecastDay = readForecastDays()[Number(button.dataset.forecastIndex || 0)] || {};
      const high = formatTemperature(button.dataset.high, unit);
      const low = formatTemperature(button.dataset.low, unit);

      setText("forecastDetailTitle", button.dataset.date || "Forecast day");
      setText("forecastDetailCondition", button.dataset.description || "Weather details");
      setText("forecastDetailRange", `${low} low / ${high} high`);
      setText("forecastDetailSummary", button.dataset.summary || "");
      setText("forecastDetailFeels", formatTemperature(button.dataset.feels, unit));
      setText("forecastDetailHumidity", `${Math.round(Number(button.dataset.humidity || 0))}%`);
      setText("forecastDetailWind", `${Number(button.dataset.wind || 0).toFixed(1)} m/s`);
      setText("forecastDetailPressure", `${Math.round(Number(button.dataset.pressure || 0))} hPa`);
      setText("forecastDetailVisibility", `${Number(button.dataset.visibility || 0).toFixed(1)} km`);
      setText("forecastDetailClouds", `${Math.round(Number(button.dataset.clouds || 0))}%`);
      setText("forecastDetailRainChance", `${Math.round(Number(button.dataset.rainProbability || forecastDay.rainProbability || 0))}%`);
      setText("forecastDetailRainAmount", `${Number(button.dataset.rainAmount || forecastDay.rainAmount || 0).toFixed(1)} mm`);

      const timeline = document.getElementById("forecastDetailTimeline");
      if (timeline) {
        const periods = Array.isArray(forecastDay.timeline) ? forecastDay.timeline : [];
        timeline.innerHTML = periods.map((period) => `<article><div><strong>${escapeHtml(period.period)}</strong><span>${escapeHtml(period.timeRange)}</span></div><img src="${escapeHtml(period.icon)}" alt="${escapeHtml(period.description)} icon" /><p>${escapeHtml(period.description)}</p><small>${formatTemperature(period.temperature, unit)} ${String.fromCharCode(183)} ${Math.round(Number(period.rainProbability || 0))}% rain ${String.fromCharCode(183)} ${Number(period.wind || 0).toFixed(1)} m/s</small></article>`).join("");
      }

      if (icon) {
        icon.src = button.dataset.icon || "";
        icon.alt = `${button.dataset.description || "Forecast"} icon`;
      }

      modal.classList.add("show");
      modal.setAttribute("aria-hidden", "false");
      window.lucide?.createIcons();
    });
  });

  document.getElementById("closeForecastDetailBtn")?.addEventListener("click", close);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("show")) close();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(localStorage.getItem(storageKeys.theme) || "light");
  applyUnit(localStorage.getItem(storageKeys.unit) || "C");
  rememberCurrentCity();
  renderCityLists();
  initLocationButton();
  initDrawerLocationButton();
  initAlerts();
  initCharts();
  initMap();
  initWeatherLayersMap();
  initStatisticsPage();
  initExports();
  initQuickActions();
  initDrawerAnchors();
  initDashboardLinks();
  initExportLinks();
  applyAccessibility(JSON.parse(localStorage.getItem(storageKeys.accessibility) || "{}"));
  initAccessibilityControls();
  initWeatherTools();
  initHeroSlideshow();
  initGreeting();
  initVoiceSearch();
  initAssistant();
  initShareCard();
  initForecastDetails();
  applyLanguage(localStorage.getItem(storageKeys.language) || "en");
  void translateWholeApplication(currentLanguage());

  document.getElementById("languageSelect")?.addEventListener("change", (event) => {
    setApplicationLanguage(event.target.value);
  });

  document.getElementById("themeToggle")?.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
    localStorage.setItem(storageKeys.theme, nextTheme);
    applyTheme(nextTheme);
  });

  document.querySelectorAll(".unit-btn").forEach((button) => {
    button.addEventListener("click", () => applyUnit(button.dataset.unit || "C"));
  });

  document.getElementById("saveFavouriteBtn")?.addEventListener("click", (event) => {
    const city = event.currentTarget.dataset.city;
    if (!city) return;
    const favourites = readList(storageKeys.favourites).filter((item) => item.toLowerCase() !== city.toLowerCase());
    favourites.unshift(city);
    writeList(storageKeys.favourites, favourites);
    renderCityLists();
  });

  document.getElementById("weatherSearchForm")?.addEventListener("submit", showLoading);
  hideLoading();
});

/* --- HERO UI ANIMATIONS --- */
document.addEventListener("DOMContentLoaded", () => {
    const heading = document.getElementById("animated-heading");
    if (!heading) return;

    const text = "Shaping tomorrow\nwith vision and action.";
    const lines = text.split('\n');
    heading.innerHTML = '';
    
    let charCount = 0;
    const initialDelay = 200;
    const charDelay = 30;

    lines.forEach((line) => {
        const lineDiv = document.createElement('div');
        
        for (let i = 0; i < line.length; i++) {
            const char = line[i];
            const span = document.createElement('span');
            
            // Render spaces as non-breaking spaces so the layout doesn't collapse
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.className = 'anim-char';
            
            // Calculate staggered delay for each letter
            const delay = initialDelay + (charCount * charDelay);
            span.style.animationDelay = `${delay}ms`;
            
            lineDiv.appendChild(span);
            charCount++;
        }
        heading.appendChild(lineDiv);
    });
});
