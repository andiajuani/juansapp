// Exercise library and built-in workouts (ported from the iOS app).
// Add a workout to WORKOUTS; set isNew: true to show it under "New this week".

export const EXERCISES = [
 {
  "id": "goblet-squat",
  "en": "Goblet squat",
  "es": "Sentadilla goblet",
  "category": "strength",
  "equipment": "dumbbells",
  "note": "Dumbbell",
  "cue": "Sostén una mancuerna en el pecho, baja entre los talones con el pecho arriba.",
  "cueEn": "Hold one dumbbell at your chest, sit back between your heels, chest up.",
  "timed": false
 },
 {
  "id": "db-row",
  "en": "Dumbbell row",
  "es": "Remo con mancuerna",
  "category": "strength",
  "equipment": "dumbbells",
  "note": "Dumbbell + bench",
  "cue": "Mano en la banca, espalda plana, lleva el codo hacia la cadera. Las reps son por lado.",
  "cueEn": "Hand on a bench, flat back, pull the elbow to your hip. Reps are per side.",
  "timed": false
 },
 {
  "id": "db-rdl",
  "en": "Dumbbell Romanian deadlift",
  "es": "Peso muerto rumano con mancuernas",
  "category": "strength",
  "equipment": "dumbbells",
  "note": "Dumbbells",
  "cue": "Rodillas suaves, lleva la cadera atrás y mantén las pesas pegadas a las piernas.",
  "cueEn": "Soft knees, push your hips back, keep the weights close to your legs.",
  "timed": false
 },
 {
  "id": "db-floor-press",
  "en": "Dumbbell floor press",
  "es": "Press de pecho en el piso con mancuernas",
  "category": "strength",
  "equipment": "dumbbells",
  "note": "Dumbbells",
  "cue": "Acostado en el piso, codos a 45°, empuja y haz una pausa cuando los brazos toquen el suelo.",
  "cueEn": "Lie on the floor, elbows at 45°, press up and pause when your arms touch down.",
  "timed": false
 },
 {
  "id": "db-shoulder-press",
  "en": "Seated dumbbell shoulder press",
  "es": "Press de hombro sentado con mancuernas",
  "category": "strength",
  "equipment": "dumbbells",
  "note": "Dumbbells + bench",
  "cue": "Espalda apoyada en la banca, empuja hacia arriba sin arquear la zona lumbar.",
  "cueEn": "Back against the bench, press straight up without arching your lower back.",
  "timed": false
 },
 {
  "id": "lat-pulldown",
  "en": "Lat pulldown",
  "es": "Jalón al pecho",
  "category": "strength",
  "equipment": "gym",
  "note": "Gym machine",
  "cue": "Inclínate un poco atrás, baja la barra a la parte alta del pecho y sube controlado.",
  "cueEn": "Lean back slightly, pull the bar to your upper chest, control it up.",
  "timed": false
 },
 {
  "id": "leg-press",
  "en": "Leg press",
  "es": "Prensa de piernas",
  "category": "strength",
  "equipment": "gym",
  "note": "Gym machine",
  "cue": "Pies al ancho de hombros, baja hasta 90° de rodilla y no bloquees al extender.",
  "cueEn": "Feet shoulder-width, lower until knees reach 90°, don't lock out.",
  "timed": false
 },
 {
  "id": "chest-press",
  "en": "Machine chest press",
  "es": "Press de pecho en máquina",
  "category": "strength",
  "equipment": "gym",
  "note": "Gym machine",
  "cue": "Agarres a la altura del pecho, empuja suave y regresa lento.",
  "cueEn": "Handles at mid-chest, push out smoothly, slow on the way back.",
  "timed": false
 },
 {
  "id": "cable-row",
  "en": "Seated cable row",
  "es": "Remo sentado en polea",
  "category": "strength",
  "equipment": "gym",
  "note": "Gym machine",
  "cue": "Siéntate derecho, jala hacia el ombligo y junta los omóplatos.",
  "cueEn": "Sit tall, pull to your belly button, squeeze your shoulder blades.",
  "timed": false
 },
 {
  "id": "incline-db-press",
  "en": "Incline dumbbell press",
  "es": "Press inclinado con mancuernas",
  "category": "strength",
  "equipment": "dumbbells",
  "note": "Dumbbells + incline bench",
  "cue": "Banca a unos 30°, codos a 45°, baja a la parte alta del pecho y empuja.",
  "cueEn": "Bench at about 30°, elbows at 45°, lower to the upper chest and press up.",
  "timed": false
 },
 {
  "id": "pec-deck",
  "en": "Pec deck fly",
  "es": "Aperturas en pec deck",
  "category": "strength",
  "equipment": "gym",
  "note": "Gym machine",
  "cue": "Codos ligeramente flexionados, junta los agarres frente al pecho y abre lento.",
  "cueEn": "Slight bend in the elbows, bring the handles together in front of your chest, open slowly.",
  "timed": false
 },
 {
  "id": "lateral-raise",
  "en": "Dumbbell lateral raise",
  "es": "Elevaciones laterales con mancuernas",
  "category": "strength",
  "equipment": "dumbbells",
  "note": "Light dumbbells",
  "cue": "Sube los brazos a los lados hasta la altura de los hombros, guiando con los codos, sin balancearte.",
  "cueEn": "Raise the arms out to shoulder height, lead with the elbows, no swinging.",
  "timed": false
 },
 {
  "id": "triceps-pushdown",
  "en": "Cable triceps pushdown",
  "es": "Extensión de tríceps en polea",
  "category": "strength",
  "equipment": "gym",
  "note": "Cable + rope or bar",
  "cue": "Codos pegados al cuerpo, empuja hasta estirar los brazos y sube controlado.",
  "cueEn": "Elbows pinned to your sides, push down until the arms are straight, control up.",
  "timed": false
 },
 {
  "id": "overhead-triceps",
  "en": "Overhead dumbbell triceps extension",
  "es": "Extensión de tríceps sobre la cabeza",
  "category": "strength",
  "equipment": "dumbbells",
  "note": "One dumbbell",
  "cue": "Sostén una mancuerna con las dos manos sobre la cabeza, bájala por detrás con los codos hacia arriba.",
  "cueEn": "Hold one dumbbell overhead with both hands, lower behind your head, elbows pointing up.",
  "timed": false
 },
 {
  "id": "face-pull",
  "en": "Cable face pull",
  "es": "Face pull en polea",
  "category": "strength",
  "equipment": "gym",
  "note": "Cable + rope",
  "cue": "Cuerda a la altura de la cara, jala hacia la frente y separa las puntas.",
  "cueEn": "Rope at face height, pull toward your forehead and spread the ends apart.",
  "timed": false
 },
 {
  "id": "reverse-fly",
  "en": "Reverse pec deck",
  "es": "Pec deck invertido",
  "category": "strength",
  "equipment": "gym",
  "note": "Gym machine",
  "cue": "De frente al respaldo, brazos casi rectos, abre y aprieta la parte de atrás de los hombros.",
  "cueEn": "Face the pad, arms almost straight, open wide and squeeze the back of your shoulders.",
  "timed": false
 },
 {
  "id": "db-curl",
  "en": "Dumbbell biceps curl",
  "es": "Curl de bíceps con mancuernas",
  "category": "strength",
  "equipment": "dumbbells",
  "note": "Dumbbells",
  "cue": "Codos quietos a los lados, sube y baja lento hasta abajo.",
  "cueEn": "Elbows still at your sides, curl up, lower slowly all the way down.",
  "timed": false
 },
 {
  "id": "hammer-curl",
  "en": "Hammer curl",
  "es": "Curl martillo",
  "category": "strength",
  "equipment": "dumbbells",
  "note": "Dumbbells",
  "cue": "Palmas mirándose entre sí, sube sin balancear el cuerpo.",
  "cueEn": "Palms facing each other, curl up without swinging your body.",
  "timed": false
 },
 {
  "id": "leg-curl",
  "en": "Seated leg curl",
  "es": "Curl femoral sentado",
  "category": "strength",
  "equipment": "gym",
  "note": "Gym machine",
  "cue": "Rodillo justo arriba de los talones, flexiona hacia abajo y atrás, regresa lento.",
  "cueEn": "Pad just above the heels, curl down and back, return slowly.",
  "timed": false
 },
 {
  "id": "leg-extension",
  "en": "Leg extension",
  "es": "Extensión de piernas",
  "category": "strength",
  "equipment": "gym",
  "note": "Gym machine",
  "cue": "Rodillas alineadas con el eje de la máquina, estira las piernas, pausa y baja lento.",
  "cueEn": "Knees lined up with the machine's pivot, straighten the legs, pause, lower slowly.",
  "timed": false
 },
 {
  "id": "calf-raise",
  "en": "Standing calf raise",
  "es": "Elevación de pantorrillas de pie",
  "category": "strength",
  "equipment": "gym",
  "note": "Machine or step",
  "cue": "Sube alto sobre las puntas, pausa arriba y baja los talones por debajo del escalón.",
  "cueEn": "Rise high onto your toes, pause at the top, lower the heels below the step.",
  "timed": false
 },
 {
  "id": "incline-pushup",
  "en": "Incline push-up",
  "es": "Lagartija inclinada",
  "category": "home",
  "equipment": "bodyweight",
  "note": "Bench or wall",
  "cue": "Manos en una banca, cuerpo en línea recta, baja el pecho hasta el borde.",
  "cueEn": "Hands on a bench, body in one straight line, lower your chest to the edge.",
  "timed": false
 },
 {
  "id": "bw-squat",
  "en": "Bodyweight squat",
  "es": "Sentadilla libre",
  "category": "home",
  "equipment": "bodyweight",
  "note": "No equipment",
  "cue": "Pies al ancho de hombros, baja como si te sentaras en una silla, talones abajo.",
  "cueEn": "Feet shoulder-width, sit back like into a chair, heels down.",
  "timed": false
 },
 {
  "id": "reverse-lunge",
  "en": "Reverse lunge",
  "es": "Zancada hacia atrás",
  "category": "home",
  "equipment": "bodyweight",
  "note": "No equipment",
  "cue": "Da un paso atrás, baja la rodilla trasera hacia el piso y empuja con el talón de adelante. Las reps son por pierna.",
  "cueEn": "Step back, lower the back knee toward the floor, push through the front heel. Reps are per leg.",
  "timed": false
 },
 {
  "id": "glute-bridge",
  "en": "Glute bridge",
  "es": "Puente de glúteo",
  "category": "home",
  "equipment": "bodyweight",
  "note": "No equipment",
  "cue": "Pies apoyados, aprieta los glúteos arriba durante un segundo.",
  "cueEn": "Feet flat, squeeze your glutes at the top for one second.",
  "timed": false
 },
 {
  "id": "dead-bug",
  "en": "Dead bug",
  "es": "Dead bug (bicho muerto)",
  "category": "home",
  "equipment": "bodyweight",
  "note": "Mat",
  "cue": "Zona lumbar pegada al piso, muévete lento y exhala al estirar.",
  "cueEn": "Lower back pressed into the floor, move slowly, breathe out as you reach.",
  "timed": false
 },
 {
  "id": "plank",
  "en": "Forearm plank",
  "es": "Plancha de antebrazos",
  "category": "home",
  "equipment": "bodyweight",
  "note": "Mat",
  "cue": "Codos bajo los hombros, aprieta glúteos y no dejes caer la cadera.",
  "cueEn": "Elbows under shoulders, squeeze glutes, don't let your hips sag.",
  "timed": true
 },
 {
  "id": "jumping-jacks",
  "en": "Jumping jacks",
  "es": "Saltos de tijera",
  "category": "home",
  "equipment": "bodyweight",
  "note": "No equipment",
  "cue": "Ligero sobre los pies y a ritmo constante. Si lo necesitas, da pasos en vez de saltar.",
  "cueEn": "Light on your feet, steady rhythm. Step out instead of jumping if needed.",
  "timed": true
 },
 {
  "id": "cat-cow",
  "en": "Cat-cow",
  "es": "Gato-vaca",
  "category": "stretching",
  "equipment": "bodyweight",
  "note": "Mat",
  "cue": "Muévete lento con la respiración: redondea al exhalar y arquea al inhalar.",
  "cueEn": "Move slowly with your breath: round up as you exhale, arch as you inhale.",
  "timed": true
 },
 {
  "id": "hip-90-90",
  "en": "90/90 hip stretch",
  "es": "Estiramiento de cadera 90/90",
  "category": "stretching",
  "equipment": "bodyweight",
  "note": "Mat",
  "cue": "Ambas rodillas a 90°, siéntate derecho e inclínate suave sobre la espinilla de adelante.",
  "cueEn": "Both knees at 90°, sit tall and lean gently over the front shin.",
  "timed": true
 },
 {
  "id": "hip-flexor",
  "en": "Half-kneeling hip flexor stretch",
  "es": "Estiramiento de flexor de cadera",
  "category": "stretching",
  "equipment": "bodyweight",
  "note": "Mat",
  "cue": "Mete la pelvis y aprieta el glúteo de atrás hasta sentir el frente de la cadera.",
  "cueEn": "Tuck your pelvis under and squeeze the back glute until you feel the front of the hip.",
  "timed": true
 },
 {
  "id": "worlds-greatest",
  "en": "World's greatest stretch",
  "es": "El mejor estiramiento del mundo",
  "category": "stretching",
  "equipment": "bodyweight",
  "note": "No equipment",
  "cue": "Zancada al frente, codo al interior del pie, luego gira y estira el brazo hacia arriba.",
  "cueEn": "Lunge forward, elbow to the inside of the foot, then rotate and reach up.",
  "timed": true
 },
 {
  "id": "hamstring",
  "en": "Standing hamstring stretch",
  "es": "Estiramiento de isquiotibiales de pie",
  "category": "stretching",
  "equipment": "bodyweight",
  "note": "No equipment",
  "cue": "Talón al frente con la punta arriba, inclínate desde la cadera con la espalda recta.",
  "cueEn": "Heel forward, toes up, hinge at the hips with a flat back.",
  "timed": true
 },
 {
  "id": "childs-pose",
  "en": "Child's pose",
  "es": "Postura del niño",
  "category": "stretching",
  "equipment": "bodyweight",
  "note": "Mat",
  "cue": "Rodillas abiertas, siéntate sobre los talones, brazos largos y respira hacia la espalda.",
  "cueEn": "Knees wide, sit back on your heels, arms long, breathe into your back.",
  "timed": true
 }
];

