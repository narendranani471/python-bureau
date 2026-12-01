/* Python Bureau: 276 additional, individually specified ML investigations.
 * Each catalog entry supplies a distinct operation, implementation, and assertions.
 */
(function () {
  'use strict';
  const cases = [];
  const common = 'import math\nimport random\nimport statistics\nfrom collections import Counter\nfrom itertools import combinations\n';
  function add(level, topic, title, task, signature, body, checks, guidance, options = {}) {
    const name = signature.split('(')[0];
    cases.push({
      id: 'ml-' + String(25 + cases.length).padStart(3, '0'), division: 'ml', level, topic, title,
      description: task.split('. ')[0] + '.',
      brief: 'Implement ' + signature + '. ' + task,
      minutes: level === 'beginner' ? 12 : level === 'intermediate' ? 18 : 25,
      xp: level === 'beginner' ? 100 : level === 'intermediate' ? 150 : 200,
      tags: [topic, ...(options.tags || [])], packages: options.packages || [],
      setup: common + (options.setup || ''),
      starter: 'def ' + signature + ':\n    # TODO: complete the investigation.\n    pass',
      solution: 'def ' + signature + ':\n' + body.split('\n').map(line => '    ' + line).join('\n'),
      tests: checks.map(check => 'assert ' + check).join('\n'),
      hint: guidance, explanation: guidance + ' The checks include a second input or a boundary condition to verify the operation.',
      example: options.example || checks[0],
    });
  }
  const B = (...args) => add('beginner', ...args);
  const I = (...args) => add('intermediate', ...args);
  const A = (...args) => add('advanced', ...args);

  // BEGINNER: 93 cases, ml-025 through ml-117.
  B('Descriptive statistics','Weighted witness consensus','Return the weighted mean of equally sized values and nonnegative weights. A zero total weight returns None.', 'weighted_mean(values, weights)',
    'total = sum(weights)\nreturn sum(x*w for x,w in zip(values,weights))/total if total else None',
    ['weighted_mean([2,8],[3,1]) == 3.5','weighted_mean([9],[0]) is None','weighted_mean([2,4],[1,1]) == 3'], 'Divide the weighted sum by total weight, not the number of observations.');
  B('Descriptive statistics','The middle testimony','Return the median of a nonempty numeric sequence without modifying it.', 'middle_value(values)',
    'items = sorted(values)\nn = len(items)\nreturn items[n//2] if n%2 else (items[n//2-1]+items[n//2])/2',
    ['middle_value([9,1,4]) == 4','middle_value([8,2,4,6]) == 5','middle_value([3]) == 3'], 'Sort a copy; average the two central entries when the count is even.');
  B('Descriptive statistics','The most repeated alias','Return the most frequent string. Break ties alphabetically; an empty sequence returns None.', 'common_alias(labels)',
    'counts = Counter(labels)\nreturn min(counts,key=lambda x:(-counts[x],x)) if counts else None',
    ["common_alias(['z','a','z','a']) == 'a'","common_alias(['r','r','b']) == 'r'",'common_alias([]) is None'], 'Order candidate labels by descending frequency and then ascending text.');
  B('Robust statistics','Discard the noisy edges','Sort values, remove k values from each end, and return the remaining mean. Assume 0 <= 2*k < len(values).', 'trimmed_mean(values, k)',
    'items = sorted(values)\nkept = items[k:len(items)-k]\nreturn sum(kept)/len(kept)',
    ['trimmed_mean([1,2,3,100],1) == 2.5','trimmed_mean([2,4],0) == 3'], 'Use len(values)-k as the slice stop so k=0 keeps every observation.');
  B('Descriptive statistics','The percentile checkpoint','Return a linear-interpolated quantile at q in [0,1] for nonempty values, using index q*(n-1).', 'linear_quantile(values, q)',
    'items = sorted(values)\npos = q*(len(items)-1)\nlo = math.floor(pos)\nhi = math.ceil(pos)\nreturn items[lo]+(items[hi]-items[lo])*(pos-lo)',
    ['linear_quantile([0,10,20],0.25) == 5','linear_quantile([7],0.9) == 7','linear_quantile([2,9],1) == 9'], 'Interpolate between the floor and ceiling positions of the fractional index.');
  B('Descriptive statistics','The spread of the evidence','Return a tuple (minimum, maximum, range) for nonempty numeric values.', 'spread_report(values)',
    'lo,hi = min(values),max(values)\nreturn lo,hi,hi-lo',
    ['spread_report([5,-2,8]) == (-2,8,10)','spread_report([4,4]) == (4,4,0)'], 'Range measures the distance between extremes; it is not the largest absolute value.');
  B('Descriptive statistics','Population scatter','Return population variance for a nonempty numeric sequence.', 'population_scatter(values)',
    'mean = sum(values)/len(values)\nreturn sum((x-mean)**2 for x in values)/len(values)',
    ['population_scatter([1,3]) == 1','population_scatter([4,4,4]) == 0','population_scatter([2]) == 0'], 'Average squared deviations using n because the sequence is the full population.');
  B('Descriptive statistics','A sample correction','Return sample variance with denominator n-1. Fewer than two observations return None.', 'sample_scatter(values)',
    'if len(values)<2: return None\nmean = sum(values)/len(values)\nreturn sum((x-mean)**2 for x in values)/(len(values)-1)',
    ['sample_scatter([1,3]) == 2','sample_scatter([4]) is None','sample_scatter([1,2,3]) == 1'], 'Estimating population variance from a sample uses Bessel’s correction.');
  B('Robust statistics','Average distance from center','Return the mean absolute deviation from the arithmetic mean for nonempty values.', 'mean_absolute_deviation(values)',
    'mean = sum(values)/len(values)\nreturn sum(abs(x-mean) for x in values)/len(values)',
    ['mean_absolute_deviation([1,3]) == 1','mean_absolute_deviation([2,2,8]) == 8/3'], 'Use absolute, not squared, distances from the mean.');
  B('Robust statistics','A resistant center','Return the raw median absolute deviation: median(abs(x-median(values))). Do not apply a scaling constant.', 'median_absolute_deviation(values)',
    'center = statistics.median(values)\nreturn statistics.median(abs(x-center) for x in values)',
    ['median_absolute_deviation([1,2,3,100]) == 1','median_absolute_deviation([4,4,4]) == 0'], 'Both the center and the final aggregation are medians.');
  B('Descriptive statistics','Signal energy','Return root mean square for a nonempty numeric sequence.', 'root_mean_square(values)',
    'return math.sqrt(sum(x*x for x in values)/len(values))',
    ['root_mean_square([-3,3]) == 3','root_mean_square([0,0]) == 0','root_mean_square([3,4]) == math.sqrt(12.5)'], 'Square before averaging and take one square root at the end.');
  B('Descriptive statistics','Relative volatility','Return population standard deviation divided by the absolute mean. A zero mean returns None.', 'relative_volatility(values)',
    'mean = sum(values)/len(values)\nif mean == 0: return None\nreturn math.sqrt(sum((x-mean)**2 for x in values)/len(values))/abs(mean)',
    ['relative_volatility([1,3]) == 0.5','relative_volatility([-1,1]) is None','relative_volatility([-3,-1]) == 0.5'], 'The absolute mean makes relative dispersion nonnegative.');
  B('EDA','Evidence frequency ledger','Return a dict mapping each hashable value to its count.', 'frequency_ledger(values)',
    'return dict(Counter(values))',
    ["frequency_ledger(['a','b','a']) == {'a':2,'b':1}",'frequency_ledger([]) == {}','frequency_ledger([1,1,2]) == {1:2,2:1}'], 'A frequency table records counts, not proportions.');
  B('EDA','The accumulating register','Given counts in an established category order, return inclusive cumulative counts.', 'cumulative_counts(counts)',
    'out=[]\ntotal=0\nfor count in counts:\n    total+=count\n    out.append(total)\nreturn out',
    ['cumulative_counts([2,0,3]) == [2,2,5]','cumulative_counts([]) == []'], 'Carry a running sum through the existing category order.');
  B('Probability','The empirical threshold','Return the fraction of nonempty observations <= threshold.', 'empirical_cdf(values, threshold)',
    'return sum(x<=threshold for x in values)/len(values)',
    ['empirical_cdf([1,2,2,5],2) == 0.75','empirical_cdf([3,4],2) == 0','empirical_cdf([3,4],4) == 1'], 'An empirical CDF includes observations exactly equal to the threshold.');
  B('EDA','The histogram drawers','Return counts for increasing bin edges. Bins are left-closed/right-open except the last includes its right edge; ignore out-of-range values.', 'histogram_drawers(values, edges)',
    'counts=[0]*(len(edges)-1)\nfor x in values:\n    for i in range(len(counts)):\n        if edges[i]<=x<edges[i+1] or (i==len(counts)-1 and x==edges[-1]):\n            counts[i]+=1\n            break\nreturn counts',
    ['histogram_drawers([-1,0,1,2,3,4],[0,2,4]) == [2,3]','histogram_drawers([2],[0,1,2]) == [0,1]'], 'Ensure boundary observations enter only one bin, including the final endpoint.');
  B('Robust statistics','Outside the fence','Given values and supplied quartiles q1/q3, return values strictly outside the 1.5-IQR fences in original order.', 'outside_fence(values, q1, q3)',
    'iqr=q3-q1\nreturn [x for x in values if x<q1-1.5*iqr or x>q3+1.5*iqr]',
    ['outside_fence([-5,0,2,4,12],1,3) == [-5,12]','outside_fence([-2,6],1,3) == []'], 'Values on a fence are retained; only values beyond it are flagged.');
  B('Robust statistics','Winsorize the tails','Clamp values below low to low and above high to high, preserving order.', 'winsorize_values(values, low, high)',
    'return [min(high,max(low,x)) for x in values]',
    ['winsorize_values([-9,2,20],0,10) == [0,2,10]','winsorize_values([3,4],3,4) == [3,4]'], 'Winsorizing replaces extreme observations instead of deleting them.');
  B('Scaling','A standardized reading','Return z-scores using supplied mean and positive standard deviation. If std is zero, return zeros of matching length.', 'standardized_readings(values, mean, std)',
    'return [(x-mean)/std for x in values] if std else [0.0]*len(values)',
    ['standardized_readings([2,4,6],4,2) == [-1,0,1]','standardized_readings([7,7],7,0) == [0,0]'], 'Transform with the supplied statistics; do not recompute them on a test batch.');
  B('Scaling','The zero-to-one scale','Scale values using supplied training minimum and maximum without clipping. Equal bounds produce zeros.', 'range_scale(values, train_min, train_max)',
    'width=train_max-train_min\nreturn [(x-train_min)/width for x in values] if width else [0.0]*len(values)',
    ['range_scale([0,5,15],0,10) == [0,0.5,1.5]','range_scale([3,4],3,3) == [0,0]'], 'Unclipped test observations may legitimately fall outside [0,1].');
  B('Scaling','Turn counts into shares','Normalize nonnegative values to sum to one. An all-zero sequence returns zeros.', 'count_shares(values)',
    'total=sum(values)\nreturn [x/total for x in values] if total else [0.0]*len(values)',
    ['count_shares([1,3]) == [0.25,0.75]','count_shares([0,0]) == [0,0]'], 'Divide by the total mass, not the largest count.');
  B('Linear algebra','Length of the feature arrow','Return the Euclidean norm of a numeric vector; the empty vector has norm zero.', 'vector_length(values)',
    'return math.sqrt(sum(x*x for x in values))',
    ['vector_length([3,4]) == 5','vector_length([-5]) == 5','vector_length([]) == 0'], 'The Euclidean norm is the square root of the dot product with itself.');
  B('Linear algebra','The weighted feature score','Return the dot product of two equally sized vectors.', 'feature_dot(left, right)',
    'return sum(a*b for a,b in zip(left,right))',
    ['feature_dot([1,2],[3,4]) == 11','feature_dot([-1,1],[2,2]) == 0','feature_dot([],[]) == 0'], 'Multiply matching coordinates and add the products.');
  B('Distances','Straight-line separation','Return Euclidean distance between equally sized vectors.', 'straight_distance(left, right)',
    'return math.sqrt(sum((a-b)**2 for a,b in zip(left,right)))',
    ['straight_distance([0,0],[3,4]) == 5','straight_distance([2,3],[2,3]) == 0'], 'Subtract coordinates before squaring.');
  B('Distances','The city-block route','Return Manhattan distance between equally sized vectors.', 'city_distance(left, right)',
    'return sum(abs(a-b) for a,b in zip(left,right))',
    ['city_distance([0,0],[3,4]) == 7','city_distance([-1,2],[2,-2]) == 7'], 'Manhattan distance adds absolute coordinate differences.');
  B('Distances','Matching directions','Return cosine similarity. If either vector has zero norm, return 0.0.', 'direction_similarity(left, right)',
    'den=math.sqrt(sum(x*x for x in left)*sum(x*x for x in right))\nreturn sum(a*b for a,b in zip(left,right))/den if den else 0.0',
    ['direction_similarity([1,0],[0,1]) == 0','direction_similarity([1,2],[-1,-2]) == -1','direction_similarity([0,0],[1,1]) == 0'], 'Normalize the dot product by both vector lengths.');
  B('Descriptive statistics','Two clues moving together','Return population covariance for equally sized nonempty sequences.', 'population_covariance(x, y)',
    'mx,my=sum(x)/len(x),sum(y)/len(y)\nreturn sum((a-mx)*(b-my) for a,b in zip(x,y))/len(x)',
    ['population_covariance([1,3],[2,6]) == 2','population_covariance([1,1],[4,9]) == 0'], 'Covariance averages products of centered coordinates.');
  B('Descriptive statistics','Scale-free association','Return Pearson correlation, or None if either sequence is constant.', 'pearson_association(x, y)',
    'mx,my=sum(x)/len(x),sum(y)/len(y)\na=[v-mx for v in x]; b=[v-my for v in y]\nden=math.sqrt(sum(v*v for v in a)*sum(v*v for v in b))\nreturn sum(u*v for u,v in zip(a,b))/den if den else None',
    ['pearson_association([1,2,3],[3,2,1]) == -1','pearson_association([2,2],[1,3]) is None'], 'Use centered vectors and normalize their dot product.');
  B('Information theory','Uncertainty in the file','Return Shannon entropy in bits for probabilities summing to one; zero terms contribute zero.', 'entropy_bits(probabilities)',
    'return -sum(p*math.log2(p) for p in probabilities if p>0)',
    ['entropy_bits([0.5,0.5]) == 1','entropy_bits([1,0]) == 0','entropy_bits([0.25]*4) == 2'], 'Skip zero probabilities before taking logarithms.');
  B('Decision trees','Impurity of a drawer','Return Gini impurity from nonnegative class counts. Empty total count returns zero.', 'gini_drawer(counts)',
    'total=sum(counts)\nreturn 1-sum((c/total)**2 for c in counts) if total else 0.0',
    ['gini_drawer([2,2]) == 0.5','gini_drawer([5,0]) == 0','gini_drawer([0,0]) == 0'], 'Gini impurity is one minus the sum of squared class proportions.');
  B('Information theory','The binary uncertainty curve','Return binary entropy in bits for p in [0,1], including zero at both endpoints.', 'binary_uncertainty(p)',
    'if p in (0,1): return 0.0\nreturn -p*math.log2(p)-(1-p)*math.log2(1-p)',
    ['binary_uncertainty(0.5) == 1','binary_uncertainty(0) == 0','binary_uncertainty(1) == 0'], 'Handle deterministic probabilities before evaluating either logarithm.');
  B('Probability','Likelihood of the witness record','Return the Bernoulli likelihood of binary observations under success probability p.', 'bernoulli_likelihood(observations, p)',
    'return math.prod(p if y==1 else 1-p for y in observations)',
    ['bernoulli_likelihood([1,0,1],0.5) == 0.125','bernoulli_likelihood([],0.2) == 1','bernoulli_likelihood([0],1) == 0'], 'Independent Bernoulli probabilities multiply; the empty product is one.');
  B('Probability','Exactly this many hits','Return P(X=k) for a Binomial(n,p) variable; invalid k outside [0,n] returns zero.', 'exact_hits(n, k, p)',
    'return math.comb(n,k)*p**k*(1-p)**(n-k) if 0<=k<=n else 0.0',
    ['exact_hits(3,2,0.5) == 0.375','exact_hits(3,4,0.5) == 0','exact_hits(0,0,0.4) == 1'], 'The combination count accounts for every ordering of the successes.');
  B('Probability','Restrict the sample space','Given Boolean event and condition sequences, return P(event | condition); a never-observed condition returns None.', 'conditional_frequency(event, condition)',
    'den=sum(bool(c) for c in condition)\nreturn sum(bool(e) and bool(c) for e,c in zip(event,condition))/den if den else None',
    ['conditional_frequency([1,0,1],[1,1,0]) == 0.5','conditional_frequency([1,0],[0,0]) is None'], 'Count the event only inside the conditioning subset.');
  B('Probability','Update the prior belief','Return P(H|E) from prior P(H), sensitivity P(E|H), and false_positive P(E|not H). Return None for zero evidence probability.', 'posterior_belief(prior, sensitivity, false_positive)',
    'positive=prior*sensitivity\nden=positive+(1-prior)*false_positive\nreturn positive/den if den else None',
    ['posterior_belief(0.5,0.8,0.2) == 0.8','posterior_belief(0.2,0,0) is None','posterior_belief(0,0.9,0.1) == 0'], 'Bayes’ denominator includes both true-positive and false-positive evidence.');
  B('Probability','Expected recovery','Return the expected value from equally sized outcomes and probabilities that sum to one.', 'expected_recovery(outcomes, probabilities)',
    'return sum(x*p for x,p in zip(outcomes,probabilities))',
    ['expected_recovery([0,10],[0.8,0.2]) == 2','expected_recovery([-2,2],[0.5,0.5]) == 0'], 'Expectation is a probability-weighted sum of possible outcomes.');
  B('Probability','Risk around an expected outcome','Return variance for a discrete distribution from outcomes and probabilities summing to one.', 'discrete_risk(outcomes, probabilities)',
    'mean=sum(x*p for x,p in zip(outcomes,probabilities))\nreturn sum(p*(x-mean)**2 for x,p in zip(outcomes,probabilities))',
    ['discrete_risk([0,2],[0.5,0.5]) == 1','discrete_risk([7],[1]) == 0'], 'Weight each squared deviation by its probability.');
  B('Probability','Independent or connected','Given a 2x2 nonnegative count table, return whether its two variables are independent within absolute tolerance 1e-9. Empty total returns False.', 'independent_table(table)',
    'a,b=table[0]; c,d=table[1]\nreturn bool(a+b+c+d) and math.isclose(a*d,b*c,rel_tol=0,abs_tol=1e-9)',
    ['independent_table([[2,4],[3,6]]) is True','independent_table([[9,1],[1,9]]) is False','independent_table([[0,0],[0,0]]) is False'], 'For a nonempty 2x2 table, independence is equivalent to equal cross-products.');
  B('Probability','Odds into a probability','Convert nonnegative odds o to a probability.', 'odds_probability(odds)',
    'return odds/(1+odds)',
    ['odds_probability(3) == 0.75','odds_probability(0) == 0','odds_probability(1) == 0.5'], 'Odds equal p/(1-p); solve this relation for p.');
  B('Probability','The log-odds scale','Return natural log odds for 0<p<1. Inputs 0 and 1 return negative and positive infinity.', 'log_odds(p)',
    'if p==0: return -math.inf\nif p==1: return math.inf\nreturn math.log(p/(1-p))',
    ['log_odds(0.5) == 0','log_odds(0) == -math.inf','math.isclose(log_odds(0.75),math.log(3))'], 'Boundary probabilities correspond to infinite evidence on the log-odds scale.');
  B('Classification','A stable probability switch','Return sigmoid(x) without overflowing for very large positive or negative x.', 'stable_sigmoid(x)',
    'if x>=0: return 1/(1+math.exp(-x))\nz=math.exp(x)\nreturn z/(1+z)',
    ['stable_sigmoid(0) == 0.5','stable_sigmoid(1000) == 1','stable_sigmoid(-1000) == 0'], 'Use different algebraic forms for positive and negative inputs.');
  B('Classification','Competition between scores','Return softmax probabilities for nonempty scores using a numerically stable computation.', 'stable_softmax(scores)',
    'peak=max(scores)\nweights=[math.exp(x-peak) for x in scores]\ntotal=sum(weights)\nreturn [w/total for w in weights]',
    ['stable_softmax([1000,1000]) == [0.5,0.5]','stable_softmax([2]) == [1]','math.isclose(sum(stable_softmax([-2,0,3])),1)'], 'Subtract the largest score before exponentiation.');
  B('Classification','Draw the decision line','Return binary predictions using probability >= threshold as the positive rule.', 'threshold_labels(probabilities, threshold)',
    'return [int(p>=threshold) for p in probabilities]',
    ['threshold_labels([0.2,0.5,0.8],0.5) == [0,1,1]','threshold_labels([0,1],1) == [0,1]'], 'The equality rule matters for observations exactly on the boundary.');
  B('Classification metrics','Four quadrants of an investigation','Return (tn, fp, fn, tp) from equally sized binary truth and predictions.', 'confusion_quadrants(truth, predicted)',
    'return tuple(sum(y==a and p==b for y,p in zip(truth,predicted)) for a,b in [(0,0),(0,1),(1,0),(1,1)])',
    ['confusion_quadrants([0,0,1,1],[0,1,0,1]) == (1,1,1,1)','confusion_quadrants([1,1],[1,0]) == (0,0,1,1)'], 'Keep the conventional TN, FP, FN, TP ordering explicit.');
  B('Classification metrics','Protect the true negatives','Return specificity tn/(tn+fp), or 0.0 if no actual negatives exist.', 'specificity(tn, fp)',
    'return tn/(tn+fp) if tn+fp else 0.0',
    ['specificity(8,2) == 0.8','specificity(0,0) == 0','specificity(4,0) == 1'], 'Specificity conditions on the negative class in the ground truth.');
  B('Classification metrics','Give both classes a voice','Return balanced accuracy, the mean of positive recall and negative recall. A missing class contributes zero.', 'balanced_recall(tn, fp, fn, tp)',
    'negative=tn/(tn+fp) if tn+fp else 0\npositive=tp/(tp+fn) if tp+fn else 0\nreturn (negative+positive)/2',
    ['balanced_recall(90,0,9,1) == 0.55','balanced_recall(0,0,0,0) == 0','balanced_recall(3,1,1,3) == 0.75'], 'Average the two class recalls rather than pooling their counts.');
  B('Classification metrics','The exact-match ledger','Return the fraction of matching labels for equally sized sequences; empty input returns 0.0.', 'label_accuracy(truth, predicted)',
    'return sum(a==b for a,b in zip(truth,predicted))/len(truth) if truth else 0.0',
    ["label_accuracy(['a','b','c'],['a','x','c']) == 2/3",'label_accuracy([],[]) == 0'], 'Accuracy supports any labels, not just binary integers.');
  B('Regression metrics','Average absolute miss','Return mean absolute error for nonempty equally sized truth and prediction sequences.', 'absolute_miss(truth, predicted)',
    'return sum(abs(a-b) for a,b in zip(truth,predicted))/len(truth)',
    ['absolute_miss([1,5],[3,2]) == 2.5','absolute_miss([-2,2],[-2,2]) == 0'], 'Absolute errors preserve the target’s measurement units.');
  B('Regression metrics','Penalize the large misses','Return mean squared error for nonempty equally sized sequences.', 'squared_miss(truth, predicted)',
    'return sum((a-b)**2 for a,b in zip(truth,predicted))/len(truth)',
    ['squared_miss([1,5],[3,2]) == 6.5','squared_miss([0],[4]) == 16'], 'Squaring places greater emphasis on large errors.');
  B('Regression metrics','Back to original units','Return root mean squared error for nonempty equally sized sequences.', 'root_squared_miss(truth, predicted)',
    'return math.sqrt(sum((a-b)**2 for a,b in zip(truth,predicted))/len(truth))',
    ['root_squared_miss([0,0],[3,3]) == 3','root_squared_miss([1,2],[1,2]) == 0'], 'Take the square root after averaging the squared errors.');
  B('Regression metrics','Direction of the miss','Return mean signed residual truth minus prediction.', 'residual_bias(truth, predicted)',
    'return sum(a-b for a,b in zip(truth,predicted))/len(truth)',
    ['residual_bias([3,5],[1,4]) == 1.5','residual_bias([0,2],[1,1]) == 0'], 'Signed residuals reveal systematic underprediction or overprediction.');
  B('Regression metrics','Percentage errors without zero traps','Return mean absolute percentage error as a fraction, excluding zero truth values. Return None if all truth values are zero.', 'safe_mape(truth, predicted)',
    'errors=[abs((a-b)/a) for a,b in zip(truth,predicted) if a!=0]\nreturn sum(errors)/len(errors) if errors else None',
    ['safe_mape([0,10,-20],[5,8,-10]) == 0.35','safe_mape([0],[3]) is None'], 'Define the zero-target policy explicitly and average only eligible errors.');
  B('Regression metrics','A symmetric percentage miss','Return SMAPE as the mean of 2*abs(y-p)/(abs(y)+abs(p)); a zero-zero pair contributes zero.', 'symmetric_percentage_error(truth, predicted)',
    'return sum(2*abs(a-b)/(abs(a)+abs(b)) if abs(a)+abs(b) else 0 for a,b in zip(truth,predicted))/len(truth)',
    ['symmetric_percentage_error([0,2],[0,0]) == 1','symmetric_percentage_error([2],[2]) == 0'], 'Use the magnitudes of both truth and prediction in the denominator.');
  B('Regression metrics','Beat the constant baseline','Return R-squared. For constant truth return 1.0 on perfect predictions and 0.0 otherwise.', 'explained_score(truth, predicted)',
    'mean=sum(truth)/len(truth)\nss=sum((y-mean)**2 for y in truth)\nerror=sum((y-p)**2 for y,p in zip(truth,predicted))\nreturn 1-error/ss if ss else float(error==0)',
    ['explained_score([1,2,3],[1,2,3]) == 1','explained_score([1,2,3],[2,2,2]) == 0','explained_score([4,4],[3,3]) == 0'], 'Compare squared prediction error with the mean-only baseline.');
  B('Probability metrics','Confident mistakes cost more','Return binary log loss using natural logarithms. Clip probabilities to [1e-12, 1-1e-12].', 'binary_log_loss(truth, probabilities)',
    'clipped=[min(1-1e-12,max(1e-12,p)) for p in probabilities]\nreturn -sum(y*math.log(p)+(1-y)*math.log(1-p) for y,p in zip(truth,clipped))/len(truth)',
    ['math.isclose(binary_log_loss([0,1],[0.5,0.5]),math.log(2))','binary_log_loss([1],[0]) > 20','binary_log_loss([0,1],[0,1]) < 1e-9'], 'Clipping keeps impossible predictions finite while heavily penalizing them.');
  B('Probability metrics','Quadratic probability audit','Return the binary Brier score from truth labels and positive-class probabilities.', 'brier_audit(truth, probabilities)',
    'return sum((p-y)**2 for y,p in zip(truth,probabilities))/len(truth)',
    ['brier_audit([0,1],[0.5,0.5]) == 0.25','brier_audit([0,1],[0,1]) == 0'], 'The Brier score is squared error on probabilities.');
  B('Classification losses','The margin requirement','For labels in {-1,1}, return mean hinge loss max(0,1-y*score).', 'hinge_audit(labels, scores)',
    'return sum(max(0,1-y*s) for y,s in zip(labels,scores))/len(labels)',
    ['hinge_audit([1,-1],[2,-2]) == 0','hinge_audit([1,-1],[0,0]) == 1','hinge_audit([1],[-2]) == 3'], 'Correct sign alone is insufficient; the margin must reach one.');
  B('Classification losses','Probability of the true class','Return multiclass cross entropy from integer truth indices and probability rows, clipping selected probabilities below 1e-12.', 'categorical_loss(truth, rows)',
    'return -sum(math.log(max(1e-12,row[y])) for y,row in zip(truth,rows))/len(truth)',
    ['math.isclose(categorical_loss([0,1],[[0.5,0.5],[0.2,0.8]]),-math.log(0.4)/2)','categorical_loss([1],[[1,0]]) > 20'], 'Only the probability assigned to each true class enters cross entropy.');
  B('Ranking metrics','Give the shortlist a chance','Return top-k accuracy from integer truth indices and score rows. Break score ties by smaller class index.', 'top_k_accuracy(truth, scores, k)',
    'hits=0\nfor target,row in zip(truth,scores):\n    order=sorted(range(len(row)),key=lambda i:(-row[i],i))[:k]\n    hits+=target in order\nreturn hits/len(truth)',
    ['top_k_accuracy([1,2],[[0.8,0.2,0],[0.1,0.4,0.5]],2) == 1','top_k_accuracy([1],[[1,1]],1) == 0'], 'Rank class indices and apply a deterministic tie-break.');
  B('Neighbors','Let nearby witnesses speak louder','Return normalized inverse-distance weights for positive distances. If any distance is zero, split all weight equally among zero-distance entries.', 'neighbor_weights(distances)',
    'zeros=sum(d==0 for d in distances)\nif zeros: return [1/zeros if d==0 else 0.0 for d in distances]\nraw=[1/d for d in distances]\ntotal=sum(raw)\nreturn [x/total for x in raw]',
    ['neighbor_weights([1,3]) == [0.75,0.25]','neighbor_weights([0,2,0]) == [0.5,0,0.5]'], 'Exact matches override nonzero-distance neighbors.');
  B('Missing data','Available measurements only','Return each row’s mean, ignoring None. An entirely missing row returns None.', 'available_row_means(rows)',
    'out=[]\nfor row in rows:\n    clean=[x for x in row if x is not None]\n    out.append(sum(clean)/len(clean) if clean else None)\nreturn out',
    ['available_row_means([[1,None,3],[None,None],[0,2]]) == [2,None,1]','available_row_means([]) == []'], 'Exclude missing values from both the sum and its denominator.');
  B('Missing data','Column completeness report','Return the fraction of None values in each column of a nonempty rectangular matrix.', 'column_missing_rates(rows)',
    'return [sum(row[j] is None for row in rows)/len(rows) for j in range(len(rows[0]))]',
    ['column_missing_rates([[None,1],[2,None]]) == [0.5,0.5]','column_missing_rates([[1,2],[3,4]]) == [0,0]'], 'Missingness is measured separately for every feature.');
  B('Missing data','Flag incomplete reports','Return a Boolean for each row indicating whether it contains any None.', 'incomplete_rows(rows)',
    'return [any(value is None for value in row) for row in rows]',
    ['incomplete_rows([[1,2],[None,2],[]]) == [False,True,False]','incomplete_rows([[0,False]]) == [False]'], 'Missing values are None; zero and False remain valid observations.');
  B('Feature selection','Remove silent sensors','Return indices of nonconstant columns in a nonempty rectangular matrix.', 'varying_columns(rows)',
    'return [j for j in range(len(rows[0])) if len({row[j] for row in rows})>1]',
    ['varying_columns([[1,2,3],[1,5,3]]) == [1]','varying_columns([[7,8]]) == []'], 'A constant feature has exactly one distinct observed value.');
  B('Class balance','The class-share briefing','Return a label-to-proportion dict for observed labels; empty input returns an empty dict.', 'class_shares(labels)',
    'return {label:count/len(labels) for label,count in Counter(labels).items()}',
    ["class_shares(['a','a','b']) == {'a':2/3,'b':1/3}",'class_shares([]) == {}'], 'Normalize class counts by the total sample size.');
  B('Categorical features','Consolidate rare aliases','Replace labels occurring fewer than min_count times with the string __other__, preserving order.', 'collapse_rare(labels, min_count)',
    'counts=Counter(labels)\nreturn [x if counts[x]>=min_count else "__other__" for x in labels]',
    ["collapse_rare(['a','b','a','c'],2) == ['a','__other__','a','__other__']","collapse_rare(['a'],1) == ['a']"], 'Fit counts once and apply the same threshold to every occurrence.');
  B('Categorical features','Respect the supplied order','Map labels to their zero-based index in the supplied category order. Unknown labels map to -1.', 'ordinal_codes(labels, order)',
    'lookup={label:i for i,label in enumerate(order)}\nreturn [lookup.get(label,-1) for label in labels]',
    ["ordinal_codes(['high','low','new'],['low','medium','high']) == [2,0,-1]","ordinal_codes([],['x']) == []"], 'Ordinal order comes from the supplied schema, not alphabetical sorting.');
  B('Categorical features','A single-category indicator','Return 1 when a label equals the chosen positive category and 0 otherwise.', 'category_indicator(labels, positive)',
    'return [int(label==positive) for label in labels]',
    ["category_indicator(['red','blue','red'],'red') == [1,0,1]","category_indicator(['x'],None) == [0]"], 'An explicit positive category makes a binary feature unambiguous.');
  B('Text features','The shared vocabulary','Given documents already split into token lists, return sorted unique tokens across all documents.', 'shared_vocabulary(documents)',
    'return sorted({token for document in documents for token in document})',
    ["shared_vocabulary([['red','car'],['red','van']]) == ['car','red','van']",'shared_vocabulary([[],[]]) == []'], 'A vocabulary stores each token once in a stable order.');
  B('Text features','Clean the witness statement','Lowercase text and split on whitespace, then strip .,!?:; from each token’s ends and discard empty tokens.', 'statement_tokens(text)',
    'return [clean for token in text.lower().split() if (clean:=token.strip(".,!?:;"))]',
    ["statement_tokens(' Red, CAR! ... ') == ['red','car']","statement_tokens('Blue-green?') == ['blue-green']"], 'Strip only the specified punctuation at token boundaries.');
  B('Text features','A word’s share of the statement','Return relative token frequencies in one token list; empty input returns an empty dict.', 'term_shares(tokens)',
    'return {token:count/len(tokens) for token,count in Counter(tokens).items()}',
    ["term_shares(['a','a','b']) == {'a':2/3,'b':1/3}",'term_shares([]) == {}'], 'Term frequency measures repeated occurrences within a document.');
  B('Text features','Count files containing a word','Return token-to-document-count dict from tokenized documents. Repetitions within a document count only once.', 'document_frequencies(documents)',
    'counts=Counter()\nfor document in documents: counts.update(set(document))\nreturn dict(counts)',
    ["document_frequencies([['a','a'],['a','b']]) == {'a':2,'b':1}",'document_frequencies([[]]) == {}'], 'Convert each document to a set before accumulating counts.');
  B('Text features','The bag of clues','Return token counts in the supplied vocabulary order; ignore unknown tokens.', 'bag_of_clues(tokens, vocabulary)',
    'counts=Counter(tokens)\nreturn [counts[word] for word in vocabulary]',
    ["bag_of_clues(['red','red','new'],['blue','red']) == [0,2]","bag_of_clues([],['x']) == [0]"], 'The feature vector must use the training vocabulary’s fixed order.');
  B('Distances','Overlap between two dossiers','Return Jaccard similarity of two sets of labels; two empty sets have similarity one.', 'jaccard_overlap(left, right)',
    'a,b=set(left),set(right)\nreturn len(a&b)/len(a|b) if a|b else 1.0',
    ['jaccard_overlap([1,2],[2,3]) == 1/3','jaccard_overlap([],[]) == 1','jaccard_overlap([1,1],[1]) == 1'], 'Jaccard similarity compares unique intersection and union sizes.');
  B('Distances','Mismatched feature positions','Return normalized Hamming distance for equally sized sequences; empty sequences have distance zero.', 'hamming_fraction(left, right)',
    'return sum(a!=b for a,b in zip(left,right))/len(left) if left else 0.0',
    ['hamming_fraction([1,0,1],[1,1,0]) == 2/3','hamming_fraction([],[]) == 0'], 'Hamming distance counts unequal positions rather than numeric magnitudes.');
  B('Time series','Trailing daily briefing','Return trailing means including the current value, using up to window observations at the beginning.', 'trailing_average(values, window)',
    'return [sum(values[max(0,i-window+1):i+1])/len(values[max(0,i-window+1):i+1]) for i in range(len(values))]',
    ['trailing_average([2,4,8],2) == [2,3,6]','trailing_average([1,3],5) == [1,2]'], 'A trailing window uses only the present and past.');
  B('Time series','Changes between reports','Return consecutive first differences values[i]-values[i-1].', 'first_changes(values)',
    'return [b-a for a,b in zip(values,values[1:])]',
    ['first_changes([4,7,6]) == [3,-1]','first_changes([5]) == []','first_changes([]) == []'], 'Differencing shortens the sequence by one.');
  B('Time series','Yesterday as a predictor','Return a lag-k feature with None for positions lacking history; k is a positive integer.', 'lagged_values(values, k)',
    'return [values[i-k] if i>=k else None for i in range(len(values))]',
    ['lagged_values([2,4,6],1) == [None,2,4]','lagged_values([2,4],5) == [None,None]'], 'The feature at position i must use position i-k, never a future row.');
  B('Time series','Compare with last season','Return values[i]-values[i-period] for positions with sufficient history.', 'seasonal_changes(values, period)',
    'return [values[i]-values[i-period] for i in range(period,len(values))]',
    ['seasonal_changes([1,5,2,8],2) == [1,3]','seasonal_changes([1,2],3) == []'], 'Seasonal differencing compares corresponding positions one period apart.');
  B('Time series','How many readings survived','Return counts of non-None observations in trailing windows including the current row.', 'rolling_available_counts(values, window)',
    'return [sum(x is not None for x in values[max(0,i-window+1):i+1]) for i in range(len(values))]',
    ['rolling_available_counts([1,None,0,4],2) == [1,1,1,2]','rolling_available_counts([None],3) == [0]'], 'Zero is an available reading; only None is missing.');
  B('Validation','Preserve the timeline','Split an already time-ordered sequence at a supplied integer cutoff; return (training_list, test_list).', 'chronological_split(values, cutoff)',
    'return list(values[:cutoff]),list(values[cutoff:])',
    ['chronological_split([1,2,3,4],3) == ([1,2,3],[4])','chronological_split([1,2],0) == ([],[1,2])'], 'Chronological evaluation keeps later observations outside training.');
  B('Validation','Keep related reports together','Given group labels and a collection of test groups, return (train_indices, test_indices) without mixing a group.', 'group_holdout(groups, test_groups)',
    'chosen=set(test_groups)\nreturn ([i for i,g in enumerate(groups) if g not in chosen],[i for i,g in enumerate(groups) if g in chosen])',
    ["group_holdout(['a','b','a','c'],['a']) == ([1,3],[0,2])","group_holdout(['a'],[]) == ([0],[])"], 'Split by group membership rather than by individual rows.');
  B('Reproducibility','A reproducible shuffle','Return a shuffled copy using a local random.Random(seed); do not change the input or global random state.', 'seeded_shuffle(values, seed)',
    'out=list(values)\nrandom.Random(seed).shuffle(out)\nreturn out',
    ['sorted(seeded_shuffle([1,2,3,4],7)) == [1,2,3,4]','seeded_shuffle(list(range(10)),7) == seeded_shuffle(list(range(10)),7)','seeded_shuffle([],3) == []'], 'A local random generator isolates randomness from the rest of the program.');
  B('Optimization','Pack the mini-batches','Return consecutive list batches of positive batch_size, retaining the final shorter batch.', 'mini_batches(values, batch_size)',
    'return [list(values[i:i+batch_size]) for i in range(0,len(values),batch_size)]',
    ['mini_batches([1,2,3,4,5],2) == [[1,2],[3,4],[5]]','mini_batches([],3) == []'], 'Advance by batch_size and allow slicing to handle the final remainder.');
  B('Class imbalance','Equal total class influence','Return balanced class weights n/(number_of_classes*class_count). Empty labels return an empty dict.', 'balanced_class_weights(labels)',
    'counts=Counter(labels)\nreturn {label:len(labels)/(len(counts)*count) for label,count in counts.items()}',
    ['balanced_class_weights([0,0,0,1]) == {0:2/3,1:2}','balanced_class_weights([]) == {}'], 'Each class receives the same total sample weight after reweighting.');
  B('Feature engineering','Add the constant term','Return a new matrix with a leading 1 added to each row.', 'with_intercept(rows)',
    'return [[1]+list(row) for row in rows]',
    ['with_intercept([[2,3],[4,5]]) == [[1,2,3],[1,4,5]]','with_intercept([[]]) == [[1]]'], 'The constant feature lets a linear model learn an intercept.');
  B('Feature engineering','Pairwise clue interactions','Return products x[i]*x[j] for all i<j, ordered by i then j; do not include squares.', 'pairwise_interactions(values)',
    'return [values[i]*values[j] for i in range(len(values)) for j in range(i+1,len(values))]',
    ['pairwise_interactions([2,3,4]) == [6,8,12]','pairwise_interactions([5]) == []'], 'Interactions capture relationships between distinct features.');
  B('Feature engineering','Powers of one clue','Return [1,x,x**2,...,x**degree] for a nonnegative integer degree.', 'polynomial_features(x, degree)',
    'return [x**power for power in range(degree+1)]',
    ['polynomial_features(2,3) == [1,2,4,8]','polynomial_features(-2,2) == [1,-2,4]','polynomial_features(5,0) == [1]'], 'Include the degree-zero constant term.');
  B('Feature engineering','Compress signed magnitudes','Apply sign(x)*log1p(abs(x)) to each value, preserving zero.', 'signed_log_features(values)',
    'return [math.copysign(math.log1p(abs(x)),x) if x else 0.0 for x in values]',
    ['signed_log_features([0]) == [0]','math.isclose(signed_log_features([-3,3])[0],-math.log(4))','signed_log_features([-3,3])[0] == -signed_log_features([-3,3])[1]'], 'A signed logarithm compresses both positive and negative tails.');
  B('Feature engineering','Cap the gradient signal','Return values clipped symmetrically to [-limit,limit], with nonnegative limit.', 'symmetric_clip(values, limit)',
    'return [max(-limit,min(limit,x)) for x in values]',
    ['symmetric_clip([-5,-1,2,9],3) == [-3,-1,2,3]','symmetric_clip([2,-2],0) == [0,0]'], 'Symmetric clipping preserves small values while bounding extremes.');
  B('Feature engineering','Bucket a continuous lead','Return bin indices equal to the number of sorted thresholds <= each value.', 'threshold_buckets(values, thresholds)',
    'return [sum(x>=threshold for threshold in thresholds) for x in values]',
    ['threshold_buckets([-1,0,5,10],[0,10]) == [0,1,1,2]','threshold_buckets([2,3],[]) == [0,0]'], 'Equality moves an observation into the bin to the right of a threshold.');
  B('Missing data','Preserve the missingness signal','Return a matrix of 1 for None entries and 0 otherwise, retaining the input shape.', 'missing_indicator_matrix(rows)',
    'return [[int(value is None) for value in row] for row in rows]',
    ['missing_indicator_matrix([[None,0],[2,None]]) == [[1,0],[0,1]]','missing_indicator_matrix([[]]) == [[]]'], 'Missingness indicators can preserve information lost during imputation.');
  B('Sequence features','Consecutive status streaks','Return the current run length at each position of a label sequence, resetting to one whenever the label changes.', 'status_run_lengths(labels)',
    'out=[]\nfor i,label in enumerate(labels):\n    out.append(out[-1]+1 if i and label==labels[i-1] else 1)\nreturn out',
    ["status_run_lengths(['a','a','b','b','a']) == [1,2,1,2,1]",'status_run_lengths([]) == []'], 'Track consecutive equality, not the label’s total frequency.');

  // INTERMEDIATE: explicit algorithms, transformations, and evaluation protocols.
  I('Linear regression','Recover the response line','Return (slope, intercept) for ordinary least squares with an intercept. Constant x produces slope zero and mean(y) as intercept.', 'fit_response_line(x, y)',
    'mx,my=statistics.mean(x),statistics.mean(y)\nden=sum((v-mx)**2 for v in x)\nslope=sum((a-mx)*(b-my) for a,b in zip(x,y))/den if den else 0.0\nreturn slope,my-slope*mx',
    ['fit_response_line([1,2,3],[3,5,7]) == (2,1)','fit_response_line([4,4],[2,6]) == (0,4)'], 'Center both variables; the centered cross-product divided by x scatter gives the slope.');
  I('Linear regression','Unequal reliability in a line','Return weighted least-squares (slope, intercept) for nonnegative weights with positive sum. Zero weighted x variance gives slope zero.', 'weighted_response_line(x, y, weights)',
    'total=sum(weights)\nmx=sum(a*w for a,w in zip(x,weights))/total\nmy=sum(b*w for b,w in zip(y,weights))/total\nden=sum(w*(a-mx)**2 for a,w in zip(x,weights))\nslope=sum(w*(a-mx)*(b-my) for a,b,w in zip(x,y,weights))/den if den else 0.0\nreturn slope,my-slope*mx',
    ['weighted_response_line([0,1,10],[1,3,999],[1,1,0]) == (2,1)','weighted_response_line([2,2],[1,3],[1,3]) == (0,2.5)'], 'Use weighted centers and weighted cross-products; zero-weight observations must not influence the fit.');
  I('Regularization','Shrink the lone coefficient','Return the no-intercept ridge coefficient minimizing sum((y-w*x)**2)+alpha*w**2. Return zero if the denominator is zero.', 'ridge_coefficient(x, y, alpha)',
    'den=sum(a*a for a in x)+alpha\nreturn sum(a*b for a,b in zip(x,y))/den if den else 0.0',
    ['ridge_coefficient([1,2],[2,4],5) == 1','ridge_coefficient([1,2],[2,4],0) == 2','ridge_coefficient([0],[4],0) == 0'], 'Ridge adds alpha to the squared-feature denominator.');
  I('Linear regression','Apply the coefficient file','Return predictions for a matrix, coefficient vector, and intercept.', 'linear_predictions(rows, coefficients, intercept)',
    'return [intercept+sum(x*w for x,w in zip(row,coefficients)) for row in rows]',
    ['linear_predictions([[1,2],[-1,3]],[2,-1],4) == [4,-1]','linear_predictions([[]],[],5) == [5]'], 'Each prediction is one row’s dot product plus the shared intercept.');
  I('Optimization','Differentiate the squared loss','Return the derivative with respect to w of mean((w*x-y)**2), with no intercept.', 'squared_loss_gradient(x, y, w)',
    'return 2*sum(a*(w*a-b) for a,b in zip(x,y))/len(x)',
    ['squared_loss_gradient([1,2],[2,4],0) == -10','squared_loss_gradient([1,2],[2,4],2) == 0'], 'Apply the chain rule and retain the factor of two from squaring.');
  I('Optimization','One step toward the line','Return updated (w,b) after one full-batch gradient descent step on mean squared error. Compute both gradients using the old parameters.', 'line_gradient_step(x, y, w, b, rate)',
    'errors=[w*a+b-target for a,target in zip(x,y)]\ndw=2*sum(e*a for e,a in zip(errors,x))/len(x)\ndb=2*sum(errors)/len(x)\nreturn w-rate*dw,b-rate*db',
    ['line_gradient_step([1,2],[3,5],0,0,0.1) == (1.3,0.8)','line_gradient_step([1,2],[3,5],2,1,0.1) == (2,1)'], 'Simultaneous updates prevent the new slope from contaminating the intercept gradient.');
  I('Optimization','Follow the loss downhill','Starting at w=0, perform steps gradient updates for the no-intercept mean squared error and return w.', 'fit_scalar_gradient(x, y, rate, steps)',
    'w=0.0\nfor _ in range(steps):\n    grad=2*sum(a*(w*a-b) for a,b in zip(x,y))/len(x)\n    w-=rate*grad\nreturn w',
    ['fit_scalar_gradient([1],[2],0.5,1) == 2','fit_scalar_gradient([1],[2],0.1,0) == 0','abs(fit_scalar_gradient([1],[2],0.1,100)-2) < 1e-8'], 'Recompute predictions and the gradient at each iteration.');
  I('Logistic regression','The logistic gradient ledger','Return gradients (dw, db) of average binary cross entropy for scalar x and parameters w,b. Inputs keep logits within [-30,30].', 'logistic_gradient(x, y, w, b)',
    'errors=[1/(1+math.exp(-(w*a+b)))-target for a,target in zip(x,y)]\nreturn sum(e*a for e,a in zip(errors,x))/len(x),sum(errors)/len(x)',
    ['logistic_gradient([0,2],[0,1],0,0) == (-0.5,0)','logistic_gradient([1,1],[1,1],0,0) == (-0.5,-0.5)'], 'The sigmoid and cross-entropy derivatives simplify to predicted probability minus label.');
  I('Logistic regression','Turn a feature row into a risk','Return positive-class probabilities for matrix rows using coefficients and intercept; use stable sigmoid arithmetic.', 'logistic_risks(rows, coefficients, intercept)',
    'out=[]\nfor row in rows:\n    z=intercept+sum(x*w for x,w in zip(row,coefficients))\n    out.append(1/(1+math.exp(-z)) if z>=0 else math.exp(z)/(1+math.exp(z)))\nreturn out',
    ['logistic_risks([[0],[1000],[-1000]],[1],0) == [0.5,1,0]','logistic_risks([[]],[],0) == [0.5]'], 'Compute the linear score first, then apply a numerically stable sigmoid.');
  I('Linear classifiers','Correct a perceptron mistake','For y in {-1,1}, update w and b by rate*y*x and rate*y when y*(w dot x+b)<=0; otherwise return unchanged copies.', 'perceptron_update(weights, intercept, row, label, rate)',
    'margin=label*(sum(w*x for w,x in zip(weights,row))+intercept)\nif margin<=0: return [w+rate*label*x for w,x in zip(weights,row)],intercept+rate*label\nreturn list(weights),intercept',
    ['perceptron_update([0,0],0,[2,1],1,0.5) == ([1,0.5],0.5)','perceptron_update([1],0,[2],1,1) == ([1],0)'], 'Only misclassified or zero-margin observations trigger an update.');
  I('Neighbors','Find the closest recorded lead','Return the index of the Euclidean-nearest matrix row to a query. Break ties by smaller index.', 'nearest_record(rows, query)',
    'return min(range(len(rows)),key=lambda i:sum((a-b)**2 for a,b in zip(rows[i],query)))',
    ['nearest_record([[0,0],[3,4],[2,2]],[2,3]) == 2','nearest_record([[0],[2]],[1]) == 0'], 'Squared distances preserve ordering and avoid unnecessary square roots.');
  I('Neighbors','A neighborhood majority','Return a k-nearest-neighbor classification for string labels. Distance ties favor earlier rows; vote ties favor alphabetically smaller labels.', 'neighbor_vote(rows, labels, query, k)',
    'order=sorted(range(len(rows)),key=lambda i:(sum((a-b)**2 for a,b in zip(rows[i],query)),i))[:k]\ncounts=Counter(labels[i] for i in order)\nreturn min(counts,key=lambda label:(-counts[label],label))',
    ["neighbor_vote([[0],[1],[9]],['a','a','b'],[2],3) == 'a'","neighbor_vote([[0],[2]],['z','a'],[1],2) == 'a'"], 'Separate neighbor selection from majority voting and specify both tie policies.');
  I('Neighbors','Estimate from nearby outcomes','Return the mean target of the k closest rows using squared Euclidean distance and index ties.', 'neighbor_estimate(rows, targets, query, k)',
    'order=sorted(range(len(rows)),key=lambda i:(sum((a-b)**2 for a,b in zip(rows[i],query)),i))[:k]\nreturn sum(targets[i] for i in order)/len(order)',
    ['neighbor_estimate([[0],[2],[10]],[2,6,99],[1],2) == 4','neighbor_estimate([[1]],[7],[8],1) == 7'], 'Regression averages the selected target values rather than taking a class vote.');
  I('Linear classifiers','Nearest class center','Compute per-class coordinate means and return the label whose centroid is nearest to query. Labels are strings; ties break alphabetically.', 'centroid_classify(rows, labels, query)',
    'centers={}\nfor label in sorted(set(labels)):\n    subset=[row for row,y in zip(rows,labels) if y==label]\n    centers[label]=[statistics.mean(column) for column in zip(*subset)]\nreturn min(centers,key=lambda label:(sum((a-b)**2 for a,b in zip(centers[label],query)),label))',
    ["centroid_classify([[0],[2],[8],[10]],['a','a','b','b'],[7]) == 'b'","centroid_classify([[0],[2]],['z','a'],[1]) == 'a'"], 'Represent each class by its average feature vector before comparing distances.');
  I('Naive Bayes','A Gaussian evidence density','Return the univariate normal density at x for supplied mean and strictly positive variance.', 'gaussian_density(x, mean, variance)',
    'return math.exp(-(x-mean)**2/(2*variance))/math.sqrt(2*math.pi*variance)',
    ['math.isclose(gaussian_density(0,0,1),1/math.sqrt(2*math.pi))','gaussian_density(-2,0,3) == gaussian_density(2,0,3)','gaussian_density(0,0,1) > gaussian_density(1,0,1)'], 'The normal density uses variance in the exponent and standard deviation in normalization.');
  I('Naive Bayes','Fit the class distributions','For scalar observations and labels, return label -> (prior, mean, population_variance+epsilon), using epsilon>0.', 'gaussian_class_statistics(values, labels, epsilon)',
    'out={}\nfor label in set(labels):\n    subset=[x for x,y in zip(values,labels) if y==label]\n    mean=statistics.mean(subset)\n    out[label]=(len(subset)/len(values),mean,sum((x-mean)**2 for x in subset)/len(subset)+epsilon)\nreturn out',
    ["gaussian_class_statistics([1,3,8],['a','a','b'],1) == {'a':(2/3,2,2),'b':(1/3,8,1)}","gaussian_class_statistics([4],['x'],0.1)['x'] == (1,4,0.1)"], 'Variance smoothing avoids zero-density divisions for constant classes.');
  I('Naive Bayes','Smooth unseen categorical evidence','Given category counts and an explicit vocabulary containing the queried category, return its add-alpha probability.', 'smoothed_category_probability(counts, category, vocabulary, alpha)',
    'return (counts.get(category,0)+alpha)/(sum(counts.values())+alpha*len(vocabulary))',
    ["smoothed_category_probability({'a':3},'b',['a','b'],1) == 0.2","smoothed_category_probability({},'a',['a','b'],1) == 0.5"], 'Add smoothing mass for every possible category, including unseen ones.');
  I('Naive Bayes','Score a bag of words in log space','Return log(prior)+sum(count_i*log(prob_i)) for positive prior and token probabilities.', 'multinomial_log_score(counts, probabilities, prior)',
    'return math.log(prior)+sum(count*math.log(p) for count,p in zip(counts,probabilities))',
    ['math.isclose(multinomial_log_score([2,1],[0.5,0.25],0.5),math.log(0.03125))','multinomial_log_score([0,0],[0.2,0.8],0.5) == math.log(0.5)'], 'Adding log probabilities prevents long documents from underflowing.');
  I('Naive Bayes','Normalize competing log evidence','Return a dict of posterior probabilities from a nonempty label-to-log-score dict.', 'normalize_log_evidence(log_scores)',
    'peak=max(log_scores.values())\nweights={label:math.exp(score-peak) for label,score in log_scores.items()}\ntotal=sum(weights.values())\nreturn {label:w/total for label,w in weights.items()}',
    ["normalize_log_evidence({'a':-1000,'b':-1000}) == {'a':0.5,'b':0.5}","normalize_log_evidence({'only':-9999}) == {'only':1}"], 'A stable log-space normalization is softmax applied across classes.');
  I('Decision trees','Find a one-cut regression rule','For scalar x with at least two distinct values, return the midpoint threshold minimizing within-child squared error. Threshold ties choose the smaller value.', 'best_regression_stump(x, y)',
    'unique=sorted(set(x))\nthresholds=[(a+b)/2 for a,b in zip(unique,unique[1:])]\ndef loss(t):\n    groups=[[b for a,b in zip(x,y) if (a<=t)==side] for side in [True,False]]\n    return sum(sum((v-statistics.mean(g))**2 for v in g) for g in groups)\nreturn min(thresholds,key=lambda t:(loss(t),t))',
    ['best_regression_stump([0,1,2,3],[0,0,10,10]) == 1.5','best_regression_stump([0,1,2],[2,2,2]) == 0.5'], 'Candidate splits lie between distinct sorted feature values; score both child residual sums.');
  I('Decision trees','Information gained by a split','Return parent entropy minus weighted child entropy from lists of class counts; child totals sum to the parent total.', 'information_gain(parent, children)',
    'def entropy(counts):\n    total=sum(counts)\n    return -sum((c/total)*math.log2(c/total) for c in counts if c) if total else 0\nreturn entropy(parent)-sum(sum(child)/sum(parent)*entropy(child) for child in children)',
    ['information_gain([2,2],[[2,0],[0,2]]) == 1','information_gain([2,2],[[1,1],[1,1]]) == 0'], 'Weight each child’s uncertainty by its share of observations.');
  I('Decision trees','Weighted impurity after branching','Return the sample-weighted Gini impurity of child class-count lists; all-empty children return zero.', 'split_gini(children)',
    'total=sum(sum(child) for child in children)\nif not total: return 0.0\nreturn sum(sum(c)/total*(1-sum((n/sum(c))**2 for n in c)) for c in children if sum(c))',
    ['split_gini([[2,2],[4,0]]) == 0.25','split_gini([[0,0],[0,0]]) == 0','split_gini([[2,0],[0,3]]) == 0'], 'Use child sample counts as weights; a small impure child should not dominate.');
  I('Decision trees','The leaf’s optimal prediction','For nonempty targets and loss equal to squared or absolute, return the constant minimizing that loss.', 'optimal_leaf_value(targets, loss)',
    'return statistics.mean(targets) if loss=="squared" else statistics.median(targets)',
    ["optimal_leaf_value([1,2,99],'absolute') == 2","optimal_leaf_value([1,2,99],'squared') == 34"], 'Squared error is minimized by the mean, whereas absolute error is minimized by a median.');
  I('Clustering','Assign each clue to a center','Return the nearest centroid index for every row using squared Euclidean distance; ties favor smaller index.', 'cluster_assignments(rows, centers)',
    'return [min(range(len(centers)),key=lambda i:sum((a-b)**2 for a,b in zip(row,centers[i]))) for row in rows]',
    ['cluster_assignments([[0],[4],[9]],[[1],[8]]) == [0,0,1]','cluster_assignments([[2]],[[0],[4]]) == [0]'], 'The assignment step keeps centers fixed while choosing each observation’s nearest center.');
  I('Clustering','Move the cluster centers','Return updated coordinate means from assignments and old centers. Preserve an old center when its cluster receives no rows.', 'update_centers(rows, assignments, old_centers)',
    'out=[]\nfor i,old in enumerate(old_centers):\n    members=[row for row,label in zip(rows,assignments) if label==i]\n    out.append([statistics.mean(c) for c in zip(*members)] if members else list(old))\nreturn out',
    ['update_centers([[0,2],[2,4]],[0,0],[[9,9],[7,7]]) == [[1,3],[7,7]]','update_centers([[3]],[1],[[0],[0]]) == [[0],[3]]'], 'Empty clusters need an explicit policy instead of a divide-by-zero failure.');
  I('Clustering','Measure the compactness','Return total within-cluster squared distance for rows, assigned indices, and centers.', 'cluster_inertia(rows, assignments, centers)',
    'return sum(sum((x-c)**2 for x,c in zip(row,centers[label])) for row,label in zip(rows,assignments))',
    ['cluster_inertia([[0],[2],[9]],[0,0,1],[[1],[9]]) == 2','cluster_inertia([[2,3]],[0],[[2,3]]) == 0'], 'K-means minimizes the sum of squared distances, not their average or square root.');
  I('Clustering','Choose an observed representative','Return the index whose row minimizes total Euclidean distance to all rows; ties favor smaller index.', 'medoid_index(rows)',
    'def cost(i):\n    return sum(math.sqrt(sum((a-b)**2 for a,b in zip(rows[i],row))) for row in rows)\nreturn min(range(len(rows)),key=lambda i:(cost(i),i))',
    ['medoid_index([[0],[2],[9]]) == 1','medoid_index([[0],[2]]) == 0'], 'A medoid must be an actual observation, unlike a centroid.');
  I('Clustering','Single-link cluster distance','Return the minimum Euclidean distance between any pair of rows from two nonempty clusters.', 'single_link_distance(left, right)',
    'return min(math.sqrt(sum((a-b)**2 for a,b in zip(x,y))) for x in left for y in right)',
    ['single_link_distance([[0],[5]],[[7],[10]]) == 2','single_link_distance([[0,0]],[[3,4]]) == 5'], 'Single linkage connects clusters using their closest pair of points.');
  I('Clustering metrics','Purity of discovered groups','Return cluster purity: sum the largest true-label count inside each predicted cluster, then divide by n.', 'cluster_purity(truth, clusters)',
    'return sum(max(Counter(y for y,c in zip(truth,clusters) if c==label).values()) for label in set(clusters))/len(truth)',
    ['cluster_purity([0,0,1,1],[0,0,0,1]) == 0.75','cluster_purity([0,1],[7,7]) == 0.5'], 'Purity allows multiple discovered clusters to share the same majority class.');
  I('Clustering metrics','Agreement between pairs','Return Rand index: the fraction of unordered pairs on which truth and cluster labels agree about togetherness. Fewer than two rows return one.', 'rand_agreement(truth, clusters)',
    'pairs=list(combinations(range(len(truth)),2))\nreturn sum((truth[i]==truth[j])==(clusters[i]==clusters[j]) for i,j in pairs)/len(pairs) if pairs else 1.0',
    ['rand_agreement([0,0,1],[4,4,9]) == 1','rand_agreement([0,0,1],[4,9,9]) == 1/3','rand_agreement([0],[2]) == 1'], 'Both same-cluster and different-cluster agreements count in the Rand index.');

  I('Clustering metrics','A single point’s silhouette','Given mean within-cluster distance a and nearest-other-cluster mean distance b, return (b-a)/max(a,b), with zero when both are zero.', 'point_silhouette(a, b)',
    'return (b-a)/max(a,b) if max(a,b) else 0.0',['point_silhouette(1,4) == 0.75','point_silhouette(4,1) == -0.75','point_silhouette(0,0) == 0'], 'The sign reveals whether another cluster is closer on average.');
  I('Text features','Discount ubiquitous words','Return smoothed inverse document frequencies log((1+n)/(1+df))+1 in the supplied vocabulary order.', 'smoothed_idf(documents, vocabulary)',
    'return [math.log((1+len(documents))/(1+sum(word in set(doc) for doc in documents)))+1 for word in vocabulary]',
    ["smoothed_idf([['a'],['a']],['a']) == [1]","math.isclose(smoothed_idf([['a'],[]],['z'])[0],math.log(3)+1)"], 'Document frequency counts files containing a token; smoothing keeps unseen vocabulary finite.');
  I('Text features','Weight the distinctive words','Return raw-count TF-IDF values for a token list, fixed vocabulary, and aligned IDF values.', 'tfidf_vector(tokens, vocabulary, idf)',
    'counts=Counter(tokens)\nreturn [counts[word]*weight for word,weight in zip(vocabulary,idf)]',
    ["tfidf_vector(['a','a','new'],['a','b'],[2,3]) == [4,0]","tfidf_vector([],['a'],[5]) == [0]"], 'Multiply raw token counts by the training corpus’s IDF weights.');
  I('Text features','Normalize a document direction','Return a vector divided by its L2 norm; return matching zeros for a zero vector.', 'unit_document_vector(values)',
    'length=math.sqrt(sum(x*x for x in values))\nreturn [x/length for x in values] if length else [0.0]*len(values)',
    ['unit_document_vector([3,4]) == [0.6,0.8]','unit_document_vector([0,0]) == [0,0]'], 'L2 normalization makes cosine comparisons independent of document magnitude.');
  I('Text features','Preserve short phrases','Return contiguous token n-grams as tuples for a positive n, preserving order.', 'token_ngrams(tokens, n)',
    'return [tuple(tokens[i:i+n]) for i in range(len(tokens)-n+1)]',
    ["token_ngrams(['red','car','left'],2) == [('red','car'),('car','left')]","token_ngrams(['a'],2) == []"], 'Slide a fixed-width window one token at a time.');
  I('Text features','Character-level traces','Lowercase text, remove all whitespace, and return a dict of contiguous character n-gram counts.', 'character_traces(text, n)',
    'clean="".join(text.lower().split())\nreturn dict(Counter(clean[i:i+n] for i in range(len(clean)-n+1)))',
    ["character_traces('Aa A',2) == {'aa':2}","character_traces('A bA',2) == {'ab':1,'ba':1}"], 'Character features can capture patterns even when whole words are unfamiliar.');
  I('Text features','A deterministic hashing trick','Hash each UTF-8 token with SHA-256, use the first eight hex digits modulo width, and return unsigned occurrence counts.', 'hashed_tokens(tokens, width)',
    'import hashlib\nout=[0]*width\nfor token in tokens:\n    index=int(hashlib.sha256(token.encode()).hexdigest()[:8],16)%width\n    out[index]+=1\nreturn out',
    ["hashed_tokens(['a','b','a'],1) == [3]","sum(hashed_tokens(['x','y','x'],7)) == 3","hashed_tokens(['x'],7) == hashed_tokens(['x'],7)"], 'Use a stable digest rather than Python’s process-randomized hash.');
  I('Information retrieval','Saturate a term’s influence','Return a single BM25 term score idf*tf*(k1+1)/(tf+k1*(1-b+b*length/avg_length)); inputs have positive average length.', 'bm25_term(tf, length, avg_length, idf, k1, b)',
    'return idf*tf*(k1+1)/(tf+k1*(1-b+b*length/avg_length)) if tf else 0.0',
    ['bm25_term(1,10,10,2,1.5,0.75) == 2','bm25_term(0,10,10,2,1.5,0.75) == 0','bm25_term(2,10,10,1,1,0) == 4/3'], 'BM25 gives diminishing returns to repeated terms and adjusts for document length.');
  I('Ranking metrics','Precision of the shortlist','Return relevant items among the first k ranked IDs divided by k. Rankings have unique IDs and at least k items.', 'precision_at_k(ranked, relevant, k)',
    'chosen=set(relevant)\nreturn sum(item in chosen for item in ranked[:k])/k',
    ['precision_at_k([1,2,3],[1,3],2) == 0.5','precision_at_k([1,2],[9],2) == 0'], 'Precision asks how much of the reviewed shortlist is relevant.');
  I('Ranking metrics','Coverage of relevant evidence','Return the fraction of all relevant IDs present in the first k ranked IDs. No relevant IDs yields zero.', 'recall_at_k(ranked, relevant, k)',
    'wanted=set(relevant)\nreturn len(set(ranked[:k])&wanted)/len(wanted) if wanted else 0.0',
    ['recall_at_k([1,2,3],[1,3,5],2) == 1/3','recall_at_k([1],[],1) == 0'], 'Recall’s denominator is all relevant evidence, not the shortlist size.');
  I('Ranking metrics','How soon the first lead appears','Return reciprocal rank of the first relevant result, or zero when no relevant ID appears.', 'reciprocal_rank(ranked, relevant)',
    'wanted=set(relevant)\nreturn next((1/(i+1) for i,item in enumerate(ranked) if item in wanted),0.0)',
    ['reciprocal_rank([3,4,5],[4,5]) == 0.5','reciprocal_rank([1,2],[3]) == 0'], 'Only the first relevant result contributes to reciprocal rank.');
  I('Ranking metrics','Average precision across relevant hits','Return average precision from unique ranked IDs and relevant IDs, dividing by all relevant IDs even if some are absent.', 'ranking_average_precision(ranked, relevant)',
    'wanted=set(relevant)\nif not wanted: return 0.0\nhits=0; total=0.0\nfor i,item in enumerate(ranked,1):\n    if item in wanted:\n        hits+=1\n        total+=hits/i\nreturn total/len(wanted)',
    ['math.isclose(ranking_average_precision([1,2,3],[1,3]),5/6)','ranking_average_precision([1],[1,2]) == 0.5','ranking_average_precision([],[]) == 0'], 'Accumulate precision only at relevant ranks and penalize unretrieved relevant items.');
  I('Ranking metrics','Discount late discoveries','Return DCG using gain 2**relevance-1 and rank discount log2(rank+1), with rank starting at one.', 'discounted_gain(relevances)',
    'return sum((2**rel-1)/math.log2(i+2) for i,rel in enumerate(relevances))',
    ['discounted_gain([3,0,1]) == 7.5','discounted_gain([0,0]) == 0'], 'Higher relevance earns nonlinear gain while later ranks receive a logarithmic discount.');
  I('Ranking metrics','Compare with the ideal ranking','Return NDCG at k for a relevance list, with ideal order obtained by descending relevance. An all-zero ideal has score zero.', 'normalized_dcg(relevances, k)',
    'def dcg(items): return sum((2**r-1)/math.log2(i+2) for i,r in enumerate(items[:k]))\nideal=dcg(sorted(relevances,reverse=True))\nreturn dcg(relevances)/ideal if ideal else 0.0',
    ['normalized_dcg([3,2,0],3) == 1','normalized_dcg([0,0],2) == 0','normalized_dcg([0,3],1) == 0'], 'Normalize against the best possible arrangement of the same relevance labels.');
  I('Recommendation','Avoid a one-note shortlist','Return the fraction of distinct categories in a nonempty recommendation category list.', 'shortlist_diversity(categories)',
    'return len(set(categories))/len(categories)',
    ["shortlist_diversity(['a','a','b','c']) == 0.75","shortlist_diversity(['a','a']) == 0.5"], 'This simple diversity measure counts category coverage relative to list length.');
  I('Recommendation','Popular unseen items','Given item-to-count mapping and seen IDs, return up to k unseen IDs by decreasing count then alphabetical ID.', 'popular_unseen(counts, seen, k)',
    'blocked=set(seen)\nreturn sorted((item for item in counts if item not in blocked),key=lambda item:(-counts[item],item))[:k]',
    ["popular_unseen({'a':3,'b':5,'c':5},['b'],2) == ['c','a']","popular_unseen({'a':1},['a'],3) == []"], 'Filter consumed items before ranking candidates.');
  I('Recommendation','A weighted neighbor rating','Return a similarity-weighted mean rating, using only strictly positive similarities. Return fallback if no positive weights exist.', 'neighbor_rating(ratings, similarities, fallback)',
    'pairs=[(r,s) for r,s in zip(ratings,similarities) if s>0]\nreturn sum(r*s for r,s in pairs)/sum(s for _,s in pairs) if pairs else fallback',
    ['neighbor_rating([1,5,99],[1,3,-2],3) == 4','neighbor_rating([2],[-1],3) == 3'], 'Discard unsupported negative-weight evidence and define a cold-start fallback.');
  I('Association rules','Joint support in case baskets','Return the fraction of transaction sets containing every requested item; empty transactions return zero.', 'itemset_support(transactions, items)',
    'wanted=set(items)\nreturn sum(wanted<=set(t) for t in transactions)/len(transactions) if transactions else 0.0',
    ["itemset_support([['a','b'],['a'],['b']],['a','b']) == 1/3","itemset_support([['a']],[]) == 1",'itemset_support([],[]) == 0'], 'An itemset is supported only when all its items occur in the same transaction.');
  I('Association rules','Lift beyond coincidence','Given supports P(A), P(B), and P(A and B), return lift; zero marginal support returns None.', 'association_lift(support_a, support_b, joint)',
    'return joint/(support_a*support_b) if support_a*support_b else None',
    ['association_lift(0.5,0.5,0.5) == 2','association_lift(0.2,0.5,0.1) == 1','association_lift(0,0.5,0) is None'], 'Lift compares observed co-occurrence with what independence predicts.');
  I('Probability estimation','Add prior mass to counts','Return a probability vector after adding alpha>0 to every nonnegative class count.', 'laplace_distribution(counts, alpha)',
    'den=sum(counts)+alpha*len(counts)\nreturn [(c+alpha)/den for c in counts]',
    ['laplace_distribution([3,0],1) == [0.8,0.2]','laplace_distribution([0,0],1) == [0.5,0.5]'], 'Smoothing prevents unseen classes from receiving exactly zero probability.');
  I('Missing data','Impute from training evidence','Fit per-column means from train, ignoring None, and replace missing entries in test. Use zero for entirely missing training columns.', 'training_mean_impute(train, test)',
    'means=[]\nfor column in zip(*train):\n    observed=[x for x in column if x is not None]\n    means.append(statistics.mean(observed) if observed else 0.0)\nreturn [[means[j] if x is None else x for j,x in enumerate(row)] for row in test]',
    ['training_mean_impute([[1,None],[3,None]],[[None,5],[10,None]]) == [[2,5],[10,0]]','training_mean_impute([[2]],[[4]]) == [[4]]'], 'Learn imputation values only from training rows to avoid test leakage.');
  I('Missing data','Carry the last known reading','Forward-fill None values, leaving leading missing values as None.', 'forward_fill(values)',
    'last=None; out=[]\nfor value in values:\n    if value is not None: last=value\n    out.append(last)\nreturn out',
    ['forward_fill([None,2,None,0,None]) == [None,2,2,0,0]','forward_fill([None,None]) == [None,None]'], 'Only past observations can fill a causal forward pass.');
  I('Missing data','Interpolate interior gaps','Linearly interpolate None values between observed endpoints. Preserve leading and trailing None values.', 'interpolate_interior(values)',
    'out=list(values)\nknown=[i for i,x in enumerate(values) if x is not None]\nfor left,right in zip(known,known[1:]):\n    for i in range(left+1,right):\n        out[i]=values[left]+(values[right]-values[left])*(i-left)/(right-left)\nreturn out',
    ['interpolate_interior([None,2,None,None,8,None]) == [None,2,4,6,8,None]','interpolate_interior([None,3,None]) == [None,3,None]'], 'Interpolate only bounded gaps; extrapolation requires a different assumption.');
  I('Robust scaling','Center on a resistant statistic','Transform values using supplied training median and IQR; a zero IQR produces zeros.', 'robust_feature_scale(values, median, iqr)',
    'return [(x-median)/iqr for x in values] if iqr else [0.0]*len(values)',
    ['robust_feature_scale([0,4,100],4,4) == [-1,0,24]','robust_feature_scale([5,5],5,0) == [0,0]'], 'Median and IQR provide a scaling reference less sensitive to extreme training values.');
  I('Power transforms','The Box–Cox branch','For strictly positive values, return Box–Cox transforms using (x**lam-1)/lam, or log(x) when lam is zero.', 'box_cox_values(values, lam)',
    'return [math.log(x) if lam==0 else (x**lam-1)/lam for x in values]',
    ['box_cox_values([1,4],0.5) == [0,2]','box_cox_values([1],0) == [0]','box_cox_values([1,3],1) == [0,2]'], 'The logarithmic branch is the limiting case as lambda approaches zero.');
  I('Power transforms','A transform that accepts negatives','Apply the Yeo–Johnson transform with parameter lam, including its logarithmic branches at lam=0 for nonnegative x and lam=2 for negative x.', 'yeo_johnson_values(values, lam)',
    'out=[]\nfor x in values:\n    if x>=0: out.append(math.log1p(x) if lam==0 else ((x+1)**lam-1)/lam)\n    else: out.append(-math.log1p(-x) if lam==2 else -((1-x)**(2-lam)-1)/(2-lam))\nreturn out',
    ['yeo_johnson_values([-2,0,3],1) == [-2,0,3]','math.isclose(yeo_johnson_values([-3],2)[0],-math.log(4))','math.isclose(yeo_johnson_values([3],0)[0],math.log(4))'], 'Use separate positive and negative branches so the transform is defined across zero.');
  I('Scaling','Fit every feature’s range','Fit column minima/maxima from train, then min-max transform test without clipping. Constant training columns map to zero.', 'matrix_range_transform(train, test)',
    'bounds=[(min(c),max(c)) for c in zip(*train)]\nreturn [[(x-lo)/(hi-lo) if hi!=lo else 0.0 for x,(lo,hi) in zip(row,bounds)] for row in test]',
    ['matrix_range_transform([[0,5],[10,5]],[[5,9],[20,5]]) == [[0.5,0],[2,0]]','matrix_range_transform([[1]],[[7]]) == [[0]]'], 'Fit one range per feature and reuse it for every future row.');
  I('Categorical features','Drop one redundant indicator','Return one-hot rows using the supplied category order but omit its first category. Unknown labels also produce all-zero rows.', 'reference_one_hot(labels, categories)',
    'return [[int(label==category) for category in categories[1:]] for label in labels]',
    ["reference_one_hot(['a','b','new'],['a','b','c']) == [[0,0],[1,0],[0,0]]","reference_one_hot(['x'],['x']) == [[]]"], 'A reference category removes one redundant column when an intercept is present.');
  I('Categorical features','Encode by training frequency','Return relative training-label frequencies for test labels; unseen test labels map to zero.', 'frequency_encode(train_labels, test_labels)',
    'counts=Counter(train_labels)\nreturn [counts[label]/len(train_labels) if train_labels else 0.0 for label in test_labels]',
    ["frequency_encode(['a','a','b'],['b','new','a']) == [1/3,0,2/3]","frequency_encode([],['x']) == [0]"], 'Fit frequencies on training data and use a defined unknown-category value.');
  I('Categorical features','Smooth a category’s target mean','Using training labels/targets, encode test labels as (category_sum+alpha*global_mean)/(category_count+alpha); unseen categories use the global mean. alpha is positive.', 'smoothed_target_encode(train_labels, targets, test_labels, alpha)',
    'global_mean=statistics.mean(targets)\ncounts=Counter(train_labels); sums=Counter()\nfor label,y in zip(train_labels,targets): sums[label]+=y\nreturn [(sums[label]+alpha*global_mean)/(counts[label]+alpha) for label in test_labels]',
    ["all(math.isclose(a,b) for a,b in zip(smoothed_target_encode(['a','a','b'],[0,1,1],['a','new'],1),[5/9,2/3]))","smoothed_target_encode(['x'],[4],['x','z'],2) == [4,4]"], 'Shrink sparse categories toward the global mean; use a separate out-of-fold strategy when encoding training rows.');

  I('Feature engineering','Center within a known group','Fit per-group means from training values/groups and center test values by their group mean. Unseen groups use the global training mean.', 'group_center(train_values, train_groups, test_values, test_groups)',
    'means={g:statistics.mean(x for x,label in zip(train_values,train_groups) if label==g) for g in set(train_groups)}\nglobal_mean=statistics.mean(train_values)\nreturn [x-means.get(g,global_mean) for x,g in zip(test_values,test_groups)]',
    ["group_center([1,3,8],['a','a','b'],[5,9],['a','new']) == [3,5]","group_center([2],['a'],[2],['a']) == [0]"], 'Fit group effects on training rows and provide a global fallback for unseen groups.');
  I('Temporal features','Weekday of the incident','Return weekday integers Monday=0 through Sunday=6 for ISO YYYY-MM-DD strings.', 'incident_weekdays(dates)',
    'from datetime import date\nreturn [date.fromisoformat(value).weekday() for value in dates]',
    ["incident_weekdays(['2024-01-01','2024-01-07']) == [0,6]","incident_weekdays(['2024-02-29']) == [3]"], 'Parse calendar dates rather than inferring weekdays from day-of-month.');
  I('Geospatial features','Distance across the globe','Return haversine great-circle distance in kilometers between (latitude,longitude) degree pairs, using Earth radius 6371 km.', 'haversine_km(left, right)',
    'lat1,lon1=map(math.radians,left); lat2,lon2=map(math.radians,right)\na=math.sin((lat2-lat1)/2)**2+math.cos(lat1)*math.cos(lat2)*math.sin((lon2-lon1)/2)**2\nreturn 2*6371*math.asin(math.sqrt(min(1,max(0,a))))',
    ['haversine_km((0,0),(0,0)) == 0','math.isclose(haversine_km((0,0),(0,90)),6371*math.pi/2)'], 'Convert degrees to radians and use spherical, not planar, geometry.');
  I('Rank statistics','Shared ranks for tied evidence','Return one-based ranks in original order, assigning each tied group the average of its occupied ranks.', 'average_ranks(values)',
    'ordered=sorted(values)\nlookup={v:statistics.mean(i+1 for i,x in enumerate(ordered) if x==v) for v in set(values)}\nreturn [lookup[v] for v in values]',
    ['average_ranks([8,2,2,5]) == [4,1.5,1.5,3]','average_ranks([4,4,4]) == [2,2,2]'], 'Ties share the mean rank instead of receiving an arbitrary ordering.');
  I('Quantile transforms','Map to training percentiles','Return empirical-CDF values for each test value, using the fraction of nonempty training observations <= it.', 'training_cdf_transform(train, test)',
    'return [sum(v<=x for v in train)/len(train) for x in test]',
    ['training_cdf_transform([1,2,2,4],[0,2,5]) == [0,0.75,1]','training_cdf_transform([3],[3]) == [1]'], 'Compute percentile positions against the fixed training distribution.');
  I('Robust preprocessing','Fit clipping bounds on training','Compute linear quantiles at q and 1-q from nonempty train, then clamp each test value to those bounds; 0<=q<=0.5.', 'training_quantile_clip(train, test, q)',
    'ordered=sorted(train)\ndef quantile(p):\n    pos=p*(len(ordered)-1); lo=math.floor(pos); hi=math.ceil(pos)\n    return ordered[lo]+(ordered[hi]-ordered[lo])*(pos-lo)\nlow,high=quantile(q),quantile(1-q)\nreturn [min(high,max(low,x)) for x in test]',
    ['training_quantile_clip([0,10,20,30],[-99,15,99],1/3) == [10,15,20]','training_quantile_clip([5],[0,9],0.2) == [5,5]'], 'Training quantiles define reusable clipping limits; test extremes must not move them.');
  I('Feature selection','Find duplicated sensors','Return first-occurrence column indices after removing columns identical across every row of a nonempty matrix.', 'unique_column_indices(rows)',
    'seen=set(); keep=[]\nfor j,column in enumerate(zip(*rows)):\n    if column not in seen:\n        seen.add(column); keep.append(j)\nreturn keep',
    ['unique_column_indices([[1,2,1],[3,4,3]]) == [0,1]','unique_column_indices([[1,1,1]]) == [0]'], 'Compare whole column vectors, retaining the earliest representative.');
  I('Feature selection','Greedy correlation pruning','Given a square correlation matrix, process columns in order and keep a column only when its absolute correlation with every earlier kept column is <= threshold.', 'prune_correlated(correlation, threshold)',
    'kept=[]\nfor j in range(len(correlation)):\n    if all(abs(correlation[j][i])<=threshold for i in kept): kept.append(j)\nreturn kept',
    ['prune_correlated([[1,.95,.2],[.95,1,.1],[.2,.1,1]],.9) == [0,2]','prune_correlated([[1,-.9],[-.9,1]],.9) == [0,1]'], 'Compare with retained columns only and treat strong negative correlation as redundant too.');
  I('Validation','A deterministic stratified holdout','For each distinct string class in sorted order, take its first test_per_class indices as test and the rest as train. Return both combined index lists sorted.', 'stratified_holdout(labels, test_per_class)',
    'test=set()\nfor label in sorted(set(labels)):\n    test.update([i for i,y in enumerate(labels) if y==label][:test_per_class])\nreturn [i for i in range(len(labels)) if i not in test],sorted(test)',
    ["stratified_holdout(['a','b','a','b'],1) == ([2,3],[0,1])","stratified_holdout(['a','b'],0) == ([0,1],[])"], 'Select a fixed number per class before combining the partitions.');
  I('Validation','Balanced contiguous folds','Partition indices 0..n-1 into k contiguous test folds, giving the first n%k folds one extra item. Return a list of (train_indices,test_indices).', 'contiguous_kfold(n, k)',
    'out=[]; start=0\nfor fold in range(k):\n    size=n//k+int(fold<n%k); test=list(range(start,start+size))\n    out.append(([i for i in range(n) if i not in test],test)); start+=size\nreturn out',
    ['contiguous_kfold(5,2) == [([3,4],[0,1,2]),([0,1,2],[3,4])]','contiguous_kfold(3,3)[1] == ([0,2],[1])'], 'Distribute the remainder deterministically so fold sizes differ by at most one.');
  I('Validation','Leave one investigation group out','Return train/test index pairs, holding out each distinct string group once in sorted group order.', 'leave_group_out(groups)',
    'return [([i for i,g in enumerate(groups) if g!=held],[i for i,g in enumerate(groups) if g==held]) for held in sorted(set(groups))]',
    ["leave_group_out(['b','a','b']) == [([0,2],[1]),([1],[0,2])]","leave_group_out(['a']) == [([],[0])]"], 'Every held-out fold contains all rows of exactly one group.');
  I('Time-series validation','An expanding training window','For endpoints initial, initial+step, ... < n, return train indices before the endpoint and a test block of up to step following indices.', 'expanding_windows(n, initial, step)',
    'return [(list(range(end)),list(range(end,min(n,end+step)))) for end in range(initial,n,step)]',
    ['expanding_windows(7,3,2) == [([0,1,2],[3,4]),([0,1,2,3,4],[5,6])]','expanding_windows(3,3,1) == []'], 'Training grows over time while test blocks always follow it.');
  I('Time-series validation','Leave an embargo gap','Given n, test_start, and gap, return training indices strictly before test_start-gap and test indices from test_start onward.', 'gapped_holdout(n, test_start, gap)',
    'return list(range(max(0,test_start-gap))),list(range(test_start,n))',
    ['gapped_holdout(8,5,2) == ([0,1,2],[5,6,7])','gapped_holdout(5,2,4) == ([],[2,3,4])'], 'A gap reduces overlap or short-term dependence between training and evaluation windows.');
  I('Hyperparameter tuning','Enumerate a search grid','Given a dict of parameter -> value lists, return all parameter dict combinations using alphabetically sorted keys and supplied value order.', 'parameter_grid(grid)',
    'from itertools import product\nkeys=sorted(grid)\nreturn [dict(zip(keys,values)) for values in product(*(grid[key] for key in keys))]',
    ["parameter_grid({'b':[2,3],'a':[1]}) == [{'a':1,'b':2},{'a':1,'b':3}]",'parameter_grid({}) == [{}]'], 'A grid is a Cartesian product, not a zip across parameter lists.');
  I('Hyperparameter tuning','Sample distinct configurations','Given a list of configuration dicts, return up to k sampled configurations without replacement using a local Random(seed).', 'sample_configurations(configurations, k, seed)',
    'return random.Random(seed).sample(configurations,min(k,len(configurations)))',
    ["len(sample_configurations([{'a':1},{'a':2}],5,3)) == 2","sample_configurations([{'a':1},{'a':2},{'a':3}],2,7) == sample_configurations([{'a':1},{'a':2},{'a':3}],2,7)"], 'Sample configurations as whole objects to avoid repeating evaluated combinations.');
  I('Model selection','Select by validation evidence','Return the model name with highest mean fold score. Break ties by smaller complexity and then alphabetical name.', 'select_validated_model(records)',
    'return min(records,key=lambda r:(-statistics.mean(r["scores"]),r["complexity"],r["name"]))["name"]',
    ["select_validated_model([{'name':'b','scores':[.8,.8],'complexity':2},{'name':'a','scores':[.8,.8],'complexity':1}]) == 'a'","select_validated_model([{'name':'x','scores':[1,1],'complexity':9},{'name':'y','scores':[0,0],'complexity':1}]) == 'x'"], 'Use validation means first; simplicity breaks equivalent performance ties.');
  I('Model selection','The one-standard-error rule','Records contain name, mean score, standard_error, and complexity. Find the highest mean, then choose the simplest record within that best record’s one-standard-error band; name breaks complexity ties.', 'one_se_choice(records)',
    'best=max(records,key=lambda r:r["mean"])\ncutoff=best["mean"]-best["standard_error"]\nreturn min((r for r in records if r["mean"]>=cutoff),key=lambda r:(r["complexity"],r["name"]))["name"]',
    ["one_se_choice([{'name':'deep','mean':.9,'standard_error':.05,'complexity':9},{'name':'small','mean':.86,'standard_error':.01,'complexity':2}]) == 'small'","one_se_choice([{'name':'x','mean':1,'standard_error':0,'complexity':1}]) == 'x'"], 'The tolerance comes from the best model’s uncertainty, not each candidate’s uncertainty.');
  I('Classification metrics','Pool every class decision','Return multiclass micro-F1 by pooling TP, FP, and FN over the union of truth/prediction labels; empty input returns zero.', 'micro_f1(truth, predicted)',
    'tp=sum(a==b for a,b in zip(truth,predicted)); errors=len(truth)-tp\nreturn 2*tp/(2*tp+2*errors) if truth else 0.0',
    ["micro_f1(['a','b','c'],['a','b','a']) == 2/3",'micro_f1([],[]) == 0'], 'In single-label multiclass classification, pooled micro-F1 equals accuracy.');
  I('Classification metrics','Every class counts equally','Return macro-F1 over an explicit label list; a class with no positive truth or prediction gets F1 zero.', 'macro_f1(truth, predicted, labels)',
    'scores=[]\nfor label in labels:\n    tp=sum(y==label and p==label for y,p in zip(truth,predicted))\n    den=sum(y==label for y in truth)+sum(p==label for p in predicted)\n    scores.append(2*tp/den if den else 0.0)\nreturn statistics.mean(scores)',
    ['macro_f1([0,0,1],[0,0,0],[0,1]) == 0.4','macro_f1([0],[0],[0,1]) == 0.5'], 'Average class F1 scores without support weighting, including explicitly requested absent classes.');
  I('Classification metrics','Weight class F1 by support','Return support-weighted F1 across observed truth classes for nonempty truth.', 'support_weighted_f1(truth, predicted)',
    'total=0.0\nfor label,count in Counter(truth).items():\n    tp=sum(y==label and p==label for y,p in zip(truth,predicted))\n    den=count+sum(p==label for p in predicted)\n    total+=count*2*tp/den\nreturn total/len(truth)',
    ['math.isclose(support_weighted_f1([0,0,1],[0,0,0]),8/15)','support_weighted_f1([0,1],[0,1]) == 1'], 'Support weighting makes each class’s contribution proportional to its true frequency.');
  I('ROC analysis','Trace the ROC staircase','Return (fpr,tpr,threshold) points beginning at (0,0,inf), then for every distinct score descending with prediction score>=threshold. Both classes are present.', 'roc_points(truth, scores)',
    'positives=sum(truth); negatives=len(truth)-positives\nout=[(0.0,0.0,math.inf)]\nfor threshold in sorted(set(scores),reverse=True):\n    tp=sum(y==1 and s>=threshold for y,s in zip(truth,scores))\n    fp=sum(y==0 and s>=threshold for y,s in zip(truth,scores))\n    out.append((fp/negatives,tp/positives,threshold))\nreturn out',
    ['roc_points([0,1],[0.2,0.8]) == [(0,0,math.inf),(0,1,0.8),(1,1,0.2)]','roc_points([0,1],[0.5,0.5])[-1] == (1,1,0.5)'], 'Process tied scores together so the curve is invariant to row order.');
  I('ROC analysis','AUC as a pairwise contest','Return the fraction of positive-negative score pairs correctly ordered, counting ties as half. Both classes are present.', 'pairwise_roc_auc(truth, scores)',
    'positive=[s for y,s in zip(truth,scores) if y==1]\nnegative=[s for y,s in zip(truth,scores) if y==0]\nreturn sum(1 if a>b else 0.5 if a==b else 0 for a in positive for b in negative)/(len(positive)*len(negative))',
    ['pairwise_roc_auc([0,1,0,1],[.1,.9,.2,.8]) == 1','pairwise_roc_auc([0,1],[.5,.5]) == 0.5','pairwise_roc_auc([0,1],[.9,.1]) == 0'], 'ROC AUC measures ordering rather than performance at one threshold.');
  I('Precision–recall analysis','Threshold-aware average precision','Return non-interpolated average precision, adding (recall increase)*precision at each distinct descending score threshold. No positives returns zero.', 'threshold_average_precision(truth, scores)',
    'positives=sum(truth)\nif not positives: return 0.0\nprevious=0; area=0.0\nfor threshold in sorted(set(scores),reverse=True):\n    selected=[y for y,s in zip(truth,scores) if s>=threshold]\n    tp=sum(selected); recall=tp/positives\n    area+=(recall-previous)*tp/len(selected); previous=recall\nreturn area',
    ['threshold_average_precision([1,0],[.5,.5]) == 0.5','math.isclose(threshold_average_precision([1,0,1],[.9,.8,.7]),5/6)','threshold_average_precision([0],[.2]) == 0'], 'Tied score groups enter together; average precision is a step-weighted recall integral.');
  I('Precision–recall analysis','Inspect every operating point','Return (precision,recall,threshold) for distinct descending scores, with prediction score>=threshold. Recall is zero if truth has no positives.', 'precision_recall_points(truth, scores)',
    'out=[]; positives=sum(truth)\nfor threshold in sorted(set(scores),reverse=True):\n    selected=[y for y,s in zip(truth,scores) if s>=threshold]\n    tp=sum(selected)\n    out.append((tp/len(selected),tp/positives if positives else 0.0,threshold))\nreturn out',
    ['precision_recall_points([1,0],[.8,.2]) == [(1,1,.8),(.5,1,.2)]','precision_recall_points([0],[.9]) == [(0,0,.9)]'], 'Precision conditions on predicted positives; recall conditions on actual positives.');
  I('Threshold selection','Choose the validation F1 boundary','Return the threshold from sorted unique scores plus infinity with maximum F1. Break ties by the larger threshold. Use score>=threshold.', 'best_f1_threshold(truth, scores)',
    'def f1(threshold):\n    tp=sum(y==1 and s>=threshold for y,s in zip(truth,scores))\n    den=sum(truth)+sum(s>=threshold for s in scores)\n    return 2*tp/den if den else 0.0\nreturn max(set(scores)|{math.inf},key=lambda t:(f1(t),t))',
    ['best_f1_threshold([0,1,1],[.1,.6,.9]) == .6','best_f1_threshold([0,0],[.1,.2]) == math.inf'], 'Evaluate only validation labels and make the no-positive decision an explicit candidate.');
  I('Cost-sensitive learning','Count the operational cost','Return mean classification cost fp_cost for each false positive and fn_cost for each false negative; correct decisions cost zero.', 'classification_cost(truth, predicted, fp_cost, fn_cost)',
    'return sum(fp_cost if y==0 and p==1 else fn_cost if y==1 and p==0 else 0 for y,p in zip(truth,predicted))/len(truth)',
    ['classification_cost([0,1,1],[1,0,1],2,8) == 10/3','classification_cost([0,1],[0,1],9,99) == 0'], 'Different error types can carry different real operational consequences.');
  I('Cost-sensitive learning','The minimum-cost threshold','Return the candidate threshold with smallest total FP/FN cost, using score>=threshold; ties favor larger threshold. Candidates are unique scores and infinity.', 'minimum_cost_threshold(truth, scores, fp_cost, fn_cost)',
    'def cost(t): return sum(fp_cost if y==0 and s>=t else fn_cost if y==1 and s<t else 0 for y,s in zip(truth,scores))\nreturn min(set(scores)|{math.inf},key=lambda t:(cost(t),-t))',
    ['minimum_cost_threshold([0,1],[.8,.7],1,10) == .7','minimum_cost_threshold([0,1],[.8,.7],10,1) == math.inf'], 'Cost-optimal thresholds need not maximize accuracy or F1.');
  I('Calibration','Build a reliability table','Partition probabilities into bins equal-width intervals on [0,1], assigning p=1 to the last bin. Return (count,mean_probability,positive_fraction) per bin; empty bin means are None.', 'reliability_bins(truth, probabilities, bins)',
    'out=[]\nfor index in range(bins):\n    members=[(y,p) for y,p in zip(truth,probabilities) if min(bins-1,int(p*bins))==index]\n    out.append((len(members),statistics.mean(p for y,p in members) if members else None,statistics.mean(y for y,p in members) if members else None))\nreturn out',
    ['reliability_bins([0,1,1],[.1,.7,1],2) == [(1,.1,0),(2,.85,1)]','reliability_bins([1],[1],2) == [(0,None,None),(1,1,1)]'], 'Reliability compares predicted probability with observed frequency in the same bin.');
  I('Calibration','Summarize probability miscalibration','Given reliability bin tuples (count,mean_probability,positive_fraction), return sample-weighted absolute calibration error. All-empty bins return zero.', 'expected_calibration_error(bins)',
    'total=sum(n for n,p,y in bins)\nreturn sum(n*abs(p-y) for n,p,y in bins if n)/total if total else 0.0',
    ['math.isclose(expected_calibration_error([(2,.2,0),(2,.8,1)]),.2)','expected_calibration_error([(0,None,None)]) == 0'], 'Weight each bin’s confidence-frequency gap by how many predictions it contains.');
  I('Quantile regression','Asymmetric prediction penalties','Return mean pinball loss at quantile q: q*(y-p) when y>=p, otherwise (q-1)*(y-p).', 'pinball_loss(truth, predicted, q)',
    'return sum(q*(y-p) if y>=p else (q-1)*(y-p) for y,p in zip(truth,predicted))/len(truth)',
    ['pinball_loss([0,4],[2,2],.75) == 1','pinball_loss([4],[2],.75) == 1.5','pinball_loss([2],[2],.3) == 0'], 'Quantile loss deliberately penalizes underprediction and overprediction differently.');

  const NP = {setup:'import numpy as np\n',packages:['numpy']};
  const SK = {setup:'import numpy as np\n',packages:['numpy','scikit-learn']};
  const SP = {setup:'import numpy as np\n',packages:['numpy','scipy']};
  // ADVANCED: 93 independent modeling and inference investigations.
  A('Linear algebra','Solve a rank-deficient design','Return minimum-norm least-squares coefficients for X and y with no added intercept, including singular designs. Return a NumPy vector.', 'least_squares_design(X, y)',
    'return np.linalg.lstsq(np.asarray(X,dtype=float),np.asarray(y,dtype=float),rcond=None)[0]',
    ['np.allclose(least_squares_design([[1,0],[1,1],[1,2]],[1,3,5]),[1,2])','np.allclose(least_squares_design([[1,1],[2,2]],[2,4]),[1,1])'], 'A least-squares solver handles rank deficiency more safely than explicitly inverting X.T @ X.',NP);
  A('Regularized regression','Do not penalize the intercept','Fit ridge regression with an added intercept and penalty alpha>0 applied only to feature coefficients. Return (intercept, coefficient_array).', 'ridge_with_intercept(X, y, alpha)',
    'X=np.asarray(X,dtype=float); y=np.asarray(y,dtype=float)\nmx=X.mean(axis=0); my=y.mean(); centered=X-mx\nw=np.linalg.solve(centered.T@centered+alpha*np.eye(X.shape[1]),centered.T@(y-my))\nreturn float(my-mx@w),w',
    ['np.allclose(ridge_with_intercept([[0],[1],[2]],[1,3,5],2)[1],[1])','math.isclose(ridge_with_intercept([[0],[1],[2]],[1,3,5],2)[0],2)','np.allclose(ridge_with_intercept([[1],[1]],[4,6],1)[1],[0])'], 'Centering separates the unpenalized intercept from penalized slopes.',NP);
  A('Sparse optimization','One lasso coordinate update','For a design matrix, targets, and coefficient vector, update only coordinate j to minimize 0.5*sum(residual**2)+alpha*sum(abs(w)). Return a new coefficient array.', 'lasso_coordinate(X, y, coefficients, j, alpha)',
    'X=np.asarray(X,float); y=np.asarray(y,float); w=np.asarray(coefficients,float).copy()\nr=y-X@w+X[:,j]*w[j]\nrho=float(X[:,j]@r); den=float(X[:,j]@X[:,j])\nw[j]=math.copysign(max(abs(rho)-alpha,0),rho)/den if den else 0\nreturn w',
    ['np.allclose(lasso_coordinate([[1,0],[0,1]],[3,4],[0,2],0,1),[2,2])','np.allclose(lasso_coordinate([[1]],[.5],[9],0,1),[0])'], 'Restore the coordinate’s contribution to the residual, then soft-threshold its correlation.',NP);
  A('Sparse optimization','An elastic-net proximal step','Given coefficients, smooth-loss gradient, step size, L1 penalty and L2 penalty, return soft_threshold(w-step*gradient,step*l1)/(1+step*l2).', 'elastic_net_step(weights, gradient, step, l1, l2)',
    'z=np.asarray(weights,float)-step*np.asarray(gradient,float)\nreturn np.sign(z)*np.maximum(np.abs(z)-step*l1,0)/(1+step*l2)',
    ['np.allclose(elastic_net_step([3,-1],[0,0],1,1,1),[1,0])','np.allclose(elastic_net_step([1,2],[1,1],.5,0,0),[.5,1.5])'], 'The proximal operator combines sparsity from L1 with shrinkage from L2.',NP);
  A('Second-order optimization','Curvature of logistic evidence','Return the Hessian X.T @ diag(p*(1-p)) @ X / n for a design matrix and aligned probabilities.', 'logistic_hessian(X, probabilities)',
    'X=np.asarray(X,float); p=np.asarray(probabilities,float)\nreturn X.T@(X*(p*(1-p))[:,None])/len(X)',
    ['np.allclose(logistic_hessian([[1,0],[0,1]],[.5,.5]),np.eye(2)*.125)','np.allclose(logistic_hessian([[1,2]],[0]),np.zeros((2,2)))'], 'Weight each row by the Bernoulli variance before taking the Gram matrix.',NP);
  A('Second-order optimization','A damped Newton move','Compute one Newton update for logistic average loss with L2 penalty strength alpha>0 on every coefficient. Return new coefficients; logits stay within [-30,30].', 'logistic_newton_step(X, y, weights, alpha)',
    'X=np.asarray(X,float); y=np.asarray(y,float); w=np.asarray(weights,float)\np=1/(1+np.exp(-(X@w)))\ng=X.T@(p-y)/len(X)+alpha*w\nH=X.T@(X*(p*(1-p))[:,None])/len(X)+alpha*np.eye(len(w))\nreturn w-np.linalg.solve(H,g)',
    ['np.allclose(logistic_newton_step([[1],[1]],[1,1],[0],.25),[1])','np.allclose(logistic_newton_step([[1],[1]],[0,1],[0],1),[0])'], 'Use a linear solve against the regularized Hessian instead of explicitly forming its inverse.',NP);
  A('Numerical stability','Summing likelihoods without underflow','Return log(sum(exp(scores))) stably for a nonempty sequence of finite values.', 'stable_logsumexp(scores)',
    'peak=max(scores)\nreturn peak+math.log(sum(math.exp(x-peak) for x in scores))',
    ['math.isclose(stable_logsumexp([-1000,-1000]),-1000+math.log(2))','stable_logsumexp([7]) == 7','math.isclose(stable_logsumexp([1000,1000]),1000+math.log(2))'], 'Factor out the largest exponent before summing.');
  A('Multiclass optimization','Differentiate softmax cross entropy','Return the gradient of mean multiclass cross entropy with respect to an n-by-c logits matrix and integer labels.', 'softmax_loss_gradient(logits, labels)',
    'z=np.asarray(logits,float); shifted=z-z.max(axis=1,keepdims=True)\np=np.exp(shifted); p/=p.sum(axis=1,keepdims=True)\np[np.arange(len(z)),np.asarray(labels,int)]-=1\nreturn p/len(z)',
    ['np.allclose(softmax_loss_gradient([[0,0],[0,0]],[0,1]),[[-.25,.25],[.25,-.25]])','np.allclose(softmax_loss_gradient([[1000,1000]],[1]).sum(axis=1),[0])'], 'Subtract a one-hot target from softmax probabilities and divide by batch size.',NP);
  A('Optimization','Momentum carries yesterday’s direction','Using velocity_new=momentum*velocity+gradient, return (weights-rate*velocity_new, velocity_new) as NumPy arrays.', 'momentum_step(weights, velocity, gradient, rate, momentum)',
    'v=momentum*np.asarray(velocity,float)+np.asarray(gradient,float)\nreturn np.asarray(weights,float)-rate*v,v',
    ['np.allclose(momentum_step([2],[1],[3],.1,.5)[0],[1.65])','np.allclose(momentum_step([2],[1],[3],.1,.5)[1],[3.5])','np.allclose(momentum_step([1],[0],[0],.1,.9)[0],[1])'], 'State the velocity convention explicitly because momentum implementations use different scaling conventions.',NP);
  A('Optimization','Bias-correct an Adam update','Return (new_weights,new_m,new_v) after one Adam step at one-based time t, using beta1=.9, beta2=.999, epsilon=1e-8 and supplied rate.', 'adam_update(weights, gradient, m, v, t, rate)',
    'w=np.asarray(weights,float); g=np.asarray(gradient,float)\nm1=.9*np.asarray(m,float)+.1*g\nv1=.999*np.asarray(v,float)+.001*g*g\ncorrected_m=m1/(1-.9**t); corrected_v=v1/(1-.999**t)\nreturn w-rate*corrected_m/(np.sqrt(corrected_v)+1e-8),m1,v1',
    ['np.allclose(adam_update([1],[2],[0],[0],1,.1)[0],[.9],atol=1e-8)','np.allclose(adam_update([1],[0],[0],[0],1,.1)[0],[1])','np.allclose(adam_update([1],[2],[0],[0],1,.1)[2],[.004])'], 'Correct the moving averages for their zero initialization before scaling the step.',NP);
  A('Optimization','Preserve direction while clipping','Clip a gradient vector by global L2 norm to a nonnegative maximum. Return a new NumPy vector; zero gradients stay zero.', 'clip_gradient_norm(gradient, maximum)',
    'g=np.asarray(gradient,float)\nnorm=np.linalg.norm(g)\nreturn g*min(1,maximum/norm) if norm else g.copy()',
    ['np.allclose(clip_gradient_norm([3,4],2),[1.2,1.6])','np.allclose(clip_gradient_norm([1,1],9),[1,1])','np.allclose(clip_gradient_norm([0,0],1),[0,0])'], 'Rescale the whole vector together rather than clipping coordinates independently.',NP);
  A('Gradient checking','Audit an analytic derivative','Given a callable scalar function of a NumPy vector, return its central-difference gradient using epsilon>0.', 'numerical_gradient(function, point, epsilon)',
    'x=np.asarray(point,float); gradient=np.zeros_like(x)\nfor j in range(len(x)):\n    delta=np.zeros_like(x); delta[j]=epsilon\n    gradient[j]=(function(x+delta)-function(x-delta))/(2*epsilon)\nreturn gradient',
    ['np.allclose(numerical_gradient(lambda x:float(x@x),[2,-3],1e-5),[4,-6])','np.allclose(numerical_gradient(lambda x:7.0,[1,2],1e-4),[0,0])'], 'Use symmetric perturbations on one coordinate at a time.',NP);
  A('Optimization','Backtrack until descent is sufficient','For f(x)=0.5*x.T@Q@x and gradient Q@x with positive-definite Q, start step=1 and halve until Armijo decrease with c=.1 holds. Return (step,new_point).', 'quadratic_backtracking(Q, point)',
    'Q=np.asarray(Q,float); x=np.asarray(point,float); g=Q@x\nvalue=.5*x@Q@x; step=1.0\nwhile .5*(x-step*g)@Q@(x-step*g)>value-.1*step*(g@g): step*=.5\nreturn step,x-step*g',
    ['quadratic_backtracking([[10]],[1])[0] == .125','np.allclose(quadratic_backtracking([[1]],[2])[1],[0])'], 'Shrink the step until the objective decrease is proportional to the predicted gradient decrease.',NP);
  A('Training control','Stop after stalled validation','Given losses and positive patience, return the zero-based stopping epoch after patience consecutive epochs without a strict improvement. Return None if no stop occurs.', 'early_stopping_epoch(losses, patience)',
    'best=math.inf; stale=0\nfor epoch,loss in enumerate(losses):\n    if loss<best: best=loss; stale=0\n    else: stale+=1\n    if stale>=patience: return epoch\nreturn None',
    ['early_stopping_epoch([5,4,4,4,3],2) == 3','early_stopping_epoch([5,4,3],1) is None','early_stopping_epoch([2,2],1) == 1'], 'Reset patience only on strict validation improvement, not on equal loss.');
  A('Optimization schedules','A cosine learning-rate decay','Return rate_min + .5*(rate_max-rate_min)*(1+cos(pi*step/total)) for step in [0,total].', 'cosine_learning_rate(step, total, rate_max, rate_min)',
    'return rate_min+.5*(rate_max-rate_min)*(1+math.cos(math.pi*step/total))',
    ['cosine_learning_rate(0,10,.1,.01) == .1','math.isclose(cosine_learning_rate(10,10,.1,.01),.01)','math.isclose(cosine_learning_rate(5,10,.1,.01),.055)'], 'Cosine decay starts at the maximum and smoothly approaches the minimum without a discontinuity.');
  A('Weighted regression','Solve a reliability-weighted design','Return minimum-norm coefficients minimizing sum(weights*(Xw-y)**2), with no intercept added and nonnegative weights.', 'weighted_matrix_fit(X, y, weights)',
    'X=np.asarray(X,float); y=np.asarray(y,float); root=np.sqrt(np.asarray(weights,float))\nreturn np.linalg.lstsq(X*root[:,None],y*root,rcond=None)[0]',
    ['np.allclose(weighted_matrix_fit([[1,0],[1,1],[1,9]],[1,3,100],[1,1,0]),[1,2])','np.allclose(weighted_matrix_fit([[1],[1]],[1,3],[1,3]),[2.5])'], 'Scale rows and targets by square-root weights before solving least squares.',NP);
  A('Robust regression','Huber loss and its derivative','Given residuals prediction-minus-truth and positive delta, return (mean Huber loss, gradient_array with respect to each residual). Use the mean-loss scaling.', 'huber_loss_gradient(residuals, delta)',
    'r=np.asarray(residuals,float); absolute=np.abs(r)\nloss=np.where(absolute<=delta,.5*r*r,delta*(absolute-.5*delta))\ngrad=np.where(absolute<=delta,r,delta*np.sign(r))/len(r)\nreturn float(loss.mean()),grad',
    ['math.isclose(huber_loss_gradient([0,3],1)[0],1.25)','np.allclose(huber_loss_gradient([0,3],1)[1],[0,.5])','np.allclose(huber_loss_gradient([-.5],1)[1],[-.5])'], 'Huber behaves quadratically near zero and linearly in the tails, limiting extreme gradients.',NP);
  A('Asymmetric regression','Find an expectile center','Starting at the mean, perform iterations weighted-mean updates with weight q when value>=center and 1-q otherwise. Return the final center; 0<q<1.', 'expectile_center(values, q, iterations)',
    'center=statistics.mean(values)\nfor _ in range(iterations):\n    weights=[q if x>=center else 1-q for x in values]\n    center=sum(x*w for x,w in zip(values,weights))/sum(weights)\nreturn center',
    ['expectile_center([0,10],.75,10) == 7.5','expectile_center([1,3,5],.5,5) == 3','expectile_center([4,4],.9,3) == 4'], 'Expectiles use asymmetric squared-error weights, unlike quantiles’ absolute-error geometry.');
  A('Boosting','Fit the next residual correction','Given scalar x, truth, current predictions, threshold and rate, fit residual means on x<=threshold and x>threshold, then return updated predictions. Both leaves are nonempty.', 'residual_stump_step(x, truth, predicted, threshold, rate)',
    'residual=[y-p for y,p in zip(truth,predicted)]\nleft=statistics.mean(r for v,r in zip(x,residual) if v<=threshold)\nright=statistics.mean(r for v,r in zip(x,residual) if v>threshold)\nreturn [p+rate*(left if v<=threshold else right) for v,p in zip(x,predicted)]',
    ['residual_stump_step([0,1,2,3],[0,0,10,10],[5,5,5,5],1.5,.5) == [2.5,2.5,7.5,7.5]','residual_stump_step([0,2],[1,3],[1,3],1,1) == [1,3]'], 'Boosting adds a small learner fitted to what the current ensemble still gets wrong.');
  A('Boosting','Reweight AdaBoost’s mistakes','For labels/predictions in {-1,1}, return normalized weights_i*exp(-alpha*y_i*pred_i).', 'adaboost_reweight(weights, labels, predictions, alpha)',
    'updated=[w*math.exp(-alpha*y*p) for w,y,p in zip(weights,labels,predictions)]\ntotal=sum(updated)\nreturn [w/total for w in updated]',
    ['np.allclose(adaboost_reweight([.5,.5],[1,1],[1,-1],math.log(2)),[.2,.8])','adaboost_reweight([.25,.75],[1,-1],[1,-1],0) == [.25,.75]'], 'Misclassified examples receive an exponential increase relative to correctly classified examples.',NP);
  A('Ensembles','Blend calibrated probabilities','Given model-by-sample probability arrays and positive-total model weights, return weighted average probabilities per sample.', 'soft_vote_probabilities(model_predictions, weights)',
    'pred=np.asarray(model_predictions,float); weights=np.asarray(weights,float)\nreturn np.tensordot(weights/weights.sum(),pred,axes=(0,0))',
    ['np.allclose(soft_vote_probabilities([[.2,.8],[.6,.4]],[1,3]),[.5,.5])','np.allclose(soft_vote_probabilities([[[.2,.8]],[[.4,.6]]],[1,1]),[[.3,.7]])'], 'Average probabilities with normalized model weights before choosing labels.',NP);
  A('Ensembles','Use only out-of-bag predictions','Given model-by-sample predictions where None means the sample was in that model’s training bag, return each sample’s available prediction mean or None.', 'out_of_bag_means(predictions)',
    'out=[]\nfor column in zip(*predictions):\n    values=[x for x in column if x is not None]\n    out.append(statistics.mean(values) if values else None)\nreturn out',
    ['out_of_bag_means([[None,2,4],[1,None,6]]) == [1,2,5]','out_of_bag_means([[None],[None]]) == [None]'], 'Out-of-bag estimates exclude every model that trained on the evaluated observation.');
  A('Tree ensembles','Randomized trees with a fixed seed','Fit RandomForestClassifier with 12 trees, max_depth=3, random_state=7, n_jobs=1, then return predictions for query.', 'small_random_forest(X, y, query)',
    'from sklearn.ensemble import RandomForestClassifier\nmodel=RandomForestClassifier(n_estimators=12,max_depth=3,random_state=7,n_jobs=1)\nreturn model.fit(X,y).predict(query)',
    ['np.array_equal(small_random_forest([[0],[.1],[.2],[9],[9.1],[9.2]],[0,0,0,1,1,1],[[0],[9]]),[0,1])','np.array_equal(small_random_forest([[0],[1]],[2,2],[[5]]),[2])'], 'Fix both randomness and parallelism for repeatable small-data ensemble exercises.',SK);
  A('Tree ensembles','Extra-random feature partitions','Fit ExtraTreesClassifier with 10 trees, random_state=11, max_depth=3, n_jobs=1 and return positive-class probabilities for query. Training labels include 0 and 1.', 'extra_tree_risks(X, y, query)',
    'from sklearn.ensemble import ExtraTreesClassifier\nmodel=ExtraTreesClassifier(n_estimators=10,max_depth=3,random_state=11,n_jobs=1).fit(X,y)\nreturn model.predict_proba(query)[:,list(model.classes_).index(1)]',
    ['np.allclose(extra_tree_risks([[0],[1],[9],[10]],[0,0,1,1],[[0],[10]]),[0,1])','np.all((extra_tree_risks([[0],[10]],[0,1],[[5]])>=0)&(extra_tree_risks([[0],[10]],[0,1],[[5]])<=1))'], 'Extra Trees randomizes cut locations; locate the positive class explicitly in classes_.',SK);
  A('Gradient boosting','A shallow boosted regressor','Fit GradientBoostingRegressor with 20 estimators, max_depth=1, learning_rate=.2, random_state=5 and squared_error loss; return query predictions.', 'shallow_boosted_regression(X, y, query)',
    'from sklearn.ensemble import GradientBoostingRegressor\nreturn GradientBoostingRegressor(n_estimators=20,max_depth=1,learning_rate=.2,random_state=5,loss="squared_error").fit(X,y).predict(query)',
    ['np.allclose(shallow_boosted_regression([[0],[1],[9],[10]],[0,0,10,10],[[0],[10]]),[0,10],atol=.1)','np.allclose(shallow_boosted_regression([[0],[1]],[3,3],[[5]]),[3])'], 'Small regression trees repeatedly correct residual structure; shrinkage controls the size of each correction.',SK);
  A('Kernel methods','Separate a nonlinear pattern','Fit SVC with RBF kernel, C=100 and gamma=1, then return predictions. Training examples form a small nonlinear classification problem.', 'rbf_classifier(X, y, query)',
    'from sklearn.svm import SVC\nreturn SVC(kernel="rbf",C=100,gamma=1).fit(X,y).predict(query)',
    ['np.array_equal(rbf_classifier([[0,0],[0,1],[1,0],[1,1]],[0,1,1,0],[[0,0],[0,1],[1,0],[1,1]]),[0,1,1,0])','np.array_equal(rbf_classifier([[0],[10]],[0,1],[[0],[10]]),[0,1])'], 'An RBF kernel can separate patterns that a straight decision boundary cannot.',SK);
  A('Kernel regression','An epsilon-insensitive line','Fit SVR with linear kernel, C=100 and epsilon=.01, and return query predictions.', 'linear_support_regression(X, y, query)',
    'from sklearn.svm import SVR\nreturn SVR(kernel="linear",C=100,epsilon=.01).fit(X,y).predict(query)',
    ['np.allclose(linear_support_regression([[0],[1],[2]],[1,3,5],[[1.5]]),[4],atol=.03)','np.allclose(linear_support_regression([[0],[1]],[4,4],[[2]]),[4],atol=.02)'], 'SVR ignores residuals inside its epsilon tube while controlling model magnitude.',SK);
  A('Tree regularization','Inspect the pruning path','Fit a DecisionTreeClassifier with random_state=0 and return its cost-complexity pruning alphas as a NumPy array.', 'tree_pruning_alphas(X, y)',
    'from sklearn.tree import DecisionTreeClassifier\nreturn DecisionTreeClassifier(random_state=0).cost_complexity_pruning_path(X,y).ccp_alphas',
    ['np.allclose(tree_pruning_alphas([[0],[1],[2],[3]],[0,0,1,1]),[0,.5])','np.allclose(tree_pruning_alphas([[0],[1]],[1,1]),[0])'], 'The pruning path lists regularization strengths where subtrees disappear.',SK);
  A('Kernel methods','Construct a polynomial similarity matrix','Return (gamma*X@Y.T+coef0)**degree as a NumPy matrix for nonnegative integer degree.', 'polynomial_kernel_matrix(X, Y, gamma, coef0, degree)',
    'return (gamma*np.asarray(X,float)@np.asarray(Y,float).T+coef0)**degree',
    ['np.allclose(polynomial_kernel_matrix([[1,2]],[[3,4]],1,1,2),[[144]])','np.allclose(polynomial_kernel_matrix([[1],[2]],[[3]],1,0,0),[[1],[1]])'], 'A kernel computes inner products in an implicit polynomial feature space.',NP);
  A('Kernel methods','Construct radial similarities','Return exp(-gamma*||x-y||**2) for every row pair from X and Y.', 'radial_kernel_matrix(X, Y, gamma)',
    'X=np.asarray(X,float); Y=np.asarray(Y,float)\nsquared=((X[:,None,:]-Y[None,:,:])**2).sum(axis=2)\nreturn np.exp(-gamma*squared)',
    ['np.allclose(radial_kernel_matrix([[0],[1]],[[0],[1]],1),[[1,math.exp(-1)],[math.exp(-1),1]])','np.allclose(radial_kernel_matrix([[2]],[[99]],0),[[1]])'], 'Broadcast row differences to build the pairwise distance matrix without nested Python loops.',NP);

  A('Dimensionality reduction','Principal directions from covariance','Center X, form sample covariance (n-1 denominator), and return (descending_eigenvalues, component_rows). Orient each component so its largest-absolute loading is nonnegative.', 'covariance_components(X)',
    'X=np.asarray(X,float); centered=X-X.mean(axis=0)\nvalues,vectors=np.linalg.eigh(centered.T@centered/(len(X)-1))\norder=np.argsort(values)[::-1]; components=vectors[:,order].T\nfor row in components:\n    if row[np.argmax(np.abs(row))]<0: row*=-1\nreturn values[order],components',
    ['np.allclose(covariance_components([[0,0],[1,0],[2,0]])[0],[1,0])','np.allclose(covariance_components([[0,0],[1,0],[2,0]])[1][0],[1,0])','np.allclose(covariance_components([[0,0],[1,1],[2,2]])[0],[2,0])'], 'Symmetric eigendecomposition yields orthogonal principal directions; fix signs for reproducible output.',NP);
  A('Dimensionality reduction','Reconstruct from retained directions','Given X, a training mean, and orthonormal component rows, return the centered projection reconstructed into original feature space plus mean.', 'principal_reconstruction(X, mean, components)',
    'X=np.asarray(X,float); mean=np.asarray(mean,float); C=np.asarray(components,float)\nreturn (X-mean)@C.T@C+mean',
    ['np.allclose(principal_reconstruction([[3,4]],[1,2],[[1,0]]),[[3,2]])','np.allclose(principal_reconstruction([[3,4]],[1,2],np.eye(2)),[[3,4]])'], 'Projection into component coordinates and projection back are different matrix multiplications.',NP);
  A('Dimensionality reduction','How many components are enough','Given nonnegative eigenvalues in descending order and target fraction in (0,1], return the smallest component count reaching the fraction. All-zero variance returns zero.', 'components_for_variance(eigenvalues, target)',
    'total=sum(eigenvalues)\nif not total: return 0\ncumulative=0\nfor count,value in enumerate(eigenvalues,1):\n    cumulative+=value\n    if cumulative/total>=target-1e-12: return count\nreturn len(eigenvalues)',
    ['components_for_variance([6,3,1],.9) == 2','components_for_variance([0,0],.95) == 0','components_for_variance([6,3,1],1) == 3'], 'Choose the dimension from cumulative explained variance rather than individual eigenvalue size.');
  A('Dimensionality reduction','Whiten nonconstant principal scores','Given centered PCA score columns and their positive sample variances, return scores divided by square-root variances.', 'whiten_scores(scores, variances)',
    'return np.asarray(scores,float)/np.sqrt(np.asarray(variances,float))',
    ['np.allclose(whiten_scores([[2,3],[-2,-3]],[4,9]),[[1,1],[-1,-1]])','np.allclose(whiten_scores([[0,0]],[1,4]),[[0,0]])'], 'Whitening removes component variance scale after decorrelation, not before it.',NP);
  A('Text dimensionality reduction','A low-rank document reconstruction','Fit TruncatedSVD with n_components=1 and random_state=0, then return the inverse-transformed training scores.', 'rank_one_text_reconstruction(X)',
    'from sklearn.decomposition import TruncatedSVD\nmodel=TruncatedSVD(n_components=1,random_state=0)\nreturn model.inverse_transform(model.fit_transform(np.asarray(X,float)))',
    ['np.allclose(rank_one_text_reconstruction([[1,2],[2,4],[3,6]]),[[1,2],[2,4],[3,6]])','rank_one_text_reconstruction([[1,0],[0,1],[1,1]]).shape == (3,2)'], 'Truncated SVD works directly on uncentered document matrices, unlike covariance PCA.',SK);
  A('Nonnegative factorization','Additive latent evidence','Fit rank-one NMF with init=nndsvda, random_state=0, max_iter=300 and tol=1e-6. Return W@H for nonnegative X.', 'nonnegative_reconstruction(X)',
    'from sklearn.decomposition import NMF\nmodel=NMF(n_components=1,init="nndsvda",random_state=0,max_iter=300,tol=1e-6)\nW=model.fit_transform(np.asarray(X,float))\nreturn W@model.components_',
    ['np.allclose(nonnegative_reconstruction([[1,2],[2,4],[3,6]]),[[1,2],[2,4],[3,6]],atol=1e-3)','np.all(nonnegative_reconstruction([[1,2],[2,1]])>=0)'], 'Nonnegative factors represent each record as additive combinations of nonnegative parts.',SK);
  A('Clustering algorithms','Run Lloyd’s one-dimensional loop','Starting from supplied scalar centers, repeat nearest-center assignment and mean updates for iterations. Ties choose the first center; retain empty centers. Return centers in their existing order.', 'lloyd_one_dimension(values, centers, iterations)',
    'centers=list(centers)\nfor _ in range(iterations):\n    assignments=[min(range(len(centers)),key=lambda j:(x-centers[j])**2) for x in values]\n    centers=[statistics.mean([x for x,label in zip(values,assignments) if label==j]) if j in assignments else c for j,c in enumerate(centers)]\nreturn centers',
    ['lloyd_one_dimension([0,2,8,10],[0,10],3) == [1,9]','lloyd_one_dimension([1,1],[0,9],2) == [1,9]'], 'Alternate assignment and update while preserving a deterministic empty-cluster policy.');
  A('Clustering initialization','Spread the starting centers','Implement k-means++ index selection: begin with index 0, then sample unchosen indices proportional to squared distance from their nearest chosen row using local Random(seed). If all distances are zero choose the first unchosen index.', 'kmeans_plus_indices(rows, k, seed)',
    'rng=random.Random(seed); chosen=[0]\nwhile len(chosen)<k:\n    remaining=[i for i in range(len(rows)) if i not in chosen]\n    weights=[min(sum((a-b)**2 for a,b in zip(rows[i],rows[j])) for j in chosen) for i in remaining]\n    chosen.append(rng.choices(remaining,weights=weights,k=1)[0] if sum(weights) else remaining[0])\nreturn chosen',
    ['kmeans_plus_indices([[0],[0],[10]],2,1) == [0,2]','kmeans_plus_indices([[2],[2],[2]],3,1) == [0,1,2]','len(set(kmeans_plus_indices([[0],[1],[2],[3]],3,7))) == 3'], 'Squared-distance sampling favors coverage while retaining probabilistic initialization.');
  A('Density clustering','Separate dense islands from noise','Fit DBSCAN with eps supplied, min_samples=2, metric=euclidean and n_jobs=1. Return its labels, where -1 is noise.', 'density_islands(X, eps)',
    'from sklearn.cluster import DBSCAN\nreturn DBSCAN(eps=eps,min_samples=2,metric="euclidean",n_jobs=1).fit_predict(X)',
    ['np.array_equal(density_islands([[0],[.1],[5],[5.1],[20]],.2),[0,0,1,1,-1])','np.array_equal(density_islands([[0],[9]],.1),[-1,-1])'], 'DBSCAN forms density-connected clusters and explicitly labels isolated observations as noise.',SK);
  A('Density clustering','Identify core observations','Return a Boolean NumPy vector indicating at least min_samples rows within Euclidean eps of each row, including the row itself.', 'core_observation_mask(X, eps, min_samples)',
    'X=np.asarray(X,float)\ndistance=((X[:,None,:]-X[None,:,:])**2).sum(axis=2)\nreturn (distance<=eps**2+1e-12).sum(axis=1)>=min_samples',
    ['np.array_equal(core_observation_mask([[0],[.1],[9]],.2,2),[True,True,False])','np.array_equal(core_observation_mask([[0],[2]],0,1),[True,True])'], 'Core status depends on neighborhood population, including the point itself.',NP);
  A('Hierarchical clustering','Build complete-link groups','Fit AgglomerativeClustering with n_clusters=2, linkage=complete and Euclidean metric. Return labels; cluster label numbers themselves are arbitrary.', 'complete_link_groups(X)',
    'from sklearn.cluster import AgglomerativeClustering\nreturn AgglomerativeClustering(n_clusters=2,linkage="complete",metric="euclidean").fit_predict(X)',
    ['complete_link_groups([[0],[.1],[9],[9.1]])[0] == complete_link_groups([[0],[.1],[9],[9.1]])[1]','complete_link_groups([[0],[.1],[9],[9.1]])[0] != complete_link_groups([[0],[.1],[9],[9.1]])[2]'], 'Complete linkage merges according to the farthest cross-cluster pair, favoring compact groups.',SK);
  A('Clustering metrics','Correct pair agreement for chance','Return adjusted Rand index for truth and predicted cluster labels using sklearn.', 'chance_adjusted_rand(truth, clusters)',
    'from sklearn.metrics import adjusted_rand_score\nreturn float(adjusted_rand_score(truth,clusters))',
    ['chance_adjusted_rand([0,0,1,1],[8,8,2,2]) == 1','math.isclose(chance_adjusted_rand([0,0,1,1],[0,1,0,1]),-.5)'], 'Adjusted Rand corrects raw pair agreement for what random label assignments would achieve.',SK);
  A('Clustering metrics','Shared information across partitions','Return normalized mutual information using arithmetic averaging of partition entropies.', 'normalized_partition_information(truth, clusters)',
    'from sklearn.metrics import normalized_mutual_info_score\nreturn float(normalized_mutual_info_score(truth,clusters,average_method="arithmetic"))',
    ['normalized_partition_information([0,0,1,1],[4,4,9,9]) == 1','abs(normalized_partition_information([0,0,1,1],[0,1,0,1])) < 1e-12'], 'Mutual information measures label dependence while normalization makes comparable partitions score one.',SK);
  A('Clustering metrics','Audit all silhouettes','Return Euclidean silhouette samples for X and cluster labels. Inputs contain between 2 and n-1 clusters.', 'silhouette_audit(X, labels)',
    'from sklearn.metrics import silhouette_samples\nreturn silhouette_samples(X,labels,metric="euclidean")',
    ['np.allclose(silhouette_audit([[0],[1],[9],[10]],[0,0,1,1]),[1-1/9.5,1-1/8.5,1-1/8.5,1-1/9.5])','silhouette_audit([[0],[1],[9]],[0,0,1])[2] == 0'], 'A silhouette compares cohesion with separation; singleton clusters receive zero by convention.',SK);
  A('Robust anomaly detection','Modified z-scores resist a rogue reading','Return modified z-scores .67448975*(x-median)/MAD. When MAD is zero return zero at the median and signed infinity elsewhere.', 'modified_z_scores(values)',
    'median=statistics.median(values); mad=statistics.median(abs(x-median) for x in values)\nreturn [.67448975*(x-median)/mad if mad else (0.0 if x==median else math.copysign(math.inf,x-median)) for x in values]',
    ['np.allclose(modified_z_scores([1,2,3]),[-.67448975,0,.67448975])','modified_z_scores([2,2,99]) == [0,0,math.inf]'], 'Median-based scale estimation resists a small number of extreme observations.',NP);
  A('Multivariate anomalies','Distance after accounting for covariance','Return squared Mahalanobis distances for rows relative to a mean and covariance, using a pseudoinverse for singular covariance.', 'mahalanobis_squared(X, mean, covariance)',
    'delta=np.asarray(X,float)-np.asarray(mean,float)\ninverse=np.linalg.pinv(np.asarray(covariance,float))\nreturn np.einsum("ij,jk,ik->i",delta,inverse,delta)',
    ['np.allclose(mahalanobis_squared([[2,3]],[0,0],[[4,0],[0,9]]),[2])','np.allclose(mahalanobis_squared([[2,7]],[0,0],[[4,0],[0,0]]),[1])'], 'Mahalanobis distance discounts directions with high variance and accounts for feature correlations.',NP);
  A('Local anomaly detection','Compare local density','Fit LocalOutlierFactor with n_neighbors=2 and contamination=.2; return -negative_outlier_factor_, so larger means more unusual.', 'local_density_scores(X)',
    'from sklearn.neighbors import LocalOutlierFactor\nmodel=LocalOutlierFactor(n_neighbors=2,contamination=.2,n_jobs=1)\nmodel.fit_predict(X)\nreturn -model.negative_outlier_factor_',
    ['int(np.argmax(local_density_scores([[0],[.1],[.2],[.3],[20]]))) == 4','np.all(np.isfinite(local_density_scores([[0],[.1],[.2],[.3],[20]])))'], 'LOF compares a point’s density with its neighbors, making it sensitive to local isolation.',SK);
  A('Isolation-based anomalies','Isolate the rare record','Fit IsolationForest with 30 estimators, contamination=.2, random_state=0, n_jobs=1; return -score_samples(X).', 'isolation_scores(X)',
    'from sklearn.ensemble import IsolationForest\nmodel=IsolationForest(n_estimators=30,contamination=.2,random_state=0,n_jobs=1).fit(X)\nreturn -model.score_samples(X)',
    ['int(np.argmax(isolation_scores([[0],[.1],[.2],[.3],[20]]))) == 4','np.all(np.isfinite(isolation_scores([[1],[2],[3],[4],[5]])))'], 'Anomalies tend to require fewer random partitions to isolate.',SK);
  A('Novelty detection','Learn the boundary of normal evidence','Fit OneClassSVM with RBF kernel, gamma=1, nu=.1 to normal training rows and return decision_function(query).', 'normality_boundary(train, query)',
    'from sklearn.svm import OneClassSVM\nreturn OneClassSVM(kernel="rbf",gamma=1,nu=.1).fit(train).decision_function(query)',
    ['normality_boundary([[-.2],[-.1],[0],[.1],[.2]],[[0],[10]])[0] > normality_boundary([[-.2],[-.1],[0],[.1],[.2]],[[0],[10]])[1]','normality_boundary([[-.2],[-.1],[0],[.1],[.2]],[[10]])[0] < 0'], 'A novelty detector learns from normal data and scores future observations against that boundary.',SK);
  A('Resampling inference','A finite-simulation p-value','Given an observed statistic and null simulation statistics, return (1+count(null>=observed))/(1+number_of_simulations).', 'simulation_p_value(observed, null_statistics)',
    'return (1+sum(value>=observed for value in null_statistics))/(1+len(null_statistics))',
    ['simulation_p_value(3,[0,1,2,3]) == .4','simulation_p_value(99,[1,2,3]) == .25','simulation_p_value(2,[]) == 1'], 'The plus-one correction avoids reporting an impossible zero Monte Carlo p-value.');
  A('Permutation inference','An exact two-group randomization test','Return a two-sided exact permutation p-value for absolute mean difference, enumerating all index subsets of the first group’s size; include statistics >= observed minus 1e-12.', 'exact_mean_permutation(left, right)',
    'pooled=list(left)+list(right); n=len(left); observed=abs(statistics.mean(left)-statistics.mean(right))\nextreme=0; total=0\nfor chosen in combinations(range(len(pooled)),n):\n    selected=set(chosen)\n    diff=abs(statistics.mean(pooled[i] for i in selected)-statistics.mean(pooled[i] for i in range(len(pooled)) if i not in selected))\n    extreme+=diff>=observed-1e-12; total+=1\nreturn extreme/total',
    ['exact_mean_permutation([0,0],[1,1]) == 1/3','exact_mean_permutation([1,2],[1,2]) == 1'], 'Under the exchangeability null, reassign group membership while preserving group sizes.');
  A('Bootstrap inference','Resample paired differences','Return bootstrap means of paired differences left-right for draws resamples, each of n paired indices sampled with replacement using local Random(seed).', 'paired_bootstrap_means(left, right, draws, seed)',
    'rng=random.Random(seed); differences=[a-b for a,b in zip(left,right)]\nreturn [statistics.mean(differences[rng.randrange(len(differences))] for _ in differences) for _ in range(draws)]',
    ['paired_bootstrap_means([3,5],[1,3],5,7) == [2]*5','paired_bootstrap_means([1,8],[0,2],8,3) == paired_bootstrap_means([1,8],[0,2],8,3)','len(paired_bootstrap_means([1,3],[0,0],7,1)) == 7'], 'Resample pairs together to preserve within-pair dependence.');
  A('Confidence intervals','A small-sample mean interval','Return a two-sided Student-t confidence interval for a sample with n>=2, using confidence in (0,1) and sample standard deviation.', 'student_mean_interval(values, confidence)',
    'from scipy.stats import t\nmean=statistics.mean(values); se=statistics.stdev(values)/math.sqrt(len(values))\nmargin=t.ppf((1+confidence)/2,len(values)-1)*se\nreturn mean-margin,mean+margin',
    ['np.allclose(student_mean_interval([4,4,4],.95),[4,4])','math.isclose(sum(student_mean_interval([1,2,3,4],.95))/2,2.5)','student_mean_interval([1,2,3],.99)[1] > student_mean_interval([1,2,3],.9)[1]'], 'The t critical value accounts for estimating variability from a finite sample.',SP);
  A('Unequal-variance inference','Welch’s statistic and degrees of freedom','For groups with at least two values and positive combined variance, return (Welch t statistic, Satterthwaite degrees of freedom).', 'welch_statistic(left, right)',
    'a=statistics.variance(left)/len(left); b=statistics.variance(right)/len(right)\nt=(statistics.mean(left)-statistics.mean(right))/math.sqrt(a+b)\ndf=(a+b)**2/(a*a/(len(left)-1)+b*b/(len(right)-1))\nreturn t,df',
    ['np.allclose(welch_statistic([1,2,3],[3,4,5]),[-math.sqrt(6),4])','welch_statistic([1,2,3],[1,2,3])[0] == 0'], 'Welch’s method estimates each group’s variance separately rather than pooling them.',NP);
  A('Categorical inference','Expected counts under independence','For a nonnegative contingency table with positive row/column totals, return (expected_matrix, Pearson chi-square statistic).', 'contingency_chi_square(table)',
    'observed=np.asarray(table,float)\nexpected=np.outer(observed.sum(axis=1),observed.sum(axis=0))/observed.sum()\nreturn expected,float(((observed-expected)**2/expected).sum())',
    ['np.allclose(contingency_chi_square([[10,20],[20,10]])[0],[[15,15],[15,15]])','math.isclose(contingency_chi_square([[10,20],[20,10]])[1],20/3)','contingency_chi_square([[2,4],[3,6]])[1] == 0'], 'Expected counts come from the product of marginal totals under independence.',NP);
  A('Exact categorical inference','Fisher’s small-table evidence','Return the two-sided Fisher exact test p-value for a 2x2 integer count table.', 'fisher_table_pvalue(table)',
    'from scipy.stats import fisher_exact\nreturn float(fisher_exact(table,alternative="two-sided").pvalue)',
    ['math.isclose(fisher_table_pvalue([[0,2],[2,0]]),1/3)','fisher_table_pvalue([[1,1],[1,1]]) == 1'], 'Fisher’s test conditions on fixed margins and is suitable for small expected counts.',SP);
  A('Rank inference','A distribution-free group comparison','Return (U statistic, two-sided p-value) from Mann–Whitney U using method=exact for inputs without ties.', 'mann_whitney_exact(left, right)',
    'from scipy.stats import mannwhitneyu\nresult=mannwhitneyu(left,right,alternative="two-sided",method="exact")\nreturn float(result.statistic),float(result.pvalue)',
    ['np.allclose(mann_whitney_exact([1,2],[3,4]),[0,1/3])','mann_whitney_exact([3,4],[1,2])[0] == 4'], 'The U statistic counts cross-group ordering and requires no normality assumption.',SP);
  A('Distribution drift','Compare two empirical distributions','Return the two-sample Kolmogorov–Smirnov statistic from scipy.stats.ks_2samp.', 'distribution_drift_statistic(reference, current)',
    'from scipy.stats import ks_2samp\nreturn float(ks_2samp(reference,current).statistic)',
    ['distribution_drift_statistic([0,1,2],[0,1,2]) == 0','distribution_drift_statistic([0,1],[5,6]) == 1'], 'The KS statistic is the maximum gap between the two empirical CDFs.',SP);
  A('Multiple testing','Control the false discovery rate','Return Benjamini–Hochberg adjusted p-values in original order, using monotone reverse cumulative minima and clipping at one.', 'benjamini_hochberg(pvalues)',
    'n=len(pvalues); order=sorted(range(n),key=lambda i:pvalues[i]); adjusted=[0.0]*n; current=1.0\nfor rank in range(n,0,-1):\n    index=order[rank-1]; current=min(current,pvalues[index]*n/rank)\n    adjusted[index]=current\nreturn adjusted',
    ['np.allclose(benjamini_hochberg([.01,.04,.03]),[.03,.04,.04])','benjamini_hochberg([.9,.9]) == [.9,.9]','benjamini_hochberg([]) == []'], 'The reverse cumulative minimum enforces monotonicity after rank-based adjustment.',NP);
  A('Multiple testing','Control familywise error step by step','Return Holm-adjusted p-values in original order: sort p-values, multiply by remaining hypothesis count, apply forward cumulative maximum, and clip at one.', 'holm_adjustment(pvalues)',
    'n=len(pvalues); order=sorted(range(n),key=lambda i:pvalues[i]); out=[0.0]*n; current=0.0\nfor rank,index in enumerate(order):\n    current=max(current,(n-rank)*pvalues[index]); out[index]=min(1.0,current)\nreturn out',
    ['np.allclose(holm_adjustment([.01,.04,.03]),[.03,.06,.06])','holm_adjustment([.8,.9]) == [1,1]'], 'Holm’s sequential correction controls the probability of any false rejection.',NP);
  A('Binomial uncertainty','Wilson’s interval for a success rate','Return the Wilson score interval from successes k, trials n>0 and supplied normal critical value z>0.', 'wilson_interval(k, n, z)',
    'p=k/n; den=1+z*z/n\ncenter=(p+z*z/(2*n))/den\nmargin=z*math.sqrt(p*(1-p)/n+z*z/(4*n*n))/den\nreturn max(0,center-margin),min(1,center+margin)',
    ['np.allclose(wilson_interval(5,10,2),[.5-2*math.sqrt(.035)/1.4,.5+2*math.sqrt(.035)/1.4])','wilson_interval(0,10,1.96)[1] > 0','wilson_interval(10,10,1.96)[0] < 1'], 'Wilson intervals remain informative at zero or all observed successes.',NP);
  A('Bayesian inference','A beta posterior credible interval','With Beta(a,b) prior and k successes in n trials, return an equal-tailed posterior credible interval at confidence.', 'beta_posterior_interval(a, b, k, n, confidence)',
    'from scipy.stats import beta\ntail=(1-confidence)/2\nreturn tuple(beta.ppf([tail,1-tail],a+k,b+n-k))',
    ['np.allclose(beta_posterior_interval(1,1,0,0,.8),[.1,.9])','math.isclose(sum(beta_posterior_interval(1,1,5,10,.9)),1)','beta_posterior_interval(1,1,9,10,.8)[0] > .5'], 'Update both beta shape parameters, then take posterior rather than sampling-distribution quantiles.',SP);
  A('Bayesian prediction','Predict a future success count','Return the beta-binomial predictive probability of k successes in future_n trials given posterior Beta(a,b), using log-gamma arithmetic.', 'beta_binomial_probability(k, future_n, a, b)',
    'if not 0<=k<=future_n: return 0.0\nlog_comb=math.lgamma(future_n+1)-math.lgamma(k+1)-math.lgamma(future_n-k+1)\nlog_beta_new=math.lgamma(a+k)+math.lgamma(b+future_n-k)-math.lgamma(a+b+future_n)\nlog_beta_old=math.lgamma(a)+math.lgamma(b)-math.lgamma(a+b)\nreturn math.exp(log_comb+log_beta_new-log_beta_old)',
    ['math.isclose(beta_binomial_probability(1,2,1,1),1/3)','math.isclose(sum(beta_binomial_probability(k,3,2,4) for k in range(4)),1)','beta_binomial_probability(4,3,1,1) == 0'], 'Integrating over probability uncertainty produces beta-binomial rather than ordinary binomial predictions.');

  A('Conformal prediction','A finite-sample conformal cutoff','Given nonnegative calibration residuals and miscoverage alpha in (0,1), return the ceil((n+1)*(1-alpha))-th smallest residual using one-based rank. If rank exceeds n, return infinity.', 'conformal_cutoff(residuals, alpha)',
    'rank=math.ceil((len(residuals)+1)*(1-alpha))\nreturn sorted(residuals)[rank-1] if rank<=len(residuals) else math.inf',
    ['conformal_cutoff([4,1,3,2],.4) == 3','conformal_cutoff([1,2,3,4],.1) == math.inf','conformal_cutoff([0,0,0],.5) == 0'], 'The n+1 rank correction distinguishes finite-sample conformal quantiles from ordinary empirical percentiles.');
  A('Prediction intervals','Audit coverage and sharpness','Given point predictions, nonnegative radii, and truth, return (empirical coverage, mean interval width), including boundary hits.', 'interval_diagnostics(predicted, radii, truth)',
    'covered=sum(abs(y-p)<=radius for p,radius,y in zip(predicted,radii,truth))\nreturn covered/len(truth),2*statistics.mean(radii)',
    ['interval_diagnostics([2,5],[1,2],[3,8]) == (.5,3)','interval_diagnostics([4],[0],[4]) == (1,0)'], 'Coverage measures reliability while interval width measures sharpness; both are needed.');
  A('Conformal classification','Return a set of plausible classes','Given probability rows and nonconformity cutoff q, return class-index lists satisfying 1-probability<=q for each row.', 'conformal_class_sets(probabilities, q)',
    'return [[index for index,p in enumerate(row) if 1-p<=q+1e-12] for row in probabilities]',
    ['conformal_class_sets([[.8,.2],[.4,.6]],.6) == [[0],[0,1]]','conformal_class_sets([[.5,.5]],.1) == [[]]'], 'Conformal classification can produce multiple plausible labels or an empty set rather than forcing one label.');
  A('Probability calibration','Temperature without changing the winner','Return row-wise softmax(logits/temperature) for positive temperature, using stable normalization.', 'temperature_probabilities(logits, temperature)',
    'z=np.asarray(logits,float)/temperature\nz-=z.max(axis=1,keepdims=True)\nweights=np.exp(z)\nreturn weights/weights.sum(axis=1,keepdims=True)',
    ['np.allclose(temperature_probabilities([[1000,1000]],2),[[.5,.5]])','temperature_probabilities([[0,2]],2)[0,1] < temperature_probabilities([[0,2]],1)[0,1]','int(temperature_probabilities([[0,2]],9).argmax()) == 1'], 'Temperature softens or sharpens confidence while preserving the argmax for positive temperatures.',NP);
  A('Probability calibration','A monotone calibration map','Fit IsotonicRegression with y_min=0,y_max=1,out_of_bounds=clip on validation scores and labels, then return calibrated query probabilities.', 'isotonic_probabilities(scores, labels, query)',
    'from sklearn.isotonic import IsotonicRegression\nreturn IsotonicRegression(y_min=0,y_max=1,out_of_bounds="clip").fit(scores,labels).predict(query)',
    ['np.allclose(isotonic_probabilities([.1,.2,.8,.9],[0,0,1,1],[-1,.1,.9,2]),[0,0,1,1])','np.allclose(isotonic_probabilities([0,1],[1,0],[0,.5,1]),[.5,.5,.5])'], 'Isotonic regression learns a nondecreasing calibration function and clips out-of-range scores.',SK);
  A('Probability calibration','Fit a sigmoid calibration layer','Fit LogisticRegression(C=1000,solver=lbfgs,random_state=0,max_iter=200) to one-dimensional validation scores and binary labels, then return positive-class query probabilities.', 'platt_probabilities(scores, labels, query)',
    'from sklearn.linear_model import LogisticRegression\nmodel=LogisticRegression(C=1000,solver="lbfgs",random_state=0,max_iter=200).fit(np.asarray(scores).reshape(-1,1),labels)\nreturn model.predict_proba(np.asarray(query).reshape(-1,1))[:,list(model.classes_).index(1)]',
    ['platt_probabilities([-2,-1,1,2],[0,0,1,1],[-2,2])[0] < .1','platt_probabilities([-2,-1,1,2],[0,0,1,1],[-2,2])[1] > .9','np.allclose(platt_probabilities([-2,-1,1,2],[0,0,1,1],[0]),[.5],atol=.02)'], 'Fit calibration on held-out scores so the sigmoid does not learn from in-sample optimism.',SK);
  A('Calibration diagnostics','Separate reliability from resolution','Given nonempty bins (count,constant_probability,positive_fraction), return (reliability,resolution,uncertainty) for the binned Brier decomposition.', 'brier_decomposition(bins)',
    'n=sum(count for count,p,frequency in bins)\nbase=sum(count*frequency for count,p,frequency in bins)/n\nreliability=sum(count*(p-frequency)**2 for count,p,frequency in bins)/n\nresolution=sum(count*(frequency-base)**2 for count,p,frequency in bins)/n\nreturn reliability,resolution,base*(1-base)',
    ['brier_decomposition([(2,0,0),(2,1,1)]) == (0,.25,.25)','brier_decomposition([(4,.5,.5)]) == (0,0,.25)'], 'Reliability measures calibration error; resolution rewards separating groups with different outcome frequencies.');
  A('Fairness diagnostics','Selection-rate differences across groups','Return max minus min positive prediction rate across observed groups.', 'demographic_parity_gap(predicted, groups)',
    'rates=[statistics.mean(p for p,g in zip(predicted,groups) if g==group) for group in set(groups)]\nreturn max(rates)-min(rates)',
    ["demographic_parity_gap([1,1,1,0],['a','a','b','b']) == .5","demographic_parity_gap([1,0],['a','a']) == 0"], 'A selection-rate gap is one diagnostic and does not by itself establish fairness.');
  A('Fairness diagnostics','True-positive opportunity gap','Return max minus min group true-positive rate, excluding groups with no positive truth labels. Fewer than two eligible groups gives zero.', 'equal_opportunity_gap(truth, predicted, groups)',
    'rates=[]\nfor group in set(groups):\n    chosen=[p for y,p,g in zip(truth,predicted,groups) if g==group and y==1]\n    if chosen: rates.append(statistics.mean(chosen))\nreturn max(rates)-min(rates) if len(rates)>1 else 0.0',
    ["equal_opportunity_gap([1,1,1,1],[1,1,1,0],['a','a','b','b']) == .5","equal_opportunity_gap([0,1],[1,1],['a','b']) == 0"], 'Compare recall among actual positives and explicitly handle groups without positive examples.');
  A('Fairness diagnostics','Both sides of equalized odds','Compute group gaps for TPR and FPR separately, ignoring groups missing that truth class. Return the larger gap; fewer than two eligible groups for a rate gives zero.', 'equalized_odds_gap(truth, predicted, groups)',
    'gaps=[]\nfor target in [0,1]:\n    rates=[]\n    for group in set(groups):\n        subset=[p for y,p,g in zip(truth,predicted,groups) if y==target and g==group]\n        if subset: rates.append(statistics.mean(subset))\n    gaps.append(max(rates)-min(rates) if len(rates)>1 else 0.0)\nreturn max(gaps)',
    ["equalized_odds_gap([0,1,0,1],[1,1,0,1],['a','a','b','b']) == 1","equalized_odds_gap([0,1,0,1],[0,1,0,1],['a','a','b','b']) == 0"], 'Equalized odds requires comparing error rates conditional on each true class.');
  A('Fairness diagnostics','Calibration within each group','Return group -> mean(probability-truth), a signed calibration-in-the-large error for each observed group.', 'group_calibration_bias(truth, probabilities, groups)',
    'return {group:statistics.mean(p-y for y,p,g in zip(truth,probabilities,groups) if g==group) for group in set(groups)}',
    ["group_calibration_bias([0,1,0,1],[.5,.5,.2,.8],['a','a','b','b'])['a'] == 0","math.isclose(group_calibration_bias([0,0],[.2,.4],['x','x'])['x'],.3)"], 'Positive signed error indicates overprediction on average within that group.');
  A('Slice evaluation','Find the weakest eligible intersection','Given hashable slice labels, truth, predictions, and min_count, return the lowest accuracy among slices meeting min_count, or None when none qualify.', 'worst_slice_accuracy(truth, predicted, slices, min_count)',
    'scores=[]\nfor label in set(slices):\n    matches=[y==p for y,p,s in zip(truth,predicted,slices) if s==label]\n    if len(matches)>=min_count: scores.append(statistics.mean(matches))\nreturn min(scores) if scores else None',
    ["worst_slice_accuracy([1,0,1,0],[1,0,0,1],[('a','x'),('a','x'),('b','y'),('b','y')],2) == 0","worst_slice_accuracy([1],[1],['tiny'],2) is None"], 'Require minimum slice support before reporting a worst-group score to reduce tiny-sample artifacts.');
  A('Model interpretation','Permutation importance on held-out rows','Given a prediction callable, matrix X, truth y, feature j and seed, shuffle only that column using local Random(seed). Return shuffled MSE minus baseline MSE.', 'permuted_feature_importance(predict, X, y, j, seed)',
    'rows=[list(row) for row in X]; column=[row[j] for row in rows]\nrandom.Random(seed).shuffle(column)\nfor row,value in zip(rows,column): row[j]=value\noriginal=predict(X); permuted=predict(rows)\nreturn statistics.mean((p-t)**2 for p,t in zip(permuted,y))-statistics.mean((p-t)**2 for p,t in zip(original,y))',
    ['permuted_feature_importance(lambda rows:[row[0] for row in rows],[[1,9],[2,8],[3,7],[4,6]],[1,2,3,4],0,1) > 0','permuted_feature_importance(lambda rows:[row[0] for row in rows],[[1,9],[2,8],[3,7],[4,6]],[1,2,3,4],1,1) == 0'], 'Evaluate importance on held-out examples and measure the score change after breaking one feature’s association.');
  A('Model interpretation','Average a partial-dependence curve','For each grid value, replace feature j in every background row, call predict, and return the mean prediction.', 'partial_dependence_values(predict, background, j, grid)',
    'out=[]\nfor value in grid:\n    rows=[list(row) for row in background]\n    for row in rows: row[j]=value\n    out.append(statistics.mean(predict(rows)))\nreturn out',
    ['partial_dependence_values(lambda rows:[r[0]+2*r[1] for r in rows],[[0,1],[4,3]],0,[1,5]) == [5,9]','partial_dependence_values(lambda rows:[7 for r in rows],[[1]],0,[0,3]) == [7,7]'], 'Partial dependence averages interventions across a fixed background distribution.');
  A('Model interpretation','Exact two-feature Shapley values','For a callable of a two-element vector, point, and baseline, return the two Shapley contributions by averaging both feature orderings.', 'two_feature_shapley(function, point, baseline)',
    'base=function(baseline); full=function(point)\nonly0=function([point[0],baseline[1]]); only1=function([baseline[0],point[1]])\nreturn ((only0-base+full-only1)/2,(only1-base+full-only0)/2)',
    ['two_feature_shapley(lambda x:x[0]*x[1],[2,3],[0,0]) == (3,3)','two_feature_shapley(lambda x:2*x[0]+x[1],[3,4],[1,1]) == (4,3)'], 'Average marginal contributions over both orders to share interaction effects symmetrically.');
  A('Model interpretation','Integrate gradients along a path','Given a gradient callable, point, baseline and positive steps, return integrated gradients using the trapezoidal rule over steps equal intervals along the straight path.', 'integrated_gradient_path(gradient, point, baseline, steps)',
    'point=np.asarray(point,float); baseline=np.asarray(baseline,float); delta=point-baseline\ntotal=np.zeros_like(delta)\nfor index in range(steps+1):\n    weight=.5 if index in (0,steps) else 1\n    total+=weight*np.asarray(gradient(baseline+delta*index/steps))\nreturn delta*total/steps',
    ['np.allclose(integrated_gradient_path(lambda x:2*x,[2,3],[0,0],10),[4,9])','np.allclose(integrated_gradient_path(lambda x:np.array([2.,1.]),[3,4],[1,1],4),[4,3])'], 'Multiply average path gradients by the input displacement; endpoint half-weights implement trapezoidal integration.',NP);
  A('Counterfactual explanations','The nearest linear boundary point','Return the minimum-Euclidean-change point reaching weights dot x + intercept = 0. Zero weights return None.', 'nearest_boundary_point(point, weights, intercept)',
    'x=np.asarray(point,float); w=np.asarray(weights,float); squared=float(w@w)\nreturn x-(float(w@x)+intercept)*w/squared if squared else None',
    ['np.allclose(nearest_boundary_point([3,4],[1,0],-1),[1,4])','np.allclose(nearest_boundary_point([2,2],[1,1],0),[0,0])','nearest_boundary_point([1],[0],2) is None'], 'Project orthogonally onto the decision hyperplane; constraints on actionable features would require additional optimization.',NP);
  A('Preprocessing pipelines','Mixed columns in one fitted pipeline','Train a binary classifier on rows [numeric,category]. Use median imputation then StandardScaler for column 0, OneHotEncoder(handle_unknown=ignore) for column 1, and LogisticRegression(C=10,max_iter=200). Return query predictions.', 'mixed_column_classifier(train, labels, query)',
    'from sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import StandardScaler,OneHotEncoder\nfrom sklearn.linear_model import LogisticRegression\nprocessor=ColumnTransformer([("numeric",Pipeline([("impute",SimpleImputer(strategy="median")),("scale",StandardScaler())]),[0]),("category",OneHotEncoder(handle_unknown="ignore"),[1])])\nmodel=Pipeline([("prepare",processor),("classify",LogisticRegression(C=10,max_iter=200,random_state=0))])\nreturn model.fit(np.asarray(train,dtype=object),labels).predict(np.asarray(query,dtype=object))',
    ["np.array_equal(mixed_column_classifier([[0,'a'],[1,'a'],[9,'b'],[10,'b']],[0,0,1,1],[[0,'a'],[10,'b']]),[0,1])","mixed_column_classifier([[0,'a'],[1,'a'],[9,'b'],[10,'b']],[0,0,1,1],[[5,'new']]).shape == (1,)"], 'A single fitted pipeline keeps preprocessing inside the training boundary and safely handles unseen categories.',SK);
  A('Leakage prevention','Encode targets out of fold','Given category labels, numeric targets, and fold IDs, encode each row with its category mean fitted on all OTHER folds, using alpha smoothing toward that complement’s global mean. Each complement is nonempty.', 'out_of_fold_target_encoding(categories, targets, folds, alpha)',
    'out=[]\nfor category,fold in zip(categories,folds):\n    training=[(c,y) for c,y,f in zip(categories,targets,folds) if f!=fold]\n    global_mean=statistics.mean(y for c,y in training)\n    matching=[y for c,y in training if c==category]\n    out.append((sum(matching)+alpha*global_mean)/(len(matching)+alpha))\nreturn out',
    ["out_of_fold_target_encoding(['a','a','b','b'],[0,0,1,1],[0,0,1,1],1) == [1,1,0,0]","out_of_fold_target_encoding(['x','x'],[2,8],[0,1],1) == [8,2]"], 'Exclude the entire validation fold when computing both category statistics and the global prior.');
  A('Nested validation','Separate tuning from outer evaluation','Return out-of-fold predictions using outer KFold(3,shuffle=False). Inside each outer training split, use GridSearchCV on Ridge with alpha grid [.01,1], KFold(2), neg_mean_squared_error, n_jobs=1.', 'nested_ridge_predictions(X, y)',
    'from sklearn.model_selection import KFold,GridSearchCV\nfrom sklearn.linear_model import Ridge\nX=np.asarray(X,float); y=np.asarray(y,float); output=np.empty(len(y))\nfor train,test in KFold(3,shuffle=False).split(X):\n    search=GridSearchCV(Ridge(),{"alpha":[.01,1]},cv=KFold(2,shuffle=False),scoring="neg_mean_squared_error",n_jobs=1)\n    search.fit(X[train],y[train]); output[test]=search.predict(X[test])\nreturn output',
    ['np.allclose(nested_ridge_predictions(np.arange(12).reshape(-1,1),np.arange(12)*2+1),np.arange(12)*2+1,atol=.1)','np.allclose(nested_ridge_predictions(np.arange(12).reshape(-1,1),np.full(12,4.)),np.full(12,4.))'], 'Hyperparameter selection must occur entirely inside each outer training split.',SK);
  A('Time-series modeling','Refit at each forecast origin','For every origin from initial through len(values)-1, fit y[t]=intercept+slope*y[t-1] on values strictly before the origin, then forecast that origin. initial>=3. Return forecasts.', 'rolling_ar1_forecasts(values, initial)',
    'forecasts=[]\nfor origin in range(initial,len(values)):\n    x=np.asarray(values[:origin-1],float); y=np.asarray(values[1:origin],float)\n    design=np.column_stack([np.ones(len(x)),x]); coefficients=np.linalg.lstsq(design,y,rcond=None)[0]\n    forecasts.append(float(coefficients[0]+coefficients[1]*values[origin-1]))\nreturn forecasts',
    ['np.allclose(rolling_ar1_forecasts([1,2,3,4,5,6],3),[4,5,6])','np.allclose(rolling_ar1_forecasts([2,4,8,16,32],3),[16,32])'], 'Rolling-origin evaluation refits the model using only observations available at each forecast time.',NP);
  A('Seasonal forecasting','Repeat the last complete season','Return horizon forecasts by repeating the final period values of history; history has at least period entries.', 'seasonal_naive_forecast(history, period, horizon)',
    'season=list(history[-period:])\nreturn [season[i%period] for i in range(horizon)]',
    ['seasonal_naive_forecast([1,9,2,8],2,5) == [2,8,2,8,2]','seasonal_naive_forecast([1,2,3],1,3) == [3,3,3]'], 'A seasonal naive model is an essential baseline for judging complex forecasting models.');
  A('Sequential anomaly detection','Accumulate a persistent upward shift','Start cumulative score at zero. At each value update max(0,score+value-mean-allowance); record an alarm index and reset when score>threshold. Return alarm indices.', 'upward_cusum(values, mean, allowance, threshold)',
    'score=0.0; alarms=[]\nfor index,value in enumerate(values):\n    score=max(0,score+value-mean-allowance)\n    if score>threshold: alarms.append(index); score=0.0\nreturn alarms',
    ['upward_cusum([0,2,2,2,0],0,.5,3) == [3]','upward_cusum([0,-2,0],0,.5,3) == []','upward_cusum([5,5],0,0,3) == [0,1]'], 'CUSUM accumulates small persistent deviations instead of flagging only isolated large observations.');
  A('Time-series diagnostics','Autocorrelation of centered evidence','Return sum((x[t]-mean)*(x[t-lag]-mean)) divided by total centered squared sum, for t>=lag. Constant series returns zero.', 'lag_autocorrelation(values, lag)',
    'mean=statistics.mean(values); centered=[x-mean for x in values]\nden=sum(x*x for x in centered)\nreturn sum(centered[i]*centered[i-lag] for i in range(lag,len(values)))/den if den else 0.0',
    ['lag_autocorrelation([1,-1,1,-1],1) == -.75','lag_autocorrelation([1,2,3],2) == -.5','lag_autocorrelation([4,4,4],1) == 0'], 'Use the full-series centered sum of squares as the stated normalization.');
  A('Forecast reconstruction','Undo seasonal differencing recursively','Given observed history, positive period, and forecast seasonal differences, reconstruct future levels using forecast[t]=level[t-period]+difference[t]. Return only future levels.', 'restore_seasonal_forecast(history, period, differences)',
    'levels=list(history); future=[]\nfor difference in differences:\n    value=levels[-period]+difference\n    levels.append(value); future.append(value)\nreturn future',
    ['restore_seasonal_forecast([1,2,3,4],2,[1,1,1,1]) == [4,5,5,6]','restore_seasonal_forecast([10],1,[2,-1,3]) == [12,11,14]'], 'Beyond one season, reconstruction must reuse already reconstructed forecast levels.');
  A('Probabilistic forecasting','Score predicted Gaussian uncertainty','Return mean Gaussian negative log likelihood for truth, means, and variances clipped below 1e-9.', 'gaussian_forecast_nll(truth, means, variances)',
    'return statistics.mean(.5*(math.log(2*math.pi*max(v,1e-9))+(y-m)**2/max(v,1e-9)) for y,m,v in zip(truth,means,variances))',
    ['math.isclose(gaussian_forecast_nll([0],[0],[1]),.5*math.log(2*math.pi))','gaussian_forecast_nll([9],[0],[1]) > gaussian_forecast_nll([0],[0],[1])','math.isfinite(gaussian_forecast_nll([0],[0],[0]))'], 'A probabilistic score penalizes both misplaced means and inappropriate confidence.');
  A('Text retrieval','Retrieve by corpus-fitted TF-IDF','Fit TfidfVectorizer on documents, transform the query, and return up to k document indices with strictly positive cosine similarity, ordered by decreasing similarity then index.', 'tfidf_retrieve(documents, query, k)',
    'from sklearn.feature_extraction.text import TfidfVectorizer\nvectorizer=TfidfVectorizer()\ncorpus=vectorizer.fit_transform(documents); query_vector=vectorizer.transform([query])\nscores=(corpus@query_vector.T).toarray().ravel()\nreturn sorted((i for i,s in enumerate(scores) if s>0),key=lambda i:(-scores[i],i))[:k]',
    ["tfidf_retrieve(['red car','blue boat','red van'],'red car',2) == [0,2]","tfidf_retrieve(['red car','blue boat'],'unseenword',3) == []"], 'Fit vocabulary and IDF on the corpus only; L2-normalized TF-IDF turns a dot product into cosine similarity.',SK);
  A('Text classification','A complete bag-of-words classifier','Fit a Pipeline of CountVectorizer and MultinomialNB(alpha=1) on documents and labels, then return predicted query labels.', 'text_naive_bayes(documents, labels, queries)',
    'from sklearn.pipeline import make_pipeline\nfrom sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\nreturn make_pipeline(CountVectorizer(),MultinomialNB(alpha=1)).fit(documents,labels).predict(queries)',
    ["np.array_equal(text_naive_bayes(['red car','red truck','blue sea','blue boat'],['road','road','water','water'],['red car','blue sea']),['road','water'])","text_naive_bayes(['red car','blue boat'],['road','water'],['unknown']).shape == (1,)"], 'Keep learned text preprocessing in the same pipeline as the classifier to prevent vocabulary leakage.',SK);
  A('Recommendation optimization','One observed-rating factor update','For user/item vectors, rating, rate, and regularization, compute error=rating-u dot v. Simultaneously return u+rate*(error*v-reg*u) and v+rate*(error*u-reg*v), using OLD vectors in both updates.', 'factorization_rating_step(user, item, rating, rate, regularization)',
    'u=np.asarray(user,float); v=np.asarray(item,float); error=rating-float(u@v)\nreturn u+rate*(error*v-regularization*u),v+rate*(error*u-regularization*v)',
    ['np.allclose(factorization_rating_step([1],[2],4,.1,0)[0],[1.4])','np.allclose(factorization_rating_step([1],[2],4,.1,0)[1],[2.2])','np.allclose(factorization_rating_step([1],[2],2,.1,1)[0],[.9])'], 'Matrix factorization learns latent representations from observed ratings with simultaneous regularized updates.',NP);
  A('Content recommendation','Rank unseen items by direction','Return up to k unseen item indices by cosine similarity to a user vector. Zero-norm vectors have similarity zero; ties choose smaller index.', 'content_recommendations(user, items, seen, k)',
    'blocked=set(seen); user_norm=math.sqrt(sum(x*x for x in user))\ndef similarity(index):\n    row=items[index]; norm=user_norm*math.sqrt(sum(x*x for x in row))\n    return sum(a*b for a,b in zip(user,row))/norm if norm else 0.0\nreturn sorted((i for i in range(len(items)) if i not in blocked),key=lambda i:(-similarity(i),i))[:k]',
    ['content_recommendations([1,0],[[1,0],[0,1],[2,0]],[0],2) == [2,1]','content_recommendations([0,0],[[1,2],[3,4]],[],2) == [0,1]','content_recommendations([1],[[1]],[0],3) == []'], 'Normalize content similarities, filter already seen items, and make ranking ties reproducible.');

  if (cases.length !== 276) throw new Error('ML expansion must contain exactly 276 cases.');
  const counts=cases.reduce((out,item)=>(out[item.level]=(out[item.level]||0)+1,out),{});
  if (counts.beginner!==93 || counts.intermediate!==90 || counts.advanced!==93) throw new Error('ML level counts are incorrect.');
  window.ML_EXTRA_CASES = cases;
})();
