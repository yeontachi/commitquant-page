// User-provided sentence and 1-based commitment order. Playback timing is illustrative.
(() => {
  const reference = 'The main subjects of the image are the American flag and the building. The flag, with its distinctive red and white stripes, is prominently displayed on the roof of the building.';
  const words = reference.split(' ');
  const flatQuantWords = 'The main subjects in this image are an American flag beside a building. The flag shows its bright red and white stripes, now clearly displayed above the roof of this building.'.split(' ');
  const order = [
    [9,10], [2,3], [6,13], [1,7], [4,5], [19,21], [18,22], [28,31],
    [24,25], [15,16], [17,23], [26,27], [29,30], [14,20], [8,11], [12]
  ];
  const groups = order.map(pair => pair.map(position => position-1));
  const flatQuantOrder = [
    [9,10], [19,21], [28,31], [6,13], [3,25], [22,2], [7,20], [15,17],
    [29,27], [1,14], [18,24], [16,23], [26,11], [4,5], [8,12], [30]
  ];
  window.CQ_DEMO = {
    kind:'illustrative',
    source:'User-provided image, FP/CommitQuant and FlatQuant sentences, and word-level replay schedules.',
    image:'assets/flag-demo.jpg',
    alt:'An American flag on a pole above buildings beneath a cloudy sky',
    prompt:'Describe the image',
    methods:[
      {key:'FP',name:'Full precision (FP)',description:'Reference path',className:'reference'},
      {key:'FlatQuant',name:'Quantized baseline',description:'Same commitments initially',className:'baseline'},
      {key:'CommitQuant',name:'CommitQuant',description:'Same commitments as FP',className:'ours'}
    ],
    sharedSteps:1,
    branchStep:2,
    wordDifferenceStep:11,
    divergentMethod:'FlatQuant',
    wordComparison:'reference-vocabulary',
    totalSteps:Math.max(order.length,flatQuantOrder.length),
    words:{FP:words,FlatQuant:flatQuantWords,CommitQuant:words.slice()},
    groups:{FP:groups,FlatQuant:flatQuantOrder.map(pair=>pair.map(position=>position-1)),CommitQuant:groups.map(pair=>pair.slice())},
    note:'Green: same word, position and commit step as FP. Orange: a word found in FP, committed at a different step or position. Red: a word absent from FP. Punctuation is ignored; replay timing is illustrative.'
  };
})();
