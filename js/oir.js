// Every question is rebuilt from {g, seed, lv}, so the mistake notebook stores only those three values.
function Rng(seed) {
  let a = seed >>> 0;
  const f = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  f.int = (lo, hi) => lo + Math.floor(f() * (hi - lo + 1));
  f.pick = a => a[Math.floor(f() * a.length)];
  f.shuffle = arr => { const b = [...arr]; for (let i = b.length - 1; i > 0; i--) { const j = f.int(0, i); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  f.sample = (arr, n) => f.shuffle(arr).slice(0, n);
  return f;
}

const OIR = (() => {
  const CATS = {
    series: ['Number series', 'v'], letters: ['Letter series', 'v'], analogy: ['Analogies', 'v'], coding: ['Coding and decoding', 'v'],
    blood: ['Blood relations', 'v'], direction: ['Direction sense', 'v'], oddword: ['Classification', 'v'], arith: ['Basic arithmetic', 'v'],
    figseries: ['Figure series', 'n'], figclass: ['Figure classification', 'n'], mirror: ['Mirror images', 'n'], water: ['Water images', 'n'],
    complete: ['Figure completion', 'n'], spatial: ['Spatial patterns', 'n'], embedded: ['Embedded figures', 'n'], matrix: ['Matrices', 'n'],
    groupa: ['Group A figures', 'n'], figanalogy: ['Figure analogies', 'n'], cubes: ['Cubes and dice', 'n'], papercut: ['Paper cutting', 'n'],
    dict: ['Dictionary order', 'v'], jumble: ['Jumbled words and sentences', 'v'], tpfa: ['True, probable, false or absurd', 'v'], reason: ['Statement and reason', 'v'],
    twonext: ['Next two terms', 'v'], missdig: ['Missing digits', 'v'], digcount: ['Counting with conditions', 'v'], order: ['Logical order', 'v'],
    proverb: ['Proverbs', 'v'], clock: ['Clocks', 'v'], ranking: ['Ranking and rows', 'v']
  };

  // options: pairs of [key, html]; the key decides sameness, so two options can never look alike
  function choose(r, right, wrongs, n = 4) {
    const seen = new Set([right[0]]), out = [];
    for (const w of wrongs) if (out.length < n - 1 && !seen.has(w[0])) { seen.add(w[0]); out.push(w); }
    if (out.length < n - 1) return null;
    const all = r.shuffle([right, ...out]);
    return { opts: all.map(o => o[1]), keys: all.map(o => o[0]), ans: all.indexOf(right) };
  }
  const txt = s => [String(s), String(s)];
  function numOpts(r, a, near = [1, 2, 3, 4, 5, 6, 8, 10]) {
    const w = r.shuffle(near.flatMap(d => [a + d, a - d])).filter(v => v > 0 || a <= 0);
    return choose(r, txt(a), w.map(txt));
  }
  const L = n => String.fromCharCode(65 + ((n % 26) + 26) % 26);
  const nth = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');

  const ANALOGY = `Soldier|Army|Sailor|Navy|Ship,Harbour,Anchor|a person and the service they belong to
Pen|Write|Knife|Cut|Sharp,Blade,Kitchen|a tool and what it does
Doctor|Hospital|Teacher|School|Student,Book,Lesson|a person and the place of work
Seed|Tree|Egg|Bird|Nest,Shell,Feather|the start and what it grows into
Thermometer|Temperature|Barometer|Pressure|Weather,Humidity,Wind|an instrument and what it measures
Hunger|Food|Thirst|Water|Glass,Dry,Desert|a need and what satisfies it
Captain|Team|General|Army|War,Medal,Rifle|a leader and the group led
Page|Book|Brick|Wall|Clay,Mason,Cement|a part and the whole
Cow|Calf|Horse|Foal|Mare,Stable,Pony|an animal and its young
Brave|Cowardly|Generous|Miserly|Kind,Wealthy,Helpful|opposites
Glove|Hand|Sock|Foot|Shoe,Leather,Wool|a covering and the part covered
Pilot|Aircraft|Driver|Bus|Road,Ticket,Station|an operator and the vehicle
Drought|Rain|Famine|Food|Flood,Crop,Village|a crisis and what is missing
Author|Novel|Sculptor|Statue|Stone,Chisel,Museum|a maker and the work made
Fish|Gills|Human|Lungs|Heart,Nose,Skin|a living thing and its breathing organ
Rifle|Bullet|Bow|Arrow|Target,String,Archer|a weapon and what it fires
Wheat|Flour|Milk|Curd|Cow,White,Dairy|a raw material and its product
Island|Water|Oasis|Desert|Camel,Palm,Heat|a place and what surrounds it
Whisper|Shout|Stroll|Sprint|Walk,Stop,Path|a mild form and an intense form
Carpenter|Wood|Tailor|Cloth|Shirt,Needle,Fashion|a worker and the material used
Eye|See|Ear|Hear|Sound,Head,Music|an organ and its function
Lion|Den|Bee|Hive|Honey,Flower,Swarm|an animal and its home
January|February|Tuesday|Wednesday|Monday,Thursday,Sunday|one and the next in order
Lock|Key|Problem|Solution|Question,Trouble,Doubt|a thing and what opens it
Battery|Torch|Petrol|Car|Pump,Tank,Smoke|the energy source and what it runs
Seismograph|Earthquake|Radar|Aircraft|Airport,Signal,Screen|a device and what it detects
Judge|Justice|Doctor|Health|Medicine,Patient,Clinic|a professional and the aim of the work
Chef|Kitchen|Scientist|Laboratory|Theory,Microscope,Research|a person and the workplace
Caterpillar|Butterfly|Tadpole|Frog|Pond,Fish,Toad|an early stage and the adult form
Map|Traveller|Blueprint|Builder|House,Paper,Architecture|a guide and who uses it
Ornithologist|Birds|Botanist|Plants|Gardens,Animals,Insects|a specialist and the subject
Peninsula|Three|Island|Four|One,Two,Many|a land form and the sides touched by water
Friction|Heat|Practice|Skill|Game,Coach,Effort|a cause and its effect
Mile|Distance|Kilogram|Weight|Gram,Scale,Heavy|a unit and what it measures
Fleet|Ships|Squadron|Aircraft|Pilots,Runways,Hangars|a group and its units
Helmet|Head|Shield|Body|Sword,Metal,Battle|protection and what it protects
Pistol|Holster|Sword|Scabbard|Shield,Hilt,Blade|a weapon and the case it is kept in
Mason|Trowel|Surgeon|Scalpel|Hospital,Patient,Bandage|a worker and the tool used
Cobbler|Shoes|Goldsmith|Ornaments|Gold,Shop,Furnace|a worker and the things made
Prologue|Epilogue|Dawn|Dusk|Night,Morning,Sun|the beginning and the end
Microscope|Tiny|Telescope|Distant|Large,Planet,Glass|an instrument and what it helps to see
Ruby|Red|Emerald|Green|Precious,Stone,Blue|a gem and its colour
Hockey|Stick|Tennis|Racket|Ball,Court,Net|a game and what the ball is struck with
Cobra|Hiss|Lion|Roar|Mane,Den,Cub|an animal and its sound
Igloo|Ice|Tent|Canvas|Camp,Pole,Rope|a shelter and what it is made of
Chlorophyll|Green|Haemoglobin|Red|Blood,Iron,Oxygen|a pigment and its colour
Paddy|Field|Grapes|Vineyard|Wine,Farm,Juice|a crop and where it is grown
Sculptor|Chisel|Painter|Brush|Canvas,Colour,Easel|a maker and the tool used
Fathom|Depth|Knot|Speed|Rope,Ship,Distance|a unit and what it measures at sea
Wolves|Pack|Lions|Pride|Herd,Den,Hunt|animals and the word for their group
Archipelago|Islands|Constellation|Stars|Sky,Planets,Moon|a group and its members
Deserter|Army|Truant|School|Teacher,Holiday,Lesson|one who runs away and what is left
Optimist|Hope|Pessimist|Despair|Courage,Success,Future|a person and the outlook
Pressure|Barometer|Current|Ammeter|Voltmeter,Wire,Battery|a quantity and the instrument that measures it
Ten|Decade|Hundred|Century|Millennium,Score,Thousand|a number of years and its name
Rapid|Swift|Huge|Enormous|Tiny,Heavy,Strong|words with the same meaning
Conductor|Orchestra|Director|Film|Actor,Camera,Theatre|a leader and the group work led
Bud|Flower|Child|Adult|Toy,School,Family|an early stage and the grown form
Scarcity|Plenty|Victory|Defeat|Battle,Medal,Enemy|opposites
Infantry|Foot|Cavalry|Horse|Tank,Sword,Rider|a fighting arm and how it moved into battle
Lighthouse|Ships|Signpost|Travellers|Roads,Village,Distance|a guide and who it guides
Cartographer|Maps|Lexicographer|Dictionaries|Words,Books,Libraries|a maker and what is made
Venom|Snake|Sting|Scorpion|Spider,Poison,Pain|a weapon of defence and the creature that has it`.split('\n').map(l => l.split('|'));

  const ODD = `Rifle,Pistol,Carbine|Helmet|firearms
Major,Colonel,Captain|Commodore|Army ranks; Commodore is a naval rank
Ganga,Yamuna,Godavari|Chilika|rivers; Chilika is a lake
Copper,Iron,Silver|Bronze|elements; bronze is an alloy
Triangle,Square,Pentagon|Cube|flat figures; a cube is solid
Violin,Sitar,Guitar|Flute|string instruments
Mercury,Venus,Mars|Moon|planets
Kolkata,Mumbai,Chennai|Bhopal|coastal metros; Bhopal is inland
Kidney,Liver,Lung|Finger|internal organs
Hockey,Football,Cricket|Chess|field games
Whale,Dolphin,Bat|Shark|mammals; a shark is a fish
Wheat,Rice,Maize|Potato|cereals
Nepal,Bhutan,Bangladesh|Thailand|countries that border India
Dollar,Yen,Rupee|Bank|currencies
Metre,Mile,Furlong|Litre|units of length
Submarine,Frigate,Destroyer|Bomber|naval vessels
Honest,Loyal,Sincere|Clever|qualities of character, not of intellect
Lucknow,Jaipur,Patna|Kanpur|state capitals
Walk,Run,Crawl|Sit|ways of moving
Granite,Marble,Basalt|Coal|rocks used as stone; coal is a fuel
Cumulus,Cirrus,Stratus|Monsoon|types of cloud
Sparrow,Crow,Eagle|Ostrich|birds that fly
Keyboard,Mouse,Scanner|Printer|input devices; a printer gives output
Oxygen,Nitrogen,Hydrogen|Mercury|gases
Aravalli,Vindhya,Satpura|Thar|hill ranges; Thar is a desert
Poem,Novel,Drama|Author|forms of writing
Carrot,Radish,Beetroot|Spinach|roots; spinach is a leaf
Tabla,Mridangam,Dholak|Sarod|percussion instruments
Brahmos,Agni,Prithvi|Tejas|missiles; Tejas is an aircraft
Theft,Fraud,Robbery|Penalty|crimes
Lieutenant,Captain,Major|Commander|Army ranks; Commander is a naval rank
Sitar,Veena,Sarod|Shehnai|string instruments; the shehnai is blown
Asia,Africa,Europe|Atlantic|continents; the Atlantic is an ocean
Eagle,Hawk,Falcon|Bat|birds of prey; a bat is a mammal
Rose,Lotus,Jasmine|Neem|flowers; neem is a tree
Mumbai,Kochi,Visakhapatnam|Nagpur|port cities
Tennis,Badminton,Squash|Hockey|racket games
Square,Rectangle,Rhombus|Triangle|four-sided figures
Gallon,Litre,Pint|Kilogram|units of volume
Brother,Uncle,Nephew|Niece|male relatives
Bake,Fry,Boil|Freeze|ways of cooking with heat
Anger,Joy,Fear|Height|feelings
Cotton,Wool,Silk|Nylon|natural fibres; nylon is man-made
Knee,Elbow,Shoulder|Skull|joints
Telescope,Microscope,Binoculars|Stethoscope|instruments for seeing; a stethoscope is for hearing
Nurse,Doctor,Pharmacist|Lawyer|health workers
Ear,Nose,Tongue|Hair|sense organs
Tiger,Leopard,Cheetah|Wolf|big cats
Accurate,Precise,Exact|Rough|words meaning correct
Advance,Progress,Proceed|Retreat|words for moving forward
Kilometre,Metre,Centimetre|Kilogram|units of length
Hammer,Saw,Chisel|Ladder|tools that shape material`.split('\n').map(l => l.split('|'));

  const WORDS = 'CAMP BOAT FLAG DRUM TENT MARCH RIVER GUARD PLANE SCOUT BRAVE TROOP BADGE CADET ROUTE SHIELD PATROL SIGNAL COMBAT RESCUE'.split(' ');
  const BOYS = 'Arjun Kabir Ravi Vikram Sunil Karan Rohan Imran'.split(' '), GIRLS = 'Meera Anita Priya Neha Divya Sara Kavita Asha'.split(' '), NAMES = [...BOYS, ...GIRLS];
  const lines = s => s.split('\n').map(l => l.split('|'));
  const CODE8 = [['PLANET', 'PLATE PANEL LATE NEAT PELT LEAN'], ['MASTER', 'STREAM TEAMS MEAT REST STEAM TAMER'], ['GARDEN', 'DANGER RANGE GRADE DEAR RAGE'], ['CAPTURE', 'TRACE CRATE PURE CURE ERUPT'],
    ['SOLDIER', 'OLDER RIDES SLIDE IDOL LORD'], ['BRIGADE', 'BRIDGE GRADE BRAID BREAD RIDGE'], ['HOSTILE', 'HOTEL STOLE HOIST ISLE LOSE']];

  // words in each line share a long start, which is what slows people down
  const DICT = `Command Commandant Commander Commando Commend Comment Commence
Station Stationary Stationery Statistic Statue Stature Status
Convoy Conversation Converse Convert Convex Convey Conveyor
Present Presence Preserve President Preside Pressure Prestige
Recommend Recompense Reconcile Recollect Recommence Reconnoitre Record
Signal Signature Significant Signify Signet Signpost Signalman
Marine Mariner Maritime Marital Marigold Marina Marionette
Battalion Batten Batter Battery Battle Battlefield Battleship
Parachute Parade Paradise Paragraph Parallel Paralyse Parameter
Territory Terrain Terrace Terrible Terrific Terrify Terrestrial
Aviation Aviator Avid Avocado Avoid Avenue Average
Discipline Disciple Discover Discount Discourse Discreet Discuss
Infantry Infant Infantile Infection Inferior Infinite Infirm
Strategy Strategic Stratosphere Stratum Strawberry Stray Streak
Fortress Fortitude Fortnight Fortunate Fortune Forty Forum
Captain Caption Captive Capture Captivate Capsule Capital
Mountain Mountaineer Mountainous Mount Mourn Mouse Mouth
Contract Contrast Contribute Control Controversy Contrary Contrite
Grenade Grenadier Green Greenery Greet Gregarious Grey
Patrol Patron Patronage Pattern Patriot Patriotic Patrolman
Honour Honourable Honorary Honest Honesty Honey Honeycomb
Medal Medallion Meddle Media Median Mediate Medical
Interval Intervene Interview Interior Interest Interfere Internal
Courage Courageous Courier Course Court Courteous Courtesy
Transport Transfer Transform Transit Transmit Transparent Transplant
Compass Compassion Compatible Compel Compete Competent Compile
Ambition Ambitious Ambiguous Amble Ambulance Ambush Ambient
Regiment Region Register Regret Regular Regulate Regime
Defence Defend Defendant Defer Deference Defiance Deficit`.split('\n').map(l => l.split(' '));

  const JUMBLE = [['a military word', 'CAMOUFLAGE PARACHUTE BINOCULARS LIEUTENANT BATTALION ARTILLERY SUBMARINE HELICOPTER BARRACKS AMMUNITION'], ['a living creature', 'ELEPHANT KANGAROO CROCODILE PORCUPINE BUTTERFLY SQUIRREL GIRAFFE TORTOISE'],
    ['a country', 'MALAYSIA PORTUGAL ARGENTINA INDONESIA MONGOLIA THAILAND AUSTRALIA'], ['a job', 'CARPENTER ENGINEER MECHANIC JOURNALIST PHARMACIST ELECTRICIAN PLUMBER'], ['a thing found at home', 'THERMOMETER CALENDAR UMBRELLA TELEPHONE SCISSORS CUPBOARD']].map(([c, w]) => [c, w.split(' ')]);
  // the last word of each is a thing that cannot act, so only one order makes sense
  const SENT = `the farmer sold his fresh vegetables
the cat drank all the milk
regular exercise keeps the body fit
the sentry checked every vehicle
my elder brother joined the navy
the engineers built the bridge
the hungry children ate their lunch
the cadets polished their boots
every citizen should respect the national flag
the postman delivered the parcel
the pilot landed the damaged aircraft
the tailor stitched the shirt
the doctor examined the knee
the students planted mango saplings
our team won the final match
the mechanic repaired the broken engine
the old man reads the newspaper
the soldiers cleaned their rifles
the teacher corrected the answer sheets
the gardener watered the dry plants`.split('\n').map(l => l.split(' '));

  const TPFA = lines(`T|Water boils at a lower temperature on a high mountain than at sea level.|The air pressure is lower up there.
T|Every square is also a rectangle.|A square has four right angles, which is all a rectangle needs.
T|Lightning is seen before the thunder is heard.|Light travels much faster than sound.
T|A man who is a grandfather has at least one grandchild.|That is what the word means.
T|Iron left in damp air slowly rusts.|Moisture and oxygen react with iron.
T|The moon does not make its own light.|It only reflects sunlight.
T|Sound cannot travel through empty space.|Sound needs a medium such as air or water.
T|A stone thrown straight up comes back down.|Gravity pulls it back.
T|A coin dropped on the deck of a smoothly moving ship lands near the feet.|The coin moves along with the ship.
P|It will rain in Shimla next August.|August is in the monsoon, but rain is never certain.
P|The new recruit from Kerala can swim.|Many people there swim, but not all.
P|The man carrying an umbrella expects rain.|He may carry it against the sun or out of habit.
P|The tallest boy in the class is the best basketball player.|Height helps, but skill decides.
P|A crowd on the platform means a train is due soon.|Likely, but the crowd may be there for another reason.
P|A student who studies every day will pass the exam.|Likely, but not certain.
P|The shops will be busy on the day before Diwali.|Very likely, but not certain.
P|The son of a soldier will join the army.|Some do, many do not.
P|There will be a traffic jam in Delhi tomorrow evening.|Likely, but not certain.
F|Ice sinks in water.|Ice is lighter than water and floats.
F|The sun sets in the east.|It sets in the west.
F|A spider has six legs.|A spider has eight legs.
F|Copper is a poor conductor of electricity.|Copper conducts electricity well.
F|Sound travels faster than light.|Light is far faster.
F|Penguins live wild in the Sahara desert.|They live in cold southern seas.
F|Mount Everest is in Sri Lanka.|It is on the border of Nepal and China.
F|The Pacific is the smallest ocean.|It is the largest.
F|Pure water freezes at 100 °C.|It freezes at 0 °C and boils at 100 °C.
F|A leap year has 365 days.|It has 366.
A|The stone felt lonely and began to cry.|A stone cannot feel or cry.
A|He drew a square circle on the board.|A shape cannot be a square and a circle at once.
A|My younger brother is older than I am.|It contradicts itself.
A|The colour blue weighs five kilograms.|A colour has no weight.
A|He reached the station before he left his house.|He cannot arrive before he sets out.
A|The silent drum made a loud noise.|Silent and loud contradict each other.
A|She is her own grandmother.|Nobody can be their own grandparent.
A|The number seven was very hungry this morning.|A number cannot be hungry.
A|The river flowed uphill to visit its friends.|A river has no friends to visit.`);

  const REASON = lines(`Soldiers paint their faces and uniforms in green and brown in the jungle because|it makes them hard for the enemy to see|it keeps their skin clean|green is the colour of the army|it is a tradition from old wars
We should drive slowly on a wet road because|the tyres grip less and the vehicle may skid|wet roads are more crowded|rain damages the engine|the police are strict in the rain
Climbers carry oxygen on the highest peaks because|the air there has too little oxygen to breathe easily|the cylinders keep them warm|oxygen makes them faster than others|the rules of climbing say so
People wear woollen clothes in winter because|wool traps air and keeps body heat in|wool is cheaper than cotton|woollen clothes are in fashion|wool never gets dirty
A pilot checks the aircraft before every flight because|a fault found on the ground cannot cause an accident in the air|passengers like to watch|it fills spare time|the aircraft may have been painted
Ships carry lifeboats because|people can escape if the ship sinks|lifeboats carry extra cargo|the crew uses them for fishing|they make the ship look bigger
A wound should be cleaned before it is bandaged because|dirt and germs left in it cause infection|a clean wound does not hurt|bandages stick better to dirt|doctors charge less for clean wounds
Trees are planted along highways because|they give shade, hold the soil and reduce dust|they block the view of drivers|birds need somewhere to sit|they mark each kilometre
Food is kept in a refrigerator because|cold slows the germs that spoil it|cold food always tastes better|it saves space in the kitchen|the light inside keeps it fresh
Sentries are changed every few hours because|a tired sentry loses alertness|every soldier wants a turn|the uniform must be washed|the officer gets bored
Iron gates are painted again and again because|paint keeps moist air away and stops rust|paint makes the gate lighter|paint makes the gate stronger|the colour fades in winter
A leader should listen to his team because|good ideas can come from anyone and the team feels valued|he has no ideas of his own|listening is less work than speaking|the team will otherwise leave
Electric wires are covered with plastic because|plastic does not conduct electricity and prevents shocks|plastic makes the current faster|it keeps the copper shiny|plastic is heavier than copper
Athletes warm up before a race because|warm muscles are less likely to be injured|it tires the other runners|the coach likes to watch|it makes the race shorter
Fire-fighters use foam, not water, on burning oil because|water sinks under the oil and spreads it, while foam smothers the fire|foam is cheaper than water|water is kept for drinking|foam smells better
People stand in a queue at a counter because|everyone is served fairly in turn|it makes the line look longer|the counter is small|the clerk likes straight lines
Travel through thick forest at night is avoided because|it is hard to see and wild animals are active|the forest closes at night|trees grow at night|fuel costs more at night
Cadets learn to read maps because|they can find their way where there are no signs or phones|maps are colourful|it is easier than mathematics|every exam has a map
Salt is added to pickles because|it draws out water and stops germs from growing|it makes them sweet|it turns them red|it makes the jar heavier
Riders of two-wheelers wear helmets because|a helmet protects the head in a fall|it keeps the hair tidy|it makes the rider look taller|the engine is noisy
Snow-covered peaks look white because|snow reflects almost all the sunlight that falls on it|snow is made of white paint|the sky is white above them|the rocks under the snow are white
We see the flash of a distant gun before we hear it because|light reaches us almost at once while sound takes longer|the flash is louder than the sound|the gun fires the flash first|our eyes are closer to the gun`);

  const ORDER = lines(`from smallest to largest|Section,Platoon,Company,Battalion,Brigade,Division,Corps
from junior to senior|Lieutenant,Captain,Major,Lieutenant Colonel,Colonel,Brigadier
from junior to senior|Sub Lieutenant,Lieutenant,Lieutenant Commander,Commander,Captain,Commodore
from junior to senior|Flying Officer,Flight Lieutenant,Squadron Leader,Wing Commander,Group Captain,Air Commodore
from earliest to latest|Infancy,Childhood,Adolescence,Adulthood,Old age
from smallest to largest|Millimetre,Centimetre,Decimetre,Metre,Hectometre,Kilometre
from smallest to largest|Bit,Byte,Kilobyte,Megabyte,Gigabyte,Terabyte
from smallest to largest|Village,District,State,Country,Continent
from smallest to largest|Letter,Word,Sentence,Paragraph,Chapter,Book
from first to last|Seed,Sprout,Seedling,Plant,Flower,Fruit
from first to last|Ploughing,Sowing,Weeding,Harvesting,Threshing,Storing
from shortest to longest|Second,Minute,Hour,Day,Week,Month,Year,Decade,Century
from first to last|Nursery,Primary school,Secondary school,College,Postgraduate study
from lightest to heaviest|Milligram,Gram,Kilogram,Quintal,Tonne
from first to last|Dawn,Morning,Noon,Afternoon,Evening,Night
from first to last|Infection,Symptoms,Diagnosis,Treatment,Recovery
from first to last|Design,Foundation,Walls,Roof,Painting
from first to last|Crime,Complaint,Arrest,Trial,Judgement,Punishment
from smallest to largest|Atom,Molecule,Cell,Tissue,Organ,Body
from smallest to largest|City,Country,Continent,Earth,Solar system,Galaxy,Universe
from first to last|Recruitment,Training,Passing out,Posting,Promotion,Retirement
from first to last|Writing,Editing,Printing,Binding,Selling
from first to last|Bed tea,Breakfast,Lunch,Evening tea,Dinner`).map(([d, l]) => [d, l.split(',')]);

  const PROVERB = lines(`A stitch in time saves nine|Fixing a small problem early prevents a bigger one|Sewing is a useful skill|Nine people can do the work of one|Time spent sewing is wasted
Empty vessels make the most noise|People who know little often talk the most|Empty pots should be filled|Noise shows that work is being done|Loud people are always wise
Where there is a will there is a way|Determination finds a way past difficulties|Every road leads somewhere|Rich people always get their way|A will must be written down
Too many cooks spoil the broth|When too many people run a task, it goes wrong|Cooking needs many helpers|Good food needs many cooks|Soup must be cooked slowly
Look before you leap|Think carefully before you act|Always jump as high as you can|Watch others jump first|Never leave the ground
Every cloud has a silver lining|Something good can come out of a bad situation|Clouds always bring rain|Silver is found in the sky|Bad weather never lasts
Actions speak louder than words|What you do shows more than what you say|Shouting is better than talking|Words have no meaning|Busy people are noisy
Birds of a feather flock together|People with similar tastes keep company with each other|Birds always fly in groups|Feathers are light|Everyone should keep birds
Rome was not built in a day|Great work takes time and patience|Rome is a very old city|Building needs many workers|Cities are built quickly
Strike while the iron is hot|Act at the right moment, while the chance is there|Blacksmiths must work fast|Hot iron is dangerous|Never wait for anything
Do not put all your eggs in one basket|Do not risk everything on a single plan|Carry eggs carefully|Baskets break easily|Eggs should be shared
Necessity is the mother of invention|Need pushes people to find new solutions|Mothers invent many things|Every invention is necessary|Only poor people invent
A bad workman blames his tools|People who do poor work blame other things for it|Good tools are expensive|Workmen are often unlucky|Tools wear out quickly
Many hands make light work|A job is easier when many people share it|Hands get tired quickly|Light work needs many people|All work should be done by hand
Half a loaf is better than no bread|Something is better than nothing|Bread should be shared|Eat only half your food|Bakers should sell half loaves
The pen is mightier than the sword|Ideas and writing can achieve more than force|Pens are sharper than swords|Writers are good fighters|Soldiers should carry pens
Slow and steady wins the race|Steady effort beats hasty work|Slow runners always win|Racing is tiring|Never run in a race
Prevention is better than cure|Stopping trouble early is better than fixing it later|Medicine is costly|Doctors prefer to cure|Illness cannot be prevented
Barking dogs seldom bite|People who threaten loudly rarely act|Dogs that bark are friendly|Keep away from all dogs|Dogs bite without warning
All that glitters is not gold|Things that look attractive may not be valuable|Gold does not shine|Shiny things are cheap|Gold is very rare
Cut your coat according to your cloth|Spend within your means|Tailors waste cloth|Buy cloth before a coat|Coats should be short
When in Rome, do as the Romans do|Follow the customs of the place you are in|Visit Rome at least once|Romans are polite people|Travel as often as you can
Fortune favours the brave|Bold people who take chances often succeed|Brave people become rich|Luck matters more than courage|Soldiers are always lucky
A friend in need is a friend indeed|A true friend helps you when you are in trouble|Needy people make friends easily|Friends always need help|Friends should lend money`);

  /* ---------- family tree for blood relations ---------- */
  // 0,1 grandparents; 2,3,4 their children; 5,6 spouses of 2,3; 7,8 children of 2; 9,10 children of 3
  const PAR = { 2: [0, 1], 3: [0, 1], 4: [0, 1], 7: [2, 5], 8: [2, 5], 9: [3, 6], 10: [3, 6] };
  const SP = { 0: 1, 1: 0, 2: 5, 5: 2, 3: 6, 6: 3 };
  const sib = (a, b) => a !== b && PAR[a] && PAR[b] && PAR[a][0] === PAR[b][0];
  const isPar = (a, b) => !!PAR[b]?.includes(a);
  function relation(a, b, m) { // what is a to b
    const g = (x, y) => m[a] ? x : y, ps = PAR[b] || [];
    if (isPar(a, b)) return g('father', 'mother');
    if (isPar(b, a)) return g('son', 'daughter');
    if (sib(a, b)) return g('brother', 'sister');
    if (SP[a] === b) return g('husband', 'wife');
    if (ps.some(p => isPar(a, p))) return g('grandfather', 'grandmother');
    if ((PAR[a] || []).some(p => isPar(b, p))) return g('grandson', 'granddaughter');
    if (ps.some(p => sib(a, p) || (SP[a] !== undefined && sib(SP[a], p)))) return g('uncle', 'aunt');
    if ((PAR[a] || []).some(p => sib(b, p) || (SP[b] !== undefined && sib(SP[b], p)))) return g('nephew', 'niece');
    if (ps.some(p => (PAR[a] || []).some(q => sib(p, q)))) return 'cousin';
    if (SP[b] !== undefined && isPar(a, SP[b])) return g('father-in-law', 'mother-in-law');
    if (SP[a] !== undefined && isPar(b, SP[a])) return g('son-in-law', 'daughter-in-law');
    if ((SP[a] !== undefined && sib(SP[a], b)) || (SP[b] !== undefined && sib(a, SP[b]))) return g('brother-in-law', 'sister-in-law');
    return null;
  }

  /* ---------- drawing ---------- */
  const svg = (inner, vb = '0 0 100 100', cls = '') => `<svg class="fig ${cls}" viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const pt = (cx, cy, rad, deg) => [cx + rad * Math.sin(deg * Math.PI / 180), cy - rad * Math.cos(deg * Math.PI / 180)].map(v => +v.toFixed(1));
  const poly = (n, cx, cy, rad, extra = '') => `<polygon points="${Array.from({ length: n }, (_, i) => pt(cx, cy, rad, i * 360 / n)).join(' ')}" ${extra}/>`;
  const row = figs => `<div class="figrow">${figs.join('')}</div>`;

  // glyph: unit segments on a 4x4 lattice plus one dot; keys ignore position so shifted copies count as the same shape
  const D4 = [p => p, ([x, y]) => [3 - y, x], ([x, y]) => [3 - x, 3 - y], ([x, y]) => [y, 3 - x], ([x, y]) => [3 - x, y], ([x, y]) => [x, 3 - y], ([x, y]) => [y, x], ([x, y]) => [3 - y, 3 - x]];
  const [ID, R90, R180, R270, FX, FY] = [0, 1, 2, 3, 4, 5];
  const segNorm = s => s.map(([a, b]) => (a[0] - b[0] || a[1] - b[1]) > 0 ? [b, a] : [a, b]);
  function gKey(g) {
    const pts = g.s.flat(), mx = Math.min(...pts.map(p => p[0])), my = Math.min(...pts.map(p => p[1]));
    return segNorm(g.s).map(([a, b]) => [a[0] - mx, a[1] - my, b[0] - mx, b[1] - my].join('')).sort().join('|') + '@' + (g.d ? [g.d[0] - mx, g.d[1] - my] : '');
  }
  const gT = (g, t) => ({ s: g.s.map(e => e.map(D4[t])), d: g.d && D4[t](g.d) });
  function walk(r, n, size = 4) {
    const s = [], used = new Set(); let p = [r.int(0, size - 1), r.int(0, size - 1)], d = p;
    for (let guard = 0; s.length < n && guard < 200; guard++) {
      const q = [p[0] + r.int(-1, 1), p[1] + r.int(-1, 1)];
      if (q[0] < 0 || q[1] < 0 || q[0] >= size || q[1] >= size || (q[0] === p[0] && q[1] === p[1])) continue;
      const k = [p, q].map(String).sort().join('-'); if (used.has(k)) continue;
      used.add(k); s.push([p, q]); p = q;
    }
    return { s, d };
  }
  function glyph(r, n) { for (;;) { const g = walk(r, n); if (g.s.length === n && new Set(D4.map((_, i) => gKey(gT(g, i)))).size === 8) return g; } }
  function gDraw(g, cls = '') {
    const pts = g.s.flat(), xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const ox = 50 - (Math.min(...xs) + Math.max(...xs)) * 12, oy = 50 - (Math.min(...ys) + Math.max(...ys)) * 12;
    const P = p => [ox + p[0] * 24, oy + p[1] * 24];
    return svg(g.s.map(([a, b]) => `<path d="M${P(a)}L${P(b)}"/>`).join('') + (g.d ? `<circle cx="${P(g.d)[0]}" cy="${P(g.d)[1]}" r="6" fill="currentColor"/>` : ''), '0 0 100 100', cls);
  }
  const gOpt = g => [gKey(g), gDraw(g)];

  function flipQ(r, lv, water) {
    const line = water ? '<path d="M8 96H92" stroke-dasharray="5 5"/>' : '<path d="M96 8V92" stroke-dasharray="5 5"/>';
    const why = water ? 'Water turns the figure upside down. Left stays left, top becomes bottom.' : 'A mirror at the side swaps left and right. Top stays top.';
    const q = water ? 'Which option is the reflection of this in still water?' : 'Which option is the mirror image when the mirror stands on the right?';
    if (lv > 1 && r() < .5) {
      const s = r.sample([...'FGJLPR2457'], lv + 2).join(''), rev = [...s].reverse().join('');
      const t = (str, sx, sy) => svg(`<text x="0" y="0" transform="translate(100 32) scale(${sx} ${sy})" text-anchor="middle" dominant-baseline="central" font-size="42" font-family="Arial,sans-serif" font-weight="700" fill="currentColor" stroke="none">${str}</text>`, '0 0 200 64', 'wide');
      const o = (str, sx, sy) => [str + sx + sy, t(str, sx, sy)];
      return { q, fig: t(s, 1, 1), why, ...choose(r, water ? o(s, 1, -1) : o(s, -1, 1), r.shuffle([water ? o(s, -1, 1) : o(s, 1, -1), o(s, -1, -1), o(rev, 1, 1), o(rev, water ? 1 : -1, water ? -1 : 1)])) };
    }
    const g = glyph(r, 4 + lv), right = gT(g, water ? FY : FX);
    return { q, fig: gDraw(g).replace('</svg>', line + '</svg>'), why, ...choose(r, gOpt(right), r.shuffle([ID, R90, R180, R270, water ? FX : FY, 6, 7]).map(i => gOpt(gT(g, i)))) };
  }

  const SHAPES = ['circle', 'square', 'triangle', 'diamond', 'hexagon'];
  function shape(s, cx, cy, rad, fill) {
    const f = `fill="${fill === 2 ? 'currentColor' : fill === 1 ? 'url(#hatch)' : 'none'}"`;
    return s === 0 ? `<circle cx="${cx}" cy="${cy}" r="${rad}" ${f}/>` : s === 1 ? `<rect x="${cx - rad * .85}" y="${cy - rad * .85}" width="${rad * 1.7}" height="${rad * 1.7}" ${f}/>`
      : s === 2 ? poly(3, cx, cy + rad * .2, rad * 1.15, f) : s === 3 ? poly(4, cx, cy, rad * 1.15, f) : poly(6, cx, cy, rad, f);
  }
  const HATCH = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V6" stroke="currentColor" stroke-width="2.4"/></pattern></defs></svg>';

  const NETS = [
    [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], [[2, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]],
    [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]]
  ];
  // Roll a cube over the net: whichever face is underneath gets printed by that square.
  function opposites(net) {
    const at = new Map(net.map((c, i) => [String(c), i])), face = {}, seen = new Set([0]), q = [[0, { b: 0, t: 1, n: 2, s: 3, e: 4, w: 5 }]];
    const roll = { '1,0': c => ({ b: c.e, e: c.t, t: c.w, w: c.b, n: c.n, s: c.s }), '-1,0': c => ({ b: c.w, w: c.t, t: c.e, e: c.b, n: c.n, s: c.s }), '0,1': c => ({ b: c.s, s: c.t, t: c.n, n: c.b, e: c.e, w: c.w }), '0,-1': c => ({ b: c.n, n: c.t, t: c.s, s: c.b, e: c.e, w: c.w }) };
    while (q.length) {
      const [i, c] = q.shift(); face[c.b] = i;
      for (const d in roll) { const [dx, dy] = d.split(',').map(Number), j = at.get(String([net[i][0] + dx, net[i][1] + dy])); if (j !== undefined && !seen.has(j)) { seen.add(j); q.push([j, roll[d](c)]); } }
    }
    const o = {}; for (const [a, b] of [[0, 1], [2, 3], [4, 5]]) { o[face[a]] = face[b]; o[face[b]] = face[a]; } return o;
  }

  /* ---------- cubes: faces are numbered up 0, down 1, front 2, back 3, right 4, left 5 ---------- */
  const OPP = [1, 0, 3, 2, 5, 4], ORIENT = [[0, 1, 2, 3, 4, 5]];
  for (let i = 0; i < ORIENT.length; i++) for (const p of [[0, 1, 4, 5, 3, 2], [2, 3, 1, 0, 4, 5]]) { const o = p.map(k => ORIENT[i][k]); if (!ORIENT.some(x => String(x) === String(o))) ORIENT.push(o); }
  const vKey = v => v[0] * 36 + v[1] * 6 + v[2], viewOf = (c, o) => [c[o[0]], c[o[2]], c[o[4]]];
  let CUBES; // every way to put 6 symbols on the faces, with the 24 corner views each one can show
  const cubes = () => CUBES || (CUBES = (function perms(a) { return a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p])); })([0, 1, 2, 3, 4, 5]).map(c => ({ c, v: new Set(ORIENT.map(o => vKey(viewOf(c, o)))) })));
  const cubeV = (v, S) => svg('<path d="M12 38H62V88H12ZM12 38L36 14H86L62 38M86 14V64L62 88"/>' + [[37, 71, v[1], 24], [49, 31, v[0], 15], [74, 56, v[2], 15]].map(([x, y, s, f]) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${f}" font-weight="700" fill="currentColor" stroke="none">${S[s]}</text>`).join(''));

  // shapes by number of sides (0 = circle), for the rule-finding figures
  const ngon = (n, cx, cy, R, ex = '') => n === 0 ? `<circle cx="${cx}" cy="${cy}" r="${R}" ${ex}/>` : n === 4 ? `<rect x="${+(cx - R * .78).toFixed(1)}" y="${+(cy - R * .78).toFixed(1)}" width="${+(R * 1.56).toFixed(1)}" height="${+(R * 1.56).toFixed(1)}" ${ex}/>` : poly(n, cx, cy, R, ex);
  const dotRing = (d, cx, cy, rad) => Array.from({ length: d }, (_, k) => { const p = pt(cx, cy, rad, (k + .5) * 360 / d); return `<circle cx="${p[0]}" cy="${p[1]}" r="3.6" fill="currentColor" stroke="none"/>`; }).join('');
  const SIDES = { 0: 'circle', 3: 'triangle', 4: 'square', 5: 'pentagon', 6: 'hexagon', 7: 'heptagon' };
  // a big shape (triangles sit lower so their middle has room), an optional small shape in the middle, and dots round it, set between the corners of the small shape
  function sfig(f, inner = 9) {
    const cy = f.n === 3 ? 58 : 50, R = f.n === 3 ? 46 : 38;
    return svg(ngon(f.n, 50, cy, R) + (f.i >= 0 ? ngon(f.i, 50, cy, inner, `stroke-width="2.4" fill="${f.f ? 'currentColor' : 'none'}"`) : '') + dotRing(f.d || 0, 50, cy, 17));
  }
  const sep = s => `<b style="align-self:center;font-size:30px">${s}</b>`;
  const ASK = svg('<rect x="6" y="6" width="88" height="88" stroke-width="1.5" stroke-dasharray="5 5"/><text x="50" y="64" text-anchor="middle" font-size="40" fill="currentColor" stroke="none">?</text>');
  const FOLD1 = svg('<rect x="4" y="4" width="92" height="92"/><path d="M50 4V96" stroke-dasharray="5 5"/><path d="M78 50H30M38 42L30 50L38 58"/>');
  const FOLD2 = svg('<rect x="4" y="4" width="46" height="92"/><path d="M4 50H50" stroke-dasharray="5 5"/><path d="M27 78V30M19 38L27 30L35 38"/>');

  const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh'];
  const quote = s => `<br><b>“${s}”</b>`, cap = s => s[0].toUpperCase() + s.slice(1);
  const VOW = new Set('AEIOU'), sortD = w => [...w].sort((a, b) => a.toLowerCase() < b.toLowerCase() ? -1 : 1);
  // wrong letters for "write this letter" items: the traps first, then any letter
  const letOpts = (r, a, traps) => choose(r, txt(a), [...r.shuffle(traps.filter(Boolean)), ...r.shuffle([...'ABCDEFGHIJKLMNOPRSTUWY'])].map(txt));
  const t12 = m => { m = ((m % 1440) + 1440) % 1440; const h = Math.floor(m / 60), mm = m % 60; return `${h % 12 || 12}:${String(mm).padStart(2, '0')} ${h < 12 ? 'a.m.' : 'p.m.'}`; };
  const hm = m => { m = ((m % 720) + 720) % 720; return `${Math.floor(m / 60) || 12}:${String(m % 60).padStart(2, '0')}`; };

  const G = {
    series(r, lv) {
      const k = r.pick([['ap', 'gp', 'alt', 'sq', 'diff'], ['sq', 'diff', 'mix', 'alt', 'altop', 'nn1', 'cube', 'dgp'], ['altop', 'sqalt', 'prime', 'dgp', 'mul', 'fib', 'grow', 'wrong', 'cube', 'alt2']][lv - 1]);
      const gen = k => {
        let s = [], why, a = r.int(2, 12), d = r.int(3, 9);
        if (k === 'ap') { d *= r.pick([1, 1, -1]); if (d < 0) a = r.int(60, 90); s = Array.from({ length: 6 }, (_, i) => a + i * d); why = `Each term changes by ${d > 0 ? '+' : ''}${d}.`; }
        if (k === 'gp') { a = r.int(2, 5); d = r.int(2, 3); s = Array.from({ length: 6 }, (_, i) => a * d ** i); why = `Each term is multiplied by ${d}.`; }
        if (k === 'alt') { const b = r.int(30, 50), e = r.int(2, 5); s = Array.from({ length: 7 }, (_, i) => i % 2 ? b - e * (i - 1) / 2 : a + d * i / 2); why = `Two series are interleaved. The 1st, 3rd, 5th terms go up by ${d}; the others go down by ${e}.`; }
        if (k === 'alt2') { const b = r.int(10, 30), e = r.int(3, 7); a = r.int(2, 5); s = Array.from({ length: 7 }, (_, i) => i % 2 ? b + e * (i - 1) / 2 : a * 2 ** (i / 2)); why = `Two series are interleaved. The 1st, 3rd, 5th terms double; the others go up by ${e}.`; }
        if (k === 'sq') { const c = r.int(-2, 3), z = r.int(2, 6); s = Array.from({ length: 6 }, (_, i) => (z + i) ** 2 + c); why = `Squares of ${z}, ${z + 1}, ${z + 2}…${c ? `, each ${c > 0 ? 'plus' : 'minus'} ${Math.abs(c)}` : ''}.`; }
        if (k === 'sqalt') { const z = r.int(2, 7); s = Array.from({ length: 6 }, (_, i) => (z + i) ** 2 + (i % 2 ? -1 : 1)); why = `Squares of ${z}, ${z + 1}, ${z + 2}…, alternately plus 1 and minus 1.`; }
        if (k === 'cube') { const c = r.int(-1, 2), z = r.int(1, 3); s = Array.from({ length: 6 }, (_, i) => (z + i) ** 3 + c); why = `Cubes of ${z}, ${z + 1}, ${z + 2}…${c ? `, each ${c > 0 ? 'plus' : 'minus'} ${Math.abs(c)}` : ''}.`; }
        if (k === 'nn1') { const z = r.int(1, 6); s = Array.from({ length: 6 }, (_, i) => (z + i) * (z + i + 1)); why = `Each term is n × (n + 1): ${z}×${z + 1}, ${z + 1}×${z + 2}, and so on.`; }
        if (k === 'diff') { const e = r.int(2, 4); s = [a]; for (let i = 0; i < 5; i++) s.push(s[i] + d + e * i); why = `The gaps are ${d}, ${d + e}, ${d + 2 * e}… and grow by ${e} each time.`; }
        if (k === 'dgp') { const c = r.pick([2, 3]); d = r.int(1, 3); s = [a]; for (let i = 0; i < 5; i++) s.push(s[i] + d * c ** i); why = `The gaps are ${d}, ${d * c}, ${d * c * c}…, each ${c === 2 ? 'double' : 'three times'} the one before.`; }
        if (k === 'mix') { const c = r.pick([-2, -1, 1, 2, 3]); a = r.int(3, 7); s = [a]; for (let i = 0; i < 5; i++) s.push(s[i] * 2 + c); why = `Double the term, then ${c > 0 ? 'add' : 'subtract'} ${Math.abs(c)}.`; }
        if (k === 'mul') { const m = r.pick([3, 3, 4]); a = r.int(2, 4); const c = r.int(1, Math.min(4, a * (m - 1) - 1)); s = [a]; for (let i = 0; i < 5; i++) s.push(s[i] * m - c); why = `Multiply by ${m}, then subtract ${c}.`; }
        if (k === 'altop') { const c = r.int(1, 5); a = r.int(2, 6); s = [a]; for (let i = 0; i < 6; i++) s.push(i % 2 ? s[i] + c : s[i] * 2); why = `The steps take turns: ×2, then +${c}.`; }
        if (k === 'prime') { const P = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71], j = r.int(1, 12); s = P.slice(j, j + 6); why = 'These are prime numbers in order, with none missed out.'; }
        if (k === 'fib') { s = [r.int(1, 6), r.int(2, 8)]; for (let i = 0; i < 5; i++) s.push(s[i] + s[i + 1]); why = 'Each term is the sum of the two before it.'; }
        if (k === 'grow') { a = r.int(2, 4); s = [a]; for (let i = 1; i < 6; i++) s.push(s[i - 1] * i); s = s.slice(1); why = 'Multiply by 2, then 3, then 4, then 5.'; }
        return [s, why];
      };
      if (k === 'wrong') {
        const [s, why] = gen(r.pick(['sq', 'diff', 'mix', 'cube', 'dgp', 'nn1'])), i = r.int(2, s.length - 2), bad = s[i] + r.pick([-3, -2, -1, 1, 2, 3]), shown = s.map((v, j) => j === i ? bad : v);
        if (s.includes(bad)) return {};
        return { q: `One number in this series is wrong. Which one?<b class="seq">${shown.join(', ')}</b>`, why: `${why} So ${bad} should be ${s[i]}.`, ...choose(r, txt(bad), r.shuffle(shown.filter((_, j) => j !== i)).map(txt)) };
      }
      const [s, why] = gen(k), ans = s.pop();
      return { q: `What comes next?<b class="seq">${s.join(', ')}, ?</b>`, why: `${why} Next is ${ans}.`, ...numOpts(r, ans, Math.abs(ans) > 60 ? [2, 4, 5, 6, 8, 10, 12, 16] : [1, 2, 3, 4, 5, 6]) };
    },
    letters(r, lv) {
      const k = r.pick([[1, 2, 5], [1, 2, 3, 5, 6], [3, 4, 6, 7, 8]][lv - 1]), a = r.int(0, 8), d = r.int(2, 4), e = r.int(2, 3); let f, why;
      if (k === 1) { f = i => L(a + i * d); why = `Move ${d} letters forward each time.`; }
      if (k === 2) { f = i => L(a + i) + L(25 - a - i); why = 'The first letter moves forward by one, the second is its opposite from the end of the alphabet.'; }
      if (k === 3) { f = i => L(a + i * (i + 1) / 2 + i); why = 'The jump grows by one each time: 2, 3, 4, 5…'; }
      if (k === 4) { f = i => L(a + i * d) + L(a + 1 + i * (d + 1)) + L(a + 20 - i); why = `First letter +${d}, second letter +${d + 1}, third letter −1.`; }
      if (k === 5) { f = i => L(25 - a - i * d); why = `Count back ${d} letters each time.`; }
      if (k === 6) { f = i => L(a + i * (i + 3) / 2) + L(25 - a - i * (i + 3) / 2); why = 'The first letters move forward 2, 3, 4, 5 places; the second letters move back by the same steps.'; }
      if (k === 7) { f = i => L(25 - a - 2 * i) + (1 + i * (i + 1) / 2) + L(a + 3 * i); why = 'The first letters go back 2 each time, the numbers go up by 1, 2, 3, 4, and the last letters go forward 3.'; }
      if (k === 8) { f = i => i % 2 ? L(25 - a - (i - 1) / 2 * e) : L(a + i / 2 * d); why = `Two series take turns: one goes forward ${d} letters, the other goes back ${e} letters from the end.`; }
      const n = k === 8 ? 6 : 4, s = Array.from({ length: n }, (_, i) => f(i)), ans = f(n), shift = (w, j, m) => [...w].map((c, i) => i === j && /[A-Z]/.test(c) ? L(c.charCodeAt(0) - 65 + m) : c).join('');
      const num = k === 7 ? [1, -1, 2, -2].map(m => ans.replace(/\d+/, x => +x + m)) : [];
      return { q: `What comes next?<b class="seq">${s.join(', ')}, ?</b>`, why: `${why} Next is ${ans}.`, ...choose(r, txt(ans), [...r.shuffle(num).slice(0, 2), ...r.shuffle([1, -1, 2, -2, 3].flatMap(m => [...ans].map((_, j) => shift(ans, j, m))))].map(txt)) };
    },
    analogy(r, lv) {
      if (lv > 1 && r() < .3) {
        if (r() < .5) {
          const R = r.pick([[n => n * n + 1, 'n² + 1'], [n => n * n - 1, 'n² − 1'], [n => n * (n + 1), 'n × (n + 1)'], [n => n ** 3 - n, 'n³ − n'], [n => 3 * n + 2, '3n + 2'], [n => n * n + n * 2, 'n² + 2n']]), [x, y, z] = r.sample([2, 3, 4, 5, 6, 7, 8, 9, 11, 12], 3);
          return { q: `The same rule links each pair.<b class="seq">${x} : ${R[0](x)} :: ${y} : ${R[0](y)} :: ${z} : ?</b>`, why: `The rule is ${R[1]}. For ${z} that gives ${R[0](z)}.`, ...numOpts(r, R[0](z), [1, 2, 3, z, 2 * z]) };
        }
        const m = r.int(1, 4) * r.pick([1, -1]), rv = lv > 2 && r() < .5, w = () => Array.from({ length: 3 }, (_, i) => r.int(0, 22) + i), x = w(), y = w();
        const f = v => { const o = v.map(c => L(c + m)); return (rv ? o.reverse() : o).join(''); }, S = v => v.map(c => L(c)).join('');
        if (S(x) === S(y)) return {};
        const alt = [-1, 1, 2, -2].filter(k => m + k).map(k => { const o = y.map(c => L(c + m + k)); return (rv ? o.reverse() : o).join(''); });
        return { q: `<b class="seq">${S(x)} : ${f(x)} :: ${S(y)} : ?</b>`, why: `Each letter moves ${Math.abs(m)} ${m > 0 ? 'forward' : 'back'}${rv ? ', then the group is written backwards' : ''}. So ${S(y)} becomes ${f(y)}.`, ...choose(r, txt(f(y)), [...alt, rv ? y.map(c => L(c + m)).join('') : [...f(y)].reverse().join('')].map(txt)) };
      }
      let [a, b, c, d, w, why] = r.pick(ANALOGY);
      return { q: `<b class="seq">${a} : ${b} :: ${c} : ?</b>`, why: `The link is ${why}. ${a} goes with ${b}; ${c} goes with ${d}.`, ...choose(r, txt(d), w.split(',').map(txt)) };
    },
    coding(r, lv) {
      const [a, b] = r.sample(WORDS, 2), k = r.int(1, 3), kind = r.pick([[1, 2, 4], [1, 2, 3, 4, 5, 8], [3, 5, 6, 7, 8, 9]][lv - 1]);
      const sh = (w, f) => [...w].map((c, i) => L(c.charCodeAt(0) - 65 + f(i))).join(''), rev = w => [...w].reverse().join(''), opp = w => [...w].map(c => L(90 - c.charCodeAt(0))).join('');
      if (kind === 4) {
        const sum = w => [...w].reduce((t, c) => t + c.charCodeAt(0) - 64, 0);
        return { q: `If ${a} is written as ${sum(a)}, what is ${b} written as?`, why: `Add the alphabet positions (A = 1). ${b} = ${[...b].map(c => c.charCodeAt(0) - 64).join(' + ')} = ${sum(b)}.`, ...numOpts(r, sum(b)) };
      }
      if (kind === 7) { // three coded sentences; shared words give away shared codes
        const W = r.sample('army navy brave men march fast win war sky blue sun rises cold water flows deep green field'.split(' '), 6), C = r.sample('ta pa ki mo ru so ne lu zi ve ga do bi fe'.split(' '), 6), S = [[0, 1, 2], [2, 3, 4], [4, 1, 5]], x = r.int(0, 5);
        const sen = S.map(t => `<b>${r.shuffle(t).map(i => W[i]).join(' ')}</b> is written <b>${r.shuffle(t).map(i => C[i]).join(' ')}</b>`), both = { 1: '1st and 3rd', 2: '1st and 2nd', 4: '2nd and 3rd' };
        const why = [1, 2, 4].includes(x) ? `${W[x]} is the only word in both the ${both[x]} sentences, and ${C[x]} is the only code in both.` : `Shared words fix shared codes: ${[2, 4, 1].map(i => `${W[i]} = ${C[i]}`).join(', ')}. The code left over in the sentence with ${W[x]} is ${C[x]}.`;
        return { q: `In a code language:<br>${sen.join('<br>')}<br>What is the code for <b>${W[x]}</b>?`, why, ...choose(r, txt(C[x]), r.shuffle(C.filter((_, i) => i !== x)).map(txt)) };
      }
      if (kind === 8) { // letters stand for digits
        const [K, T] = r.pick(CODE8), t = r.pick(T.split(' ')), d = r.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], K.length), enc = w => [...w].map(c => d[K.indexOf(c)]).join(''), e = enc(t);
        const sw = j => [...e].map((c, i) => i === j ? e[j + 1] : i === j + 1 ? e[j] : c).join(''), alt = T.split(' ').filter(x => x !== t && x.length === t.length).map(enc);
        return { q: `If <b>${K}</b> is written as <b>${enc(K)}</b>, how is <b>${t}</b> written?`, why: `Each letter keeps its own digit: ${[...new Set(t)].map(c => `${c} = ${d[K.indexOf(c)]}`).join(', ')}. So ${t} is ${e}.`, ...choose(r, txt(e), [...r.shuffle([...e].slice(0, -1).map((_, j) => sw(j))), ...alt, rev(e)].map(txt)) };
      }
      const f = [, w => sh(w, () => k), w => rev(sh(w, () => k)), w => sh(w, i => i % 2 ? -k : k), , w => sh(w, i => i + 1), opp, , , w => rev(opp(w))][kind];
      const why = [, `Every letter moves ${k} forward.`, `Move every letter ${k} forward, then write the word backwards.`, `Letters move +${k}, −${k}, +${k}, −${k} in turn.`, , 'The 1st letter moves 1 forward, the 2nd moves 2, the 3rd moves 3, and so on.', 'Each letter is swapped with its partner from the other end of the alphabet (A and Z, B and Y, C and X…).', , , 'Swap each letter with its partner from the other end of the alphabet (A and Z, B and Y…), then write the word backwards.'][kind];
      const fb = f(b), near = [1, -1].flatMap(m => [...fb].map((_, j) => [...fb].map((c, i) => i === j ? L(c.charCodeAt(0) - 65 + m) : c).join('')));
      const w = [sh(b, () => k), rev(sh(b, () => k)), sh(b, () => -k), sh(b, () => k + 1), sh(b, i => i % 2 ? k : -k), sh(b, i => i % 2 ? -k : k), rev(b), sh(b, i => i), sh(b, i => i + 2), opp(b), rev(opp(b)), rev(fb)];
      return { q: `In a code, ${a} is written as <b>${f(a)}</b>. How is <b>${b}</b> written?`, why: `${why} So ${b} becomes ${fb}.`, ...choose(r, txt(fb), [...r.shuffle(w).slice(0, 4), ...r.shuffle(near)].map(txt)) };
    },
    blood(r, lv) {
      const REL = ['father', 'mother', 'son', 'daughter', 'brother', 'sister', 'uncle', 'aunt', 'nephew', 'niece', 'grandfather', 'grandmother', 'grandson', 'granddaughter', 'father-in-law', 'mother-in-law', 'son-in-law', 'daughter-in-law', 'brother-in-law', 'sister-in-law', 'cousin'];
      for (;;) {
        const m = { 0: 1, 1: 0 }; for (const i of [2, 3, 4, 7, 8, 9, 10]) m[i] = r.int(0, 1); m[5] = 1 - m[2]; m[6] = 1 - m[3];
        const nb = x => Array.from({ length: 11 }, (_, i) => i).filter(y => isPar(x, y) || isPar(y, x) || sib(x, y) || SP[x] === y);
        const path = [r.int(0, 10)];
        while (path.length < Math.min(lv, 2) + 2) { const n = nb(path.at(-1)).filter(y => !path.includes(y)); if (!n.length) break; path.push(r.pick(n)); }
        const a = path[0], z = path.at(-1), ans = path.length > 2 && relation(a, z, m);
        if (!ans || nb(a).includes(z)) continue;
        const boys = r.shuffle(BOYS), girls = r.shuffle(GIRLS), nm = path.map(p => (m[p] ? boys : girls).pop()), P = i => nm[i];
        const facts = path.slice(0, -1).map((p, i) => `${P(i)} is the ${relation(p, path[i + 1], m)} of ${P(i + 1)}.`);
        const male = m[a], pool = REL.filter((x, i) => x === 'cousin' || (i % 2 === 0) === !!male);
        return { q: `${facts.join(' ')} How is ${P(0)} related to ${P(path.length - 1)}?`, why: `Follow the chain one link at a time: ${facts.join(' ')} That makes ${P(0)} the ${ans} of ${P(path.length - 1)}.`, ...choose(r, txt(ans), r.shuffle(pool).map(txt)) };
      }
    },
    direction(r, lv) {
      const D = ['north', 'east', 'south', 'west'], who = r.pick(NAMES), turn = (d, t) => (d + (t ? 1 : 3)) % 4;
      if (lv === 1 && r() < .4) {
        let d = r.int(0, 3); const s = d, t = [r.int(0, 1), r.int(0, 1), r.int(0, 1)]; t.forEach(x => d = turn(d, x));
        return { q: `${who} faces ${D[s]} and turns ${t.map(x => x ? 'right' : 'left').join(', then ')}. Which way does ${who} face now?`, why: `Track one turn at a time from ${D[s]}. The final direction is ${D[d]}.`, ...choose(r, txt(D[d]), D.map(txt)) };
      }
      const [p, q, h] = r.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15]]), d0 = r.int(0, 3), t1 = r.int(0, 1), extra = lv > 1 ? r.int(2, 6) : 0;
      const d1 = turn(d0, t1), back = turn(turn(d0, t1), t1), v = [0, 0], go = (d, n) => { v[0] += [0, 1, 0, -1][d] * n; v[1] += [1, 0, -1, 0][d] * n; };
      go(d0, p + extra); go(d1, q); if (extra) go(back, extra);
      const dir = (v[1] > 0 ? 'north' : 'south') + '-' + (v[0] > 0 ? 'east' : 'west'), T = t1 ? 'right' : 'left';
      const story = `${who} walks ${p + extra} km ${D[d0]}, turns ${T} and walks ${q} km${extra ? `, then turns ${T} again and walks ${extra} km` : ''}.`;
      const o = (n, x) => txt(`${n} km ${x}`), all = ['north-east', 'north-west', 'south-east', 'south-west'];
      return { q: `${story} How far is ${who} from the start, and in which direction?`, why: `Net movement is ${p} km ${D[d0]} and ${q} km ${D[d1]}. Distance = √(${p}² + ${q}²) = ${h} km, to the ${dir}.`, ...choose(r, o(h, dir), r.shuffle([...all.map(x => o(h, x)), o(p + q, dir), o(h + 2, dir)])) };
    },
    oddword(r, lv) {
      if (lv > 1 && r() < .35) {
        const k = r.int(0, 2), q = 'Which one does not belong?';
        if (k === 0) { // letter groups that step the same way, except one
          const p = r.pick([[1, 2, 3], [2, 3, 4], [1, 3, 5], [2, 2, 2], [3, 2, 1], [4, 3, 2]]), tot = p.reduce((x, y) => x + y), st = r.sample(Array.from({ length: 25 - tot }, (_, i) => i), 4);
          const grp = (s0, q) => [s0, ...q].map((_, i) => L(s0 + q.slice(0, i).reduce((x, y) => x + y, 0))).join(''), bad = p.map((x, i) => i === 2 ? x + r.pick([1, -1]) : x);
          if (bad[2] < 1 || st[0] + bad.reduce((x, y) => x + y) > 25) return {};
          return { q, why: `In the others the letters step ${p.map(x => '+' + x).join(', ')}. ${grp(st[0], bad)} steps ${bad.map(x => '+' + x).join(', ')}.`, ...choose(r, txt(grp(st[0], bad)), st.slice(1).map(s0 => txt(grp(s0, p)))) };
        }
        if (k === 1) { // pairs with one rule
          const R = r.pick([[n => n * n, 'the square of'], [n => n ** 3, 'the cube of'], [n => n * n + 1, 'one more than the square of'], [n => 2 * n + 1, 'one more than twice']]), ns = r.sample([2, 3, 4, 5, 6, 7, 8, 9], 4), o = n => `${n} – ${R[0](n)}`, bad = `${ns[0]} – ${R[0](ns[0]) + r.pick([-1, 1, 2])}`;
          return { q, why: `In the others the second number is ${R[1]} the first. ${bad} breaks the rule.`, ...choose(r, txt(bad), ns.slice(1).map(n => txt(o(n)))) };
        }
        const S = r.int(14, 22), ds = n => [...String(n)].reduce((x, y) => x + +y, 0), pick = t => { for (let i = 0; i < 400; i++) { const n = r.int(1000, 9999); if (ds(n) === t) return n; } };
        const good = [pick(S), pick(S), pick(S)], bad = pick(S + r.pick([-2, -1, 1, 2]));
        if (!bad || good.some(x => !x)) return {};
        return { q, why: `The digits of the others add up to ${S}. The digits of ${bad} add up to ${ds(bad)}.`, ...choose(r, txt(bad), good.map(txt)) };
      }
      if (r() < .3) {
        const k = r.int(0, 2), sets = [[[11, 13, 17, 19, 23, 29, 31, 37, 41, 43], [21, 27, 33, 39, 51, 57], 'prime numbers'], [[16, 25, 36, 49, 64, 81, 100, 121], [20, 30, 48, 56, 72, 90], 'perfect squares'], [[21, 28, 35, 42, 56, 63, 77, 84], [27, 33, 44, 52, 65, 79], 'multiples of 7']][k];
        const x = r.pick(sets[1]); return { q: 'Which one does not belong?', why: `The others are ${sets[2]}. ${x} is not.`, ...choose(r, txt(x), r.sample(sets[0], 3).map(txt)) };
      }
      const [m, odd, why] = r.pick(ODD); return { q: 'Which one does not belong?', why: `The others are ${why}. The odd one is ${odd}.`, ...choose(r, txt(odd), m.split(',').map(txt)) };
    },
    arith(r, lv) {
      const k = r.int(0, 3 + lv * 2), who = r.pick(NAMES); let q, a, why, near;
      if (k === 0) { const n = r.int(4, 20) * 20, p = r.pick([5, 10, 15, 20, 25, 30, 40]); a = n * p / 100; q = `What is ${p}% of ${n}?`; why = `${n} × ${p} ÷ 100 = ${a}.`; }
      else if (k === 1) { const s = r.pick([36, 45, 54, 60, 72, 80]), t = r.pick([2, 3, 4, 5]); a = s * t; q = `A convoy moves at ${s} km/h. How many kilometres does it cover in ${t} hours?`; why = `${s} × ${t} = ${a} km.`; near = [6, 9, 10, 12, 18, 20]; }
      else if (k === 2) { const m = r.int(12, 40), n = r.sample([-6, -4, -2, 0, 1, 3, 5, 7], 4), x = [...n, -n.reduce((p, c) => p + c, 0)].map(v => m + v); a = m; q = `Find the average of ${x.join(', ')}.`; why = `The sum is ${m * 5}. Divide by 5 to get ${m}.`; }
      else if (k === 3) { const l = r.int(8, 20), R = r.int(9, 22); a = l + R - 1; q = `In a row, ${who} is ${nth(l)} from the left and ${nth(R)} from the right. How many people are in the row?`; why = `${l} + ${R} − 1 = ${a}, because ${who} is counted twice.`; }
      else if (k === 4) { const x = r.int(2, 5), y = x + r.int(1, 4), u = r.int(4, 12); a = y * u; q = `${(x + y) * u} rations are divided between two posts in the ratio ${x} : ${y}. How many does the larger share have?`; why = `One part = ${(x + y) * u} ÷ ${x + y} = ${u}. The larger share is ${y} × ${u} = ${a}.`; near = [u, 2 * u, 2, 4, 5, 6, 8]; }
      else if (k === 5) { const [x, y, z] = r.pick([[6, 3, 2], [12, 6, 4], [20, 5, 4], [30, 15, 10], [12, 4, 3], [24, 12, 8], [15, 10, 6]]); a = z; q = `One team can dig a trench in ${x} hours, another in ${y} hours. How many hours do they need together?`; why = `1/${x} + 1/${y} = 1/${z}, so ${z} hours.`; near = [1, 2, 3, 4, 5]; }
      else if (k === 6) { const t = r.pick([90, 120, 150, 180, 240]), s = r.pick([36, 54, 72, 90]); a = t / (s * 5 / 18); if (!Number.isInteger(a)) { a = 10; q = 'A train 150 m long runs at 54 km/h. How many seconds does it take to pass a pole?'; why = '54 km/h = 15 m/s. 150 ÷ 15 = 10 seconds.'; } else { q = `A train ${t} m long runs at ${s} km/h. How many seconds does it take to pass a pole?`; why = `${s} km/h = ${s * 5 / 18} m/s. ${t} ÷ ${s * 5 / 18} = ${a} seconds.`; } }
      else if (k === 7) { const n = r.int(8, 16), m = r.int(2, 4); a = n; q = `A father is ${m} times as old as his son. Together they are ${n * (m + 1)} years old. How old is the son?`; why = `Son = ${n * (m + 1)} ÷ ${m + 1} = ${n}.`; }
      else if (k === 8) { const c = r.int(4, 20) * 50, p = r.pick([10, 20, 30, 40]); a = c * (100 + p) / 100; q = `A trader buys a radio for ₹${c} and wants a ${p}% profit. What is the selling price in rupees?`; why = `${c} × ${100 + p}/100 = ${a}.`; near = [10, 20, 25, 30, 40, 50]; }
      else { const men = r.pick([6, 8, 10, 12]), d = r.pick([10, 12, 15, 20]), m2 = men * 2; a = d / 2; if (!Number.isInteger(a)) { q = `${men} men finish a bunker in 20 days. How many days do ${m2} men need?`; a = 10; } else q = `${men} men finish a bunker in ${d} days. How many days do ${m2} men need?`; why = `Twice the men, half the time: ${a} days.`; near = [1, 2, 3, 4, 5]; }
      return { q, why, ...numOpts(r, a, near) };
    },
    figseries(r, lv) {
      const s0 = { a: r.int(0, 7), p: r.int(0, 7), n: r.int(3, 4) }, da = r.pick([1, 2, 3, -1, -2, -3]), dp = lv > 1 ? r.pick([1, 2, 3, -1, -2]) : 0, dn = lv > 2 ? 1 : 0;
      const at = i => ({ a: ((s0.a + da * i) % 8 + 8) % 8, p: ((s0.p + dp * i) % 8 + 8) % 8, n: s0.n + dn * i });
      const draw = s => { const t = pt(50, 50, 24, s.a * 45), w1 = pt(50, 50, 15, s.a * 45 - 26), w2 = pt(50, 50, 15, s.a * 45 + 26), d = pt(50, 50, 40, s.p * 45); return svg((lv > 2 ? poly(s.n, 50, 50, 31) : '<circle cx="50" cy="50" r="31"/>') + `<path d="M50 50L${t}M${w1}L${t}L${w2}"/>` + (lv > 1 ? `<circle cx="${d[0]}" cy="${d[1]}" r="6" fill="currentColor" stroke="none"/>` : '')); };
      const o = s => [`${s.a},${lv > 1 ? s.p : 0},${s.n}`, draw(s)], z = at(4), m = (v, k) => ((v + k) % 8 + 8) % 8;
      const w = [{ ...z, a: m(z.a, 2) }, { ...z, a: m(z.a, -1) }, { ...z, a: m(z.a, 4) }, { ...z, a: m(z.a, 1) }]; if (lv > 1) w.push({ ...z, p: m(z.p, 2) }, { ...z, p: m(z.p, 4) }, { ...z, p: m(z.p, -1) }); if (lv > 2) w.push({ ...z, n: z.n - 1 }, { ...z, n: z.n + 1 });
      const turn = k => `${Math.abs(k) * 45}° ${k > 0 ? 'clockwise' : 'anticlockwise'}`;
      return { q: 'Which figure comes next in the series?', fig: row([0, 1, 2, 3].map(i => draw(at(i)))), why: `The arrow turns ${turn(da)} each step.${dp ? ` The dot moves ${turn(dp)}.` : ''}${dn ? ' The outer shape gains one side.' : ''}`, ...choose(r, o(z), r.shuffle(w).map(o)) };
    },
    figclass(r, lv) {
      if (lv === 1 || r() < .35) {
        const n = r.sample([3, 4, 5, 6, 7], 4), bad = 0, draw = (k, d) => svg(poly(k, 50, 50, 42) + Array.from({ length: d }, (_, i) => { const p = pt(50, 52, 15, i * 360 / d); return `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="currentColor" stroke="none"/>`; }).join(''));
        const o = (k, d) => [k + '-' + d, draw(k, d)], off = r.pick([-1, 1]);
        return { q: 'Which figure does not belong?', why: `In the others the number of dots equals the number of sides. The odd one has ${n[bad]} sides and ${n[bad] + off} dots.`, ...choose(r, o(n[0], n[0] + off), n.slice(1).map(k => o(k, k))) };
      }
      const g = glyph(r, 4 + lv);
      return { q: 'Three of these are the same figure turned around. Which one is different?', why: 'The odd one is a mirror image. No amount of turning makes it match the other three.', ...choose(r, gOpt(gT(g, r.pick([4, 5, 6, 7]))), r.sample([0, 1, 2, 3], 3).map(i => gOpt(gT(g, i)))) };
    },
    mirror: (r, lv) => flipQ(r, lv, false),
    water: (r, lv) => flipQ(r, lv, true),
    complete(r, lv) {
      const n = lv > 1 ? 4 : 3, c = 50 / n;
      const draw = (cells, ox = 0, oy = 0, k = 1) => cells.map(([x, y, t]) => t ? `<circle cx="${ox + (x + .5) * c * k}" cy="${oy + (y + .5) * c * k}" r="${c * k * .34}" stroke-width="2"/>` : `<rect x="${ox + x * c * k}" y="${oy + y * c * k}" width="${c * k}" height="${c * k}" fill="currentColor" stroke="none"/>`).join('');
      const T = [([x, y, t]) => [x, y, t], ([x, y, t]) => [n - 1 - x, y, t], ([x, y, t]) => [x, n - 1 - y, t], ([x, y, t]) => [n - 1 - x, n - 1 - y, t], ([x, y, t]) => [y, x, t], ([x, y, t]) => [n - 1 - y, x, t], ([x, y, t]) => [y, n - 1 - x, t]];
      const key = q => q.map(String).sort().join('|');
      for (;;) {
        const q = []; for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) if (r() < .42) q.push([x, y, r() < .3 ? 1 : 0]);
        if (q.length < 3 || new Set(T.map(t => key(q.map(t)))).size < 7) continue;
        const o = t => { const v = q.map(T[t]); return [key(v), svg('<rect x="1" y="1" width="98" height="98" stroke-width="1.5"/>' + draw(v, 0, 0, 2))]; };
        const full = svg(draw(q) + draw(q.map(T[1]), 50, 0) + draw(q.map(T[2]), 0, 50) + '<rect x="1" y="1" width="98" height="98" stroke-width="1.5"/><rect x="50" y="50" width="49" height="49" stroke-width="1.5" stroke-dasharray="4 4"/><text x="75" y="83" text-anchor="middle" font-size="26" fill="currentColor" stroke="none">?</text>', '0 0 100 100', 'big');
        return { q: 'Which piece completes the pattern?', fig: full, why: 'The pattern is symmetrical about both centre lines. The missing corner is the top-left corner flipped both ways.', ...choose(r, o(3), r.shuffle([0, 1, 2, 4, 5, 6]).map(o)) };
      }
    },
    spatial(r, lv) {
      if (r() < .5) {
        const net = NETS[lv === 1 ? 0 : r.int(0, NETS.length - 1)], op = opposites(net), sy = r.shuffle(['A', 'B', 'C', 'D', 'E', 'F']), i = r.int(0, 5);
        const w = Math.max(...net.map(c => c[0])) + 1, h = Math.max(...net.map(c => c[1])) + 1;
        const fig = svg(net.map(([x, y], j) => `<rect x="${x * 40 + 2}" y="${y * 40 + 2}" width="40" height="40"/><text x="${x * 40 + 22}" y="${y * 40 + 31}" text-anchor="middle" font-size="24" font-weight="700" fill="currentColor" stroke="none">${sy[j]}</text>`).join(''), `0 0 ${w * 40 + 4} ${h * 40 + 4}`, 'big');
        return { q: `This sheet is folded into a cube. Which face is opposite <b>${sy[i]}</b>?`, fig, why: `Faces two squares apart in a straight line end up opposite; fold the rest around them. ${sy[i]} faces ${sy[op[i]]}.`, ...choose(r, txt(sy[op[i]]), r.shuffle(sy.filter((_, j) => j !== i)).map(txt)) };
      }
      for (;;) {
        const two = lv > 1, holes = r.sample([[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]], lv > 2 ? 2 : 1), H = 6;
        const P = [[0, 0], [1, 0], [0, 1], [1, 1]], un = (mx, my) => { const s = new Set(); for (const [x, y] of holes) for (const [a, b] of two ? P : P.slice(0, 2)) s.add([a ? (mx ? H - 1 - x : x + 3) : x, b ? (my ? H - 1 - y : y + 3) : y].join()); return [...s].sort(); };
        const yy = two ? 1 : 2, sheet = s => svg('<rect x="4" y="4" width="92" height="92"/>' + s.map(k => { const [x, y] = k.split(',').map(Number); return `<circle cx="${4 + (x + .5) * 92 / 6}" cy="${4 + (y * yy + .5 * yy) * 92 / 6}" r="4.6" fill="currentColor" stroke="none"/>`; }).join('')), o = s => [s.join('|'), sheet(s)];
        const good = un(true, true), half = holes.map(String).sort(), w = [un(false, true), un(true, false), un(false, false), half, good.slice(1), good.slice(0, -1)];
        const c = choose(r, o(good), w.map(o)); if (!c) continue;
        const f3 = svg(`<rect x="4" y="4" width="46" height="${two ? 46 : 92}"/>` + holes.map(([x, y]) => `<circle cx="${4 + (x + .5) * 92 / 6}" cy="${4 + (y * yy + .5 * yy) * 92 / 6}" r="4.6" fill="currentColor" stroke="none"/>`).join(''));
        return { q: 'The sheet is folded as shown and then punched. How does it look when opened?', fig: row(two ? [FOLD1, FOLD2, f3] : [FOLD1, f3]), why: `Each hole is mirrored across every fold line, so ${holes.length} punch${holes.length > 1 ? 'es' : ''} through ${two ? 4 : 2} layers give${holes.length > 1 ? '' : 's'} ${good.length} holes.`, ...c };
      }
    },
    embedded(r, lv) {
      const k = s => segNorm(s).map(e => e.flat().join(''));
      const has = (big, small) => { const B = new Set(k(big)); for (let x = -3; x <= 3; x++) for (let y = -3; y <= 3; y++) if (k(small.map(e => e.map(p => [p[0] + x, p[1] + y]))).every(v => B.has(v))) return true; return false; };
      const noise = n => { const g = walk(r, n); return g.s; }, draw = s => gDraw({ s: [...s] }), uniq = s => { const m = new Map(k(s).map((x, i) => [x, s[i]])); return [...m.values()]; };
      for (;;) {
        const t = walk(r, 3 + (lv > 1 ? 1 : 0), 3); if (new Set(t.s.flat().map(p => p[0])).size < 2 || new Set(t.s.flat().map(p => p[1])).size < 2 || t.s.length < 3) continue;
        const dx = r.int(0, 1), dy = r.int(0, 1), n = 6 + lv * 2, good = uniq([...t.s.map(e => e.map(p => [p[0] + dx, p[1] + dy])), ...noise(n - 3)]), bad = [];
        for (let i = 0; i < 60 && bad.length < 3; i++) { const b = noise(good.length); if (b.length === good.length && !has(b, t.s)) bad.push(b); }
        const c = bad.length === 3 && choose(r, [gKey({ s: good }), draw(good)], bad.map(b => [gKey({ s: b }), draw(b)])); if (!c) continue;
        return { q: 'Which option contains this figure, the same size and the same way up?', fig: draw(t.s), why: 'Pick one unusual corner of the small figure and hunt for only that corner in each option.', ...c };
      }
    },
    matrix(r, lv) {
      const sh = r.sample([0, 1, 2, 3, 4], 3), fl = r.shuffle([0, 1, 2]), ct = r.shuffle([1, 2, 3]);
      const rule = lv === 1 ? (y, x) => [sh[y], fl[x], 1] : lv === 2 ? (y, x) => [sh[(x + y) % 3], fl[y], ct[x]] : (y, x) => [sh[(x + y) % 3], fl[(x + 2 * y) % 3], ct[x]];
      const draw = ([s, f, c]) => svg(c === 1 ? shape(s, 50, 50, 30, f) : c === 2 ? shape(s, 28, 50, 18, f) + shape(s, 72, 50, 18, f) : shape(s, 50, 27, 16, f) + shape(s, 26, 70, 16, f) + shape(s, 74, 70, 16, f)), o = v => [v.join(), draw(v)];
      const a = rule(2, 2), w = []; for (const s of sh) for (const f of fl) for (const c of lv === 1 ? [1] : ct) if ([s !== a[0], f !== a[1], c !== a[2]].filter(Boolean).length === 1) w.push([s, f, c]);
      const cells = []; for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) cells.push(x === 2 && y === 2 ? '<b>?</b>' : draw(rule(y, x)));
      return { q: 'Which figure completes the grid?', fig: `<div class="grid3">${cells.map(c => `<i>${c}</i>`).join('')}</div>`, why: lv === 1 ? 'Each row keeps one shape. Each column keeps one shading.' : `Each shape appears once in every row and column. ${lv === 2 ? 'Each row keeps one shading.' : 'Each shading also appears once in every row and column.'} Each column keeps one count.`, ...choose(r, o(a), r.shuffle(w).map(o)) };
    },
    groupa(r, lv) {
      const RULES = [[f => f.n === 0, 'the big shape is a circle'], [f => f.n % 2 === 1, 'the big shape has an odd number of sides'], [f => f.i >= 0, 'there is a small shape inside'],
        [f => f.i >= 0 && f.f === 1, 'the small shape inside is shaded'], [f => f.i === f.n, 'the small shape inside is the same shape as the big one'],
        [f => f.d > 0 && f.d === f.n, 'the number of dots equals the number of sides'], [f => f.d > 0 && f.d % 2 === 0, 'the number of dots is even']];
      const ids = r.sample([[0, 1, 2, 3], [1, 3, 4, 5, 6], [0, 1, 2, 3, 4, 5, 6]][lv - 1], lv > 2 ? 2 : 1), ps = ids.map(i => RULES[i][0]), rule = f => ps.every(p => p(f));
      const seen = new Set(), key = f => [f.n, f.i, f.f, f.d].join();
      const rnd = () => { const n = r.pick([0, 3, 4, 5, 6]), i = r() < .55 ? (r() < .4 && n < 5 ? n : r.pick([0, 3, 4])) : -1; return { n, i, f: i >= 0 ? r.int(0, 1) : 0, d: r() < .35 ? n : r.int(0, 5) }; };
      const get = p => { for (let t = 0; t < 300; t++) { const f = rnd(); if (p(f) && !seen.has(key(f))) { seen.add(key(f)); return f; } } };
      const yes = () => get(rule), no = j => get(f => !rule(f) && (j === undefined || ps[j](f))), nos = () => lv > 2 ? [no(0), no(1), no()] : [no(), no(), no()];
      const A = [yes(), yes(), yes(), yes()], B = nos(), ans = yes(), W = nos();
      if ([...A, ...B, ans, ...W].some(f => !f)) return {};
      // reject if some other rule (or pair of rules) also splits the groups but picks a different option
      const C = RULES.flatMap(([p]) => [p, f => !p(f)]), n = C.length;
      if (lv > 2) for (let x = 0; x < n; x++) for (let y = x + 1; y < n; y++) C.push(f => C[x](f) && C[y](f));
      if (C.some(c => A.every(c) && !B.some(c) && (!c(ans) || W.some(c)))) return {};
      const O = f => [key(f), sfig(f)];
      return { q: `The figures in Group A share a rule${lv > 2 ? ' with two parts' : ''}; every figure in Group B breaks it. Which option belongs to Group A?`, fig: `<p><b>Group A</b></p>${row(A.map(f => sfig(f)))}<p><b>Group B</b></p>${row(B.map(f => sfig(f)))}`,
        why: `The rule: ${ids.map(i => RULES[i][1]).join(', and ')}. Every Group A figure follows it, every Group B figure breaks it, and only the right option follows it.`, ...choose(r, O(ans), W.map(O)) };
    },
    figanalogy(r, lv) {
      const k = r.pick([['turn', 'swap'], ['turn', 'swap', 'count'], ['turn', 'turn', 'swap', 'count']][lv - 1]), q = 'The first two figures are linked by a rule. Which figure is linked to the third in the same way?', show = (a, b, c) => row([a, b, sep('::'), c, ASK]);
      if (k === 'turn') {
        const t = r.pick([[1, 2, 3], [1, 2, 3, 4, 5], [1, 3, 4, 5, 6, 7]][lv - 1]), g = glyph(r, 3 + lv), h = glyph(r, 3 + lv);
        const NAME = [, 'turned 90° clockwise', 'turned half a turn (180°)', 'turned 90° anticlockwise', 'flipped left to right', 'flipped upside down', 'flipped across the diagonal from top-left to bottom-right', 'flipped across the diagonal from top-right to bottom-left'];
        return { q, fig: show(gDraw(g), gDraw(gT(g, t)), gDraw(h)), why: `The second figure is the first one ${NAME[t]}. Do the same to the third.`, ...choose(r, gOpt(gT(h, t)), r.shuffle([0, 1, 2, 3, 4, 5, 6, 7].filter(i => i !== t)).map(i => gOpt(gT(h, i)))) };
      }
      if (k === 'swap') {
        const [a, b, c, d] = r.sample([0, 3, 4, 5, 6], 4), fl = lv > 2 ? 1 : 0, f0 = r.int(0, 1), f1 = r.int(0, 1), F = (o, i, f) => sfig({ n: o, i, f }, 17), O = (o, i, f) => [[o, i, f].join(), F(o, i, f)];
        return { q, fig: show(F(a, b, f0), F(b, a, f0 ^ fl), F(c, d, f1)), why: `The big shape and the small shape swap places${fl ? ', and the small shape changes from shaded to plain or back' : ''}.`,
          ...choose(r, O(d, c, f1 ^ fl), r.shuffle([O(c, d, f1), O(d, c, f1 ^ fl ^ 1), O(d, d, f1 ^ fl), O(c, c, f1 ^ fl), O(c, d, f1 ^ 1)])) };
      }
      const ds = lv > 2 ? r.pick([1, -1]) : r.pick([0, 1, -1]), dd = r.pick([-2, -1, 1, 2]), na = r.int(3, 7), da = r.int(0, 7), nc = r.int(3, 7), dc = r.int(0, 7);
      const ok = (n, d) => n >= 3 && n <= 7 && d >= 0 && d <= 7, F = (n, d) => sfig({ n, i: -1, d }), O = (n, d) => [n + ',' + d, F(n, d)];
      if (!ok(na + ds, da + dd) || !ok(nc + ds, dc + dd) || (na === nc && da === dc) || da + dd === 2 * da || 2 * (da + dd) === da) return {};
      const w = []; for (const x of [-1, 0, 1]) for (const y of [-2, -1, 0, 1, 2]) if ((x !== ds || y !== dd) && ok(nc + x, dc + y)) w.push(O(nc + x, dc + y));
      const sd = ds ? `${ds > 0 ? 'gains' : 'loses'} one side` : 'keeps its number of sides', dt = `${dd > 0 ? 'gains' : 'loses'} ${Math.abs(dd)} dot${Math.abs(dd) > 1 ? 's' : ''}`;
      return { q, fig: show(F(na, da), F(na + ds, da + dd), F(nc, dc)), why: `From the first figure to the second, the shape ${sd} and ${dt}. Do the same to the third.`, ...choose(r, O(nc + ds, dc + dd), r.shuffle(w)) };
    },
    cubes(r, lv) {
      const S = r() < .5 ? r.shuffle([...'123456']) : r.sample([...'ABCDEFGHKMPRSTUX'], 6), C = r.shuffle([0, 1, 2, 3, 4, 5]); // C[face] = symbol
      const oppOf = (c, s) => c[OPP[c.indexOf(s)]], mode = lv === 1 ? 'shared' : lv === 2 ? 'never' : r.pick(['ring', 'view']), N = s => S[s];
      for (let t = 0; t < 80; t++) {
        const vs = r.sample(ORIENT, mode === 'never' ? 3 : 2).map(o => viewOf(C, o)), sh = vs[0].filter(s => vs[1].includes(s));
        if (mode !== 'never' && sh.length !== 1) continue;
        const ks = cubes().filter(x => vs.every(v => x.v.has(vKey(v)))), fixed = s => new Set(ks.map(x => oppOf(x.c, s))).size === 1, fig = row(vs.map(v => cubeV(v, S)));
        const ring = s => { const o = ORIENT.find(o => C[o[0]] === s); return [2, 4, 3, 5].map(k => N(C[o[k]])).join(', '); };
        if (mode === 'view') {
          const has = (v, all) => ks[all ? 'every' : 'some'](x => x.v.has(vKey(v))), shown = new Set(vs.map(vKey)), M = [C[0], C[1], C[2], C[3], C[5], C[4]];
          const right = r.shuffle(ORIENT).map(o => viewOf(C, o)).find(v => !shown.has(vKey(v)) && has(v, true));
          const bad = [...r.shuffle(ORIENT).slice(0, 6).map(o => viewOf(M, o)), ...Array.from({ length: 6 }, () => r.sample([0, 1, 2, 3, 4, 5], 3))].filter(v => !has(v, false)), O = v => [vKey(v), cubeV(v, S)];
          if (!right || bad.length < 3) continue;
          return { q: 'These are two views of the same cube. Which option can also be a view of this cube?', fig, why: `The opposite pairs are ${[[0, 1], [2, 3], [4, 5]].map(([a, b]) => `${N(C[a])} and ${N(C[b])}`).join('; ')}. Going round ${N(sh[0])}, its neighbours run ${ring(sh[0])}. A view never shows two opposite faces together, and the three faces at a corner must turn in the same order as on the cube, so mirror-image corners are impossible.`, ...choose(r, O(right), r.shuffle(bad).map(O)) };
        }
        let X, why;
        if (mode === 'shared') { X = sh[0]; why = `${N(X)} is in both views, so the four other symbols shown are all next to it. The one symbol never shown must be opposite.`; }
        else if (mode === 'never') {
          const nb = s => new Set(vs.filter(v => v.includes(s)).flat()), cand = [0, 1, 2, 3, 4, 5].filter(s => vs.some(v => v.includes(s)) && [0, 1, 2, 3, 4, 5].filter(y => !nb(s).has(y)).length === 1);
          if (!cand.length) continue; X = r.pick(cand);
          why = `Faces seen together in a view are neighbours, never opposite. ${N(X)} is seen next to ${[...nb(X)].filter(y => y !== X).map(N).join(', ')}; the only symbol never seen with it is ${N(oppOf(C, X))}.`;
        } else {
          const cand = [...new Set(vs.flat())].filter(s => s !== sh[0] && fixed(s)); if (!cand.length) continue; X = r.pick(cand);
          why = `${N(sh[0])} is in both views. Fit the two views together round it: its four neighbours run ${ring(sh[0])}. Faces two steps apart in that ring are opposite, so ${N(X)} is opposite ${N(oppOf(C, X))}.`;
        }
        if (!fixed(X)) continue;
        return { q: `These are ${vs.length} views of the same cube. Which symbol is on the face opposite <b>${N(X)}</b>?`, fig, why, ...choose(r, txt(N(oppOf(C, X))), r.shuffle([0, 1, 2, 3, 4, 5].filter(s => s !== X)).map(s => txt(N(s)))) };
      }
      return {};
    },
    papercut(r, lv) {
      const two = lv > 1, u = 92 / 6, MX = [1, 0, 3, 2], MY = [3, 2, 1, 0], I = [0, 1, 2, 3];
      const cut = ([x, y, c]) => { const cx = 4 + (x + .5) * u, cy = 4 + (y + .5) * u, sx = c === 1 || c === 2 ? 1 : -1, sy = c > 1 ? 1 : -1, P = (a, b) => `${+(cx + a * 6).toFixed(1)},${+(cy + b * 6).toFixed(1)}`; return `<polygon points="${P(sx, sy)} ${P(-sx, sy)} ${P(sx, -sy)}" fill="currentColor" stroke="none"/>`; };
      const cells = []; for (let x = 1; x < 3; x++) for (let y = 1; y < (two ? 3 : 5); y++) cells.push([x, y]); // inner cells, so no cut runs into the edge
      const holes = r.sample(cells, lv > 2 ? 2 : 1).map(([x, y]) => [x, y, r.int(0, 3)]);
      // open the folds: positions mirror across each fold; fx/fy say how the shape itself is flipped
      const open = (fx, fy, vert = true, hor = two) => holes.flatMap(([x, y, c]) => [[x, y, c], ...(vert ? [[5 - x, y, fx[c]]] : []), ...(hor ? [[x, 5 - y, fy[c]]] : []), ...(vert && hor ? [[5 - x, 5 - y, fx[fy[c]]]] : [])]);
      const shift = holes.flatMap(([x, y, c]) => [[x, y, c], [x + 3, y, c], ...(two ? [[x, y + 3, c], [x + 3, y + 3, c]] : [])]);
      const good = open(MX, MY), sheet = s => svg('<rect x="4" y="4" width="92" height="92"/>' + s.map(cut).join('')), O = s => [s.map(String).sort().join('|'), sheet(s)];
      const w = [open(I, I), shift, open(MY, MX), good.slice(1), ...(two ? [open(MX, MY, true, false)] : [open(MY, MY, false, true)])];
      const f3 = svg(`<rect x="4" y="4" width="46" height="${two ? 46 : 92}"/>` + holes.map(cut).join(''));
      return { q: 'The square sheet is folded as shown, then the dark shape is cut out. How does the sheet look when opened?', fig: row(two ? [FOLD1, FOLD2, f3] : [FOLD1, f3]),
        why: `Opening a fold gives a mirror image across the fold line, so each cut is copied and flipped: a corner that points left now points right${two ? ', and across the second fold a corner that points up now points down' : ''}. ${holes.length} cut${holes.length > 1 ? 's' : ''} through ${two ? 4 : 2} layers give${holes.length > 1 ? '' : 's'} ${good.length} cuts.`, ...choose(r, O(good), r.shuffle(w).map(O)) };
    },
    dict(r, lv) {
      const w = r.sample(r.pick(DICT), 5), s = sortD(w); let q, a, why = `In dictionary order: ${s.join(', ')}.`;
      if (lv < 3) { const i = r.pick(lv === 1 ? [0, 4] : [1, 2, 3]); a = s[i]; q = `Which word comes ${i === 4 ? 'last' : i === 2 ? 'in the middle' : ORD[i]} in a dictionary?`; }
      else {
        const t = r.int(0, 2);
        if (t === 0) { const i = r.int(1, 3); a = s[4 - i]; q = `Arrange the words in reverse dictionary order (Z to A). Which word comes ${ORD[i]}?`; why += ' Read it backwards.'; }
        else if (t === 1) { const [x, y] = r.sample(w, 2), bf = s.indexOf(x) < s.indexOf(y); a = bf ? s[4] : s[1]; q = `If <b>${x}</b> comes before <b>${y}</b> in a dictionary, write the word that comes last; otherwise write the word that comes second.`; why += ` ${x} ${bf ? 'does' : 'does not'} come before ${y}, so write the ${bf ? 'last' : 'second'} word.`; }
        else { const i = r.int(1, 3); a = s[i]; q = `Which word comes ${ORD[i]} in a dictionary?`; }
      }
      return { q: `${q}<b class="seq">${w.join(', ')}</b>`, why: `${why} The answer is ${a}.`, ...choose(r, txt(a), r.shuffle(w.filter(x => x !== a)).map(txt)) };
    },
    jumble(r, lv) {
      const vw = c => VOW.has(c) ? 'a vowel' : 'not a vowel';
      if (r() < .5) {
        const [cat, list] = r.pick(JUMBLE), w = r.pick(list), n = w.length; let sc = w, q, a, why = `The word is ${w}.`, k = 2;
        for (let t = 0; t < 40 && [...sc].filter((c, i) => c === w[i]).length > 2; t++) sc = r.shuffle([...w]).join('');
        if (sc === w) return {};
        if (lv === 1) { k = r.int(1, n); a = w[k - 1]; q = `What is the ${k === n ? 'last' : ORD[k - 1] || nth(k)} letter of the word?`; }
        else if (lv === 2) { if (n % 2) { a = w[(n - 1) / 2]; q = 'Which letter is in the middle of the word?'; why += ` It has ${n} letters, so the middle one is the ${nth((n + 1) / 2)}.`; } else { k = r.int(2, 4); a = w[n - k]; q = `What is the ${nth(k)} letter from the end of the word?`; } }
        else if (r() < .5) { a = VOW.has(w[1]) ? w[n - 1] : w[0]; q = 'If the second letter of the word is a vowel, write its last letter; otherwise write its first letter.'; why += ` Its second letter, ${w[1]}, is ${vw(w[1])}.`; }
        else { const m = r.int(7, 9); a = n > m ? w[2] : w[n - 2]; q = `If the word has more than ${m} letters, write its third letter; otherwise write its second-last letter.`; why += ` It has ${n} letters.`; }
        return { q: `Rearrange these letters to make ${cat}. ${q}<b class="seq">${sc}</b>`, why: `${why} The answer is ${a}.`, ...letOpts(r, a, [w[0], w[n - 1], w[1], w[2], w[n - 2], sc[k - 1], sc[0], sc[n - 1]]) };
      }
      const sen = r.pick(SENT), n = sen.length; let sc = sen;
      for (let t = 0; t < 40 && sc.filter((x, i) => x === sen[i]).length > 1; t++) sc = r.shuffle(sen);
      const lw = sen[n - 1].toUpperCase(), w2 = sen[1].toUpperCase(); let q, a, why = `The sentence is “${cap(sen.join(' '))}.”`;
      if (lv === 1) { if (r() < .5) { a = lw[0]; q = 'What is the first letter of the last word?'; } else { a = lw.at(-1); q = 'What is the last letter of the sentence?'; } }
      else if (lv === 2) { if (r() < .5) { a = w2[1]; q = 'What is the second letter of the second word?'; } else { a = lw[2]; q = 'What is the third letter of the last word?'; } }
      else if (r() < .5) { a = lw.length > 5 ? lw[1] : lw[0]; q = 'If the last word has more than five letters, write its second letter; otherwise write its first letter.'; why += ` The last word, ${lw}, has ${lw.length} letters.`; }
      else { a = VOW.has(w2[0]) ? lw.at(-1) : lw[0]; q = 'If the second word begins with a vowel, write the last letter of the sentence; otherwise write the first letter of the last word.'; why += ` The second word, ${w2}, begins with ${vw(w2[0])}.`; }
      const sl = sc.at(-1).toUpperCase();
      return { q: `Rearrange these words into a sensible sentence. ${q}<b class="seq">${sc.join(' ')}</b>`, why: `${why} The answer is ${a}.`, ...letOpts(r, a, [lw[0], lw.at(-1), lw[1], lw[2], w2[0], w2[1], sl[0], sl.at(-1)]) };
    },
    tpfa(r) {
      const [k, s, why] = r.pick(TPFA), L4 = ['True', 'Probable', 'False', 'Absurd'], i = 'TPFA'.indexOf(k);
      const DEF = ['True: it is always so.', 'Probable: it may well be so, but nothing makes it certain.', 'False: it makes sense, but it is wrong.', 'Absurd: it contradicts itself or makes no sense, so it can never be true.'];
      return { q: `Is this statement True, Probable, False or Absurd?${quote(s)}`, why: `${DEF[i]} ${why}`, opts: L4, keys: L4, ans: i };
    },
    reason(r) {
      const [s, ...o] = r.pick(REASON);
      return { q: `Which is the best reason?${quote(s + ' …')}`, why: `Best: ${o[0]}. It explains the statement; the others are untrue or beside the point.`, ...choose(r, txt(cap(o[0])), o.slice(1).map(x => txt(cap(x)))) };
    },
    proverb(r) {
      const [p, ...m] = r.pick(PROVERB);
      return { q: `What does this proverb mean?${quote(p)}`, why: `It means: ${m[0].toLowerCase()}.`, ...choose(r, txt(m[0]), m.slice(1).map(txt)) };
    },
    order(r, lv) {
      const [dir, list] = r.pick(ORDER), s = r.sample(list.map((_, i) => i), 5).sort((x, y) => x - y).map(i => list[i]), w = r.shuffle(s); let q, a, why = `${cap(dir)}: ${s.join(', ')}.`;
      if (lv < 3) { const i = r.pick(lv === 1 ? [0, 2] : [1, 2, 3]); a = s[i]; q = `Arrange these ${dir}. Which comes ${i === 2 ? 'in the middle' : ORD[i]}?`; }
      else if (r() < .5) { const i = r.int(1, 3); a = s[4 - i]; q = `Arrange these ${dir}, then reverse the order. Which comes ${ORD[i]}?`; why += ' Read it backwards.'; }
      else { const [x, y] = r.sample(s, 2), bf = s.indexOf(x) < s.indexOf(y); a = bf ? s[3] : s[1]; q = `Arrange these ${dir}. If ${x} comes before ${y}, write the fourth item; otherwise write the second.`; why += ` ${x} ${bf ? 'does' : 'does not'} come before ${y}.`; }
      return { q: `${q}<b class="seq">${w.join(', ')}</b>`, why: `${why} The answer is ${a}.`, ...choose(r, txt(a), r.shuffle(s.filter(x => x !== a)).map(txt)) };
    },
    twonext(r, lv) {
      let s, why, n = 6;
      if (r() < .6) {
        const k = r.pick([['ap', 'il'], ['il', 'altop', 'sqpm'], ['altop', 'il2', 'diff', 'sqpm']][lv - 1]), a = r.int(2, 12), d = r.int(2, 9), e = r.int(2, 7);
        if (k === 'ap') { s = Array.from({ length: 8 }, (_, i) => a + i * d); why = `Each term goes up by ${d}.`; }
        if (k === 'il') { const b = r.int(30, 60); s = Array.from({ length: 8 }, (_, i) => i % 2 ? b - e * (i - 1) / 2 : a + d * i / 2); why = `Two series take turns: the 1st, 3rd, 5th… go up by ${d}; the 2nd, 4th, 6th… go down by ${e}.`; }
        if (k === 'il2') { const b = r.int(2, 4); s = Array.from({ length: 8 }, (_, i) => i % 2 ? a + 10 + e * (i - 1) / 2 : b * 2 ** (i / 2)); why = `Two series take turns: the 1st, 3rd, 5th… double; the 2nd, 4th, 6th… go up by ${e}.`; }
        if (k === 'altop') { const c = r.int(1, 5); s = [r.int(2, 5)]; for (let i = 0; i < 7; i++) s.push(i % 2 ? s[i] + c : s[i] * 2); why = `The steps take turns: ×2, then +${c}.`; }
        if (k === 'sqpm') { const z = r.int(1, 5); s = Array.from({ length: 8 }, (_, i) => (z + i) ** 2 + (i % 2 ? 1 : -1)); why = `Squares of ${z}, ${z + 1}, ${z + 2}…, alternately minus 1 and plus 1.`; }
        if (k === 'diff') { const c = r.int(1, 3); s = [a]; for (let i = 0; i < 7; i++) s.push(s[i] + d + c * i); why = `The gaps are ${d}, ${d + c}, ${d + 2 * c}… and grow by ${c} each time.`; }
        const [x, y] = s.slice(6), o = (p, q) => txt(`${p}, ${q}`), w = [[y, x], ...[1, 2, 3].flatMap(t => [[x, y + t], [x + t, y], [x - t, y], [x, y - t], [x + t, y + t]])].filter(([p, q]) => p > 0 && q > 0 && p !== q);
        return { q: `Which two numbers come next?<b class="seq">${s.slice(0, 6).join(', ')}, ?, ?</b>`, why: `${why} Next come ${x} and ${y}.`, ...choose(r, o(x, y), r.shuffle(w).map(([p, q]) => o(p, q))) };
      }
      const k = r.pick([[1, 2], [2, 3], [3, 4]][lv - 1]), a = r.int(0, 4), d = r.int(2, 3), e = r.int(1, 3); let f;
      if (k === 1) { f = i => L(a + i * d); why = `Move ${d} letters forward each time.`; }
      if (k === 2) { f = i => i % 2 ? L(25 - a - (i - 1) / 2 * e) : L(a + i / 2 * d); why = `Two series take turns: one moves forward ${d} letters, the other moves back ${e} from Z.`; }
      if (k === 3) { f = i => L(a + i) + L(a + 2 * i + 1); why = 'In each pair the first letter moves forward 1 and the second moves forward 2.'; }
      if (k === 4) { f = i => L(a + i * (i + 1) / 2); why = 'The jumps grow by one: +1, +2, +3, +4…'; n = 5; }
      const [x, y] = [f(n), f(n + 1)], o = (p, q) => txt(`${p}, ${q}`), sh = (w, m) => [...w].map((c, i) => i === w.length - 1 ? L(c.charCodeAt(0) - 65 + m) : c).join('');
      return { q: `Which two terms come next?<b class="seq">${Array.from({ length: n }, (_, i) => f(i)).join(', ')}, ?, ?</b>`, why: `${why} Next come ${x} and ${y}.`, ...choose(r, o(x, y), r.shuffle([o(y, x), ...[1, -1, 2].flatMap(m => [o(x, sh(y, m)), o(sh(x, m), y), o(sh(x, m), sh(y, m))])])) };
    },
    missdig(r, lv) {
      const sub = lv > 1 && r() < .5, nd = lv === 1 ? 3 : lv === 2 ? r.int(3, 4) : 4, k = lv === 1 ? r.int(1, 2) : lv === 2 ? 2 : 3, hi = 10 ** nd - 1;
      const x0 = r.int(10 ** (nd - 1), hi), y0 = r.int(10 ** (nd - 1), hi), [x, y] = sub ? [Math.max(x0, y0), Math.min(x0, y0)] : [x0, y0], z = sub ? x - y : x + y;
      const rows = [x, y, z].map(String), pos = []; rows.forEach((s, i) => [...s].forEach((_, j) => pos.push([i, j])));
      const hid = r.sample(pos, k).sort((p, q) => p[0] - q[0] || p[1] - q[1]), NM = 'PQR', dig = hid.map(([i, j]) => +rows[i][j]);
      let sols = 0; // the hidden digits must be the only ones that work
      const pv = hid.map(([i, j]) => 10 ** (rows[i].length - 1 - j)), base = [x, y, z]; hid.forEach(([i], t) => { base[i] -= dig[t] * pv[t]; });
      for (let m = 0; m < 10 ** k; m++) {
        const v = [...base]; let ok = true;
        hid.forEach(([i, j], t) => { const g = Math.floor(m / 10 ** t) % 10; if (!g && !j && rows[i].length > 1) ok = false; v[i] += g * pv[t]; });
        if (ok && (sub ? v[0] - v[1] : v[0] + v[1]) === v[2]) sols++;
      }
      if (sols !== 1) return {};
      const shown = rows.map((s, i) => [...s].map((c, j) => { const t = hid.findIndex(([a, b]) => a === i && b === j); return t < 0 ? c : NM[t]; }).join('')), W = Math.max(...shown.map(s => s.length)) + 2;
      const sum = `<pre class="seq" style="font-family:ui-monospace,Consolas,monospace;line-height:1.25">${shown[0].padStart(W)}\n${sub ? '-' : '+'}${shown[1].padStart(W - 1)}\n${'-'.repeat(W)}\n${shown[2].padStart(W)}</pre>`;
      const why = `The full working is ${x} ${sub ? '−' : '+'} ${y} = ${z}, so ${dig.map((d, t) => `${NM[t]} = ${d}`).join(', ')}.`;
      if (k === 1) return { q: `${sub ? 'Subtract' : 'Add'}. Which digit does P stand for?${sum}`, why, ...choose(r, txt(dig[0]), r.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).map(txt)) };
      if (lv === 2) {
        const [p, q] = dig, o = (a, b) => txt(`P = ${a}, Q = ${b}`), w = [[q, p], [p + 1, q], [p - 1, q], [p, q + 1], [p, q - 1], [p + 1, q - 1]].filter(([a, b]) => a >= 0 && a <= 9 && b >= 0 && b <= 9);
        return { q: `${sub ? 'Subtract' : 'Add'}. What are the digits P and Q?${sum}`, why, ...choose(r, o(p, q), r.shuffle(w).map(([a, b]) => o(a, b))) };
      }
      const t = dig.reduce((a, b) => a + b);
      return { q: `${sub ? 'Subtract' : 'Add'}. What is ${NM.slice(0, k).split('').join(' + ')}?${sum}`, why: `${why} The total is ${t}.`, ...choose(r, txt(t), r.shuffle([1, -1, 2, -2, 3, -3, 10, -10].map(v => t + v).filter(v => v >= 0)).map(txt)) };
    },
    digcount(r, lv) {
      if (lv > 1 && r() < .3) { // digit-count trap: a 6-digit number beats any 5-digit one
        for (let t = 0; t < 50; t++) {
          const base = r.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 6), v = new Set();
          for (let g = 0; g < 50 && v.size < 5; g++) { const d = r.shuffle(base).slice(0, r.pick([5, 5, 6])); if (d[0]) v.add(+d.join('')); }
          const nums = [...v]; if (nums.length < 5 || new Set(nums.map(x => String(x).length)).size < 2 || new Set(nums.map(x => x % 10)).size < 4) continue;
          const big = r() < .5, i = r.int(1, 2), srt = [...nums].sort((a, b) => big ? b - a : a - b), a = srt[i - 1];
          return { q: `Write the last digit of the ${i > 1 ? 'second ' : ''}${big ? 'largest' : 'smallest'} number.<b class="seq">${r.shuffle(nums).join('&nbsp;&nbsp; ')}</b>`, why: `${big ? 'Largest' : 'Smallest'} first: ${srt.join(', ')}. Count the digits before comparing: any 6-digit number is larger than a 5-digit one. The answer is ${a % 10}.`, ...choose(r, txt(a % 10), [...r.shuffle(nums.filter(x => x !== a).map(x => x % 10)), ...r.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])].map(txt)) };
        }
        return {};
      }
      const lt = lv > 2 && r() < .3, D = lt ? [...'AEIBCDKMRT'] : r.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], lv === 1 ? 4 : 5), [x, y, z] = lt ? [] : D, len = 24 + lv * 6;
      const seq = Array.from({ length: len }, () => r.pick(D));
      if (!lt) for (let p = r.int(2, 4); p > 0; p--) { const i = r.int(1, len - 2); [seq[i - 1], seq[i], seq[i + 1]] = [y, x, z]; }
      if (!lt) [0, len - 1].forEach(i => { if (seq[i] === x) seq[i] = y; }); // ends never count, so keep x off them
      const kind = lt ? 5 : lv === 1 ? r.int(0, 1) : lv === 2 ? 2 : r.int(3, 4), V = c => VOW.has(c);
      const test = [i => seq[i] === x && seq[i + 1] === z, i => seq[i] === x && seq[i - 1] === y, i => seq[i - 1] === y && seq[i] === x && seq[i + 1] === z, i => seq[i - 1] === y && seq[i] === x && seq[i + 1] !== z,
        i => seq[i] % 2 === 0 && seq[i - 1] % 2 === 1 && seq[i + 1] % 2 === 1, i => V(seq[i]) && !V(seq[i - 1]) && !V(seq[i + 1])][kind];
      const ask = [`How many ${x}s are immediately followed by ${z}?`, `How many ${x}s are immediately preceded by ${y}?`, `How many ${x}s are immediately preceded by ${y} and immediately followed by ${z}?`, `How many ${x}s are immediately preceded by ${y} but NOT immediately followed by ${z}?`,
        'How many even digits are immediately preceded by an odd digit and immediately followed by an odd digit?', 'How many vowels are immediately preceded by a consonant and immediately followed by a consonant?'][kind];
      const hits = []; for (let i = 1; i < len - 1; i++) if (test(i)) hits.push(i);
      if (!hits.length || hits.length > 9) return {};
      return { q: `${ask}<b class="seq">${seq.join(' ')}</b>`, why: `They are: ${hits.map(i => seq.slice(i - 1, i + 2).join(' ')).join(', ')} (the middle one counts each time). That makes ${hits.length}.`, ...numOpts(r, hits.length, [1, 2, 3]) };
    },
    clock(r, lv) {
      const k = r.pick([['ang', 'ang', 'mir'], ['ang', 'mir', 'gain', 'move'], ['ang', 'meet', 'meet', 'gain', 'mir']][lv - 1]), deg = v => `${Math.floor(v)}${v % 1 ? '½' : ''}°`;
      if (k === 'ang') {
        const H = r.int(1, 12), M = lv === 1 ? r.pick([10, 20, 30, 40, 50]) : lv === 2 ? r.int(1, 11) * 5 : r.int(1, 59), hr = 30 * (H % 12) + M / 2, raw = Math.abs(hr - 6 * M), a = raw > 180 ? 360 - raw : raw;
        let n = Math.abs(30 * (H % 12) - 6 * M); if (n > 180) n = 360 - n; // forgets that the hour hand moves
        return { q: `What is the smaller angle between the hands of a clock at ${H}:${String(M).padStart(2, '0')}?`, why: `Hour hand: 30° × ${H % 12} + ½° × ${M} = ${deg(hr)}. Minute hand: 6° × ${M} = ${6 * M}°. The difference is ${deg(raw)}${raw > 180 ? `, so the smaller angle is 360° − ${deg(raw)} = ${deg(a)}` : ''}.`, ...choose(r, txt(deg(a)), [n, 360 - a, a + 15, a - 15, a + 30, a - 30, a + 5].filter(v => v >= 0 && v !== a).map(v => txt(deg(v)))) };
      }
      if (k === 'mir') {
        const H = r.int(1, 11), M = lv === 1 ? r.int(1, 11) * 5 : r.int(1, 59), t = H * 60 + M;
        return { q: `A clock seen in a mirror shows ${hm(t)}. What is the real time?`, why: `Subtract the time shown from 12:00 (think of it as 11:60): 11:60 − ${hm(t)} = ${hm(720 - t)}.`, ...choose(r, txt(hm(720 - t)), r.shuffle([hm(t), hm(780 - t), hm(660 - t), hm((12 - H) * 60 + M), hm(H * 60 + 60 - M), hm(720 - t + 30)]).map(txt)) };
      }
      if (k === 'gain') {
        const g = r.int(2, 5), lose = lv > 2 && r() < .5, S = r.int(6, 10) * 60, e = r.int(4, 12), sg = lose ? -1 : 1, sh = S + e * 60 + sg * g * e;
        return { q: `A clock ${lose ? 'loses' : 'gains'} ${g} minutes every hour. It was set right at ${t12(S)} What time does it show when the correct time is ${t12(S + e * 60)}?`, why: `${e} hours pass, so the clock is ${g} × ${e} = ${g * e} minutes ${lose ? 'slow' : 'fast'}, so it shows ${t12(sh)}`,
          ...choose(r, txt(t12(sh)), r.shuffle([S + e * 60 - sg * g * e, sh + g, sh - g, sh + sg * 60, S + e * 60, sh + sg * g]).map(v => txt(t12(v)))) };
      }
      if (k === 'move') {
        const s0 = r.int(1, 10) * 60 + r.int(0, 5) * 10, mins = r.int(2, 8) * 30 + r.pick([0, 10, 20]), a = mins / 2;
        return { q: `Through how many degrees does the hour hand turn from ${hm(s0)} to ${hm(s0 + mins)}?`, why: `The hour hand turns 30° an hour, which is ½° a minute. ${mins} minutes × ½° = ${deg(a)}.`, ...choose(r, txt(deg(a)), r.shuffle([mins * 6 % 360 || 360, a + 15, a - 15, a + 30, a * 2, a + 5].filter(v => v > 0)).map(v => txt(deg(v)))) };
      }
      const T = r.pick([[0, 'together (one on top of the other)'], [180, 'in a straight line pointing opposite ways'], [90, 'at right angles']]);
      const first = (H, a) => { const ns = [60 * H + 2 * a, 60 * H - 2 * a].map(v => ((v % 720) + 720) % 720).filter(v => v > 0 && v < 660); return ns.length ? Math.min(...ns) : 0; };
      const H = r.pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter(h => first(h, T[0]))), v = first(H, T[0]), fr = v => `${Math.floor(v / 11)}${v % 11 ? ` ${v % 11}/11` : ''} minutes past ${H}`;
      const w = [first(H, (T[0] + 90) % 270), first(H, T[0] === 180 ? 0 : 180), v + 11, v - 11, v + 22].filter(x => x > 0 && x < 660 && x !== v).map(x => txt(fr(x)));
      return { q: `At what time between ${H} and ${H + 1} o'clock are the hands of a clock ${T[1]} for the first time?`, why: `At ${H}:00 the minute hand is ${30 * H}° behind the hour hand and gains 5½° every minute. The first time the gap is ${T[0]}° it has gained ${v / 2}°, which takes ${v / 2} ÷ 5½ = ${fr(v).replace(/ minutes.*/, '')} minutes.`, ...choose(r, txt(fr(v)), [...w, txt(`${5 * H} minutes past ${H}`), txt(`${5 * H + (T[0] / 6)} minutes past ${H}`)]) };
    },
    ranking(r, lv) {
      const k = r.pick([['total', 'between'], ['between', 'swap', 'class', 'tall'], ['swap', 'class', 'tall', 'cross']][lv - 1]), [A, B] = r.sample(NAMES, 2);
      if (k === 'total') { const l = r.int(5, 25), R = r.int(5, 25), a = l + R - 1; return { q: `In a row of cadets, ${A} is ${nth(l)} from the left and ${nth(R)} from the right. How many cadets are in the row?`, why: `${l} + ${R} − 1 = ${a}, because ${A} is counted from both ends.`, ...numOpts(r, a, [1, 2, 3]) }; }
      if (k === 'between' || k === 'cross') {
        const N = r.int(30, 60), a = r.int(5, 20), b = r.int(5, 20), pb = N - b + 1, cr = k === 'cross';
        if (cr ? pb >= a - 1 : pb <= a + 1) return {};
        const ans = Math.abs(pb - a) - 1;
        return { q: `In a row of ${N} people, ${A} is ${nth(a)} from the left and ${B} is ${nth(b)} from the right. How many people stand between them?`, why: `${B} is ${N} − ${b} + 1 = ${nth(pb)} from the left${cr ? `, which is to the left of ${A}` : ''}. Between the ${nth(Math.min(a, pb))} and the ${nth(Math.max(a, pb))} places there are ${ans} people.`, ...choose(r, txt(ans), r.shuffle([N - a - b, N - a - b - 1, ans + 1, ans - 1, ans + 2, a + b - N].filter(v => v >= 0)).map(txt)) };
      }
      if (k === 'swap') {
        const x = r.int(5, 15), y = r.int(5, 15), z = x + r.int(3, 12), N = z + y - 1;
        return { q: `In a row, ${A} is ${nth(x)} from the left and ${B} is ${nth(y)} from the right. They swap places, and ${A} is now ${nth(z)} from the left. How many people are in the row?`, why: `${A} now stands where ${B} stood: ${nth(z)} from the left and ${nth(y)} from the right. ${z} + ${y} − 1 = ${N}.`, ...numOpts(r, N, [1, 2, x, 3]) };
      }
      if (k === 'class') {
        const t = r.int(5, 20), b = r.int(10, 30), f = r.int(2, 8), ab = r.int(0, 4), N = t + b - 1 + f + ab;
        return { q: `Among the students who passed, ${A} is ${nth(t)} from the top and ${nth(b)} from the bottom. ${f} students failed${ab ? ` and ${ab} were absent` : ''}. How many students are in the class?`, why: `Passed: ${t} + ${b} − 1 = ${t + b - 1}. Add the ${f} who failed${ab ? ` and the ${ab} absent` : ''}: ${N}.`, ...numOpts(r, N, [1, f, 2, ab || 3]) };
      }
      const P = r.sample(NAMES, 5), facts = []; // P runs from tallest to shortest
      let cands = (function perms(a) { return a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p])); })([0, 1, 2, 3, 4]);
      for (let t = 0; t < 30 && cands.length > 1; t++) {
        const [i, j] = r.sample([0, 1, 2, 3, 4], 2).sort((p, q) => p - q);
        if (cands.every(p => p.indexOf(i) < p.indexOf(j))) continue;
        facts.push(r() < .5 ? `${P[i]} is taller than ${P[j]}.` : `${P[j]} is shorter than ${P[i]}.`); cands = cands.filter(p => p.indexOf(i) < p.indexOf(j));
      }
      if (cands.length > 1) return {};
      const i = r.int(1, 2), tall = r() < .5, a = tall ? P[i] : P[4 - i], nm = ORD[i];
      return { q: `${r.shuffle(facts).join(' ')} Who is the ${nm} ${tall ? 'tallest' : 'shortest'}?`, why: `From tallest to shortest: ${P.join(', ')}.`, ...choose(r, txt(a), r.shuffle(P.filter(x => x !== a)).map(txt)) };
    }
  };

  function make({ g, seed, lv }) {
    lv = Math.max(1, Math.min(3, lv));
    for (let s = seed; ; s++) { const q = G[g](Rng(s), lv); if (q.opts) return { g, seed, lv, ...q }; }
  }
  return { CATS, make, HATCH, _: { relation, opposites, NETS, choose, numOpts, txt } };
})();