export const WORKOUTS = [
 {
  "id": "ppl-push",
  "title": "Push Day: Chest, Shoulders & Triceps",
  "category": "strength",
  "rounds": 1,
  "items": [
   {
    "ex": "chest-press",
    "sets": 3,
    "amount": 10,
    "rest": 90
   },
   {
    "ex": "incline-db-press",
    "sets": 3,
    "amount": 10,
    "rest": 90
   },
   {
    "ex": "db-shoulder-press",
    "sets": 3,
    "amount": 10,
    "rest": 90
   },
   {
    "ex": "pec-deck",
    "sets": 3,
    "amount": 12,
    "rest": 60
   },
   {
    "ex": "lateral-raise",
    "sets": 3,
    "amount": 12,
    "rest": 60
   },
   {
    "ex": "triceps-pushdown",
    "sets": 3,
    "amount": 12,
    "rest": 60
   },
   {
    "ex": "overhead-triceps",
    "sets": 3,
    "amount": 12,
    "rest": 60
   },
   {
    "ex": "plank",
    "sets": 3,
    "amount": 40,
    "rest": 45
   }
  ],
  "isNew": true
 },
 {
  "id": "ppl-pull",
  "title": "Pull Day: Back & Biceps",
  "category": "strength",
  "rounds": 1,
  "items": [
   {
    "ex": "lat-pulldown",
    "sets": 4,
    "amount": 10,
    "rest": 90
   },
   {
    "ex": "cable-row",
    "sets": 3,
    "amount": 10,
    "rest": 90
   },
   {
    "ex": "db-row",
    "sets": 3,
    "amount": 10,
    "rest": 75
   },
   {
    "ex": "face-pull",
    "sets": 3,
    "amount": 15,
    "rest": 60
   },
   {
    "ex": "reverse-fly",
    "sets": 3,
    "amount": 12,
    "rest": 60
   },
   {
    "ex": "db-curl",
    "sets": 3,
    "amount": 10,
    "rest": 60
   },
   {
    "ex": "hammer-curl",
    "sets": 3,
    "amount": 12,
    "rest": 60
   },
   {
    "ex": "dead-bug",
    "sets": 2,
    "amount": 10,
    "rest": 45
   }
  ],
  "isNew": true
 },
 {
  "id": "ppl-legs",
  "title": "Leg Day: Quads, Hamstrings & Glutes",
  "category": "strength",
  "rounds": 1,
  "items": [
   {
    "ex": "leg-press",
    "sets": 4,
    "amount": 10,
    "rest": 90
   },
   {
    "ex": "goblet-squat",
    "sets": 3,
    "amount": 10,
    "rest": 90
   },
   {
    "ex": "db-rdl",
    "sets": 3,
    "amount": 10,
    "rest": 90
   },
   {
    "ex": "leg-curl",
    "sets": 3,
    "amount": 12,
    "rest": 60
   },
   {
    "ex": "leg-extension",
    "sets": 3,
    "amount": 12,
    "rest": 60
   },
   {
    "ex": "reverse-lunge",
    "sets": 3,
    "amount": 8,
    "rest": 60
   },
   {
    "ex": "calf-raise",
    "sets": 3,
    "amount": 15,
    "rest": 45
   },
   {
    "ex": "plank",
    "sets": 2,
    "amount": 40,
    "rest": 45
   }
  ],
  "isNew": true
 },
 {
  "id": "full-body-foundations",
  "title": "Full Body Foundations",
  "category": "strength",
  "rounds": 1,
  "items": [
   {
    "ex": "goblet-squat",
    "sets": 3,
    "amount": 10,
    "rest": 60
   },
   {
    "ex": "db-row",
    "sets": 3,
    "amount": 10,
    "rest": 60
   },
   {
    "ex": "incline-pushup",
    "sets": 3,
    "amount": 8,
    "rest": 60
   },
   {
    "ex": "db-rdl",
    "sets": 3,
    "amount": 10,
    "rest": 60
   },
   {
    "ex": "glute-bridge",
    "sets": 3,
    "amount": 12,
    "rest": 45
   },
   {
    "ex": "dead-bug",
    "sets": 3,
    "amount": 8,
    "rest": 45
   }
  ],
  "isNew": false
 },
 {
  "id": "gym-push",
  "title": "Beginner Gym Push Day",
  "category": "strength",
  "rounds": 1,
  "items": [
   {
    "ex": "chest-press",
    "sets": 3,
    "amount": 10,
    "rest": 75
   },
   {
    "ex": "db-shoulder-press",
    "sets": 3,
    "amount": 10,
    "rest": 75
   },
   {
    "ex": "incline-pushup",
    "sets": 3,
    "amount": 8,
    "rest": 60
   },
   {
    "ex": "plank",
    "sets": 3,
    "amount": 30,
    "rest": 45
   }
  ],
  "isNew": false
 },
 {
  "id": "leg-day",
  "title": "Leg Day Basics",
  "category": "strength",
  "rounds": 1,
  "items": [
   {
    "ex": "leg-press",
    "sets": 3,
    "amount": 10,
    "rest": 75
   },
   {
    "ex": "goblet-squat",
    "sets": 3,
    "amount": 10,
    "rest": 60
   },
   {
    "ex": "db-rdl",
    "sets": 3,
    "amount": 10,
    "rest": 60
   },
   {
    "ex": "reverse-lunge",
    "sets": 2,
    "amount": 8,
    "rest": 60
   },
   {
    "ex": "glute-bridge",
    "sets": 2,
    "amount": 12,
    "rest": 45
   }
  ],
  "isNew": false
 },
 {
  "id": "home-burn",
  "title": "No-Equipment Home Burn",
  "category": "home",
  "rounds": 2,
  "items": [
   {
    "ex": "jumping-jacks",
    "sets": 1,
    "amount": 40,
    "rest": 20
   },
   {
    "ex": "bw-squat",
    "sets": 1,
    "amount": 15,
    "rest": 20
   },
   {
    "ex": "incline-pushup",
    "sets": 1,
    "amount": 10,
    "rest": 20
   },
   {
    "ex": "reverse-lunge",
    "sets": 1,
    "amount": 10,
    "rest": 20
   },
   {
    "ex": "glute-bridge",
    "sets": 1,
    "amount": 15,
    "rest": 20
   },
   {
    "ex": "plank",
    "sets": 1,
    "amount": 30,
    "rest": 30
   }
  ],
  "isNew": false
 },
 {
  "id": "core-starter",
  "title": "10-Min Core Starter",
  "category": "home",
  "rounds": 1,
  "items": [
   {
    "ex": "dead-bug",
    "sets": 3,
    "amount": 8,
    "rest": 30
   },
   {
    "ex": "plank",
    "sets": 3,
    "amount": 25,
    "rest": 30
   },
   {
    "ex": "glute-bridge",
    "sets": 2,
    "amount": 12,
    "rest": 30
   }
  ],
  "isNew": false
 },
 {
  "id": "db-upper-home",
  "title": "Dumbbell Upper Body at Home",
  "category": "home",
  "rounds": 1,
  "items": [
   {
    "ex": "db-floor-press",
    "sets": 3,
    "amount": 10,
    "rest": 60
   },
   {
    "ex": "db-row",
    "sets": 3,
    "amount": 10,
    "rest": 60
   },
   {
    "ex": "db-shoulder-press",
    "sets": 2,
    "amount": 10,
    "rest": 60
   },
   {
    "ex": "incline-pushup",
    "sets": 2,
    "amount": 8,
    "rest": 45
   }
  ],
  "isNew": false
 },
 {
  "id": "morning-mobility",
  "title": "Morning Mobility Flow",
  "category": "stretching",
  "rounds": 1,
  "items": [
   {
    "ex": "cat-cow",
    "sets": 2,
    "amount": 40,
    "rest": 10
   },
   {
    "ex": "worlds-greatest",
    "sets": 2,
    "amount": 40,
    "rest": 10
   },
   {
    "ex": "hip-90-90",
    "sets": 2,
    "amount": 45,
    "rest": 10
   },
   {
    "ex": "childs-pose",
    "sets": 2,
    "amount": 45,
    "rest": 10
   }
  ],
  "isNew": false
 },
 {
  "id": "desk-hips",
  "title": "Desk Worker Hip Opener",
  "category": "stretching",
  "rounds": 1,
  "items": [
   {
    "ex": "hip-flexor",
    "sets": 2,
    "amount": 45,
    "rest": 10
   },
   {
    "ex": "hip-90-90",
    "sets": 2,
    "amount": 45,
    "rest": 10
   },
   {
    "ex": "hamstring",
    "sets": 2,
    "amount": 40,
    "rest": 10
   },
   {
    "ex": "childs-pose",
    "sets": 1,
    "amount": 60,
    "rest": 0
   }
  ],
  "isNew": false
 },
 {
  "id": "post-stretch",
  "title": "Post-Workout Full Stretch",
  "category": "stretching",
  "rounds": 1,
  "items": [
   {
    "ex": "hamstring",
    "sets": 2,
    "amount": 45,
    "rest": 10
   },
   {
    "ex": "hip-flexor",
    "sets": 2,
    "amount": 45,
    "rest": 10
   },
   {
    "ex": "cat-cow",
    "sets": 2,
    "amount": 40,
    "rest": 10
   },
   {
    "ex": "childs-pose",
    "sets": 2,
    "amount": 60,
    "rest": 10
   }
  ],
  "isNew": false
 }
];

export const PROGRAM_ID = "full-body-foundations";
export const PROGRAM_LENGTH = 12;
export const DEFAULT_PLAN = ["ppl-push", "ppl-pull", "ppl-legs", null, null, null, null];
