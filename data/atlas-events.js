// Selected battles and campaigns; coordinates are approximate geographic anchors, not tactical positions.
const raw=`1914|08|Liège|Liège|50.63|5.57|land|europe
1914|08|Cer|Cer|44.6|19.5|land|europe
1914|08|Tannenberg|Tannenberg|53.5|20.1|land|east
1914|08|Mons|Mons|50.45|3.95|land|europe
1914|08|Heligolândia|Heligoland Bight|54.2|7.9|sea|atlantic
1914|09|Marne|First Marne|49|3.4|land|europe
1914|09|Lagos Masurianos|Masurian Lakes|53.9|21.7|land|east
1914|10|Ypres|First Ypres|50.85|2.88|land|europe
1914|10|Tsingtao|Tsingtao|36.1|120.3|land|pacific
1914|11|Coronel|Coronel|-37|-74|sea|pacific
1914|11|Tanga|Tanga|-5.1|39.1|land|africa
1914|12|Malvinas|Falkland Islands|-52|-58|sea|atlantic
1914|12|Sarıkamış|Sarikamis|40.3|42.6|land|middle
1915|01|Dogger Bank|Dogger Bank|55|3|sea|atlantic
1915|03|Neuve Chapelle|Neuve Chapelle|50.58|2.78|land|europe
1915|04|Gallipoli|Gallipoli|40.3|26.3|land|middle
1915|04|Segunda Ypres|Second Ypres|50.9|2.9|land|europe
1915|05|Gorlice-Tarnów|Gorlice–Tarnów|49.7|21.1|land|east
1915|06|Isonzo (primeira)|First Isonzo|45.95|13.6|land|europe
1915|09|Loos|Loos|50.46|2.79|land|europe
1915|09|Champagne|Second Champagne|49.1|4.6|land|europe
1915|11|Ctesifonte|Ctesiphon|33.09|44.58|land|middle
1915|12|Cerco de Kut|Siege of Kut|32.5|45.8|land|middle
1916|02|Verdun|Verdun|49.16|5.38|land|europe
1916|02|Erzurum|Erzurum|39.9|41.3|land|middle
1916|03|Lago Naroch|Lake Naroch|54.8|26.7|land|east
1916|05|Jutlândia|Jutland|56.5|5.8|sea|atlantic
1916|06|Ofensiva Brusilov|Brusilov Offensive|50.7|25.3|land|east
1916|07|Somme|Somme|50|2.7|land|europe
1916|08|Romani|Romani|31|32.7|land|middle
1916|08|Gorizia|Gorizia|45.94|13.62|land|europe
1916|12|Bucareste|Bucharest|44.43|26.1|land|east
1917|03|Bagdá|Baghdad|33.3|44.4|land|middle
1917|03|Gaza (primeira)|First Gaza|31.5|34.47|land|middle
1917|04|Arras|Arras|50.29|2.78|land|europe
1917|04|Vimy|Vimy Ridge|50.37|2.77|land|europe
1917|04|Aisne|Second Aisne|49.44|3.65|land|europe
1917|06|Messines|Messines|50.76|2.9|land|europe
1917|07|Passchendaele|Passchendaele|50.9|3.02|land|europe
1917|10|Caporetto|Caporetto|46.25|13.58|land|europe
1917|10|Beersheba|Beersheba|31.25|34.79|land|middle
1917|11|Cambrai|Cambrai|50.17|3.23|land|europe
1917|12|Jerusalém|Jerusalem|31.78|35.22|land|middle
1918|03|Ofensiva da Primavera|Spring Offensive|49.9|2.9|land|europe
1918|04|Lys|Lys|50.7|2.7|land|europe
1918|05|Belleau Wood|Belleau Wood|49.07|3.29|land|europe
1918|06|Piave|Piave|45.8|12.4|land|europe
1918|07|Segunda Marne|Second Marne|49.05|3.5|land|europe
1918|08|Amiens|Amiens|49.89|2.3|land|europe
1918|09|Saint-Mihiel|Saint-Mihiel|48.89|5.54|land|europe
1918|09|Meuse-Argonne|Meuse–Argonne|49.25|5|land|europe
1918|09|Megido|Megiddo|32.58|35.18|land|middle
1918|09|Dobro Pole|Dobro Pole|41|21.8|land|europe
1918|10|Vittorio Veneto|Vittorio Veneto|45.98|12.3|land|europe
1939|09|Westerplatte|Westerplatte|54.4|18.67|land|europe
1939|09|Varsóvia|Warsaw|52.23|21.01|land|europe
1939|09|Bzura|Bzura|52.2|19.7|land|europe
1939|09|Atlântico|Atlantic campaign|50|-30|sea|atlantic
1939|11|Guerra de Inverno|Winter War|61|29|land|east
1939|12|Rio da Prata|River Plate|-35|-55|sea|atlantic
1940|04|Narvik|Narvik|68.44|17.43|land|europe
1940|05|Sedan|Sedan|49.7|4.94|land|europe
1940|05|Dunquerque|Dunkirk|51.04|2.38|land|europe
1940|05|Roterdã|Rotterdam|51.92|4.48|land|europe
1940|07|Batalha da Grã-Bretanha|Battle of Britain|51.1|0.4|air|europe
1940|11|Taranto|Taranto|40.47|17.23|sea|europe
1940|12|Operação Compass|Operation Compass|31.6|26|land|africa
1941|03|Cabo Matapão|Cape Matapan|36.4|22.5|sea|europe
1941|04|Tobruk|Tobruk|32.08|23.96|land|africa
1941|04|Grécia|Battle of Greece|39.5|22|land|europe
1941|05|Creta|Crete|35.24|24.8|land|europe
1941|05|Bismarck|Bismarck campaign|48|-16|sea|atlantic
1941|06|Barbarossa|Operation Barbarossa|54|27|land|east
1941|07|Smolensk|Smolensk|54.78|32.05|land|east
1941|08|Kiev|Kyiv|50.45|30.52|land|east
1941|09|Leningrado|Leningrad siege|59.93|30.3|land|east
1941|10|Moscou|Moscow|55.75|37.62|land|east
1941|12|Pearl Harbor|Pearl Harbor|21.36|-157.95|sea|pacific
1941|12|Hong Kong|Hong Kong|22.3|114.17|land|pacific
1941|12|Malásia|Malayan campaign|5.8|102.3|land|pacific
1941|12|Wake|Wake Island|19.28|166.65|land|pacific
1941|12|Filipinas|Philippines campaign|15|121|land|pacific
1942|01|Bataan|Bataan|14.65|120.4|land|pacific
1942|02|Singapura|Singapore|1.35|103.82|land|pacific
1942|02|Mar de Java|Java Sea|-6|112|sea|pacific
1942|05|Mar de Coral|Coral Sea|-16|155|sea|pacific
1942|05|Corregidor|Corregidor|14.39|120.58|land|pacific
1942|05|Gazala|Gazala|32.1|23.3|land|africa
1942|06|Midway|Midway|28.2|-177.35|sea|pacific
1942|06|Aleutas|Aleutian campaign|52.8|173|land|pacific
1942|07|Kokoda|Kokoda|-8.88|147.73|land|pacific
1942|08|Guadalcanal|Guadalcanal|-9.6|160.2|land|pacific
1942|08|Dieppe|Dieppe|49.93|1.08|land|europe
1942|08|Stalingrado|Stalingrad|48.71|44.5|land|east
1942|08|Ilhas Salomão Orientais|Eastern Solomons|-9|162|sea|pacific
1942|10|Santa Cruz|Santa Cruz Islands|-11|166|sea|pacific
1942|10|El Alamein|Second El Alamein|30.83|28.95|land|africa
1942|11|Operação Torch|Operation Torch|35|-3|land|africa
1942|11|Guadalcanal (naval)|Naval Guadalcanal|-9|159.8|sea|pacific
1942|11|Buna-Gona|Buna–Gona|-8.65|148.4|land|pacific
1943|02|Kasserine|Kasserine|35.2|8.8|land|africa
1943|03|Mar de Bismarck|Bismarck Sea|-5|148|sea|pacific
1943|04|Tunísia|Tunisia campaign|36.7|10.1|land|africa
1943|07|Kursk|Kursk|51.73|36.19|land|east
1943|07|Sicília|Sicily|37.5|14|land|europe
1943|07|Nova Geórgia|New Georgia|-8.3|157.3|land|pacific
1943|09|Salerno|Salerno|40.68|14.76|land|europe
1943|09|Lae|Lae|-6.73|147|land|pacific
1943|11|Tarawa|Tarawa|1.42|173|land|pacific
1943|11|Bougainville|Bougainville|-6.2|155.1|land|pacific
1943|11|Kiev (reconquista)|Kyiv liberation|50.45|30.52|land|east
1944|01|Monte Cassino|Monte Cassino|41.49|13.81|land|europe
1944|01|Anzio|Anzio|41.45|12.63|land|europe
1944|01|Kwajalein|Kwajalein|8.72|167.73|land|pacific
1944|02|Truk|Truk|7.4|151.8|sea|pacific
1944|03|Imphal|Imphal|24.82|93.95|land|pacific
1944|04|Kohima|Kohima|25.67|94.1|land|pacific
1944|06|Normandia|Normandy|49.35|-0.85|land|europe
1944|06|Saipan|Saipan|15.18|145.75|land|pacific
1944|06|Mar das Filipinas|Philippine Sea|17|137|sea|pacific
1944|06|Bagration|Operation Bagration|53.9|27.57|land|east
1944|07|Guam|Guam|13.45|144.75|land|pacific
1944|07|Tinian|Tinian|15|145.6|land|pacific
1944|08|Falaise|Falaise|48.89|-0.2|land|europe
1944|08|Provença|Operation Dragoon|43.4|6.7|land|europe
1944|08|Libertação de Paris|Liberation of Paris|48.85|2.35|land|europe
1944|09|Market Garden|Market Garden|51.98|5.91|land|europe
1944|09|Peleliu|Peleliu|7.02|134.25|land|pacific
1944|10|Golfo de Leyte|Leyte Gulf|10.8|125.5|sea|pacific
1944|10|Escalda|Scheldt|51.4|4|land|europe
1944|11|Hürtgen|Hürtgen Forest|50.7|6.4|land|europe
1944|12|Ardenas|Battle of the Bulge|50.1|5.7|land|europe
1945|01|Vístula-Oder|Vistula–Oder|52|18|land|east
1945|01|Luzon|Luzon|16|121|land|pacific
1945|02|Manila|Manila|14.6|120.98|land|pacific
1945|02|Iwo Jima|Iwo Jima|24.75|141.29|land|pacific
1945|02|Meiktila|Meiktila|20.88|95.85|land|pacific
1945|03|Remagen|Remagen|50.58|7.24|land|europe
1945|04|Okinawa|Okinawa|26.5|127.9|land|pacific
1945|04|Berlim|Berlin|52.52|13.4|land|east
1945|04|Bolonha|Bologna|44.49|11.34|land|europe
1945|05|Praga|Prague|50.08|14.43|land|east
1945|05|Tarakan|Tarakan|3.3|117.6|land|pacific
1945|06|Borneo|Borneo|5|115|land|pacific
1945|08|Manchúria|Manchurian campaign|45.75|126.65|land|pacific
1945|09|Rendição japonesa|Japanese surrender|35.35|139.75|political|pacific`;
export const atlasEvents=raw.split('\n').map((line,i)=>{const [year,month,pt,en,lat,lon,type,theater]=line.split('|');return {id:i,year:+year,month:+month,pt,en,lat:+lat,lon:+lon,type,theater}});
export const atlasSources={ww1:[['National Army Museum','https://ww1.nam.ac.uk/timeline/'],['Australian War Memorial','https://www.awm.gov.au/articles/encyclopedia/battles_first_world_war']],ww2:[['US Army Center of Military History','https://history.army.mil/Research/Reference-Topics/Army-Birthdays/Chronology-of-Army-History/'],['Holocaust Encyclopedia','https://encyclopedia.ushmm.org/content/en/article/world-war-ii-key-dates']]};
