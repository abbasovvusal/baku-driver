# Todo list ("todo listimiz")

Planned features for Bakı sürücüsü, done in parts.

| # | Feature | Status |
|---|---------|--------|
| 1 | Missions / career: courier, ambulance, police patrol, bus driver; earn money and buy cars in the garage | done: menu mode "Karyera", jobs menu (J), cars have prices |
| 2 | Street races point-to-point in the city against NPC rivals: menu mode "Küçə yarışı", 5 routes, 3 rivals | done |
| 3 | Police wanted levels (1-5 stars): more violations bring more police cars and roadblocks | done (round 30) |
| 4 | Car damage (dents, broken headlights, smoke, weaker engine) and repair at service stations | done (round 30) |
| 5 | Weather: rain (wet, slippery asphalt), xəzri wind with dust, fog; pause menu "Hava" (auto or fixed). Wipers: see 7 below | done |
| 6 | Rush hours: more traffic morning and evening, empty roads at night | done |
| 7 | New places: metro entrances, Bulvar walk, Bakı Ağ Şəhər | done: 25 metro entrances (approximate positions), Bulvar pier, boat and walkers, Ağ Şəhər boulevard with park |
| 8 | Save game: money, cars, discovered places and the last position | done (position: see 23 below) |
| 9 | Phone tilt steering (gyroscope): pause menu → "İdarə: telefonu əy" (order: buttons by default, on-screen wheel, tilt) | done |
| 10 | Radio: new songs, Azerbaijani DJ talk and traffic news | removed 2026-12-25 (Vusal) |
| 11 | Real Baku buildings from OpenStreetMap (ODbL): real footprints and heights instead of generated blocks | part 1 done (city circuit area); next: whole city, then Absheron |
| 12 | Motorcycles: 12 models in the garage (Maşınlar / Motosikllər tabs), leaning, falling after a hard crash, rider view, career prices | done |
| 13 | Inside view for every car (camera button): cabin, live gauges, navigation screen, steering wheel with the driver's two hands turning with it; also taxi, police and buses | done |
| 14 | Real Boulevard, metro pyramids and city landmarks (Heydər Əliyev Center, Flame Towers, stadiums, airport and others) as detailed models | done |
| 15 | Realistic pedestrians, bridges and underpasses, calmer street and police lights | done |

# Todo list 2 (proposed 2026-12-22, order not approved yet)

Size: S = small, M = medium, L = large.

