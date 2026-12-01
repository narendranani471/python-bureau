/* Small, concrete stories that introduce the ML lessons before the code. */
window.ML_STORIES = (() => {
  const stories = {};
  const B=(id,label,items,tone='active')=>({id,label,items,tone});
  const F=(title,caption,...bins)=>({title,caption,bins});
  const Q=(question,options,answer,explanation)=>({question,options,answer,explanation});
  function S(slug,title,everyday,idea,bridge,words,objects,steps,quiz){
    const tokens=Object.fromEntries(Object.entries(objects).map(([id,[label,emoji]])=>[id,{id,label,emoji}]));
    stories['ml-lesson-'+slug]={title,everyday,idea,bridge,words:words.map(([term,meaning])=>({term,meaning})),frames:steps.map(step=>({title:step.title,caption:step.caption,visual:{kind:'story',label:step.title,bins:step.bins.map(b=>({...b,items:b.items.map(id=>({...tokens[id]}))}))}})),quiz};
  }
  S('centers',"Give everyone the same share",'Three friends have different numbers of apples. What would an equal share look like?',
    'Put all the apples together. Share them equally to find the mean. The mean is one way to describe a typical amount.',
    'The mean adds all values and divides by how many values there are. The median instead finds the middle sorted value. A very large value can pull the mean upward.',
    [['Mean','The amount each person gets if we share the total equally.'],['Median','The middle value after putting the values in order.']],
    {a:['Apple 1','🍎'],b:['Apple 2','🍎'],c:['Apple 3','🍎'],d:['Apple 4','🍎'],e:['Apple 5','🍎'],f:['Apple 6','🍎']},[
      F('See the three piles','Asha has one apple. Ben has two. Cara has three.',B('asha','Asha',['a']),B('ben','Ben',['b','c']),B('cara','Cara',['d','e','f'])),
      F('Put them together','We have six apples altogether.',B('asha','Asha',[],'muted'),B('basket','All apples',['a','b','c','d','e','f']),B('cara','Cara',[],'muted')),
      F('Share one each','Give one apple to each friend. Three apples are still waiting.',B('asha','Asha',['a']),B('ben','Ben',['b']),B('cara','Cara',['d']),B('basket','Waiting',['c','e','f'])),
      F('Share the rest','Now each friend has two apples. The mean of one, two, and three is two.',B('asha','Asha',['a','c'],'success'),B('ben','Ben',['b','e'],'success'),B('cara','Cara',['d','f'],'success'))],
    Q('Six apples are shared equally by three friends. How many does each friend get?',['One','Two','Three','Six'],1,'Two each: 2 + 2 + 2 makes all six apples.'));
  S('spread-association','Same middle, different spacing','Two families live along a road. Both families are centered at house three, but one family lives farther apart.',
    'A middle number does not tell the whole story. We also look at how far the values spread out. Values can share a middle but have very different spacing.',
    'Spread describes distances from a center. Standard deviation is one spread measure. Correlation asks whether two measurements move together; moving together does not show that one causes the other.',
    [['Spread','How close together or far apart the values are.'],['Correlation','A measure of how two sets of numbers move together.']],
    {a:['First family: 2','🏠'],b:['First family: 3','🏠'],c:['First family: 4','🏠'],d:['Second family: 1','🏡'],e:['Second family: 3','🏡'],f:['Second family: 5','🏡']},[
      F('Meet two families','The first family lives at two, three, and four. The second lives at one, three, and five.',B('close','First family',['a','b','c']),B('wide','Second family',['d','e','f'])),
      F('Find the shared middle','House three is in the middle of both groups.',B('close','First family',['a','c']),B('middle','Middle: 3',['b','e']),B('wide','Second family',['d','f'])),
      F('Look at the far houses','The second family reaches farther from the middle: all the way to one and five.',B('close','Near the middle',['a','c']),B('middle','Middle: 3',['b','e']),B('wide','Farther away',['d','f'])),
      F('Remember both facts','Both groups have the same mean. The second group has more spread.',B('close','Less spread',['a','b','c'],'success'),B('wide','More spread',['d','e','f'],'success'))],
    Q('Which group is more spread out?',['2, 3, 4','1, 3, 5','They are identical','We only need the middle'],1,'One and five are farther from the shared middle, three.'));
  S('eda-outliers','Look through the toy box','Most toys in a box are small. One toy is much bigger than the rest.',
    'Look at the things you have before making a rule. Something unusual is a reason to look closer. It is not automatically a mistake.',
    'Exploring data means counting, grouping, and looking for patterns. An outlier rule flags unusual values for checking. It cannot tell us by itself whether a value is wrong.',
    [['Data','The things or measurements we have written down.'],['Outlier','A value that looks unusually far from the others.']],
    {a:['Small bear','🧸'],b:['Small bear','🧸'],c:['Small bear','🧸'],d:['Large bear','🐻'],e:['Small bear','🧸']},[
      F('Open the box','There are five bears. Let us look at their sizes.',B('box','Toy box',['a','b','c','d','e']),B('check','Check closely',[],'muted')),
      F('Group the small bears','Four bears are small. Most of the box looks like this.',B('box','Small bears',['a','b','c','e']),B('check','Different size',['d'])),
      F('Check the big bear','This bear is much bigger. Perhaps it belongs here; we need more information.',B('box','Small bears',['a','b','c','e']),B('check','Look closely',['d'])),
      F('Keep the question open','We mark the big bear for checking. We do not throw it away just because it is different.',B('box','Known small bears',['a','b','c','e'],'success'),B('check','Needs a check',['d']))],
    Q('What should we do with an unusual value first?',['Always delete it','Pretend it is not there','Look closer and find out why','Change every other value'],2,'An unusual value might be a mistake, or it might be a real and useful observation.'));
  S('probability','Pick a marble without looking','A bag holds three red marbles and one blue marble. We mix them and pick one without looking.',
    'More red marbles means more chances to pick red. It does not promise that the next pick will be red. Chance describes what can happen, not what must happen.',
    'If each marble is equally likely to be picked, red has probability 3 out of 4. Learning extra information can change which marbles belong in the group we are counting.',
    [['Probability','A number describing how likely something is.'],['Condition','Extra information that changes the group we look at.']],
    {r1:['Red','🔴'],r2:['Red','🔴'],r3:['Red','🔴'],b1:['Blue','🔵']},[
      F('Look inside the bag','We can see three red marbles and one blue marble.',B('bag','Bag',['r1','r2','r3','b1']),B('pick','One pick',[],'muted')),
      F('Count the choices','Three of the four marbles are red. Blue still has one chance out of four.',B('red','Red choices',['r1','r2','r3']),B('blue','Blue choice',['b1'])),
      F('Try one possible pick','This time we picked blue. A less likely result can still happen.',B('bag','Still in the bag',['r1','r2','r3']),B('pick','Picked blue',['b1'])),
      F('Put it back and mix','Putting it back restores the same four choices. The next pick is still uncertain.',B('bag','Ready again',['r1','r2','r3','b1'],'success'),B('pick','Next pick?',[]))],
    Q('If red is more likely, must the next pick be red?',['Yes, always','No; blue can still be picked','Only blue is possible','There is no blue marble'],1,'Red has more chances, but a blue marble is still in the bag.'));
  S('vectors-distances','Find the nearest picnic spot','You are choosing a picnic spot on a map. Some places are close, and some are far away.',
    'To compare two things, decide what close means. A straight path and a street-by-street path can have different lengths. Use the same kind of ruler for every choice.',
    'Features are measurements that place an example on a map with many directions. Distance compares those measurements. Scaling matters: a measurement with large numbers can dominate the comparison.',
    [['Feature','One detail we measure about a thing.'],['Distance','How far apart two things are under a chosen rule.'],['Scale','The size of the units on our ruler.']],
    {you:['You','🧍'],a:['Park: 1 step','🌳'],b:['Pond: 4 steps','🦆'],c:['Hill: 7 steps','⛰️']},[
      F('Choose a starting point','You are here. The park, pond, and hill are possible picnic spots.',B('here','Starting point',['you']),B('places','Possible spots',['a','b','c'])),
      F('Use one ruler','For this story, we count steps along the path for every spot.',B('here','Starting point',['you']),B('near','1 step',['a']),B('far','4 or 7 steps',['b','c'])),
      F('Find the shortest walk','The park needs only one step. It is the closest under this rule.',B('here','Starting point',['you']),B('near','Closest',['a'],'success'),B('far','Farther',['b','c'],'muted')),
      F('Remember the chosen rule','If paths or units change, closeness can change too. Always say how you measured it.',B('here','Starting point',['you']),B('near','Chosen picnic spot',['a'],'success'),B('far','Other spots',['b','c'],'muted'))],
    Q('What makes a distance comparison useful?',['Use a different ruler for each spot','Ignore the units','Use one clear measuring rule','Always pick the biggest number'],2,'A shared rule makes the distances comparable.'));
  S('classification-scores','How sure is the weather helper?','A weather helper looks at clouds. It gives a rain score before we choose whether to carry an umbrella.',
    'A score and a choice are different things. We choose a cutoff, then turn the score into an action. Changing the cutoff can change the action.',
    'A classifier can output scores before choosing a label. A threshold is the cutoff. A score such as 0.7 should not be treated as an accurate rain chance until we check it against many outcomes.',
    [['Score','A number the helper uses to rate a possibility.'],['Threshold','The cutoff used to make a choice.']],
    {cloud:['Rain score: 7/10','☁️'],umbrella:['Carry umbrella','☂️'],sun:['Leave umbrella','☀️']},[
      F('Read the score','The helper gives today a rain score of seven out of ten.',B('score','Today',['cloud']),B('choice','Our choice',[],'muted')),
      F('Set a cutoff','Our rule is: carry an umbrella when the score is at least six.',B('score','Score 7; cutoff 6',['cloud']),B('choice','Carry it',['umbrella'])),
      F('Try a different cutoff','With a cutoff of eight, the same score would tell us to leave the umbrella.',B('score','Score 7; cutoff 8',['cloud']),B('choice','Leave it',['sun'])),
      F('Separate score from choice','The score stayed seven. Our rule changed the action.',B('score','Same score',['cloud'],'success'),B('choice','Choice depends on cutoff',['umbrella','sun']))],
    Q('What changed when the cutoff moved from six to eight?',['The clouds disappeared','The score became eight','Our action changed','Rain became impossible'],2,'The score stayed the same; a different cutoff produced a different choice.'));
  S('metrics-foundations','Check the robot’s sorting','A robot tries to put apples into a basket. We check both what it picked and what it missed.',
    'One score cannot tell every kind of mistake. Ask whether the picked things are right. Also ask whether any right things were left behind.',
    'Precision checks how many picked items were correct. Recall checks how many real apples were found. Other tasks need other measures, such as how far a guessed number is from the true number.',
    [['Precision','How many of the picked things were right.'],['Recall','How many of the right things were found.']],
    {a:['Apple A','🍎'],b:['Apple B','🍎'],c:['Apple C','🍎'],d:['Ball','⚽']},[
      F('See the real objects','There are three apples and one ball.',B('table','On the table',['a','b','c','d']),B('basket','Robot basket',[],'muted')),
      F('Watch the robot pick','The robot picks two apples and the ball. One apple is left behind.',B('table','Left behind',['c']),B('basket','Robot basket',['a','b','d'])),
      F('Check what it picked','Two of the three picked objects are apples. The ball is a wrong pick.',B('correct','Right picks',['a','b'],'success'),B('wrong','Wrong pick',['d']),B('table','Missed apple',['c'])),
      F('Check what it missed','The robot found two of the three real apples. We need both checks to understand its work.',B('correct','Found apples',['a','b'],'success'),B('wrong','Wrong pick',['d']),B('table','Still missed',['c']))],
    Q('Which question checks recall?',['How many real apples did we find?','How heavy is the basket?','What color is the robot?','How many baskets exist?'],0,'Recall asks whether we found the real apples, including those we missed.'));
  S('data-quality','A blank sticker is not zero','We write each child’s favorite fruit on a sticker. One sticker is blank because we have not asked that child yet.',
    'A missing answer means we do not know. It does not mean zero, no fruit, or an empty choice. Keep track of what was missing when you fill a gap.',
    'Missing values need a clear rule. An imputed value is a stand-in, not a newly observed fact. Unordered categories such as fruits should not be treated as a size ranking.',
    [['Missing value','An answer we do not have.'],['Imputation','Putting a chosen stand-in into a missing spot.'],['Category','A kind of thing, such as apple or banana.']],
    {a:['Asha: apple','🍎'],b:['Ben: banana','🍌'],c:['Cara: not asked','❔'],mark:['Was missing','🏷️']},[
      F('Read the stickers','Asha chose apple. Ben chose banana. Cara has no answer yet.',B('known','Known choices',['a','b']),B('blank','Missing answer',['c'])),
      F('Do not invent a fact','The blank sticker does not tell us that Cara likes no fruit.',B('known','Known choices',['a','b']),B('blank','Still unknown',['c'])),
      F('Mark the gap','If a later task needs a stand-in, keep a note that the original answer was missing.',B('known','Known choices',['a','b']),B('blank','Keep the missing note',['c','mark'])),
      F('Keep meaning clear','Known answers and missing answers mean different things. Our notes keep that difference visible.',B('known','Observed answers',['a','b'],'success'),B('blank','Not an observed answer',['c','mark']))],
    Q('What does Cara’s blank sticker mean?',['She chose zero apples','She dislikes all fruit','We do not know her answer','She chose banana'],2,'A blank tells us the answer is missing, not what the answer should be.'));
  S('text-foundations','Make piles of word cards','A short note says “cat cat dog.” We put matching word cards in the same pile.',
    'We can describe a note by counting its words. Each word gets its own pile. Counting the piles loses the order of the words.',
    'Bag-of-words features count each word in a fixed vocabulary. The same column must mean the same word for every note. Word counts cannot capture every meaning because order is missing.',
    [['Token','One word or piece of text after we split it.'],['Vocabulary','The shared list of words we count.']],
    {c1:['cat','🐱'],c2:['cat','🐱'],d1:['dog','🐶']},[
      F('Read the note','The note has three word cards: cat, cat, dog.',B('note','The note',['c1','c2','d1']),B('cat','Cat pile',[]),B('dog','Dog pile',[])),
      F('Find the cat cards','Move both cat cards to the cat pile.',B('note','Still waiting',['d1']),B('cat','Cat: 2',['c1','c2']),B('dog','Dog: 0',[])),
      F('Find the dog card','Move the dog card to its pile.',B('note','All sorted',[],'muted'),B('cat','Cat: 2',['c1','c2']),B('dog','Dog: 1',['d1'])),
      F('Use the counts','Our note becomes two cats and one dog. These counts do not remember which word came first.',B('cat','Count 2',['c1','c2'],'success'),B('dog','Count 1',['d1'],'success'))],
    Q('What does a bag of words forget?',['How often each word appears','The order of the words','Which words are counted','All the words'],1,'It keeps counts but loses the original order.'));
  S('time-foundations','Guess tomorrow without peeking','You record the weather each day. Tomorrow’s page is still covered.',
    'To guess tomorrow, use what you know today. Do not peek at tomorrow’s answer. A past value can be a useful clue.',
    'A lag is a value from an earlier time. Forecasting features must use only information available before the prediction. A window that includes future values can secretly reveal the answer.',
    [['Lag','A value from an earlier time.'],['Forecast','A guess about a future value.']],
    {m:['Monday: sunny','☀️'],t:['Tuesday: rainy','🌧️'],w:['Wednesday: sunny','🌤️'],f:['Thursday: covered','📕']},[
      F('Look at the calendar','We have three observed days. Thursday has not happened yet.',B('past','Known days',['m','t','w']),B('future','Future day',['f'])),
      F('Choose a past clue','Wednesday is the most recent day we can use.',B('past','Older days',['m','t']),B('clue','Latest known day',['w']),B('future','Keep covered',['f'],'muted')),
      F('Make a simple guess','One simple rule is to guess that tomorrow looks like today.',B('past','Older days',['m','t']),B('clue','Use Wednesday',['w'],'success'),B('future','Still not observed',['f'])),
      F('Wait before checking','We can check the guess after Thursday happens. Until then, its answer stays hidden.',B('past','Known history',['m','t','w'],'success'),B('future','Check later',['f']))],
    Q('Which clue may we use to guess Thursday’s weather on Wednesday?',['Thursday’s final weather','Friday’s weather','Wednesday’s observed weather','Next month’s weather'],2,'Wednesday is already known. Thursday and later days are still in the future.'));
  S('splits-reproducibility','Save some puzzle cards for later','You teach a helper with picture cards. You save a few cards it has not seen for a fair check.',
    'Practicing with a card and being tested on that same card are different. Keep some cards hidden while teaching. Then see how the helper does on those new cards.',
    'Training data teaches the model; held-out data checks it. Related examples may need to stay together, and future examples must stay later. A repeatable shuffle does not guarantee a good test.',
    [['Training set','The examples used for learning.'],['Test set','Examples saved for a later check.'],['Random seed','A setting that lets us repeat a random shuffle.']],
    {a:['Card A','🐱'],b:['Card B','🐶'],c:['Card C','🐰'],d:['Card D','🦊'],e:['Card E','🐼'],f:['Card F','🐸']},[
      F('Collect six cards','We want to teach a helper and then check what it learned.',B('all','All cards',['a','b','c','d','e','f']),B('test','Saved for later',[])),
      F('Make two piles','Four cards are for learning. Two cards are saved for the final check.',B('learn','Learning cards',['a','b','c','d']),B('test','Keep hidden',['e','f'])),
      F('Practice with one pile','The helper can learn from these four cards. It must not peek at the saved pile.',B('learn','Teach with these',['a','b','c','d'],'success'),B('test','Do not peek',['e','f'],'muted')),
      F('Check with new cards','Now the saved cards can check whether the helper learned something useful beyond memorizing practice cards.',B('learn','Already practiced',['a','b','c','d'],'muted'),B('test','Final check',['e','f'],'success'))],
    Q('Which cards make the fairer final check?',['Only cards already memorized','Cards saved from the teaching step','The easiest practice card repeatedly','Cards with answers written beside them'],1,'Saved cards help us check performance on examples not used for teaching.'));
  S('feature-construction','Make a useful new clue','You know a mat is two squares wide and three squares long. You want to know how much floor it covers.',
    'Sometimes two simple clues make a useful new clue. Width and length together tell us about area. A new clue should help with the question we want to answer.',
    'A constructed feature combines existing measurements, such as width times length. It gives the model a possible relationship to use. New features must be checked; more clues are not always better.',
    [['Feature','A clue written as a measurement.'],['Interaction','A clue made by using two measurements together.']],
    {w:['Width: 2','↔️'],h:['Length: 3','↕️'],a:['Square 1','🟩'],b:['Square 2','🟩'],c:['Square 3','🟩'],d:['Square 4','🟩'],e:['Square 5','🟩'],f:['Square 6','🟩']},[
      F('Read two clues','The mat is two squares wide and three squares long.',B('clues','Measurements',['w','h']),B('mat','Floor squares',[])),
      F('Build the first row','A row needs two squares.',B('clues','Measurements',['w','h']),B('mat','First row',['a','b'])),
      F('Build three rows','Three rows of two squares cover six squares.',B('clues','Measurements',['w','h']),B('mat','Three rows',['a','b','c','d','e','f'])),
      F('Keep the new clue','Area is six squares. Width times length made a new clue about the mat.',B('clues','Original clues',['w','h']),B('mat','Area: 6',['a','b','c','d','e','f'],'success'))],
    Q('Which new clue tells us how much floor the mat covers?',['Its area','Its name','The day of the week','The number of letters in mat'],0,'Area combines width and length to describe the covered space.'));
  S('linear-regression','Adjust the lemonade guess','You guess how many cups of lemonade a party needs. Bigger parties usually need more cups.',
    'Make a guess, compare it with what happened, then adjust the rule. Small careful changes can help the rule fit the examples better. Check new parties too.',
    'Linear regression uses a straight-line rule for numbers. The difference between a guess and the real value is an error. Gradient descent adjusts the rule using how changes affect total error.',
    [['Prediction','The number the rule guesses.'],['Error','The difference between the guess and what happened.'],['Gradient','A guide to which small change raises or lowers the loss.']],
    {g1:['Guess: 2 cups','🥤'],g2:['Guess: 3 cups','🥤'],g3:['Guess: 4 cups','🥤'],real:['Used: 4 cups','🍋'],rule:['Our rule','📏']},[
      F('Make a first guess','For this party, our rule guesses two cups. The party actually used four.',B('rule','Guessing rule',['rule']),B('guess','First guess',['g1']),B('real','What happened',['real'])),
      F('Notice the gap','Two cups were too few. We try a small change that makes this guess larger.',B('rule','Adjust a little',['rule']),B('guess','Still too low',['g1']),B('real','Target',['real'])),
      F('Try a better guess','Now the rule guesses three cups. This example is closer, but there is still a gap.',B('rule','Changed rule',['rule']),B('guess','Closer',['g2']),B('real','Target',['real'])),
      F('Check the improved rule','Four cups matches this party. We must also check other parties before trusting the rule.',B('rule','Check more examples',['rule']),B('guess','Matches this example',['g3'],'success'),B('real','Observed cups',['real'],'success'))],
    Q('After matching one party perfectly, what should we do?',['Assume every future guess is perfect','Check other parties too','Stop collecting examples forever','Erase the real answer'],1,'A rule can match one example but still make mistakes on others.'));
  S('logistic-linear-classifiers','Move a sorting line','A helper sorts small and large toy balls. A line on a size ruler tells it which basket to use.',
    'A rule can draw a dividing line between choices. If labeled examples show mistakes, learning can move the line. One simple line will not solve every sorting task.',
    'A linear classifier separates examples using a score built from their features. Logistic regression turns the score into a probability estimate. A perceptron uses a different correction rule and does not supply calibrated probabilities.',
    [['Classifier','A rule that chooses a category.'],['Boundary','The dividing line between the choices.']],
    {a:['Small: size 2','🔵'],b:['Small: size 3','🔵'],c:['Large: size 6','🔴'],line:['Cutoff','📏']},[
      F('Look at labeled balls','Two balls are labeled small. One is labeled large.',B('examples','Known labels',['a','b','c']),B('rule','Sorting line',['line'])),
      F('Try the first line','A cutoff at size three sends the size-three ball to large. That disagrees with its label.',B('small','Below 3',['a']),B('large','At least 3',['b','c']),B('rule','Cutoff 3',['line'])),
      F('Move the line','A cutoff at size four sends both small balls to the small basket.',B('small','Below 4',['a','b']),B('large','At least 4',['c']),B('rule','Cutoff 4',['line'])),
      F('Check fresh examples','This line fits our three balls. New examples will show whether it is useful.',B('small','Small choices',['a','b'],'success'),B('large','Large choice',['c'],'success'),B('rule','Check on new balls',['line']))],
    Q('What did the learning step change in this story?',['The true labels on the balls','The sorting cutoff','The number of balls','The meaning of small forever'],1,'We changed the rule rather than changing the known answers.'));
  S('neighbors','Ask the nearby pets','A new pet arrives on a map of known pets. We look at the three closest pets for a clue.',
    'Nearby examples can help us make a guess. If two nearby pets are cats and one is a dog, a simple vote guesses cat. Nearby does not always mean the guess is right.',
    'Nearest-neighbor classification votes among nearby training examples. Distance depends on the chosen features and their scale. The number of neighbors changes the vote, so choose it using validation data.',
    [['Neighbor','An example that is close under our measuring rule.'],['Vote','One choice contributed by a nearby example.']],
    {q:['New pet','❔'],c1:['Nearby cat','🐱'],c2:['Nearby cat','🐱'],d1:['Nearby dog','🐶'],d2:['Far dog','🐕']},[
      F('Meet the new pet','The new pet has no label yet. Known pets are our examples.',B('query','New pet',['q']),B('known','Known pets',['c1','c2','d1','d2'])),
      F('Find three close pets','We use the three nearest examples. The far dog stays out of this vote.',B('query','New pet',['q']),B('near','Three nearest',['c1','c2','d1']),B('far','Farther away',['d2'],'muted')),
      F('Count the votes','There are two cat votes and one dog vote.',B('query','New pet',['q']),B('cats','Cat votes',['c1','c2']),B('dogs','Dog vote',['d1']),B('far','Not voting',['d2'],'muted')),
      F('Make the local guess','The simple vote guesses cat. We still need the real label to know whether it is right.',B('query','Guess: cat',['q'],'success'),B('cats','Winning votes',['c1','c2'],'success'),B('dogs','Other vote',['d1']))],
    Q('What does this three-neighbor vote guess?',['Dog, because one dog voted','Cat, because two cats voted','Both labels are guaranteed','The far dog decides'],1,'Two cat votes outnumber one dog vote; it is a guess, not a guarantee.'));
  S('naive-bayes','Use two clues about a snack','A snack is hidden in a bag. You learn that it is yellow and long.',
    'Start with the snacks that could be there. Then ask which snacks often have each clue. The clues may make banana a better guess, but guesses still depend on our examples.',
    'Naive Bayes combines how common a class is with how well its features fit. It uses a simplifying assumption: feature clues are independent within a class. Real clues may be related, so this assumption needs checking.',
    [['Prior','Our starting belief before the new clues.'],['Likelihood','How well a possible answer fits the observed clues.']],
    {banana:['Banana','🍌'],apple:['Apple','🍎'],lemon:['Lemon','🍋'],yellow:['Yellow clue','🟨'],long:['Long clue','📏']},[
      F('List possible snacks','The hidden snack could be banana, apple, or lemon.',B('choices','Possible snacks',['banana','apple','lemon']),B('clues','Clues',[])),
      F('Use the yellow clue','Yellow fits banana and lemon more naturally than this red apple.',B('choices','Fits yellow',['banana','lemon']),B('less','Fits less well',['apple'],'muted'),B('clues','First clue',['yellow'])),
      F('Use the long clue','Long fits banana better than lemon in our simple snack examples.',B('choices','Fits both clues',['banana']),B('less','Other choices',['apple','lemon'],'muted'),B('clues','Two clues',['yellow','long'])),
      F('Make a careful guess','Banana is our best guess in this story. The method uses learned counts, not certainty.',B('choices','Guess: banana',['banana'],'success'),B('less','Still possible',['apple','lemon'],'muted'),B('clues','Evidence',['yellow','long']))],
    Q('Do two helpful clues prove the answer must be banana?',['Yes, guesses cannot be wrong','No; the guess depends on the examples and assumptions','Only the color matters','Only the first clue counts'],1,'Clues can strengthen a guess without making it certain.'));
  S('decision-trees','Ask a yes-or-no question','A box holds toy cars and teddy bears. One question can separate them: does the toy have wheels?',
    'Ask a useful question, then send each item down the matching path. Another question can split a pile again. A chain of these questions makes a decision tree.',
    'Decision trees choose feature questions that separate examples usefully. Larger and smaller child groups both matter when scoring a split. Too many tiny branches can memorize the training examples.',
    [['Split','A question that divides a group.'],['Leaf','The end of a path, where the tree gives its answer.']],
    {a:['Red car','🚗'],b:['Blue car','🚙'],c:['Bear A','🧸'],d:['Bear B','🧸']},[
      F('Look at the mixed box','The box has two cars and two bears.',B('box','Mixed toys',['a','b','c','d']),B('yes','Has wheels',[]),B('no','No wheels',[])),
      F('Ask about wheels','The red car has wheels, so it follows the yes path.',B('box','Waiting',['b','c','d']),B('yes','Yes',['a']),B('no','No',[])),
      F('Sort the other toys','The blue car follows yes. Both bears follow no.',B('box','All checked',[],'muted'),B('yes','Has wheels',['a','b']),B('no','No wheels',['c','d'])),
      F('Read the end groups','This question made two useful groups. Real examples may need more questions.',B('yes','Car group',['a','b'],'success'),B('no','Bear group',['c','d'],'success'))],
    Q('What does a split do?',['It asks a question and divides the examples','It destroys the examples','It always gives perfect future answers','It removes all labels'],0,'A split sends each example to a group according to a question.'));
  S('clustering-basics','Find groups of picnic blankets','Blankets lie in two little bunches on the grass. No one has named the groups yet.',
    'We can group nearby things even when nobody gives us group names. Pick a meeting spot for each group. Then improve the spots using the things gathered around them.',
    'K-means alternates between assigning examples to a nearby center and moving each center to its group mean. It finds a chosen number of compact groups. These groups are not automatically true categories.',
    [['Cluster','A group of examples that are similar under our rule.'],['Center','A representative middle point for a group.']],
    {a:['Blanket at 1','🟦'],b:['Blanket at 2','🟦'],c:['Blanket at 8','🟧'],d:['Blanket at 9','🟧'],p:['Meeting spot A','📍'],q:['Meeting spot B','📍']},[
      F('See nearby bunches','Four blankets lie at positions one, two, eight, and nine.',B('blankets','Blankets',['a','b','c','d']),B('centers','Two starting spots',['p','q'])),
      F('Go to a nearby spot','The first two blankets join spot A. The last two join spot B.',B('left','Group A',['p','a','b']),B('right','Group B',['q','c','d'])),
      F('Move to each middle','Spot A moves between one and two. Spot B moves between eight and nine.',B('left','Middle: 1.5',['p','a','b']),B('right','Middle: 8.5',['q','c','d'])),
      F('Check the groups again','The blankets still choose the same nearby spots. These two groups are now stable in this example.',B('left','Group A',['p','a','b'],'success'),B('right','Group B',['q','c','d'],'success'))],
    Q('Did we need someone to provide the two group names first?',['Yes, always','No; we grouped by nearby positions','Yes, and every name must be correct','We did not use positions'],1,'Clustering looks for groups without needing known class labels.'));
  S('text-weighting','Notice the helpful word','Two book notes both say “the.” Only one says “rocket.” Which word helps you find the space book?',
    'A word found everywhere may not help us tell books apart. A more specific word can be a better clue. Rare does not always mean useful, though.',
    'TF-IDF combines how often a word occurs in a document with how widely it occurs across documents. The shared word list and weights must be learned from training text, not the later test text.',
    [['Term frequency','How often a word appears in one text.'],['Document frequency','How many texts contain a word.']],
    {t1:['the','📄'],r:['rocket','🚀'],t2:['the','📄'],g:['garden','🌻'],query:['Find space','🔎']},[
      F('Read two book notes','One note says “the rocket.” Another says “the garden.”',B('space','Space book',['t1','r']),B('garden','Garden book',['t2','g']),B('query','Our question',['query'])),
      F('Find the shared word','Both notes contain “the,” so it does not separate these two books.',B('shared','Shared: the',['t1','t2']),B('specific','Different words',['r','g']),B('query','Find space',['query'])),
      F('Notice the space clue','Rocket is more helpful for this space search than the shared word.',B('shared','Less useful here',['t1','t2'],'muted'),B('match','Helpful clue',['r']),B('other','Other topic',['g']),B('query','Find space',['query'])),
      F('Choose using useful clues','The rocket clue points us toward the space book. Word weights help us make such comparisons.',B('match','Space match',['r','query'],'success'),B('shared','Common word',['t1','t2'],'muted'),B('other','Other topic',['g']))],
    Q('Which word best separates these two books for a space search?',['the','rocket','Both are always equally useful','No word can help'],1,'Rocket is specific to the space note in this small collection.'));
  S('ranking-recommendation','Put the best books first','A friend wants dinosaur books. You have two dinosaur books and one cookbook to suggest.',
    'A useful list should put good matches near the top. Finding a good match matters, and its position matters too. We judge a list using the question the reader asked.',
    'Ranking metrics judge ordered results. Precision at k checks a short top list, while other metrics give more credit to relevant items appearing early. Relevance must be defined before scoring.',
    [['Ranking','An ordered list of choices.'],['Relevant','Useful for the question we are trying to answer.']],
    {d1:['Dinosaur book A','🦕'],d2:['Dinosaur book B','🦖'],c:['Cookbook','🍳']},[
      F('Hear the request','The reader wants dinosaur books. Two books match that request.',B('books','Available books',['d1','d2','c']),B('top','First suggestion',[])),
      F('Try a weak order','Putting the cookbook first makes the reader wait for the books they wanted.',B('top','First',['c']),B('later','Later',['d1','d2'])),
      F('Move a match forward','Now a dinosaur book is the first suggestion.',B('top','First',['d1']),B('later','Later',['d2','c'])),
      F('Keep useful books early','Both dinosaur books come before the cookbook. This order better serves this request.',B('top','Best early matches',['d1','d2'],'success'),B('later','Less relevant here',['c'],'muted'))],
    Q('Why does the order of suggestions matter?',['Readers may only inspect the first few','The last item is always best','Every book has the same topic','Order changes the printed words'],0,'A useful result near the top is easier to find when only a few results are inspected.'));
  S('fitted-preprocessing','Make the ruler before the test','You make a ruler using your practice blocks. Later, new blocks must use that same ruler.',
    'Learn the measuring rule from the practice pile. Keep that rule when checking new things. Do not rebuild the ruler using the answers you want to test.',
    'Fitted preprocessing learns values such as a mean, scale, or cutoff from training data. The saved transformation is applied to validation and test data. Using held-out data to fit it can leak information.',
    [['Fit','Learn a rule or setting from examples.'],['Transform','Apply an already chosen rule to an example.'],['Leakage','Letting test information sneak into learning.']],
    {a:['Practice block: 2','🟦'],b:['Practice block: 4','🟦'],c:['New block: 8','🟧'],r:['Saved ruler','📏']},[
      F('Keep the piles apart','Two blocks are for practice. The orange block is saved for checking.',B('train','Practice',['a','b']),B('test','Check later',['c']),B('tool','Ruler',[])),
      F('Make the measuring rule','We use only the practice blocks to make our ruler.',B('train','Used to learn',['a','b']),B('test','Still untouched',['c'],'muted'),B('tool','Learned ruler',['r'])),
      F('Keep the ruler fixed','The orange block may be bigger. We still measure it with the saved ruler.',B('train','Practice blocks',['a','b'],'muted'),B('test','Measure the new block',['c','r'])),
      F('Use one honest rule','The check uses a rule learned before the new block was examined.',B('train','Learning pile',['a','b'],'success'),B('test','Same ruler for checking',['c','r'],'success'))],
    Q('Which pile should teach us the measuring rule?',['The practice pile','The hidden test answers','Both piles after scoring','Only the largest test block'],0,'Learning the rule from training examples keeps held-out examples for an honest check.'));
  S('temporal-geospatial','The clock goes around','A clock shows twelve at the top and one beside it. Twelve and one are neighbors, even though the written numbers look far apart.',
    'Some things go around and come back to the start. A straight number line can hide who is next to whom. Choose a map that matches the shape of the problem.',
    'Sine and cosine can place repeating times around a circle. They keep the end of one cycle close to the start of the next. Earth distances also need a suitable geographic rule rather than treating all coordinates as flat.',
    [['Cycle','A pattern that repeats and comes back around.'],['Encoding','A way to write a clue as numbers.']],
    {eleven:['11 o’clock','🕚'],twelve:['12 o’clock','🕛'],one:['1 o’clock','🕐'],six:['6 o’clock','🕕']},[
      F('Look at clock numbers','We have eleven, twelve, one, and six.',B('numbers','Written numbers',['eleven','twelve','one','six']),B('clock','Around the clock',[])),
      F('Wrap past twelve','After twelve comes one. These two times sit next to each other.',B('near','Neighbors',['eleven','twelve','one']),B('far','Across the clock',['six'])),
      F('Compare the other side','Six is across the clock from twelve, not beside it.',B('near','Near the top',['eleven','twelve','one']),B('far','Farther around',['six'])),
      F('Keep the circle idea','A circle-shaped description keeps these neighboring times close.',B('near','Nearby times',['eleven','twelve','one'],'success'),B('far','Opposite side',['six']))],
    Q('Why can a circle help describe clock time?',['Time stops at twelve','Twelve and one are neighbors on the clock','Every hour is identical','Six must come after twelve'],1,'The circle joins the end of a cycle back to its beginning.'));
  S('validation-selection','Choose a helper fairly','Three helpers practice solving puzzles. We use a separate puzzle pile to choose among them.',
    'Practice helps each helper learn. A separate checking pile helps us choose a helper. Keep a final pile hidden until the choice is finished.',
    'Validation data helps choose models and settings. The final test set evaluates the chosen procedure afterward. Trying many choices on the final test set turns it into part of the selection process.',
    [['Validation','A check used while choosing a model or setting.'],['Final test','A later check kept separate from those choices.']],
    {a:['Helper A','🤖'],b:['Helper B','🤖'],c:['Helper C','🤖'],p:['Practice puzzles','🧩'],v:['Choosing puzzles','📗'],t:['Final puzzles','📕']},[
      F('Practice first','All three helpers practice. The choosing and final piles stay separate.',B('practice','Learning',['a','b','c','p']),B('choose','For choosing',['v']),B('final','Keep hidden',['t'])),
      F('Compare on another pile','The choosing puzzles help us compare the helpers after they practice.',B('practice','Already used',['p'],'muted'),B('choose','Compare here',['a','b','c','v']),B('final','Still hidden',['t'],'muted')),
      F('Choose one helper','Suppose helper B does best on the choosing puzzles. We select B.',B('others','Other choices',['a','c'],'muted'),B('chosen','Selected helper',['b','v'],'success'),B('final','Untouched final pile',['t'])),
      F('Check only after choosing','Now the final puzzles can check the selected helper without helping us choose it.',B('others','Other choices',['a','c'],'muted'),B('chosen','Choosing is finished',['v'],'muted'),B('final','Final check',['b','t'],'success'))],
    Q('When should the final puzzle pile be used?',['While repeatedly choosing the winner','Before any practice','After the choices are finished','To write every practice answer'],2,'Keeping it separate gives a clearer check of the final choice.'));
  S('operating-points','Choose how many berries to pick','A helper scores berries for ripeness. A strict rule picks fewer berries; a loose rule picks more.',
    'A cutoff controls how easily we say yes. A looser cutoff may find more good berries, but may also pick unripe ones. Choose based on which mistakes matter.',
    'Moving a decision threshold changes true and false positive counts. Precision and recall describe different parts of that tradeoff. Calibrated probabilities need a separate check; changing a cutoff does not calibrate them.',
    [['Threshold','The score needed to say yes.'],['False positive','Saying yes when the true answer is no.'],['Tradeoff','Gaining one kind of benefit while risking another kind of mistake.']],
    {a:['Ripe: score 9','🍓'],b:['Ripe: score 6','🍓'],c:['Unripe: score 5','🟢'],d:['Unripe: score 2','🟢']},[
      F('Look at four berries','The scores are helpful clues, but the ripe and unripe berries can overlap.',B('waiting','All berries',['a','b','c','d']),B('picked','Picked',[])),
      F('Try a strict cutoff','A cutoff of eight picks only the score-nine berry. It misses another ripe berry.',B('waiting','Not picked',['b','c','d']),B('picked','Score at least 8',['a'])),
      F('Try a looser cutoff','A cutoff of five picks both ripe berries and one unripe berry.',B('waiting','Not picked',['d']),B('picked','Score at least 5',['a','b','c'])),
      F('Compare the mistakes','The loose rule missed fewer ripe berries but made an extra wrong pick.',B('good','Ripe berries found',['a','b'],'success'),B('wrong','Unripe berry picked',['c']),B('waiting','Left behind',['d']))],
    Q('What can happen when we lower the cutoff?',['We may find more true matches and more wrong matches','Every mistake disappears','Scores become perfect probabilities','The real labels change'],0,'A lower cutoff allows more positive decisions, which can include both correct and incorrect ones.'));
  S('optimization','Take careful steps downhill','A ball is trying to reach the low part of a bowl. Huge jumps can carry it past the low spot.',
    'Try a small step in a direction that lowers the mistake score. Check what happened. Repeat with care instead of jumping blindly.',
    'Optimization changes model settings to reduce a loss. Step size controls how far an update moves. Real loss surfaces can have many shapes; a downhill step does not guarantee the best possible final answer.',
    [['Loss','A number measuring how badly the current rule fits.'],['Learning rate','How large an update step is.'],['Optimization','Searching for settings that improve the chosen score.']],
    {ball:['Our current guess','⚽'],low:['Low spot','⭐'],small:['Small step','👣'],jump:['Too large a jump','🦘']},[
      F('Start on one side','The ball is left of the low spot.',B('left','Starting side',['ball']),B('bottom','Low spot',['low']),B('right','Other side',[])),
      F('Try too large a jump','A huge jump carries the ball past the low spot to the other side.',B('left','Start',[]),B('bottom','Missed low spot',['low']),B('right','Went too far',['ball','jump'])),
      F('Use a smaller step','A smaller step brings the ball back toward the low spot.',B('left','One side',[]),B('bottom','Closer',['ball','low','small']),B('right','Big jump set aside',['jump'],'muted')),
      F('Check after each step','We check whether the mistake score went down. Careful steps can help, but the shape matters.',B('bottom','Check the result',['ball','low','small'],'success'),B('right','Not our step size',['jump'],'muted'))],
    Q('Why can a huge step be a problem?',['It can jump past a better place','It always finds the best answer','It makes checking unnecessary','It removes all uncertainty'],0,'An overly large update can overshoot or even make the loss larger.'));
  S('robust-regression','One giant toy pulls the ruler','You choose a typical shelf height for several toys. One toy is much taller than all the others.',
    'A very large error can pull a fitting rule strongly. A gentler rule limits how much that big error pulls. We still keep the large toy in view.',
    'Robust losses reduce the influence of very large residuals. Huber loss is curved near zero and grows more gently farther away. Weighting selected examples is a different choice from limiting extreme error influence.',
    [['Residual','The real value minus the predicted value.'],['Robust loss','An error rule that can reduce the pull of extreme errors.']],
    {a:['Toy height: 2','🧸'],b:['Toy height: 3','🧸'],c:['Toy height: 3','🧸'],d:['Toy height: 20','🦒'],r:['Fitting rule','📏']},[
      F('Look at the toy heights','Three toys are short. One giraffe is much taller.',B('small','Most toys',['a','b','c']),B('large','Very tall toy',['d']),B('rule','Our rule',['r'])),
      F('Notice the strong pull','Squaring errors can let the tall toy pull the rule strongly toward it.',B('small','Short toys',['a','b','c']),B('large','Strong pull',['d','r'])),
      F('Try a gentler error rule','We can limit how strongly a very large error pulls, while still counting it.',B('small','Most toys',['a','b','c']),B('large','Still counted',['d']),B('rule','Gentler pull',['r'])),
      F('Check what matters','We compare the choices on new examples. No error rule is best for every purpose.',B('small','Check typical toys',['a','b','c'],'success'),B('large','Check unusual toys too',['d']),B('rule','Chosen error rule',['r']))],
    Q('Does a robust error rule necessarily throw away the tall toy?',['Yes, always','No; it can reduce the pull while keeping the example','It changes the real height','It guarantees no future errors'],1,'For example, Huber loss still counts a large error but changes how strongly it grows.'));
  S('ensembles','Let several helpers vote','Three helpers look at the same picture. Two say cat and one says dog.',
    'We can combine several guesses into one. A vote may help when the helpers make different mistakes. If they all share the same mistake, voting may not help.',
    'An ensemble combines models. Bagging trains on different samples, while boosting trains later helpers to address a loss-related signal. Combined predictions still need a fair held-out evaluation.',
    [['Ensemble','A team of models used together.'],['Bagging','Training on different sampled piles and combining the guesses.'],['Boosting','Adding helpers in steps to improve a chosen error score.']],
    {a:['Helper A: cat','🐱'],b:['Helper B: dog','🐶'],c:['Helper C: cat','🐱'],q:['Picture to identify','🖼️']},[
      F('Ask the helpers','Three helpers examine the same picture.',B('picture','The picture',['q']),B('helpers','Their guesses',['a','b','c'])),
      F('Group the votes','Two votes say cat. One vote says dog.',B('picture','The picture',['q']),B('cat','Cat votes',['a','c']),B('dog','Dog vote',['b'])),
      F('Choose the majority','The team’s simple vote chooses cat.',B('picture','Team guess: cat',['q'],'success'),B('cat','Two votes',['a','c'],'success'),B('dog','One vote',['b'],'muted')),
      F('Still check the truth','A team can still be wrong. We compare its answer with the real label on new pictures.',B('picture','Needs a real answer',['q']),B('helpers','Team of guesses',['a','b','c']))],
    Q('Can a team of models still make mistakes?',['No, a team is always right','Yes, especially if their mistakes are similar','Only a single model can be wrong','Voting changes the true label'],1,'Combining guesses does not make them certain or remove the need for evaluation.'));
  S('kernels','How close is a playground friend?','You are at a playground. Nearby friends get a stronger “close to me” score than faraway friends.',
    'We can compare things by how similar they are. One rule gives nearby things a strong score and distant things a weak score. Changing the rule changes who counts as similar.',
    'A kernel computes a structured similarity between examples. An RBF kernel gives high similarity to nearby points, with gamma controlling how quickly similarity fades. A similarity score is not automatically a class probability.',
    [['Kernel','A rule for comparing examples through a useful similarity.'],['Gamma','A setting controlling how quickly an RBF similarity fades with distance.']],
    {you:['You','🧍'],a:['Friend: 1 step','🧒'],b:['Friend: 3 steps','🧒'],c:['Friend: 8 steps','🧒']},[
      F('Look around the playground','Friends are one, three, and eight steps away.',B('you','Starting point',['you']),B('friends','Other friends',['a','b','c'])),
      F('Use a gentle closeness rule','The nearby friend scores strongly. The middle friend still gets some closeness.',B('you','You',['you']),B('strong','Close',['a']),B('some','Somewhat close',['b']),B('weak','Far away',['c'])),
      F('Make the rule more local','With a faster-fading rule, the middle friend now has much weaker similarity.',B('you','You',['you']),B('strong','Very close',['a']),B('weak','Weaker match',['b','c'])),
      F('Keep the score’s meaning','The scores describe closeness under our rule. They do not say how likely someone is to be a cat or dog.',B('strong','Strong local match',['you','a'],'success'),B('weak','Less similar here',['b','c'],'muted'))],
    Q('Is a similarity score automatically the chance of belonging to a class?',['Yes, every score is a probability','No; it describes a chosen kind of similarity','Only if it is large','Only if there are two friends'],1,'A kernel similarity and a class probability have different meanings.'));
  S('dimensionality','Keep a shadow, lose some detail','A toy casts a shadow on a sheet of paper. The flat shadow keeps some shape but loses depth.',
    'A smaller description can keep useful information. It can also lose details. Ask what you kept and what you can no longer recover.',
    'Dimensionality reduction uses fewer numbers to describe examples. PCA projects onto directions with high variation. Keeping much variation does not guarantee keeping the details needed for a prediction.',
    [['Dimension','One direction or measurement in a description.'],['Projection','A view that keeps some directions and leaves others out.']],
    {toy:['Solid toy','🧸'],shadow:['Flat shadow','⬛'],depth:['Depth detail','↔️'],sheet:['Small description','📄']},[
      F('Look at the whole toy','The toy has height, width, and depth.',B('full','Whole toy',['toy','depth']),B('small','Smaller view',[])),
      F('Make a flat shadow','The shadow gives a flat view of the toy.',B('full','Original toy',['toy','depth']),B('small','Flat view',['shadow','sheet'])),
      F('Notice what is missing','The flat view does not tell us all the depth details.',B('full','Details still here',['toy','depth']),B('small','No full depth information',['shadow','sheet'])),
      F('Choose what to keep','A smaller view may be useful. We must check whether the lost details matter for our task.',B('full','Original reference',['toy','depth']),B('small','Useful but incomplete',['shadow','sheet'],'success'))],
    Q('Does a smaller description always preserve every detail?',['Yes, always','No; some information can be lost','It makes all details more accurate','It removes the need to check'],1,'Compression can trade detail for a smaller representation.'));
  S('clustering-advanced','Find the picnic crowds','Friends gather in two busy picnic spots. One person sits far away on their own.',
    'Some grouping rules look for crowded neighborhoods. Friends near other friends can form a group. A lonely point may be left outside those groups.',
    'Density-based methods such as DBSCAN use a distance radius and a minimum neighbor count. They can find connected dense groups and flag noise. Changing distance, scale, or settings can change the groups.',
    [['Density','How many examples are packed into a nearby area.'],['Noise point','A point the chosen grouping rule leaves outside its clusters.']],
    {a:['Friend A','🧒'],b:['Friend B','🧒'],c:['Friend C','🧒'],d:['Friend D','👧'],e:['Friend E','👧'],f:['Friend F','👧'],g:['Faraway friend','🧍']},[
      F('Look at the picnic map','Six friends are in two bunches. One friend is far from the bunches.',B('map','People',['a','b','c','d','e','f','g']),B('alone','Far away',[])),
      F('Find nearby company','The first three friends are close to one another.',B('group1','Busy spot A',['a','b','c']),B('waiting','Other people',['d','e','f','g'])),
      F('Find another busy spot','The next three form another nearby bunch. The last friend has no close company under our rule.',B('group1','Busy spot A',['a','b','c']),B('group2','Busy spot B',['d','e','f']),B('alone','Outside the groups',['g'])),
      F('Keep the rule in mind','These groups depend on what we call nearby and crowded. Being outside a group does not mean the person is wrong.',B('group1','Group A',['a','b','c'],'success'),B('group2','Group B',['d','e','f'],'success'),B('alone','Needs context',['g']))],
    Q('What can change the groups found by this method?',['Changing what nearby means','Renaming the page title only','Nothing; groups are always fixed','Every outside point must be deleted'],0,'Distance settings and minimum neighborhood size are part of the grouping rule.'));
  S('anomaly-detection','A boot in the fruit basket','You are checking a basket that usually holds fruit. Today there is a boot among the apples and bananas.',
    'Learn what is usual in the place you are checking. Notice things that look different. A surprise needs a closer look, not an instant verdict.',
    'Anomaly detection compares an example with a reference pattern. Different methods use distance, local crowding, or ease of isolation. A high anomaly score does not prove an error, danger, or wrongdoing.',
    [['Anomaly','Something unusual compared with the chosen reference.'],['Reference','The examples used to describe what is usual.']],
    {a:['Apple','🍎'],b:['Banana','🍌'],c:['Apple','🍏'],d:['Boot','🥾']},[
      F('Learn the usual basket','Apples and bananas are usual things in this fruit basket.',B('usual','Usual examples',['a','b','c']),B('check','Check next',[])),
      F('Notice the surprise','A boot appears among the fruit. It looks unusual for this basket.',B('usual','Fruit basket',['a','b','c']),B('check','Different item',['d'])),
      F('Ask what happened','Perhaps someone is packing a picnic and shoes. We need context before calling it a mistake.',B('usual','Reference fruit',['a','b','c']),B('check','Investigate',['d'])),
      F('Use the alert as a clue','The alert tells us where to look. It does not explain why the boot is here.',B('usual','Known pattern',['a','b','c'],'success'),B('check','A clue, not proof',['d']))],
    Q('What does an unusualness alert tell us?',['The item is certainly wrong','Where we should look more closely','Who is guilty','That the item must be removed'],1,'It flags a difference from the reference pattern; the cause still needs investigation.'));
  S('statistical-inference','Different handfuls from one jar','A jar has red and blue marbles. Two handfuls from the same jar can look different.',
    'A small sample is only part of the picture. Another sample may give another answer. We use that variation to think about how uncertain our estimate is.',
    'Statistical inference uses sample data to reason about a wider process under stated assumptions. Resampling helps study variation. A confidence procedure describes long-run coverage, not certainty about one sample or one fixed interval.',
    [['Sample','A smaller set taken from a larger group.'],['Uncertainty','How much we still do not know.'],['Resampling','Making repeated samples according to a chosen rule.']],
    {r1:['Red 1','🔴'],r2:['Red 2','🔴'],r3:['Red 3','🔴'],b1:['Blue 1','🔵'],b2:['Blue 2','🔵'],b3:['Blue 3','🔵']},[
      F('Start with one jar','Our small picture shows three red marbles and three blue marbles.',B('jar','Same jar',['r1','r2','r3','b1','b2','b3']),B('sample','A handful',[])),
      F('Take one possible handful','This handful has two red marbles and one blue marble.',B('jar','Still in the jar',['r3','b2','b3']),B('sample','First handful',['r1','r2','b1'])),
      F('Return them and try again','Another possible handful has one red marble and two blue marbles.',B('jar','Still in the jar',['r1','r2','b1']),B('sample','Second handful',['r3','b2','b3'])),
      F('Remember the variation','The jar did not change, but the handful changed. Small samples can give different summaries.',B('jar','All returned',['r1','r2','r3','b1','b2','b3'],'success'),B('sample','One sample is only part',[]))],
    Q('Can two samples from the same jar have different color counts?',['Yes','No, they must match exactly','Only if the jar changes','Only if counting is wrong'],0,'Sampling can produce different results even when the source stays the same.'));
  S('bayesian-uncertainty','Update your spinner guess','You are guessing how often a spinner lands on red. Each new spin gives you another clue.',
    'Begin with a stated starting belief. Add the observed results. More evidence can change the guess, while some uncertainty remains.',
    'In a beta-binomial model, starting red and blue counts represent a prior, not observed spins. Observed red and blue results update those counts. The updated belief depends on the model and prior, and assumes a suitable stable process.',
    [['Prior','The starting belief before these new observations.'],['Posterior','The belief after combining the prior with observations.']],
    {pr:['Starting red count','🔴'],pb:['Starting blue count','🔵'],r1:['Observed red','🟥'],r2:['Observed red','🟥'],r3:['Observed red','🟥'],b1:['Observed blue','🟦']},[
      F('State the starting belief','We start with one red count and one blue count. These are belief settings, not real spins.',B('red','Starting red',['pr']),B('blue','Starting blue',['pb']),B('new','New observations',[])),
      F('Watch four spins','We observe red, red, blue, red.',B('red','Starting red',['pr']),B('blue','Starting blue',['pb']),B('new','Four real spins',['r1','r2','b1','r3'])),
      F('Add evidence to each side','Three red results join the red count. One blue result joins the blue count.',B('red','Updated red count: 4',['pr','r1','r2','r3']),B('blue','Updated blue count: 2',['pb','b1'])),
      F('Make an updated guess','The updated mean red chance is four out of six. That is a model-based guess, not a promise for the next spin.',B('red','More support for red',['pr','r1','r2','r3'],'success'),B('blue','Blue is still possible',['pb','b1']))],
    Q('Were the two starting counts observed spins?',['Yes, both were real spins','No, they described our starting belief','Only the red one was real','They guaranteed the final answer'],1,'Prior counts describe the chosen starting belief; observed results are added separately.'));
  S('conformal','Give a guess some room','A helper guesses where a ball will land. We use earlier misses to choose room around its next guess.',
    'One exact guess can miss. A range gives the guess some room. A wider range catches more possibilities, but it can be less useful.',
    'Split conformal prediction uses separate calibration errors to choose an interval or set. Its usual coverage guarantee is across exchangeable examples, not every individual case. Changing conditions can break that guarantee.',
    [['Prediction interval','A range of possible answers around a guess.'],['Calibration examples','Separate examples used to set the range.'],['Coverage','How often the true answer lands inside the ranges.']],
    {e1:['Earlier miss: 1','👣'],e2:['Earlier miss: 2','👣'],e3:['Earlier miss: 3','👣'],guess:['Landing guess','📍'],ball:['Next ball','⚽'],mat:['Room around guess','🟩']},[
      F('Study earlier misses','The helper’s earlier guesses missed by different amounts. These examples were saved for setting the range.',B('past','Saved misses',['e1','e2','e3']),B('next','Next guess',['guess'])),
      F('Add room around the guess','The saved misses help choose how much room to allow. The full method uses a careful counting rule.',B('past','Used to choose width',['e1','e2','e3']),B('next','Guess with room',['guess','mat'])),
      F('Check a possible landing','This ball lands inside the allowed range. That counts as a covered answer.',B('past','Earlier misses',['e1','e2','e3'],'muted'),B('next','Inside this time',['guess','mat','ball'],'success')),
      F('Remember that misses remain possible','Another landing could be outside. Good coverage across similar examples does not promise every single landing.',B('next','The allowed range',['guess','mat']),B('outside','A possible miss',['ball']))],
    Q('Does a prediction range promise to contain every future answer?',['Yes, every time','No; its coverage has conditions and can allow misses','Only narrow ranges are certain','The answer changes to fit the range'],1,'Coverage concerns repeated examples under assumptions, not a guarantee for every case.'));
  S('calibration-advanced','Check the helper’s confidence','A helper says “nine out of ten” for many guesses. We look at what happened in one small group of ten.',
    'Confidence words should match what happens over many examples. Saying nine out of ten is too confident if similar guesses are right much less often. Check on separate examples.',
    'Calibration compares predicted probabilities with observed frequencies on held-out data. This ten-item story is only an illustration; small groups are noisy. Calibration does not by itself show that a model can rank examples well.',
    [['Calibration','Checking whether stated chances match observed frequencies.'],['Confidence','How strongly a model rates its guess.']],
    {claim:['Says 9 out of 10','💬'],new:['Try a better confidence map','📝'],a:['Right 1','⭐'],b:['Right 2','⭐'],c:['Right 3','⭐'],d:['Right 4','⭐'],e:['Right 5','⭐'],f:['Right 6','⭐'],g:['Right 7','⭐'],h:['Wrong 1','✖️'],i:['Wrong 2','✖️'],j:['Wrong 3','✖️']},[
      F('Read the confidence claim','The helper gives these guesses a nine-out-of-ten confidence score.',B('claim','The claim',['claim']),B('check','Check outcomes',[])),
      F('Look at ten outcomes','In this small group, seven guesses were right and three were wrong.',B('right','Seven right',['a','b','c','d','e','f','g']),B('wrong','Three wrong',['h','i','j']),B('claim','Said nine',['claim'])),
      F('Notice the mismatch','Nine sounds more confident than the seven successes we saw. More examples help us judge whether this pattern persists.',B('right','Observed successes',['a','b','c','d','e','f','g']),B('wrong','Observed misses',['h','i','j']),B('claim','Check the claim',['claim'])),
      F('Learn and check a correction','Separate data can teach a better confidence map. Fresh data must check that correction too.',B('right','Evidence',['a','b','c','d','e','f','g']),B('wrong','Misses matter too',['h','i','j']),B('claim','Then check on fresh data',['new']))],
    Q('What is calibration trying to check?',['Whether stated chances match how often outcomes happen','Whether the model has a nice name','Whether every guess is certain','Whether all examples are identical'],0,'Calibration connects probability claims with observed frequencies, while allowing for sampling uncertainty.'));
  S('fairness-slices','Check each toy color separately','A helper should find every toy with a star sticker. We check red toys and blue toys separately.',
    'A single total can hide differences between groups. Count how the helper does for each group. A difference starts questions; one number cannot answer every fairness question.',
    'Group audits compare quantities such as selection rates or true-positive rates. Here every toy should be found, so we compare the fraction found in each group. Real fairness also depends on context, label quality, harms, and uncertainty.',
    [['Group metric','A score calculated for one group of examples.'],['Disparity','A difference between groups that needs interpretation.']],
    {r1:['Red star toy 1','🟥'],r2:['Red star toy 2','🟥'],r3:['Red star toy 3','🟥'],b1:['Blue star toy 1','🟦'],b2:['Blue star toy 2','🟦'],b3:['Blue star toy 3','🟦']},[
      F('Look at all eligible toys','All six toys have star stickers. The helper should find each one.',B('red','Red toys',['r1','r2','r3']),B('blue','Blue toys',['b1','b2','b3'])),
      F('Check the total found','The helper found three of six toys. That total does not show which group was missed more.',B('found','Found',['r1','r2','b1']),B('missed','Missed',['r3','b2','b3'])),
      F('Separate the group results','It found two of three red toys, but only one of three blue toys.',B('redFound','Red found',['r1','r2']),B('redMiss','Red missed',['r3']),B('blueFound','Blue found',['b1']),B('blueMiss','Blue missed',['b2','b3'])),
      F('Ask why the gap exists','Now we can investigate the difference. These counts alone do not prove the cause or settle fairness.',B('red','Red group: 2 of 3 found',['r1','r2','r3']),B('blue','Blue group: 1 of 3 found',['b1','b2','b3']))],
    Q('Why check groups separately?',['A total can hide different error patterns','To prove one group is better','To make every fairness question disappear','To avoid checking sample sizes'],0,'Separate counts reveal patterns that an overall score can hide. They still need context and careful interpretation.'));
  S('interpretation','Swap a clue and watch','A helper names fruits from clues on cards. We mix up the color cards to see whether its answers change.',
    'To learn about a helper, change one part of what it sees and watch its guesses. If guesses get worse, that clue may matter to this helper. It does not prove a real-world cause.',
    'Permutation importance shuffles one feature on held-out examples and measures the score change. Related features can hide or distort its importance. Explaining a model’s behavior is different from proving what causes an outcome.',
    [['Feature importance','A way to describe how a feature affects a model under a chosen test.'],['Permutation','A rearrangement of existing values.']],
    {a:['Apple picture','🍎'],b:['Banana picture','🍌'],c:['Pear picture','🍐'],red:['Red card','🟥'],yellow:['Yellow card','🟨'],green:['Green card','🟩']},[
      F('Start with matching clues','Each fruit picture has its own color card.',B('apple','Apple clues',['a','red']),B('banana','Banana clues',['b','yellow']),B('pear','Pear clues',['c','green'])),
      F('Mix just the colors','The pictures stay fixed. We move the color cards to different pictures.',B('apple','Changed color',['a','yellow']),B('banana','Changed color',['b','green']),B('pear','Changed color',['c','red'])),
      F('Check the helper again','If the helper now makes more mistakes, the color clue helped its earlier predictions.',B('apple','Compare the answer',['a','yellow']),B('banana','Compare the answer',['b','green']),B('pear','Compare the answer',['c','red'])),
      F('Keep the conclusion small','We learned something about this helper’s use of color. We did not prove that changing color turns one fruit into another.',B('apple','Original clues restored',['a','red'],'success'),B('banana','Original clues restored',['b','yellow'],'success'),B('pear','Original clues restored',['c','green'],'success'))],
    Q('What can this color-swap check help explain?',['How this model uses the color clue','Why fruit exists','That color causes every answer','That changing color changes the real fruit'],0,'It probes the model’s predictions under a feature change; it is not proof of causation.'));
  S('pipelines-nested','Pack the whole recipe together','Making a sandwich has several steps: prepare the bread, choose the filling, then put it together.',
    'A result depends on the whole recipe, not just the last step. Keep the steps together when learning and checking. Use a separate check for the process that chooses the recipe.',
    'A pipeline joins preprocessing and a model so fitted steps stay inside the training split. Nested validation chooses settings on inner splits and checks the selection procedure on untouched outer splits. This avoids letting a test answer shape the recipe.',
    [['Pipeline','A connected sequence of processing and prediction steps.'],['Nested validation','An inner check for choosing and an outer check for evaluating those choices.']],
    {bread:['Prepare bread','🍞'],fill:['Choose filling','🧀'],sand:['Make sandwich','🥪'],practice:['Practice orders','📗'],test:['Final order','📕']},[
      F('Name all the steps','Preparing bread, choosing filling, and assembling all affect the sandwich.',B('steps','Whole recipe',['bread','fill','sand']),B('data','Orders',['practice','test'])),
      F('Choose using practice orders','Practice orders help us choose the whole recipe. The final order stays separate.',B('choose','Choose the recipe',['bread','fill','sand','practice']),B('test','Keep untouched',['test'],'muted')),
      F('Freeze the chosen recipe','We keep the steps together after choosing. We do not change them to suit the final answer.',B('recipe','Chosen steps',['bread','fill','sand'],'success'),B('practice','Already used',['practice'],'muted'),B('test','Still untouched',['test'])),
      F('Check the complete process','Use the chosen recipe for the final order. Check all its steps as one process.',B('recipe','Whole process being checked',['bread','fill','sand','test'],'success'),B('practice','Choosing data',['practice'],'muted'))],
    Q('Which parts belong inside the learning-and-checking process?',['Only the final prediction step','All fitted preparation steps and the model','Only the page title','Only steps that seem difficult'],1,'A learned preparation step can leak information too, so the whole pipeline must respect the split.'));
  S('forecasting','Guess the next lunch day','Lunch alternates between soup day and sandwich day. You use earlier days to guess the next two lunches.',
    'Look for a repeating pattern in the past. Make the guess before the next day arrives. When that day happens, compare the guess with the real result.',
    'A seasonal-naive forecast repeats the most recent season. Rolling-origin evaluation keeps moving forward in time, using only the history available then. A pattern may change, so compare errors and uncertainty rather than assuming repetition forever.',
    [['Season','A repeating block of times in a pattern.'],['Forecast origin','The moment when the future guess is made.']],
    {s1:['Day 1: soup','🍲'],b1:['Day 2: sandwich','🥪'],s2:['Day 3: soup','🍲'],b2:['Day 4: sandwich','🥪'],g1:['Guess day 5: soup','🥣'],g2:['Guess day 6: sandwich','🥪']},[
      F('Read the known days','The earlier lunches are soup, sandwich, soup, sandwich.',B('past','Known lunches',['s1','b1','s2','b2']),B('future','Not here yet',[])),
      F('Find the repeating pair','The latest complete pair is soup then sandwich.',B('older','Earlier pair',['s1','b1'],'muted'),B('latest','Latest pair',['s2','b2']),B('future','Next days',[])),
      F('Make the next guesses','Repeating the latest pair gives soup, then sandwich. These are guesses, not observed lunches.',B('latest','Pattern from the past',['s2','b2']),B('future','Guessed lunches',['g1','g2'])),
      F('Check when the days arrive','We wait for the real lunches before scoring the guesses. The menu might change.',B('latest','Known past',['s2','b2'],'success'),B('future','Check these later',['g1','g2']))],
    Q('When may we use the real day-five lunch to score our day-five guess?',['Before day five happens','After the lunch is observed','While secretly choosing the guess from its answer','Never'],1,'Make the forecast with past information, then score it after the outcome becomes known.'));
  S('text-recommender-systems','Find a new book your friend may like','Your friend likes space books and has already read one. You want to suggest a different book with similar clues.',
    'Use what the reader likes to find promising choices. Leave out books already read when the goal is something new. A good match is a suggestion, not a promise they will like it.',
    'Content recommenders compare item features with a user profile. Collaborative methods learn from patterns of interactions instead. Candidate filtering, unseen items, and honest evaluation matter; an unread item is not automatically disliked.',
    [['Profile','A description of a reader’s interests.'],['Candidate','An item allowed to appear in the result list.'],['Recommendation','A suggestion based on the information available.']],
    {profile:['Likes space','🚀'],old:['Space book already read','📘'],moon:['New moon book','🌙'],stars:['New star book','⭐'],cook:['New cookbook','🍳']},[
      F('Learn the reader’s interest','The reader likes space and has already read the blue space book.',B('reader','Known interest',['profile','old']),B('shelf','Other books',['moon','stars','cook'])),
      F('Keep the new-book goal','The already-read book is not a candidate for this new-book list.',B('reader','Reader profile',['profile']),B('seen','Already read',['old'],'muted'),B('shelf','New candidates',['moon','stars','cook'])),
      F('Compare topic clues','The moon and star books match space interests more closely than the cookbook.',B('reader','Space interest',['profile']),B('match','Closer topic matches',['moon','stars']),B('other','Other topic',['cook']),B('seen','Already read',['old'],'muted')),
      F('Suggest a new match','The moon and star books are useful suggestions to try. The reader may still surprise us.',B('reader','Reader',['profile']),B('match','Suggested new books',['moon','stars'],'success'),B('other','Not the top match',['cook'],'muted'),B('seen','Excluded from this list',['old'],'muted'))],
    Q('Does an unread book automatically mean the reader dislikes it?',['Yes','No; they may simply not have tried it','Only if it is a space book','Every unread book is irrelevant'],1,'Missing interaction is not automatically negative feedback.'));
  return stories;
})();
