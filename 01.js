// dub choon, hard to resist going full Burial on this

const cpm = 30;

// sticking to triads here, it sounds kinda housy
// maybe real keys are better but i dig it
let chords = n("[~ [<[0,4,9]!2 [0,5,10]!2> ~]]*2")
.scale("C3:minor").sound("saw")
.delay(.5)
.lpf(rand.range(900,1000))

// super simple; delay does 90% of the work
let drums = sound("bd rim").bank("RolandTR707")
.delay(".5")
.lpf("500 4000").lpa("<.5 .25 .1 .01>/4").lpe("<4 2 1 0 -1 -2 -4>/4")
.room(.1)
.postgain(rand.range(1.6,1.8))

// dreamy nostaglic stuff, the clip is key
let accordion = n("<[4@4 5@4] ~ [4@4 0@4] ~>")
.scale("C4:minor").sound("gm_accordion:2")
.clip(1.5)
.lpf(rand.range(1200,1600)).lpa(0.25).lpe(1.5).lpd(0.8)
.room(1)
.postgain(rand.range(0.15,0.25))

// classic bass line, the last note can be sustained for longer
// but i'm keeping it clean
let bass = n("<[0 ~ 0!2 <4 2> ~ <4 2>!2] [3 2 1 ~!4]>")
.scale("C2:minor").sound("sine,triangle")
.lpf(1800).lpe(1)
.postgain(1.2)

// wip
let whateverthisis = n("4@3 ~!4")
.scale("C4:minor").sound("square")
.clip(1.2)
.adsr("0:.3:0:.3").lpa(.5).lfo()
.delay(".5")

let section00 = stack(
  chords
);

let section01 = stack(
  chords,
  drums
);

let section02 = stack(
  chords,
  drums,
  bass
);

let section03 = stack(
  chords,
  drums,
  bass.postgain(2.2)
);

let section04 = stack(
  chords,
  drums.room(.15),
  bass.postgain(2.2),
  accordion
);

let end = stack(
  chords.lpf(600),
  drums.room(.2).postgain(0.7),
  accordion
);

arrange(
  [4,  section00],
  [8,  section01],
  [8,  section02],
  [8,  section03],
  [16, section04],
  [8,  end]
).cpm(cpm);