| # | Item | Size |
|---|------|------|
| | **Fixes** | |
| 1 | Phone screen: clock moved under the minimap, FPS and police stars below the buttons, nothing covers the top buttons | done |
| 2 | Phone speed: about 3x fewer triangles and 40% fewer draw calls per frame; models load in stages (cars and people arrive in the background) | done, real phone FPS to be confirmed |
| 3 | Street race: first-frame freeze removed; junction overlaps in the centre down from 62 to 3 samples | done |
| 4 | Scooter riders are the realistic people now, on a new e-scooter model (done 2026-12-22) | S |
| | **Looks** | |
| 5 | Realistic trees and greenery | M |
| 6 | Compare landmarks, Boulevard and metro pyramids with real photos and correct them (needs photos) | M |
| 7 | Inside view: working mirrors (interior and side), wipers, rain drops on the glass; pause menu "Güzgülər" switches mirrors off | done |
| 8 | Traffic variety: motorcycles, trucks, ambulances | done |
| 9 | Flyovers at Koroğlu (cable-stayed) and Xətai, with the real line and look of Heydar Aliyev Avenue | done |
| 10 | New Year and Novruz decorations by calendar date (pause menu "Bəzək") | done |
| 10b | New Year fairs: "Soyuq əllər, isti ürək" at Fountains Square, fair with an ice rink on the Boulevard (yarmarka.js) | done |
| | **New gameplay** | |
| 11 | Career 2 (karyera.js): 10 levels, three daily tasks, tow truck job, prize money and cups for street races (races are only in the race mode since 2026-12-25, the money still goes to the career wallet); since 2026-12-25 it starts on foot, every job ends on foot where it finished, the tow truck has a sliding tilting bed and a winch | done |
| 11c | Taxi moved from its own menu mode into the career jobs list: passengers one after another, paid at each stop | done |
| 11b | Intercity passenger trips (put on hold by Vusal 2026-12-24) | M |
| 12 | Garage upgrades: engine, brakes, tyres, tank (performance only, car looks stay) | M |
| 13 | Traffic rules: fines for red lights and speed cameras; switch in the pause menu ("Yol cərimələri") | done |
| 14 | Achievements, and rewards for discovering all 89 places | S |
| 15 | Driving school (menu "Sürücülük məktəbi"): theory test, training ground and city exam with the official penalty points, game licence | done |
| 16 | City circuit race mode: taken out of the game on 2026-12-24 and stored separately; qualifying, pit stop and tyres, ghost of the best lap wait until it returns | on hold |
| 17 | Photo mode (free camera, zoom, tilt, 6 filters, save picture) and replay of the last 20 seconds (6 cameras, slow motion); both in the pause menu | done |
| 18 | Metro ride between stations as fast travel: scheme of all 26 stations, train ride, own car can wait at the exit | done |
| 19 | Gamepad support (geympad.js): analog gas, brake and steering, walking, map, photo mode, replay, all menus, rumble; button list in the pause menu | done, to be tried with a real gamepad |
| 20 | Driving with friends online (onlayn.js): room with a 6-digit code or link, up to 6 players, over the free public PeerJS server; works on GitHub Pages, not inside Claude; street races between the players in the room (shared start lights, live positions, result table) | done, to be tried on real phones |
| | **Carried over, waiting** | |
| 21 | Real map: whole Baku, then Absheron (starts when Vusal says). Done: centre, H. Əliyev avenue, Gənclik–Nərimanov, Ağ Şəhər–Xətai, Nərimanov–Koroğlu–Olimpiya stadionu | L |
| 22 | Tilt steering: test in Chrome on a phone (does not work inside the Claude app) | S |
| 23 | Remember the last position (free drive and career): place, direction, car, fuel, damage, on foot; menu button "Davam et" | done |
| | **Added by Vusal 2026-12-22** | |
| 24 | Police: follow the road instead of hitting walls, crash like other cars, no stars when nobody saw it, calm traffic police at accidents, chase after leaving the scene by 100 m, new traffic police sedan | done |
| 25 | Seasons: year cycle (4 seasons, one 15-minute game day each, a year = 1 hour) or one fixed season, pause menu; trees, grass, fallen leaves, day length, sky and weather odds follow the season (fesil.js); winter snow and slippery roads, snow ploughs spreading sand and salt, snow banks at the kerb, few scooters in snow (qar.js) | done |
| 26 | Snow in winter: separate, bigger piece of work (starts when Vusal says) | L |
| 27 | Two-stage loading (Vusal, 2026-12-24): garage with car and mode choice opens first, the city is built after "Sür" behind a 0-100% loading page (yukleme.js) | done |
| 28 | Water (su.js): sea, lakes, canal, pools and fountains with waves, shore foam, sky and city light reflections, falling drops, boat wakes | done |
| 29 | Engine sounds (motor.js, Vusal 2026-12-25): own engine model per vehicle type, horns by vehicle type, turbo, exhaust pops, sounds of passing traffic, police and rivals | done |
| 30 | Trucks and buses (Vusal 2026-12-25): turning by wheelbase and weight for the player and traffic, side mirrors with their own rear view and a wide-angle glass, about 10% more top speed | done |
| 42 | Driver door opens and closes when getting in and out (cars, police, ambulance, trucks, buses) | done |
| 36 | Phone heating (Vusal 2026-12-31): hidden load removed, objects that are off screen are no longer checked every frame (gorunme.js); the picture stays the same | done |
| 43 | New Driver mode (Vusal 2027-01-02): menu mode, PRND gearbox, analog pedals, belt, signals, look buttons, 3 traffic levels, explained mistakes, turn prompts (yenisurucu.js); full size (1:1) centre pilot, 28 May to Fountains Square (osm/merkez11.js, 0.21); next: turn bans, missing limits, signs, lessons | parts 1, 2 done |
