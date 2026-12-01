/* Focused classroom explanations for all 300 DS & ML problems. */
window.CLASSROOM_NOTES = Object.assign(window.CLASSROOM_NOTES || {}, {
  "ml-001": {
    "heading": "Sample mean, variation, and standard error",
    "explain": "Imagine timing three waits for a bus. Their mean is the total waiting time divided by three. Variance describes how spread out the waits are. Standard error instead describes uncertainty in your estimate of the average wait. In the formulas, n means the number of observations.",
    "worked": "Waits of 2,4,6 minutes have mean 4. Their deviations are −2,0,+2. Deviations from a sample mean must sum to zero: once the first two are known, the third is forced. Only two are free, so sample variance divides the squared total 4+0+4=8 by n−1=2, giving 4 minutes squared. Standard error is √(4/3)≈1.155 minutes.",
    "check": "If all three recorded waits were 5 minutes, what would the sample variance and standard error be?",
    "answer": "Both would be zero: every observed wait equals the mean, so all deviations vanish. This describes these three observations; it does not prove that every future bus wait will be identical."
  },
  "ml-002": {
    "heading": "Bayes’ rule: how reliable is an alert?",
    "explain": "An alert is evidence, not certainty. To find the fraction of alerts that are correct, compare true alerts with all alerts. When the underlying event is rare, false alerts from the much larger normal group can outnumber true ones.",
    "worked": "Imagine 2,000 packages, with 1% faulty: 20 faulty and 1,980 normal. A detector catches 90% of faulty packages, giving 18 true alerts. If it flags 5% of normal packages, that gives 99 false alerts. Among 18+99=117 alerts, only 18/117≈15.38% are truly faulty.",
    "check": "If the detector never falsely alerts on a normal package, while still catching some faulty packages, what fraction of its alerts are correct?",
    "answer": "All of its alerts are correct, so the fraction is 1, or 100%. It may still miss some faulty packages; alert reliability and detection rate answer different questions."
  },
  "ml-003": {
    "heading": "A stratified training and test split",
    "explain": "Training rows teach the model; test rows evaluate it after learning. Stratification tries to preserve class proportions, while a fixed seed makes the partition repeatable. Keep matching feature and label rows together.",
    "worked": "With 16 rows and test_size=0.25, 4 rows are held out and 12 train the model. Eight examples of each class allow two of each class in the holdout.",
    "check": "May the test labels choose the model’s settings?",
    "answer": "No. That would turn the test set into selection data and make its reported performance too optimistic."
  },
  "ml-004": {
    "heading": "Fit a least-squares regression line",
    "explain": "Regression predicts a numerical target. Linear regression chooses slopes and an intercept to minimize the sum of squared prediction errors; fitting estimates these parameters from labeled examples.",
    "worked": "If training pairs follow y=3x+2 exactly, a fitted line predicts 3×5+2=17 at x=5. Each row of X must contain its feature values.",
    "check": "What does this line predict at x=0?",
    "answer": "It predicts 2, the intercept. The intercept is the fitted value when every feature is zero."
  },
  "ml-005": {
    "heading": "Fit logistic classification",
    "explain": "Logistic regression turns a weighted feature score into an estimated class probability. Fitting learns weights from labeled rows. Class predictions choose a category; probability predictions retain the model’s confidence estimate.",
    "worked": "For a hypothetical fitted score z=2, sigmoid gives 1/(1+e⁻²)≈0.881 for the positive class. A usual binary decision assigns the positive class because this exceeds 0.5.",
    "check": "Are predict and predict_proba interchangeable?",
    "answer": "No. predict returns class labels; predict_proba returns probabilities for the model’s classes. Check the class ordering when interpreting probability columns."
  },
  "ml-006": {
    "heading": "Fit standardization on training data only",
    "explain": "Standardization subtracts a fitted mean and divides by a fitted standard deviation. Reusing training statistics on future rows keeps their evaluation independent; recomputing statistics on the test set leaks information.",
    "worked": "Training [0,2] has mean 1 and population standard deviation 1. It becomes [−1,1]. A test value of 100 becomes (100−1)/1=99.",
    "check": "Should the test value 100 change the fitted mean?",
    "answer": "No. The training mean remains 1, so the transformation matches what would happen when a new observation arrives."
  },
  "ml-007": {
    "heading": "Training-only median imputation",
    "explain": "Imputation replaces missing measurements with a defined estimate. The training median is resistant to unusually large values. Learn one replacement per feature and apply the same replacements to training and future data.",
    "worked": "Observed training values [1,3] have median 2. Training [1,3,missing] becomes [1,3,2], and a missing test value is also filled with 2.",
    "check": "If a test column contains 100 and a missing value, does its fill value become 100?",
    "answer": "No. The replacement is still the training median, 2 in this example."
  },
  "ml-008": {
    "heading": "One-hot encode known and unknown categories",
    "explain": "One-hot encoding gives each known category its own indicator column, avoiding a false numerical ranking. The training vocabulary fixes the columns. Ignoring unknown categories represents them with zeros rather than adding new columns.",
    "worked": "With ordered columns [East,West], East becomes [1,0] and West [0,1]. An unseen North becomes [0,0] under handle_unknown=\"ignore\".",
    "check": "Does the all-zero row mean North is numerically smaller than East?",
    "answer": "No. It means none of the fitted category indicators matched; the vectors do not imply an ordering of district names."
  },
  "ml-009": {
    "heading": "Attach preprocessing to a fitted pipeline",
    "explain": "A pipeline is a sequence of learned steps. Here the scaler transforms features before logistic regression learns from them. Keeping both inside one object ensures later predictions use exactly the same fitted transformation.",
    "worked": "Training [0,2] fits mean 1 and scale 1. A new value 3 first becomes 2; the classifier receives 2, not the raw value 3.",
    "check": "During cross-validation, should each fold fit its own scaler?",
    "answer": "Yes. Each fold’s pipeline must learn preprocessing only from that fold’s training rows."
  },
  "ml-010": {
    "heading": "Evaluate with stratified cross-validation",
    "explain": "Cross-validation repeats training and evaluation on several partitions. Each row is evaluated when it is outside the corresponding training fold. Stratification keeps class mixes reasonably similar, while the pipeline refits preprocessing correctly.",
    "worked": "Three validation folds scoring 0.75, 1.00, and 0.75 have mean 2.50/3≈0.833. Their variation shows why one split may give a misleading impression.",
    "check": "How many accuracy scores should a three-fold run return?",
    "answer": "Three: one score for each held-out fold, not one score per observation or per class."
  },
  "ml-011": {
    "heading": "Search regularization with cross-validation",
    "explain": "A hyperparameter controls how a model learns. Logistic C is inverse regularization strength: smaller C means stronger shrinkage. Grid search compares candidate settings on internal validation folds, then refits the chosen setting.",
    "worked": "Three C values tested with three folds require 3×3=9 validation fits. With refitting enabled, one further fit trains the selected pipeline on all supplied training rows.",
    "check": "May the final test set be included in this search?",
    "answer": "No. Hold it aside to evaluate the complete selection procedure after the candidate has been chosen."
  },
  "ml-012": {
    "heading": "Precision, recall, and F1",
    "explain": "Precision asks how many positive predictions were correct. Recall asks how many actual positives were found. F1 is their harmonic mean, so a very low value of either precision or recall limits the score.",
    "worked": "With TP=1, FP=1, FN=2: precision=1/2, recall=1/3, and F1=2TP/(2TP+FP+FN)=2/5=0.4.",
    "check": "If there are no positive predictions, what precision does this task return?",
    "answer": "It returns 0 under the explicitly requested zero_division=0 policy, avoiding an undefined division."
  },
  "ml-013": {
    "heading": "MAE, RMSE, and R²",
    "explain": "Regression metrics compare numerical predictions with targets. MAE averages absolute misses; RMSE squares misses before averaging and then restores the original units. R² compares squared error with predicting the target mean.",
    "worked": "Truth [1,2,3] and prediction [2,2,2] give errors [1,0,−1]. MAE=2/3, RMSE=√(2/3), and R²=0 because the predictions equal the mean baseline.",
    "check": "Can R² be negative?",
    "answer": "Yes. It is negative when prediction squared error exceeds the squared error of the constant-mean baseline."
  },
  "ml-014": {
    "heading": "Balanced class weights",
    "explain": "Class weighting changes how strongly each training example contributes to the loss. Balanced weighting gives rarer classes more weight per example, aiming for equal total class influence rather than equal numbers of rows.",
    "worked": "With 6 majority and 2 minority rows, weights are 8/(2×6)=2/3 and 8/(2×2)=2. Both classes then contribute total weight 4.",
    "check": "Does balanced weighting guarantee better recall?",
    "answer": "No. It changes the objective. Recall, precision, and probability quality must still be evaluated on suitable held-out data."
  },
  "ml-015": {
    "heading": "A shallow classification tree",
    "explain": "A decision tree asks feature-threshold questions and assigns a class at a leaf. Two layers of questions can describe an interval. Limiting depth restricts complexity and helps avoid fitting every training detail.",
    "worked": "For x<2 predict class 0; otherwise, for x<5 predict class 1; otherwise predict class 0. This two-question structure makes the middle interval a separate class.",
    "check": "What does max_depth=2 limit?",
    "answer": "It limits the longest number of splits from the root to a leaf to two; it does not mean there are only two classes."
  },
  "ml-016": {
    "heading": "Aggregate a random forest",
    "explain": "A random forest fits many varied trees using randomized training samples and feature choices. Combining their outputs can reduce the instability of a single tree. Randomness should be reproducible when comparing implementations.",
    "worked": "If three trees estimate positive probabilities 0.2, 0.6, and 0.7, their average is 1.5/3=0.5. A forest aggregates tree probability estimates before its class decision.",
    "check": "Why use n_jobs=1 in this browser task?",
    "answer": "It keeps execution in one job, avoiding browser multiprocessing constraints; it does not change the requested number of trees."
  },
  "ml-017": {
    "heading": "K-means centers and label symmetry",
    "explain": "K-means alternates assigning points to nearby centers and moving each center to its assigned mean. Cluster numbers are arbitrary: exchanging labels 0 and 1 does not change the grouping.",
    "worked": "Points (0,0),(2,0) form center (1,0); points (8,10),(10,10) form center (9,10). Sorting by the first coordinate gives a stable return order.",
    "check": "Why sort centers before returning them?",
    "answer": "The same groups can receive different numeric cluster labels. Sorting makes equivalent results directly comparable."
  },
  "ml-018": {
    "heading": "Training-fitted principal components",
    "explain": "PCA replaces features with projections onto directions of large training variation. It centers data using the training mean. A one-component representation can retain a diagonal pattern but loses variation perpendicular to that direction.",
    "worked": "Centered points (−1,−1),(0,0),(1,1) lie on one line. Projecting onto (1/√2,1/√2) gives scores −√2,0,√2 and preserves all their variance.",
    "check": "Should test rows help choose the PCA direction?",
    "answer": "No. Fit the direction and center using training data, then project test rows with those fixed values."
  },
  "ml-019": {
    "heading": "Encode hours on a circle",
    "explain": "Hours repeat, so 23 and 0 should be close. Sine and cosine together place an hour on a unit circle. Using both coordinates distinguishes positions that one coordinate alone would merge.",
    "worked": "For hour 0, the angle is 0 and the pair is [0,1]. For hour 6, the angle is π/2 and the pair is [1,0].",
    "check": "What pair represents hour 12?",
    "answer": "[0,−1], apart from tiny floating-point rounding. It is opposite midnight on the circle."
  },
  "ml-020": {
    "heading": "Held-out permutation importance",
    "explain": "Permutation importance measures how much this fitted model’s score changes when a feature’s values are shuffled. Shuffling breaks the feature’s row-level connection to targets. The result describes model dependence, not causation.",
    "worked": "If validation accuracy is 0.90 and shuffling a feature reduces it to 0.65, that repeat gives importance 0.25. Averaging several shuffles reduces random variation.",
    "check": "Should the supplied fitted model be retrained after shuffling?",
    "answer": "No. The question is how its existing predictions depend on a feature, so the model stays fixed."
  },
  "ml-021": {
    "heading": "Audit group selection rates",
    "explain": "A selection rate is the fraction of a group receiving prediction 1. Comparing rates reveals a descriptive disparity. It does not by itself explain the cause or establish whether a decision system is fair.",
    "worked": "Group A predictions [1,0] have rate 1/2. Group B [1,0,0,0] has rate 1/4. The maximum-minus-minimum gap is 0.25.",
    "check": "If both groups have selection rate 0.5, is every fairness concern resolved?",
    "answer": "No. Error rates, label quality, uncertainty, and the decision context can still differ."
  },
  "ml-022": {
    "heading": "Brier probability loss",
    "explain": "The Brier loss compares a probability with a binary outcome using squared distance. It rewards probabilities near the realized labels and penalizes confident errors, while remaining sensitive to both calibration and discrimination.",
    "worked": "Labels [0,1] and probabilities [0.2,0.8] have squared errors 0.04 and 0.04; their mean is 0.04.",
    "check": "What loss results from probabilities [0,1] for those labels?",
    "answer": "Zero, because both probability predictions equal the observed outcomes exactly."
  },
  "ml-023": {
    "heading": "Bootstrap a mean interval",
    "explain": "A bootstrap repeatedly samples the observed rows with replacement, keeping the original sample size. The resulting means approximate how the estimated mean might vary under repeated sampling. Percentiles form an approximate interval.",
    "worked": "For [1,3], possible size-two resamples include [1,1], [1,3], and [3,3], giving means 1,2,3. Repeating draws builds a distribution of means.",
    "check": "Why does [5,5,5] give interval [5,5]?",
    "answer": "Every possible resample contains only 5s, so every bootstrap mean is 5. The observed sample contains no variation."
  },
  "ml-024": {
    "heading": "Isolation-based anomaly detection",
    "explain": "Isolation forests repeatedly split features at random. An observation far from the main cloud is often separated after fewer splits, making it more unusual under the model. A flag is a reason to investigate.",
    "worked": "If 19 points sit near 0 and one sits at 20, a split between 1 and 19 immediately isolates the distant point while leaving the dense group together.",
    "check": "What labels does IsolationForest.predict use?",
    "answer": "It returns 1 for an inlier and −1 for an outlier, not the usual binary labels 0 and 1."
  },
  "ml-025": {
    "heading": "A weighted arithmetic mean",
    "explain": "A weight tells how much influence an observation has. Multiply each value by its weight, add the products, and divide by total weight. Dividing by the number of rows would answer a different question.",
    "worked": "Values [2,8] with weights [3,1] give (2×3+8×1)/(3+1)=14/4=3.5.",
    "check": "What happens if every weight is doubled?",
    "answer": "The mean stays 3.5 because numerator and denominator both double. If total weight is zero, this task returns None."
  },
  "ml-026": {
    "heading": "The median of an ordered sample",
    "explain": "The median is the middle position after sorting, not the middle element of the original order. With an even count, average the two central values. Sort a copy to preserve the caller’s data.",
    "worked": "Sorting [9,1,4] gives [1,4,9], so the median is 4. For [1,4,9,10], the median is (4+9)/2=6.5.",
    "check": "What is the median of [100,2,3]?",
    "answer": "It is 3. Sorting gives [2,3,100], and the extreme value does not change the central position."
  },
  "ml-027": {
    "heading": "A mode with a deterministic tie rule",
    "explain": "The mode is the most frequent value. Several values can share that frequency, so the task needs a rule that produces one reproducible answer. Here tied strings are compared alphabetically.",
    "worked": "In [z,a,z,a], both labels appear twice. Alphabetical tie-breaking selects a.",
    "check": "What should an empty list return?",
    "answer": "None, because no label has been observed. A made-up empty-string label would change the meaning."
  },
  "ml-028": {
    "heading": "A trimmed mean",
    "explain": "A trimmed mean reduces the influence of extreme observations by removing the same number from each sorted tail. The remaining values are averaged normally. Trimming deletes observations rather than replacing them.",
    "worked": "Sort [1,2,3,100], remove one from each end, and average [2,3]: the result is 2.5.",
    "check": "With k=0, which observations remain?",
    "answer": "All of them. A slice ending at −0 would accidentally be empty, so the endpoint must handle zero trimming correctly."
  },
  "ml-029": {
    "heading": "Linear-interpolated quantiles",
    "explain": "A quantile locates a position in sorted data. This task places q at index q(n−1); if that index lies between observations, interpolate along the gap rather than rounding to a neighbor.",
    "worked": "For [0,10,20] and q=0.25, the index is 0.25×2=0.5. Halfway between 0 and 10 is 5.",
    "check": "What does q=1 return?",
    "answer": "The maximum. Its index is n−1, the final sorted observation."
  },
  "ml-030": {
    "heading": "Minimum, maximum, and range",
    "explain": "The range measures the distance between the smallest and largest observations. It uses both extremes and stays nonnegative, even when values are negative. It does not describe where most observations lie.",
    "worked": "For [5,−2,8], minimum=−2, maximum=8, and range=8−(−2)=10.",
    "check": "What is the range of [−7,−3]?",
    "answer": "It is 4, because −3−(−7)=4. The range is not the largest absolute value."
  },
  "ml-031": {
    "heading": "Population variance",
    "explain": "Population variance averages squared distances from the population mean. Squaring prevents positive and negative deviations from canceling. Divide by n when the supplied observations are treated as the full population.",
    "worked": "For [1,3], the mean is 2. Squared deviations are 1 and 1, so population variance is 2/2=1.",
    "check": "What is the population variance of [4]?",
    "answer": "Zero. The only observation equals the mean, and its squared deviation is zero."
  },
  "ml-032": {
    "heading": "Sample variance and Bessel’s correction",
    "explain": "When a sample mean is estimated from the same observations, only n−1 centered deviations vary freely. Dividing the squared-deviation total by n−1 gives the usual unbiased estimator of population variance under standard sampling assumptions.",
    "worked": "For [1,3], mean=2 and squared deviations total 2. Sample variance is 2/(2−1)=2.",
    "check": "Why does this task return None for one observation?",
    "answer": "The denominator would be zero, and one observation cannot estimate sample variance using this formula."
  },
  "ml-033": {
    "heading": "Mean absolute deviation from the mean",
    "explain": "Absolute deviations measure distance without squaring. First calculate the arithmetic mean, then average each observation’s absolute distance from it. This remains in the original measurement units.",
    "worked": "For [1,3], mean=2; absolute deviations are [1,1], so their mean is 1.",
    "check": "What is the deviation for an observation exactly equal to the mean?",
    "answer": "Zero, because its distance from the center is zero."
  },
  "ml-034": {
    "heading": "Raw median absolute deviation",
    "explain": "Median absolute deviation uses a median twice: once to choose a resistant center and again to summarize distances from it. The raw form applies no scaling constant, unlike some standardized anomaly scores.",
    "worked": "For [1,2,3,100], median=2.5. Distances [1.5,0.5,0.5,97.5] have median (0.5+1.5)/2=1.",
    "check": "Does replacing 100 with 1000 change this raw MAD?",
    "answer": "No. The two central sorted distances remain 0.5 and 1.5, so MAD stays 1."
  },
  "ml-035": {
    "heading": "Root mean square",
    "explain": "RMS summarizes the size of values relative to zero. Square all observations, average those squares, and take one square root. Unlike the ordinary mean, positive and negative values cannot cancel.",
    "worked": "For [−3,3], squared values are [9,9]. Their mean is 9, so RMS=√9=3.",
    "check": "Is RMS always equal to standard deviation?",
    "answer": "No. Standard deviation centers observations first; RMS measures distance from zero. They coincide for a population with mean zero."
  },
  "ml-036": {
    "heading": "Relative dispersion",
    "explain": "Dividing standard deviation by absolute mean compares spread with the size of the center. This task uses population standard deviation. A zero mean makes the ratio undefined, even if the observations vary.",
    "worked": "For [1,3], mean=2 and population standard deviation=1. Relative volatility is 1/|2|=0.5.",
    "check": "What does the task return for [−1,1]?",
    "answer": "None: the mean is zero, so there is no nonzero reference magnitude for the ratio."
  },
  "ml-037": {
    "heading": "A frequency table",
    "explain": "A frequency table maps each distinct value to how many times it occurs. Counts preserve the number of observations; proportions would require an extra division by the total count.",
    "worked": "Reading [a,b,a] increases a twice and b once, giving {a:2,b:1}.",
    "check": "What should the counts sum to?",
    "answer": "The number of input observations, since each observation contributes exactly one count."
  },
  "ml-038": {
    "heading": "Inclusive cumulative counts",
    "explain": "An inclusive cumulative count adds the current count to all earlier counts in the supplied order. The order matters: cumulative totals are meaningful only with a declared sequence of categories or bins.",
    "worked": "Counts [2,0,3] give running totals 2, then 2+0=2, then 2+3=5: [2,2,5].",
    "check": "Why is the second cumulative count still 2?",
    "answer": "The second category contributes zero new observations, so the total does not increase."
  },
  "ml-039": {
    "heading": "The empirical cumulative distribution",
    "explain": "The empirical CDF at a threshold is the fraction of observed values at or below it. It includes ties at the threshold, rises in steps, and never decreases as the threshold increases.",
    "worked": "For [1,2,2,5] at threshold 2, three of four values qualify, giving 3/4=0.75.",
    "check": "What is the empirical CDF at threshold 0 for this sample?",
    "answer": "Zero, because no observation is at or below 0."
  },
  "ml-040": {
    "heading": "Histogram bins and boundary rules",
    "explain": "A histogram groups numbers into intervals. Adjacent bins must have nonoverlapping rules so a boundary value is counted once. Here bins include their left edge, and only the last bin includes its right edge.",
    "worked": "With edges [0,2,4], values 0 and 1 enter [0,2); 2,3,4 enter [2,4]. The value −1 is ignored, yielding counts [2,3].",
    "check": "Which bin receives the value 2?",
    "answer": "The second bin, because 2 is excluded by the first bin’s open right edge and included by the second bin’s left edge."
  },
  "ml-041": {
    "heading": "Interquartile outlier fences",
    "explain": "The IQR is Q3−Q1. Exploratory fences extend 1.5 IQR below Q1 and above Q3. This task flags only observations strictly outside those bounds; being unusual is not proof of invalid data.",
    "worked": "For Q1=1 and Q3=3, IQR=2 and fences are −2 and 6. Among [−5,0,2,4,12], only −5 and 12 are outside.",
    "check": "Is a value exactly equal to 6 flagged?",
    "answer": "No. The rule is strictly outside, so observations on either fence are retained."
  },
  "ml-042": {
    "heading": "Winsorize by clamping",
    "explain": "Winsorization replaces extreme values with boundary values while preserving row count and order. This differs from trimming, which removes observations. The bounds are supplied here rather than estimated.",
    "worked": "Clamping [−9,2,20] to [0,10] replaces −9 with 0 and 20 with 10, producing [0,2,10].",
    "check": "How many rows remain after clamping five values?",
    "answer": "Five. Only values change; no observation is deleted."
  },
  "ml-043": {
    "heading": "Z-scores from supplied statistics",
    "explain": "A z-score says how many reference standard deviations a value lies from a reference mean. Use the supplied statistics rather than fitting new ones to the batch being transformed.",
    "worked": "With mean 4 and standard deviation 2, values [2,4,6] become [(2−4)/2,0,(6−4)/2]=[−1,0,1].",
    "check": "What does this task do when standard deviation is zero?",
    "answer": "It returns zeros of matching length, following the specified convention for a constant reference feature."
  },
  "ml-044": {
    "heading": "Min–max scaling without clipping",
    "explain": "Min–max scaling measures position relative to the training interval: subtract its minimum and divide by its range. New observations outside that interval legitimately map below 0 or above 1.",
    "worked": "Using training bounds [0,10], values [0,5,15] become [0,0.5,1.5]. The value 15 is not clipped to 1.",
    "check": "What does equal training minimum and maximum mean for this task?",
    "answer": "The range is zero, so the task returns zeros instead of dividing by zero."
  },
  "ml-045": {
    "heading": "Normalize counts into shares",
    "explain": "A share is one part divided by the total mass. Dividing every nonnegative count by the same total makes the shares sum to one, provided the total is positive.",
    "worked": "Counts [1,3] total 4, so their shares are [1/4,3/4]=[0.25,0.75].",
    "check": "What are the shares of [0,0] under this task’s rule?",
    "answer": "They are [0,0]. No mass exists to distribute, so the task avoids division by zero."
  },
  "ml-046": {
    "heading": "Euclidean vector length",
    "explain": "The Euclidean norm measures a vector’s length from the origin. Square each coordinate, add the squares, and take a square root. It generalizes the Pythagorean theorem to any number of features.",
    "worked": "For [3,4], length=√(3²+4²)=√25=5.",
    "check": "What is the length of [−3,−4]?",
    "answer": "It is also 5: squaring removes the coordinate signs before measuring length."
  },
  "ml-047": {
    "heading": "A dot product",
    "explain": "A dot product multiplies corresponding coordinates and sums the results. It can represent a weighted score: each feature contributes its value times its coefficient. Vectors must align coordinate by coordinate.",
    "worked": "For [1,2] and [3,4], the products are 3 and 8; their sum is 11.",
    "check": "What is the dot product of [1,0] and [0,1]?",
    "answer": "Zero. No coordinate has a nonzero contribution from both vectors."
  },
  "ml-048": {
    "heading": "Euclidean distance between points",
    "explain": "Distance between two vectors is the length of their difference. Subtract matching coordinates first, then square and sum those differences. Squaring the original coordinates separately would lose their relative positions.",
    "worked": "From (0,0) to (3,4), the difference is (3,4), so distance=√(9+16)=5.",
    "check": "What is the distance from a vector to itself?",
    "answer": "Zero, because every coordinate difference is zero."
  },
  "ml-049": {
    "heading": "Manhattan distance",
    "explain": "Manhattan distance sums absolute coordinate differences, like moving along grid streets instead of diagonally. It treats each unit of movement along any axis as another unit of distance.",
    "worked": "From (0,0) to (3,4), the distance is |3|+|4|=7.",
    "check": "How does this compare with Euclidean distance for the same points?",
    "answer": "Euclidean distance is 5. The straight diagonal is shorter than the seven-unit grid route."
  },
  "ml-050": {
    "heading": "Cosine direction similarity",
    "explain": "Cosine similarity divides the dot product by both vector lengths. This compares direction rather than raw magnitude. A zero vector has no direction, so the task supplies a defined fallback.",
    "worked": "Vectors [1,0] and [0,1] have dot product 0 and lengths 1, giving similarity 0. Vectors [1,0] and [5,0] give similarity 1.",
    "check": "What does the task return if either vector is all zeros?",
    "answer": "It returns 0.0 rather than attempting an undefined division by zero norm."
  },
  "ml-051": {
    "heading": "Population covariance",
    "explain": "Covariance measures whether two variables tend to sit above their means together or move in opposite directions. Center both variables, multiply paired deviations, and average using n for population covariance.",
    "worked": "For x=[1,3] and y=[2,6], means are 2 and 4. Deviation products are (−1)(−2)=2 and 1×2=2; covariance=2.",
    "check": "If y is constant, what is its covariance with x?",
    "answer": "Zero, because every centered y value is zero, so every paired product is zero."
  },
  "ml-052": {
    "heading": "Pearson correlation",
    "explain": "Pearson correlation normalizes covariance by both variables’ spread. It describes linear association on a scale from −1 to 1. A constant variable has no spread, so the ratio cannot be defined.",
    "worked": "For x=[1,2,3] and y=[3,2,1], centered vectors are [−1,0,1] and [1,0,−1]. Their normalized dot product is −1.",
    "check": "Does correlation −1 mean there is no relationship?",
    "answer": "No. It means a perfectly decreasing linear relationship in this sample. A value near zero would indicate little linear association."
  },
  "ml-053": {
    "heading": "Shannon entropy in bits",
    "explain": "Entropy measures uncertainty in a probability distribution. Each possible outcome contributes −p log₂p; rare outcomes have more surprise when they occur. Zero-probability outcomes contribute zero rather than requiring log₂0.",
    "worked": "For [0.5,0.5], each contribution is −0.5×(−1)=0.5, so total entropy is 1 bit.",
    "check": "What is the entropy of [1,0]?",
    "answer": "Zero bits: the outcome is certain, and the zero-probability term contributes zero."
  },
  "ml-054": {
    "heading": "Gini impurity from class counts",
    "explain": "Gini impurity measures the mixture of classes in a group. Convert counts to proportions, square each proportion, sum, and subtract from one. A pure group has impurity zero.",
    "worked": "Counts [2,2] give proportions [0.5,0.5]; impurity=1−0.25−0.25=0.5.",
    "check": "What is the Gini impurity of [4,0]?",
    "answer": "Zero. All observations belong to one class, so the squared proportions sum to one."
  },
  "ml-055": {
    "heading": "Binary entropy",
    "explain": "Binary entropy applies Shannon entropy to probabilities p and 1−p. Uncertainty is greatest at p=0.5 and disappears when either outcome is certain. Handle endpoints before taking logarithms.",
    "worked": "At p=0.5, entropy is −0.5log₂0.5−0.5log₂0.5=1 bit. At p=0 or 1 it is 0.",
    "check": "Do p=0.2 and p=0.8 have the same entropy?",
    "answer": "Yes. Exchanging the two outcome probabilities leaves their summed contributions unchanged."
  },
  "ml-056": {
    "heading": "Bernoulli sequence likelihood",
    "explain": "A Bernoulli trial has outcome 1 with probability p and outcome 0 with probability 1−p. For independent trials, multiply the probability of each observed outcome. This scores a particular ordered sequence.",
    "worked": "For [1,0,1] at p=0.5, likelihood=0.5×0.5×0.5=0.125.",
    "check": "What is the likelihood of an empty sequence?",
    "answer": "One, the empty-product convention. No observed event has yet reduced the probability product."
  },
  "ml-057": {
    "heading": "A binomial probability",
    "explain": "The binomial distribution counts successes across n independent trials with the same success probability. Multiply one sequence’s probability by the number of ways to place its k successes.",
    "worked": "For n=3,k=2,p=0.5, there are C(3,2)=3 arrangements, each with probability 0.125, so P(X=2)=0.375.",
    "check": "Why not return 0.125 in this example?",
    "answer": "That is the probability of one particular ordering. The event “exactly two successes” includes three orderings."
  },
  "ml-058": {
    "heading": "Conditional empirical probability",
    "explain": "Conditioning changes the denominator. First keep only rows where the condition is true, then measure how many of those also satisfy the event. Rows outside the condition contribute to neither count.",
    "worked": "Event [1,0,1] and condition [1,1,0] keep the first two rows. One has the event, so the conditional frequency is 1/2.",
    "check": "What happens if the condition is never observed?",
    "answer": "The task returns None because the conditioning subset has size zero."
  },
  "ml-059": {
    "heading": "Posterior belief with Bayes’ rule",
    "explain": "A posterior combines a prior probability with how likely the evidence is under the hypothesis and its alternative. The denominator must count both sources of evidence, not just the true-positive part.",
    "worked": "Prior 0.5, sensitivity 0.8, false-positive rate 0.2 give true-evidence mass 0.4 and false-evidence mass 0.1. Posterior=0.4/0.5=0.8.",
    "check": "What if both evidence masses are zero?",
    "answer": "Return None. Conditioning on an event with zero probability leaves this posterior undefined."
  },
  "ml-060": {
    "heading": "Expected value",
    "explain": "Expected value is the probability-weighted average of possible outcomes. It need not be one of the possible outcomes; it describes the long-run average under the stated distribution.",
    "worked": "Outcomes [0,10] with probabilities [0.8,0.2] have expectation 0×0.8+10×0.2=2.",
    "check": "Does expectation 2 mean the next outcome must be 2?",
    "answer": "No. In this example the next outcome is either 0 or 10; 2 is their probability-weighted average."
  },
  "ml-061": {
    "heading": "Variance of a discrete distribution",
    "explain": "Distribution variance measures how far possible outcomes lie from their expected value. Square each distance, multiply by that outcome’s probability, and add. The probabilities supply the averaging weights.",
    "worked": "Outcomes [0,2] with probabilities [0.5,0.5] have mean 1. Variance is 0.5(0−1)²+0.5(2−1)²=1.",
    "check": "What if all probability mass is at outcome 7?",
    "answer": "Variance is zero, since the outcome is always its expectation, 7."
  },
  "ml-062": {
    "heading": "Independence in a two-by-two table",
    "explain": "Two categorical variables are independent in a count table when knowing one does not change the other’s proportions. For a nonempty 2×2 table, this is equivalent to equal diagonal cross-products.",
    "worked": "For [[2,4],[3,6]], the cross-products are 2×6=12 and 4×3=12. Both rows have first-column proportion 1/3, so the table is independent.",
    "check": "Is [[1,0],[0,1]] independent?",
    "answer": "No. The cross-products are 1 and 0; knowing the row completely determines the column."
  },
  "ml-063": {
    "heading": "Convert odds to probability",
    "explain": "Odds compare success probability with failure probability. They are not themselves probabilities and can exceed one. Solve o=p/(1−p) to get p=o/(1+o).",
    "worked": "Odds 3 mean three successes for every one failure in the probability ratio. Probability is 3/(3+1)=0.75.",
    "check": "What probability corresponds to odds 1?",
    "answer": "0.5: success and failure have equal probability."
  },
  "ml-064": {
    "heading": "Natural log-odds",
    "explain": "Log-odds transform probabilities into an unbounded score: log(p/(1−p)). Probability 0.5 maps to zero, values above 0.5 to positive scores, and values below 0.5 to negative scores.",
    "worked": "For p=0.8, odds are 4, so log-odds=ln4≈1.386. For p=0.5, ln1=0.",
    "check": "What happens at probabilities 0 and 1?",
    "answer": "They map to negative and positive infinity respectively, matching the limiting behavior of the log-odds formula."
  },
  "ml-065": {
    "heading": "A numerically stable sigmoid",
    "explain": "Sigmoid maps any real score into [0,1], but directly computing e⁻ˣ can overflow for a very negative x. Choose an algebraically equivalent branch whose exponential argument is nonpositive.",
    "worked": "At x=0, 1/(1+e⁰)=0.5. At x=−1000, use eˣ/(1+eˣ); e⁻¹⁰⁰⁰ underflows safely toward zero rather than overflowing.",
    "check": "Which branch is safe for a large positive x?",
    "answer": "Use 1/(1+e⁻ˣ). The exponential is small, so the output approaches 1 without overflow."
  },
  "ml-066": {
    "heading": "Stable softmax probabilities",
    "explain": "Softmax exponentiates class scores and normalizes them to sum to one. Subtracting the largest score preserves all probability ratios while preventing very large exponentials.",
    "worked": "Scores [1000,1000] become [0,0] after subtraction. Exponentials [1,1] normalize to [0.5,0.5].",
    "check": "Does adding 10 to every score change softmax?",
    "answer": "No. A common shift cancels during normalization, so relative score differences determine the result."
  },
  "ml-067": {
    "heading": "Apply an explicit probability threshold",
    "explain": "A threshold converts a continuous probability into a binary action. The equality convention matters for values exactly on the boundary. This task declares probability ≥ threshold to be positive.",
    "worked": "Probabilities [0.2,0.5,0.8] at threshold 0.5 become [0,1,1], including the value exactly equal to the threshold.",
    "check": "What happens to positive predictions when the threshold rises?",
    "answer": "Their number can decrease or remain unchanged; with fixed scores it cannot increase."
  },
  "ml-068": {
    "heading": "The four confusion-matrix counts",
    "explain": "Compare each prediction with its true label. True positives and true negatives are correct decisions; false positives are false alarms, and false negatives are missed positives. Keep the requested return order explicit.",
    "worked": "Truth [0,0,1,1] and prediction [0,1,0,1] contain one TN, FP, FN, and TP, so return (1,1,1,1).",
    "check": "A true label 1 predicted as 0 belongs to which count?",
    "answer": "False negative: the actual positive was missed."
  },
  "ml-069": {
    "heading": "Specificity: recall for negatives",
    "explain": "Specificity asks what fraction of actual negatives were correctly rejected. Its denominator is TN+FP, because both are truly negative. Do not divide by all predicted negatives.",
    "worked": "With TN=8 and FP=2, specificity=8/(8+2)=0.8.",
    "check": "What does this task return when TN+FP=0?",
    "answer": "0.0, following the declared fallback when no actual negatives are present."
  },
  "ml-070": {
    "heading": "Balanced accuracy",
    "explain": "Ordinary accuracy can be dominated by a large class. Balanced accuracy gives equal weight to positive recall and negative recall, regardless of how many observations belong to each class.",
    "worked": "With TN=90,FP=0,FN=9,TP=1, negative recall=1 and positive recall=0.1. Their average is 0.55.",
    "check": "Why is this smaller than ordinary accuracy 91/100?",
    "answer": "The model misses 90% of positives. Balanced accuracy makes that poor minority-class recall count equally with negative-class recall."
  },
  "ml-071": {
    "heading": "Label accuracy",
    "explain": "Accuracy is the fraction of predictions exactly matching their labels. It works for strings or numbers, because it tests equality rather than doing arithmetic on labels. Alignment between the two sequences is essential.",
    "worked": "Comparing [a,b,c] with [a,x,c] gives matches [true,false,true], so accuracy is 2/3.",
    "check": "What accuracy does this task give empty input?",
    "answer": "0.0, the explicitly chosen convention when no observations can be scored."
  },
  "ml-072": {
    "heading": "Mean absolute error",
    "explain": "MAE averages the size of numerical errors without allowing positive and negative errors to cancel. Its units match the target, making it easy to interpret as a typical absolute miss.",
    "worked": "Truth [1,5] and prediction [3,2] give absolute errors [2,3]. MAE=(2+3)/2=2.5.",
    "check": "Would reversing the signs of all errors change MAE?",
    "answer": "No. Absolute values measure error magnitude, not direction."
  },
  "ml-073": {
    "heading": "Mean squared error",
    "explain": "MSE squares each error before averaging. This gives large misses disproportionately more influence and produces squared target units. It is useful as a smooth fitting objective but differs from an average absolute miss.",
    "worked": "Errors [2,−3] produce squared errors [4,9], so MSE=(4+9)/2=6.5.",
    "check": "If every error doubles, what happens to MSE?",
    "answer": "It becomes four times as large, because each squared error is multiplied by 2²."
  },
  "ml-074": {
    "heading": "Root mean squared error",
    "explain": "RMSE takes the square root of the mean squared error, returning to the target’s original units. The order matters: average the squares first, then take one square root.",
    "worked": "Truth [0,0] and prediction [3,3] give mean squared error 9, so RMSE=√9=3.",
    "check": "Is averaging absolute errors always the same as RMSE?",
    "answer": "No. For errors [0,2], MAE is 1 while RMSE is √2; squaring gives the larger error more influence."
  },
  "ml-075": {
    "heading": "Mean signed residual",
    "explain": "Signed residuals reveal direction of error. This task defines residual as truth minus prediction, so a positive average indicates underprediction and a negative average indicates overprediction. Opposite errors can cancel.",
    "worked": "Truth [3,5] minus prediction [1,4] gives residuals [2,1], whose mean is 1.5.",
    "check": "Can mean residual zero coexist with inaccurate predictions?",
    "answer": "Yes. Residuals [−5,5] average to zero even though both predictions miss by five units."
  },
  "ml-076": {
    "heading": "MAPE with an explicit zero-target rule",
    "explain": "MAPE divides each absolute error by the absolute true value. A zero target makes that ratio undefined, so this task excludes such rows and averages only eligible observations. Results are fractions, not percentages.",
    "worked": "For truth [0,10,−20] and predictions [5,8,−10], omit the first row. Remaining fractions are 2/10=0.2 and 10/20=0.5, averaging 0.35.",
    "check": "What if every true value is zero?",
    "answer": "Return None: no eligible percentage error remains to average."
  },
  "ml-077": {
    "heading": "Symmetric percentage error",
    "explain": "SMAPE uses both target and prediction magnitudes in its denominator. This task averages 2|y−p|/(|y|+|p|), with a zero contribution when both values are zero. It returns a fraction.",
    "worked": "Pairs (0,0) and (2,0) contribute 0 and 2×2/2=2. Their mean is 1.",
    "check": "Why handle the pair (0,0) separately?",
    "answer": "Its formula would be 0/0. The task defines it as zero error because prediction and truth agree."
  },
  "ml-078": {
    "heading": "R² against the mean baseline",
    "explain": "R² is 1 minus prediction squared error divided by the target’s squared deviations from its mean. It measures improvement over a constant-mean predictor, not the fraction of predictions that are correct.",
    "worked": "Truth [1,2,3] and perfect predictions have residual sum 0 and baseline sum 2, giving R²=1. Predicting [2,2,2] gives R²=0.",
    "check": "How does this task handle constant true values?",
    "answer": "It returns 1 for a perfect prediction and 0 otherwise, avoiding the zero baseline denominator."
  },
  "ml-079": {
    "heading": "Binary cross-entropy loss",
    "explain": "Binary log loss uses the probability assigned to the observed label. Taking a negative logarithm strongly penalizes confident mistakes. Clipping probabilities keeps the calculation finite at exact zero or one.",
    "worked": "For labels [0,1] and probabilities [0.5,0.5], each observed outcome receives probability 0.5, so mean loss=−ln0.5=ln2≈0.693.",
    "check": "Which prediction is worse for an actual positive: 0.1 or 0.9?",
    "answer": "0.1 has loss −ln0.1≈2.303, much larger than −ln0.9≈0.105."
  },
  "ml-080": {
    "heading": "Squared error on probabilities",
    "explain": "The binary Brier score averages (probability−label)². It evaluates numerical confidence, not only whether a threshold produced the correct class. Lower values indicate better probability predictions under this score.",
    "worked": "Labels [0,1] and probabilities [0.5,0.5] give errors 0.5 and −0.5, so the mean squared error is 0.25.",
    "check": "What is the score for labels [0,1] and probabilities [1,0]?",
    "answer": "It is 1: both predictions are maximally wrong, each with squared error 1."
  },
  "ml-081": {
    "heading": "Hinge loss and the margin",
    "explain": "Hinge loss uses labels −1 and 1 and measures whether the signed score reaches a margin of one. A correct sign can still incur loss when the score is too close to the decision boundary.",
    "worked": "For y=1 and score=0.4, loss=max(0,1−0.4)=0.6. For y=−1 and score=−2, y×score=2, so loss=0.",
    "check": "Does a positive score always give zero loss for label 1?",
    "answer": "No. The score must be at least 1; smaller positive scores have the correct sign but an insufficient margin."
  },
  "ml-082": {
    "heading": "Multiclass cross-entropy",
    "explain": "For each observation, select the probability assigned to its true class and take its negative logarithm. Average across observations. Other class probabilities matter through the row’s probability distribution, not as extra terms for that row.",
    "worked": "True classes [0,1] select probabilities 0.5 and 0.8 from rows [[0.5,0.5],[0.2,0.8]]. Loss=−(ln0.5+ln0.8)/2≈0.458.",
    "check": "Which column is used when the true class index is 2?",
    "answer": "Column 2, the third entry under zero-based indexing."
  },
  "ml-083": {
    "heading": "Top-k classification accuracy",
    "explain": "Top-k accuracy counts a row as correct when its true class appears among the k highest-scoring classes. Ranking ties need a stable rule; here the smaller class index wins a tie.",
    "worked": "Scores [0.8,0.2,0] rank classes [0,1,2]. If the true class is 1, it is wrong at k=1 but correct at k=2.",
    "check": "For equal scores [0.5,0.5], which class is first?",
    "answer": "Class 0, because the specified tie-break favors the smaller index."
  },
  "ml-084": {
    "heading": "Inverse-distance neighbor weights",
    "explain": "Nearby observations receive more influence when weights are proportional to 1/distance. Normalize these raw weights to sum to one. Exact matches need a separate rule to avoid division by zero.",
    "worked": "Distances [1,3] give raw weights [1,1/3]. Dividing by 4/3 yields [0.75,0.25].",
    "check": "What weights do distances [0,2,0] receive?",
    "answer": "[0.5,0,0.5]. Only exact matches receive weight, split equally between them."
  },
  "ml-085": {
    "heading": "Row means with missing entries",
    "explain": "A row mean should use only observed values when None represents missingness. Exclude missing entries from both the sum and count; replacing them with zero would change the estimated center.",
    "worked": "For [1,None,3], the available sum is 4 and count is 2, giving mean 2. A completely missing row has no mean.",
    "check": "What is the mean of [0,None,2]?",
    "answer": "It is 1. Zero is an observed value, so the sum 2 is divided by two available entries."
  },
  "ml-086": {
    "heading": "Per-column missing rates",
    "explain": "A missing rate measures the fraction of rows with unavailable data for a feature. Compute it separately for every column so one incomplete feature does not hide inside an overall average.",
    "worked": "Rows [[None,1],[2,None]] have one missing entry in each of two-row columns, so rates are [0.5,0.5].",
    "check": "Does a numeric zero count as missing?",
    "answer": "No. Only None is missing under this task’s definition."
  },
  "ml-087": {
    "heading": "Flag incomplete rows",
    "explain": "A row is incomplete if any entry is None. This is a logical test, not a test of whether all entries are truthy: valid values such as 0 and False must remain valid observations.",
    "worked": "Rows [[1,2],[None,2],[]] produce [False,True,False]. The empty row contains no missing entry, so any-missing is false.",
    "check": "Is [0,False] incomplete?",
    "answer": "No. Neither entry is None."
  },
  "ml-088": {
    "heading": "Remove constant features",
    "explain": "A constant column has the same value in every row and cannot distinguish those observations. Return indices of columns with more than one observed value, preserving their original order.",
    "worked": "For [[1,2,3],[1,5,3]], only column 1 changes, from 2 to 5, so return [1].",
    "check": "What happens for a matrix with one row?",
    "answer": "Every column is constant within that sample, so none is selected as varying."
  },
  "ml-089": {
    "heading": "Class proportions",
    "explain": "Class shares show the balance of labels before modeling. Count each observed label and divide by the total number of rows. The resulting shares sum to one when input is nonempty.",
    "worked": "Labels [a,a,b] give counts {a:2,b:1} and shares {a:2/3,b:1/3}.",
    "check": "Should absent labels be invented with zero share?",
    "answer": "No. This task returns proportions only for observed labels, and an empty input gives an empty dictionary."
  },
  "ml-090": {
    "heading": "Consolidate rare categories",
    "explain": "Rare-category grouping reduces a large vocabulary by replacing infrequent labels with a shared bucket. Count across the full supplied training list first, then apply the same rule to every occurrence.",
    "worked": "For [a,b,a,c] and minimum count 2, a remains while b and c become __other__, producing [a,__other__,a,__other__].",
    "check": "Does a category occurring exactly min_count times remain?",
    "answer": "Yes. Only counts strictly below the threshold are replaced."
  },
  "ml-091": {
    "heading": "Ordinal encoding from a schema",
    "explain": "Ordinal codes express a supplied order, such as low before medium before high. The order comes from meaning, not alphabetical sorting. Unknown values use a separate fallback code rather than entering the order.",
    "worked": "With order [low,medium,high], labels [high,low,new] become [2,0,−1].",
    "check": "Why is high assigned 2 instead of 0?",
    "answer": "The supplied schema places high third. Sorting category names would incorrectly change the intended order."
  },
  "ml-092": {
    "heading": "A binary category indicator",
    "explain": "An indicator converts membership in one named category into 1 or 0. Declaring the positive category makes its meaning explicit and avoids relying on arbitrary label order.",
    "worked": "With positive=red, labels [red,blue,red] become [1,0,1].",
    "check": "What happens to an unfamiliar label green?",
    "answer": "It becomes 0, because it does not equal the selected positive category."
  },
  "ml-093": {
    "heading": "Build a stable vocabulary",
    "explain": "A vocabulary lists each distinct token once. Sharing one fixed order across documents ensures that a vector’s column means the same word everywhere. Repeated tokens do not create extra vocabulary columns.",
    "worked": "Documents [[red,car],[red,van]] contain unique tokens car,red,van; sorting gives [car,red,van].",
    "check": "How many columns does repeating red ten more times add?",
    "answer": "None. Frequency changes, but the set of distinct tokens does not."
  },
  "ml-094": {
    "heading": "Tokenize with a precise punctuation rule",
    "explain": "Tokenization turns text into comparable units. Here lowercase first, split on whitespace, strip only the named punctuation from each token’s ends, and discard tokens that become empty. Internal punctuation is not removed.",
    "worked": "The text “ Red, CAR! ... ” becomes raw tokens red,, car!, ...; stripping their ends gives red, car, and an empty token. The result is [red,car].",
    "check": "Does this rule remove the hyphen inside well-known?",
    "answer": "No. The hyphen is neither specified punctuation nor a token-end character to strip here."
  },
  "ml-095": {
    "heading": "Relative term frequency",
    "explain": "Term frequency measures a token’s share within one document. Repetitions matter: count every occurrence, then divide by the total number of tokens, not the number of distinct terms.",
    "worked": "Tokens [a,a,b] contain three occurrences, so frequencies are a:2/3 and b:1/3.",
    "check": "What is the frequency of a in [a,a,a]?",
    "answer": "One. All three token positions contain a."
  },
  "ml-096": {
    "heading": "Document frequency",
    "explain": "Document frequency counts how many documents contain a token. Repeated occurrences inside one document count once, because the question is how broadly the term appears across documents.",
    "worked": "Documents [[a,a],[a,b]] give document counts a:2 and b:1, even though a occurs three times in total.",
    "check": "If a appears 100 times in one document, what does that document contribute?",
    "answer": "One to a’s document frequency, because presence rather than repetition is counted."
  },
  "ml-097": {
    "heading": "A bag-of-words count vector",
    "explain": "A bag-of-words vector counts each vocabulary token in a fixed column. It ignores token order and unknown words, preserving a consistent feature shape for training and future documents.",
    "worked": "Tokens [red,red,new] with vocabulary [blue,red] produce [0,2]. The unknown token new adds no new column.",
    "check": "What vector represents [blue,red] in this vocabulary?",
    "answer": "[1,1], one occurrence in each supplied column."
  },
  "ml-098": {
    "heading": "Jaccard set similarity",
    "explain": "Jaccard similarity divides the number of shared unique items by the number of unique items appearing in either set. Repetition does not affect it, unlike count-vector similarities.",
    "worked": "Sets {1,2} and {2,3} share one item and have union {1,2,3}, so similarity=1/3.",
    "check": "What similarity do two empty sets receive here?",
    "answer": "One, the task’s convention for identical empty sets."
  },
  "ml-099": {
    "heading": "Normalized Hamming distance",
    "explain": "Hamming distance counts positions whose values differ. Normalizing by sequence length gives the mismatched fraction. It cares about equality at aligned positions, not the numerical size of the difference.",
    "worked": "Sequences [1,0,1] and [1,1,0] differ in two of three positions, giving 2/3.",
    "check": "Does changing 1 to 100 count more than changing 1 to 2?",
    "answer": "No. Either change is one mismatched position."
  },
  "ml-100": {
    "heading": "A trailing moving average",
    "explain": "A trailing average smooths recent observations using the current value and a fixed amount of past history. At the start, fewer observations exist, so divide by the available window length.",
    "worked": "For [2,4,8] and window 2, windows are [2],[2,4],[4,8], giving means [2,3,6].",
    "check": "Does the first output divide 2 by the full window size 2?",
    "answer": "No. Only one observation exists then, so its mean is 2/1=2."
  },
  "ml-101": {
    "heading": "First differences",
    "explain": "First differencing measures changes rather than levels. Subtract the immediately previous observation from the current one. A sequence of n values produces n−1 differences because the first value has no predecessor.",
    "worked": "Values [4,7,6] give changes [7−4,6−7]=[3,−1].",
    "check": "What does a negative difference mean?",
    "answer": "The current value is lower than the previous value by the magnitude of that difference."
  },
  "ml-102": {
    "heading": "Lagged features",
    "explain": "A lag-k feature places the value from k steps earlier beside the current row. It preserves the original length and marks rows without enough history as missing. This is different from shifting future values backward.",
    "worked": "For [2,4,6] with k=1, the aligned lag is [None,2,4]. The third row uses the second row’s value 4.",
    "check": "What is the lag-2 feature for [2,4,6]?",
    "answer": "[None,None,2], because only the third row has two earlier steps."
  },
  "ml-103": {
    "heading": "Seasonal differencing",
    "explain": "Seasonal differencing compares observations at the same position in neighboring cycles. Subtract the value one full period earlier rather than the immediately previous value. Initial positions without a seasonal predecessor are omitted.",
    "worked": "For [1,5,2,8] and period 2, compare 2−1 and 8−5, producing [1,3].",
    "check": "How many outputs come from 10 observations and period 3?",
    "answer": "Seven, corresponding to indices 3 through 9."
  },
  "ml-104": {
    "heading": "Available counts in rolling windows",
    "explain": "A rolling count of nonmissing readings tells how much evidence supports each local summary. Use the same trailing boundary as the associated rolling feature and count zero-valued observations as available.",
    "worked": "For [1,None,0,4] with window 2, available counts in [1],[1,None],[None,0],[0,4] are [1,1,1,2].",
    "check": "Why does the window [None,0] have count 1?",
    "answer": "Zero is an observed reading; only None is absent."
  },
  "ml-105": {
    "heading": "Chronological holdout",
    "explain": "A chronological split trains on earlier observations and holds out later ones. It preserves the direction in which predictions would be made, unlike a random shuffle that can place future evidence in training.",
    "worked": "Already ordered values [1,2,3,4] split at cutoff 3 give training [1,2,3] and test [4].",
    "check": "Should this operation sort the values numerically?",
    "answer": "No. Their existing order represents time; sorting by magnitude would destroy that information."
  },
  "ml-106": {
    "heading": "Hold out entire groups",
    "explain": "Rows from the same person, session, or investigation can be related. Group holdout keeps all rows of a selected group in the same partition, reducing leakage through repeated or closely related observations.",
    "worked": "Groups [a,b,a,c] with test group a give training indices [1,3] and test indices [0,2].",
    "check": "May one a row train the model while another a row is tested?",
    "answer": "No. The point of this split is to keep every row from a group together."
  },
  "ml-107": {
    "heading": "A local seeded shuffle",
    "explain": "A seeded random generator makes a shuffle repeatable. Using a local generator avoids changing other code’s random sequence, and shuffling a copy avoids silently rearranging the caller’s input.",
    "worked": "Starting from [1,2,3,4], a seeded shuffle returns a permutation containing each value once. Repeating with the same seed and input reproduces the same permutation.",
    "check": "Does a fixed seed prove that the split is representative?",
    "answer": "No. It ensures repeatability, while representativeness depends on the data and split design."
  },
  "ml-108": {
    "heading": "Consecutive mini-batches",
    "explain": "Mini-batches divide a training sequence into manageable chunks. Move forward by the batch size and retain the remaining observations even when the final chunk is shorter. Batching alone does not shuffle data.",
    "worked": "Values [1,2,3,4,5] with batch size 2 become [[1,2],[3,4],[5]].",
    "check": "How many batches result from seven values and size 3?",
    "answer": "Three: two full batches of three and one final batch of one."
  },
  "ml-109": {
    "heading": "Inverse-frequency class weights",
    "explain": "Balanced class weights equalize each class’s total contribution to training loss. Divide the total row count by the number of classes times that class’s count. Rarer classes receive larger per-row weights.",
    "worked": "Labels [0,0,0,1] give weight 4/(2×3)=2/3 for class 0 and 4/(2×1)=2 for class 1. Each class has total weight 2.",
    "check": "What weights do equally frequent classes receive?",
    "answer": "Each receives 1, because every class already contributes the same number of observations."
  },
  "ml-110": {
    "heading": "Add an intercept feature",
    "explain": "A column of ones lets a linear model learn a constant offset as another coefficient. Add one to each row’s front while preserving existing features and creating new rows rather than mutating the input.",
    "worked": "Rows [[2,3],[4,5]] become [[1,2,3],[1,4,5]]. The coefficient on the first column supplies the intercept.",
    "check": "What leading value should each row receive?",
    "answer": "Always 1, so its coefficient contributes the same additive offset to every prediction."
  },
  "ml-111": {
    "heading": "Pairwise interaction features",
    "explain": "An interaction product lets the effect of one feature depend on another. This task includes distinct pairs only, ordered by their indices, so it avoids duplicate products and excludes squares.",
    "worked": "For [2,3,4], pairs (0,1),(0,2),(1,2) give [6,8,12].",
    "check": "Should 2×2 appear in that result?",
    "answer": "No. A square uses the same feature twice, while this task requires i<j."
  },
  "ml-112": {
    "heading": "Polynomial powers of one feature",
    "explain": "Polynomial features expand one input into a constant and successive powers. A linear model on these features can fit a curved relationship, though high degrees can overfit or create large numerical scales.",
    "worked": "For x=2 and degree 3, the features are [2⁰,2¹,2²,2³]=[1,2,4,8].",
    "check": "How many features are returned for degree d?",
    "answer": "d+1, because the degree-zero constant is included."
  },
  "ml-113": {
    "heading": "A signed logarithm",
    "explain": "The signed log compresses large magnitudes while retaining whether a value is positive or negative. log1p computes ln(1+|x|) accurately near zero, and the sign is applied afterward.",
    "worked": "For x=−3, the output is −ln(1+3)=−ln4≈−1.386. For x=3 it is +ln4, and zero remains zero.",
    "check": "Why not apply the ordinary logarithm directly to negative x?",
    "answer": "The real logarithm is undefined for negative inputs. Using the magnitude and restoring sign avoids that problem."
  },
  "ml-114": {
    "heading": "Symmetric coordinate clipping",
    "explain": "Coordinate clipping limits each value independently to an interval centered at zero. Small values stay unchanged, while large positive and negative values stop at the corresponding bound. This differs from scaling a whole vector by its norm.",
    "worked": "Clipping [−5,−1,2,9] with limit 3 gives [−3,−1,2,3].",
    "check": "Does coordinate clipping always preserve a vector’s direction?",
    "answer": "No. Different coordinates may be changed by different amounts, unlike a common scale factor."
  },
  "ml-115": {
    "heading": "Buckets defined by thresholds",
    "explain": "A bucket index counts how many ordered thresholds a value has reached. This task includes equality, so a value on a threshold enters the bucket to its right.",
    "worked": "Thresholds [0,10] assign −1 to 0, 0 to 1, 5 to 1, and 10 to 2, giving [0,1,1,2].",
    "check": "How many buckets do two thresholds define?",
    "answer": "Three: below the first, between the thresholds, and at or above the second."
  },
  "ml-116": {
    "heading": "A missingness indicator matrix",
    "explain": "Replacing missing values can hide which measurements were absent. A separate indicator retains that information: mark None with 1 and observed entries with 0 while preserving row and column alignment.",
    "worked": "Rows [[None,0],[2,None]] become indicators [[1,0],[0,1]]. The observed zero does not count as missing.",
    "check": "Must the indicator matrix have the same shape as the input?",
    "answer": "Yes. Every original entry needs its corresponding missingness flag."
  },
  "ml-117": {
    "heading": "Consecutive run lengths",
    "explain": "A run length counts how long the current uninterrupted sequence of equal labels has lasted. It resets when the label changes, even if the new label appeared earlier elsewhere in the data.",
    "worked": "Labels [a,a,b,b,a] give [1,2,1,2,1]. The final a starts a new run rather than continuing the first one.",
    "check": "What run lengths result from [x,x,x]?",
    "answer": "[1,2,3], because every label continues the same run."
  },
  "ml-118": {
    "heading": "Ordinary least-squares slope and intercept",
    "explain": "Center x and y, then divide their centered cross-product by x’s squared spread to find the slope. The intercept makes the fitted line pass through the sample means. Constant x cannot identify a slope.",
    "worked": "For x=[1,2,3],y=[3,5,7], means are 2 and 5. Cross-product total 4 divided by x scatter 2 gives slope 2; intercept=5−2×2=1.",
    "check": "What line does this task use when every x is the same?",
    "answer": "Slope 0 and intercept mean(y), producing the constant target-mean prediction."
  },
  "ml-119": {
    "heading": "Weighted least squares for one feature",
    "explain": "Reliability weights determine how strongly each row influences a fitted line. Use weighted means and weighted centered products consistently. A zero-weight row contributes nothing, even if its target is extreme.",
    "worked": "For x=[0,1,10],y=[1,3,999],weights=[1,1,0], only the first two pairs matter. Their fitted line is y=2x+1.",
    "check": "Does changing the last target from 999 to 9999 affect this fit?",
    "answer": "No. Its weight is zero, so it has no influence on the fitted means or products."
  },
  "ml-120": {
    "heading": "A one-feature ridge coefficient",
    "explain": "Ridge regression adds a squared-coefficient penalty to discourage large weights. In this no-intercept problem, the coefficient is sum(xy)/(sum(x²)+alpha). A larger penalty increases the denominator and shrinks the fit toward zero.",
    "worked": "For x=[1,2],y=[2,4], numerator=10 and squared-feature sum=5. With alpha=5, coefficient=10/(5+5)=1.",
    "check": "What coefficient results when alpha=0 here?",
    "answer": "Two, the unregularized no-intercept least-squares coefficient 10/5."
  },
  "ml-121": {
    "heading": "Apply a linear model to matrix rows",
    "explain": "A linear prediction is a weighted sum of one row’s features plus an intercept. Coefficients must align with the feature columns. Apply the same fitted coefficients to every row.",
    "worked": "For row [1,2], coefficients [2,−1], and intercept 4, prediction=1×2+2×(−1)+4=4. Row [−1,3] predicts −2−3+4=−1.",
    "check": "Does each row get a different intercept?",
    "answer": "No. The supplied intercept is shared across all rows."
  },
  "ml-122": {
    "heading": "Differentiate mean squared loss",
    "explain": "A gradient tells how a small weight change affects the loss. For prediction wx and mean squared loss, apply the chain rule: average 2(wx−y)x. The factor x reflects the sensitivity of the prediction to w.",
    "worked": "At w=0 with x=[1,2],y=[2,4], errors are [−2,−4]. Gradient=2(−2×1−4×2)/2=−10.",
    "check": "Should gradient descent add or subtract this gradient?",
    "answer": "Subtract it. With a negative gradient, subtracting a positive learning rate times the gradient increases w."
  },
  "ml-123": {
    "heading": "Update slope and intercept simultaneously",
    "explain": "A full-batch step computes both gradients using the same old parameters, then updates them together. Recomputing one gradient after changing the other parameter would implement a different algorithm.",
    "worked": "At w=b=0 for x=[1,2],y=[3,5], errors are [−3,−5]. Gradients are dw=−13 and db=−8; rate 0.1 gives w=1.3,b=0.8.",
    "check": "Which slope should be used to compute the intercept gradient?",
    "answer": "The old slope, 0 in this example, so both gradients describe the same starting model."
  },
  "ml-124": {
    "heading": "Repeated gradient descent",
    "explain": "Gradient descent repeatedly evaluates the current prediction errors and moves opposite the current gradient. The gradient usually changes after each update. The learning rate controls step size and can cause divergence if too large.",
    "worked": "For x=[1],y=[2], start w=0. Gradient=2(0−2)=−4; rate 0.5 updates w to 2, which fits this single point exactly.",
    "check": "What is the next gradient at w=2 for this example?",
    "answer": "Zero, since prediction 2 equals the target and the squared error is minimized."
  },
  "ml-125": {
    "heading": "The logistic cross-entropy gradient",
    "explain": "In logistic regression, sigmoid and cross-entropy derivatives simplify to p−y. Multiply this probability error by x for the slope gradient; average probability errors alone for the intercept gradient.",
    "worked": "For x=[0,2],y=[0,1],w=b=0, probabilities are [0.5,0.5]. Errors [0.5,−0.5] give dw=(0−1)/2=−0.5 and db=0.",
    "check": "Why is db zero here despite imperfect predictions?",
    "answer": "The positive and negative probability errors cancel in their average, while the feature-weighted errors do not."
  },
  "ml-126": {
    "heading": "Compute logistic probabilities from fitted weights",
    "explain": "First calculate the linear score for each feature row, then apply sigmoid. These are positive-class probability estimates, not already-thresholded labels. Stable arithmetic matters for very large scores.",
    "worked": "With coefficient 1 and intercept 0, inputs 0,1000,−1000 give scores 0,1000,−1000 and probabilities approximately 0.5,1,0.",
    "check": "Does input zero always produce probability 0.5?",
    "answer": "Only when the total linear score is zero; a nonzero intercept can shift the probability."
  },
  "ml-127": {
    "heading": "A perceptron mistake update",
    "explain": "The perceptron uses labels −1 and 1. If label×score is nonpositive, the point is misclassified or on the boundary, so add rate×label×features to the weights and rate×label to the intercept.",
    "worked": "Starting with weights [0,0], intercept 0, row [2,1], label 1, rate 0.5 gives new weights [1,0.5] and intercept 0.5.",
    "check": "What happens when label×score is already positive?",
    "answer": "Return unchanged copies. This update rule acts only on mistakes and zero-margin points."
  },
  "ml-128": {
    "heading": "Find the nearest training row",
    "explain": "Nearest-neighbor search compares the query with each stored row using the same feature geometry. Squared Euclidean distances rank rows exactly as ordinary Euclidean distances, avoiding unnecessary square roots.",
    "worked": "For query [2,3], rows [0,0],[3,4],[2,2] have squared distances 13,2,1. The nearest row has index 2.",
    "check": "If two rows have the same minimum distance, which wins?",
    "answer": "The smaller row index, following the task’s deterministic tie rule."
  },
  "ml-129": {
    "heading": "K-nearest-neighbor voting",
    "explain": "Classification first selects the k closest rows, then counts their labels. Neighbor ties and vote ties are separate questions, so apply the specified row-index and alphabetical rules in the correct stages.",
    "worked": "Rows 0,1,9 with labels a,a,b are all selected when k=3. The votes are a:2,b:1, so predict a.",
    "check": "If the selected labels are [b,a] and votes tie, what is returned?",
    "answer": "a, because alphabetical order breaks the label-vote tie."
  },
  "ml-130": {
    "heading": "K-nearest-neighbor regression",
    "explain": "Neighbor regression predicts a number by averaging targets of the selected nearby rows. The target magnitudes do not decide which rows are near; selection uses feature distance only.",
    "worked": "Query 1 is equally near feature values 0 and 2. Their targets 2 and 6 average to 4; the distant value 10 with target 99 is excluded when k=2.",
    "check": "Would target 999 on the distant row change that prediction?",
    "answer": "No. The row is outside the selected neighborhood, so its target is not averaged."
  },
  "ml-131": {
    "heading": "Nearest class centroid",
    "explain": "A centroid classifier summarizes each class with its mean feature vector, then compares the query with those class centers. This is cheaper than comparing every row but can hide complex within-class structure.",
    "worked": "Class a at [0],[2] has center 1; class b at [8],[10] has center 9. Query 7 is distance 6 from a and 2 from b, so predict b.",
    "check": "Must a class centroid be an observed row?",
    "answer": "No. A mean may lie between observations, as center 1 does here."
  },
  "ml-132": {
    "heading": "A univariate Gaussian density",
    "explain": "A Gaussian density describes how concentrated a continuous variable is near a value. Use variance in the exponential denominator and standard deviation in the normalization. Density is not the probability of one exact point.",
    "worked": "At x=mean=0 with variance 1, the exponential is 1, so density=1/√(2π)≈0.3989.",
    "check": "Can a continuous density exceed 1?",
    "answer": "Yes. Probability is the area over an interval; a narrow distribution can have density above 1 while its total area remains 1."
  },
  "ml-133": {
    "heading": "Estimate Gaussian class statistics",
    "explain": "Gaussian Naive Bayes needs each class’s prior frequency, feature mean, and variance. Adding positive epsilon to variance prevents a constant class from causing division by zero when computing densities.",
    "worked": "Values [1,3,8],labels [a,a,b],epsilon=1 give a prior 2/3,mean 2,variance 1+1=2; b prior 1/3,mean 8,variance 0+1=1.",
    "check": "Why does the one-row class b still have positive variance?",
    "answer": "The smoothing epsilon supplies it; the observed population variance alone is zero."
  },
  "ml-134": {
    "heading": "Add-alpha categorical smoothing",
    "explain": "Smoothing reserves some probability for every allowed category, including unseen ones. Add alpha to the selected category count and add alpha times the vocabulary size to the denominator.",
    "worked": "Counts {a:3}, vocabulary [a,b], alpha=1 give probability of b=(0+1)/(3+2)=0.2.",
    "check": "What is the corresponding probability of a?",
    "answer": "(3+1)/(3+2)=0.8; together the two probabilities sum to one."
  },
  "ml-135": {
    "heading": "Multinomial evidence in log space",
    "explain": "A count of repeated tokens multiplies the same likelihood repeatedly. Taking logarithms turns these products into count-weighted sums, preventing very small document likelihoods from underflowing. Include the class prior once.",
    "worked": "Counts [2,1], probabilities [0.5,0.25], prior 0.5 give likelihood 0.5×0.5²×0.25=0.03125; the log score is ln0.03125.",
    "check": "Does a token count of zero contribute to the sum?",
    "answer": "No. Zero copies provide no likelihood factor, so its count-weighted log contribution is zero."
  },
  "ml-136": {
    "heading": "Normalize competing log scores",
    "explain": "Class log scores are often only proportional to posterior probabilities. Subtract their maximum, exponentiate, and divide by the total. This preserves relative evidence while keeping the arithmetic stable.",
    "worked": "Scores {a:−1000,b:−1000} become relative scores [0,0], weights [1,1], and posterior probabilities {a:0.5,b:0.5}.",
    "check": "What do relative weights [1,3] normalize to?",
    "answer": "[0.25,0.75], dividing each by their total 4."
  },
  "ml-137": {
    "heading": "Choose a regression-stump threshold",
    "explain": "A regression stump makes one split. Try midpoints between distinct feature values, predict each child’s target mean, and choose the threshold with the smallest total squared residual.",
    "worked": "For x=[0,1,2,3],y=[0,0,10,10], threshold 1.5 creates constant-target children [0,0] and [10,10], giving total squared error 0.",
    "check": "If two candidate thresholds have equal error, which is chosen?",
    "answer": "The smaller threshold, as specified by the task."
  },
  "ml-138": {
    "heading": "Information gain from a split",
    "explain": "Information gain subtracts weighted child entropy from parent entropy. Weight each child by its number of observations; otherwise a tiny child would count as much as a large one.",
    "worked": "Parent counts [2,2] have entropy 1 bit. Children [2,0] and [0,2] are pure with entropy 0, so gain=1−0=1 bit.",
    "check": "What is the gain if children preserve exactly the parent’s class proportions?",
    "answer": "Zero. Their weighted uncertainty remains the same as the parent’s uncertainty."
  },
  "ml-139": {
    "heading": "Weighted child Gini impurity",
    "explain": "A split’s remaining impurity is an observation-weighted average of child impurities. Count each child’s rows before weighting so the result describes the full post-split sample.",
    "worked": "Children [2,2] and [4,0] each contain four rows. Their impurities are 0.5 and 0, so weighted impurity=0.5×0.5+0.5×0=0.25.",
    "check": "Should an empty child add impurity weight?",
    "answer": "No. It contains no observations and therefore contributes zero weight."
  },
  "ml-140": {
    "heading": "The best constant leaf prediction",
    "explain": "The loss function determines the best constant prediction. Squared error is minimized by a mean; absolute error is minimized by a median. A tree leaf should use the summary matching its objective.",
    "worked": "Targets [1,2,99] have mean 34 and median 2. A squared-loss leaf predicts 34, while an absolute-loss leaf predicts 2.",
    "check": "Why does the extreme target affect the squared-loss answer so strongly?",
    "answer": "Squaring its residual gives a large penalty, pulling the mean toward that extreme value."
  },
  "ml-141": {
    "heading": "The k-means assignment step",
    "explain": "Hold the centers fixed and assign each row to its nearest center. This step changes memberships, not the centers themselves. Squared distances suffice because they preserve nearest-distance order.",
    "worked": "Rows [0],[4],[9] and centers [1],[8] give nearest center indices [0,0,1]. For row 4, distances are 3 and 4.",
    "check": "What if a row is equally distant from two centers?",
    "answer": "Choose the smaller center index, following the specified tie policy."
  },
  "ml-142": {
    "heading": "The k-means center update",
    "explain": "After assignments are fixed, replace each cluster center with the coordinate-wise mean of its assigned rows. An empty cluster needs an explicit policy because there is no mean to calculate.",
    "worked": "Rows [0,2] and [2,4] assigned to cluster 0 produce center [1,3]. If cluster 1 receives no rows, its old center [7,7] remains.",
    "check": "Should this step reassign rows while averaging?",
    "answer": "No. It uses the supplied assignments; reassignment is the separate next step."
  },
  "ml-143": {
    "heading": "K-means inertia",
    "explain": "Inertia is the total squared distance from each observation to its assigned center. It is a sum, not an average, so adding observations can increase it even if typical distances stay similar.",
    "worked": "Rows 0,2 assigned to center 1 contribute 1 and 1. Row 9 assigned to center 9 contributes 0. Total inertia is 2.",
    "check": "Would taking the square root of the total produce inertia?",
    "answer": "No. The k-means objective retains squared distances and sums them directly."
  },
  "ml-144": {
    "heading": "Choose a medoid",
    "explain": "A medoid is the observed row with the smallest total distance to all rows. Unlike a centroid, it must be an actual observation and uses the requested distance rather than an arbitrary average.",
    "worked": "For points 0,2,9, total distances are 11,9,16 respectively. Point 2 wins, so its index 1 is returned.",
    "check": "Is the arithmetic mean 11/3 a valid medoid here?",
    "answer": "No. It is not one of the observed rows."
  },
  "ml-145": {
    "heading": "Single-link distance between clusters",
    "explain": "Single linkage measures the distance between two groups using their closest pair of observations. This can connect groups through chains of nearby points even when other members are far apart.",
    "worked": "Clusters [0,5] and [7,10] have closest pair 5 and 7, so single-link distance is 2.",
    "check": "Does the distance between 0 and 10 determine this result?",
    "answer": "No. That is the farthest pair; single linkage uses the minimum pairwise distance."
  },
  "ml-146": {
    "heading": "Cluster purity",
    "explain": "Purity labels each discovered cluster with its most common true class, counts those majority members, and divides by the total sample size. Multiple clusters may share the same majority label.",
    "worked": "Truth [0,0,1,1] with clusters [0,0,0,1] gives majority counts 2 in the first cluster and 1 in the second. Purity=(2+1)/4=0.75.",
    "check": "Can creating one cluster per row make purity perfect?",
    "answer": "Yes. That is why purity alone cannot establish that a clustering is useful."
  },
  "ml-147": {
    "heading": "Rand pair agreement",
    "explain": "The Rand index compares every unordered pair of rows. A pair agrees when both partitions put it together or both put it apart. Numeric cluster names need not match the true class names.",
    "worked": "Truth [0,0,1] and clusters [4,4,9] agree on all three pairs, so the Rand index is 1.",
    "check": "Does renaming cluster 4 to cluster 7 change the score?",
    "answer": "No. Only togetherness relationships matter, not the numeric names."
  },
  "ml-148": {
    "heading": "A point’s silhouette score",
    "explain": "Silhouette compares mean within-cluster distance a with mean distance b to the nearest other cluster. The normalized difference (b−a)/max(a,b) is positive when the point is closer to its own group.",
    "worked": "For a=1,b=4, silhouette=(4−1)/4=0.75.",
    "check": "What does a negative silhouette suggest?",
    "answer": "The point is closer on average to another cluster than to its assigned cluster."
  },
  "ml-149": {
    "heading": "Smoothed inverse document frequency",
    "explain": "IDF downweights words appearing in many documents. This task uses ln((1+n)/(1+df))+1, where df counts documents containing the token. Smoothing keeps unseen vocabulary weights finite.",
    "worked": "With two documents both containing a, n=2 and df=2, so IDF=ln(3/3)+1=1. An unseen token gets ln3+1.",
    "check": "Does repeating a many times in one document increase df?",
    "answer": "No. Each document contributes at most one to that token’s document frequency."
  },
  "ml-150": {
    "heading": "Raw-count TF-IDF features",
    "explain": "TF-IDF multiplies a document’s token counts by fitted inverse-document-frequency weights. Fixed vocabulary order aligns the counts and IDF values. Unknown tokens must not shift or enlarge the vector.",
    "worked": "Tokens [a,a,new], vocabulary [a,b], and IDF [2,3] give counts [2,0] and weighted features [4,0].",
    "check": "Does this task divide counts by document length?",
    "answer": "No. It explicitly uses raw counts, so two occurrences multiplied by IDF 2 give 4."
  },
  "ml-151": {
    "heading": "Normalize a document vector to unit length",
    "explain": "L2 normalization divides every coordinate by the same Euclidean norm. It preserves direction and feature ratios while removing overall magnitude, which helps compare documents of different lengths.",
    "worked": "Vector [3,4] has norm 5, so its normalized form is [0.6,0.8]. Its squared coordinates sum to 1.",
    "check": "How is an all-zero vector handled?",
    "answer": "Return matching zeros, since dividing by its zero norm would be undefined."
  },
  "ml-152": {
    "heading": "Contiguous token n-grams",
    "explain": "An n-gram is a consecutive group of n tokens. Sliding one position at a time preserves short phrase order, unlike a bag of individual words. Return tuples so each group has a clear boundary.",
    "worked": "Tokens [red,car,left] with n=2 produce [(red,car),(car,left)].",
    "check": "How many trigrams come from four tokens?",
    "answer": "Two: positions 0–2 and 1–3."
  },
  "ml-153": {
    "heading": "Character n-gram counts",
    "explain": "Character features capture repeated letter patterns even when whole words are unfamiliar. Apply the task’s normalization first: lowercase and remove all whitespace, then count overlapping contiguous character windows.",
    "worked": "“Aa A” becomes “aaa”. Its length-two windows are “aa” and “aa”, so the count is {aa:2}.",
    "check": "Are overlapping occurrences counted?",
    "answer": "Yes. Windows advance one character at a time, so both positions contribute."
  },
  "ml-154": {
    "heading": "Deterministic feature hashing",
    "explain": "Feature hashing maps tokens into a fixed number of columns without storing a vocabulary. Different tokens may collide. A stable digest gives repeatable columns across processes, unlike Python’s randomized built-in string hash.",
    "worked": "With width 1, every digest maps to column 0. Tokens [a,b,a] therefore produce [3], regardless of their distinct spellings.",
    "check": "Does a collision mean one token should be discarded?",
    "answer": "No. This task adds unsigned occurrence counts into the shared column."
  },
  "ml-155": {
    "heading": "BM25 term saturation",
    "explain": "BM25 rewards matching query terms while giving diminishing returns to repeated occurrences. Its denominator grows with term count and adjusts for document length relative to the average. This differs from an unbounded raw-count score.",
    "worked": "For tf=1,length=average=10,idf=2,k1=1.5,b=0.75, the length factor is 1. Score=2×1×2.5/(1+1.5)=2.",
    "check": "When tf=0, what is this term’s contribution?",
    "answer": "Zero, because the term is absent and the numerator is zero."
  },
  "ml-156": {
    "heading": "Precision at k",
    "explain": "Precision@k measures the relevant fraction of the reviewed shortlist. Its denominator is the requested shortlist length k, not the number of relevant items in the entire collection.",
    "worked": "Ranking [1,2,3], relevant items {1,3}, and k=2 select [1,2]. One of two is relevant, giving precision 0.5.",
    "check": "Does this value tell us every relevant item was found?",
    "answer": "No. It describes shortlist quality, while recall measures coverage of all relevant items."
  },
  "ml-157": {
    "heading": "Recall at k",
    "explain": "Recall@k measures how much of the known relevant set appears in the first k results. Its denominator is the number of all relevant IDs, so unretrieved relevant items reduce the score.",
    "worked": "Ranking [1,2,3], relevant {1,3,5}, k=2 retrieves only relevant item 1, giving recall 1/3.",
    "check": "What recall does this task return when the relevant set is empty?",
    "answer": "Zero, following its explicit no-relevant-items convention."
  },
  "ml-158": {
    "heading": "Reciprocal rank",
    "explain": "Reciprocal rank rewards finding the first useful result early. Locate its one-based rank and return the reciprocal. Later relevant results do not change this particular metric.",
    "worked": "Ranking [3,4,5] with relevant {4,5} first succeeds at rank 2, so reciprocal rank is 1/2.",
    "check": "If item 5 moves later but item 4 stays second, does the score change?",
    "answer": "No. Only the first relevant result determines reciprocal rank."
  },
  "ml-159": {
    "heading": "Average precision for retrieval",
    "explain": "Average precision adds precision values at relevant ranks and divides by the total number of relevant items. Relevant items missing from the ranking still belong in the denominator, so incomplete retrieval is penalized.",
    "worked": "Ranking [1,2,3] with relevant {1,3} gives precision 1 at rank 1 and 2/3 at rank 3. AP=(1+2/3)/2=5/6.",
    "check": "Would adding an unretrieved relevant item to the relevant set lower AP?",
    "answer": "Yes. The numerator stays the same while the total relevant count increases."
  },
  "ml-160": {
    "heading": "Discounted cumulative gain",
    "explain": "DCG rewards highly relevant results and discounts results placed later. This task uses gain 2^relevance−1 and divides by log₂(rank+1), with ranks starting at one.",
    "worked": "Relevances [3,0,1] give gains [7,0,1]. DCG=7/log₂2+0/log₂3+1/log₂4=7.5.",
    "check": "Why does the first result have no discount?",
    "answer": "Its denominator is log₂(1+1)=1, so its gain is unchanged."
  },
  "ml-161": {
    "heading": "Normalize DCG by an ideal ranking",
    "explain": "NDCG compares observed DCG with the highest DCG attainable from the same relevance values. Sort those values descending for the ideal ordering, then evaluate both at the requested cutoff.",
    "worked": "An already ideal relevance order [3,2,0] has observed DCG equal to ideal DCG, so NDCG@3=1.",
    "check": "What does this task return when every relevance is zero?",
    "answer": "Zero, because ideal DCG is zero and there is no positive relevance gain to normalize."
  },
  "ml-162": {
    "heading": "Category diversity of a shortlist",
    "explain": "This simple diversity measure counts distinct categories and divides by list length. It measures variety of categories, not relevance or fairness. Repeating a category increases the denominator without increasing coverage.",
    "worked": "Categories [a,a,b,c] contain three distinct values across four recommendations, giving diversity 3/4=0.75.",
    "check": "What score does [a,b,c,d] receive?",
    "answer": "One: all four entries belong to different categories."
  },
  "ml-163": {
    "heading": "Rank popular unseen items",
    "explain": "A popularity recommender first removes already-seen items, then sorts eligible items by decreasing popularity. A deterministic alphabetical rule resolves equal counts, making repeated runs agree.",
    "worked": "Counts {a:3,b:5,c:5}, seen {b}, k=2 leave c and a. Their ranking is [c,a].",
    "check": "Should a seen item use one of the k output slots?",
    "answer": "No. Filter it out before taking the top k eligible recommendations."
  },
  "ml-164": {
    "heading": "A similarity-weighted neighbor rating",
    "explain": "A weighted average lets more similar neighbors influence a rating more strongly. This task accepts strictly positive similarities only, then divides their weighted rating sum by their total weight.",
    "worked": "Ratings [1,5,99] with similarities [1,3,−2] discard the last neighbor. Prediction=(1×1+5×3)/(1+3)=4.",
    "check": "What if all similarities are zero or negative?",
    "answer": "Return the supplied fallback, because no eligible positive weight remains."
  },
  "ml-165": {
    "heading": "Itemset support",
    "explain": "Support is the fraction of transactions containing every item in a requested set. Items must occur together in the same transaction; separate appearances in different transactions do not count as joint support.",
    "worked": "Transactions [a,b],[a],[b] support itemset {a,b} only in the first transaction, so support=1/3.",
    "check": "Do repeated copies of a within one transaction increase support?",
    "answer": "No. Each transaction contributes at most one supported occurrence."
  },
  "ml-166": {
    "heading": "Association-rule lift",
    "explain": "Lift compares observed joint occurrence with the joint occurrence expected under independence. Divide P(A and B) by P(A)P(B). Values above one indicate more co-occurrence than this independence baseline.",
    "worked": "With P(A)=0.5,P(B)=0.5,joint=0.5, lift=0.5/(0.5×0.5)=2.",
    "check": "Does lift 2 prove A causes B?",
    "answer": "No. It describes association; common causes, selection, and small samples may explain the pattern."
  },
  "ml-167": {
    "heading": "Laplace-smoothed class probabilities",
    "explain": "Adding alpha to every class count reserves probability for unobserved classes. The total added mass must also enter the denominator, preserving a probability vector that sums to one.",
    "worked": "Counts [3,0] with alpha=1 become [4,1]. Dividing by total 5 gives [0.8,0.2].",
    "check": "What distribution results from counts [0,0] with equal positive alpha?",
    "answer": "[0.5,0.5], since the two classes receive equal prior mass."
  },
  "ml-168": {
    "heading": "Impute test values with training-column means",
    "explain": "Learn one available-value mean per training column, then use it only where test entries are missing. Keep observed test values unchanged. Entirely missing training columns use the declared fallback zero.",
    "worked": "Training [[1,None],[3,None]] gives fill values [2,0]. Test [[None,5],[10,None]] becomes [[2,5],[10,0]].",
    "check": "Should the observed test value 10 affect the fill value 2?",
    "answer": "No. Test data is transformed using training estimates, not used to fit them."
  },
  "ml-169": {
    "heading": "Causal forward fill",
    "explain": "Forward filling carries the latest observed value into later missing positions. It uses only the past, so leading missing entries remain missing until an observation appears. Zero is a legitimate value to carry.",
    "worked": "Values [None,2,None,0,None] become [None,2,2,0,0].",
    "check": "Can the first None be replaced by the later value 2?",
    "answer": "Not under forward fill. That would use future information and implement a backward-looking replacement rule."
  },
  "ml-170": {
    "heading": "Interpolate an interior missing gap",
    "explain": "Linear interpolation divides the difference between two known endpoints into equal steps. Only bounded gaps can be filled without extrapolation. Because the later endpoint is used, this is not automatically valid for real-time forecasting.",
    "worked": "In [None,2,None,None,8,None], the rise from 2 to 8 spans three steps of 2. Fill the interior with 4 and 6, preserving the outside Nones.",
    "check": "Why not fill the final None with 10?",
    "answer": "That would extrapolate beyond the last observed endpoint, which this task explicitly avoids."
  },
  "ml-171": {
    "heading": "Scale by median and IQR",
    "explain": "Robust scaling subtracts a training median and divides by a training interquartile range. These summaries resist extreme training values better than mean and standard deviation, but do not clip extreme transformed observations.",
    "worked": "Values [0,4,100], median 4, IQR 4 become [−1,0,24]. The extreme value remains large on the new scale.",
    "check": "Does robust scaling guarantee every output lies between −1 and 1?",
    "answer": "No. It changes the reference center and scale; it does not impose bounds."
  },
  "ml-172": {
    "heading": "The Box–Cox power transform",
    "explain": "Box–Cox changes the shape of strictly positive data using a power parameter. For nonzero lambda use (x^lambda−1)/lambda; at lambda zero use ln(x), the continuous limiting form.",
    "worked": "With x=4 and lambda=0.5, the result is (√4−1)/0.5=2. For x=1, every branch gives 0.",
    "check": "Why is x=−2 outside this task’s input domain?",
    "answer": "Box–Cox here requires positive values; arbitrary real powers and the logarithmic branch are not defined for negative inputs in the required real-valued form."
  },
  "ml-173": {
    "heading": "The Yeo–Johnson transform",
    "explain": "Yeo–Johnson extends a power-transform idea to data that can cross zero. It uses separate formulas for nonnegative and negative values, with logarithmic limits at lambda 0 and 2 respectively.",
    "worked": "At lambda=1, the nonnegative branch is ((x+1)−1)=x and the negative branch simplifies to x too. Thus [−2,0,3] remains unchanged.",
    "check": "Should every input use the Box–Cox formula directly?",
    "answer": "No. The negative branch and shifted arguments are essential to Yeo–Johnson’s definition across zero."
  },
  "ml-174": {
    "heading": "Fit a separate range for every feature",
    "explain": "Column-wise min–max scaling learns a minimum and maximum for each training feature. Apply each column’s parameters to that same column in future rows. A constant training column follows the task’s zero-output convention.",
    "worked": "Training [[0,5],[10,5]] has ranges [0,10] and [5,5]. Test [[5,9],[20,5]] becomes [[0.5,0],[2,0]].",
    "check": "Why does the transformed first feature reach 2?",
    "answer": "The test value 20 lies twice the fitted range above its minimum; this operation does not clip."
  },
  "ml-175": {
    "heading": "One-hot encoding with a reference category",
    "explain": "With an intercept, one indicator can be omitted to avoid redundant category columns. The omitted first category is represented by all zeros. This task also maps unknown categories to all zeros, creating an explicit ambiguity.",
    "worked": "Categories [a,b,c] retain columns [b,c]. Labels [a,b,new] become [[0,0],[1,0],[0,0]].",
    "check": "Can the encoded vector distinguish a from new here?",
    "answer": "No. Both map to zeros under the stated policy, so that information is not retained."
  },
  "ml-176": {
    "heading": "Frequency encoding learned from training",
    "explain": "Frequency encoding replaces a category with how common it was in training. This compresses categories to one number but merges categories with equal frequencies. Unknown categories use a declared zero fallback.",
    "worked": "Training [a,a,b] gives a:2/3,b:1/3. Test [b,new,a] becomes [1/3,0,2/3].",
    "check": "Should frequent appearances of new in the test batch change its code?",
    "answer": "No. Its training frequency is still zero."
  },
  "ml-177": {
    "heading": "Smoothed target encoding for unseen rows",
    "explain": "Target encoding uses a category’s training-target average. Smoothing pulls small categories toward the global training mean by adding alpha units of prior weight. Training rows need out-of-fold encoding to avoid using their own targets.",
    "worked": "Labels [a,a,b] with targets [0,1,1] have global mean 2/3. For a and alpha=1, code=(1+2/3)/(2+1)=5/9. An unseen category gets 2/3.",
    "check": "Which estimate dominates as alpha becomes very large?",
    "answer": "The global mean, because the prior-weight term overwhelms the category’s small sample contribution."
  },
  "ml-178": {
    "heading": "Center values using training-group means",
    "explain": "Group centering subtracts a group’s fitted average, isolating how a value differs from its usual group level. Fit the means from training data and use a global training mean for unseen groups.",
    "worked": "Training values [1,3,8] in groups [a,a,b] give means a=2,b=8,global=4. Test values [5,9] in groups [a,new] become [3,5].",
    "check": "Does an unseen group use the test group’s average?",
    "answer": "No. It uses the global training fallback, avoiding information fitted from the evaluation batch."
  },
  "ml-179": {
    "heading": "Extract the weekday from a calendar date",
    "explain": "A weekday is a calendar property, not the day-of-month modulo seven. Parse the ISO date and use the defined weekday convention, Monday=0 through Sunday=6.",
    "worked": "2024-01-01 was Monday, so it maps to 0. 2024-01-07 was Sunday, so it maps to 6.",
    "check": "What integer represents Wednesday under this convention?",
    "answer": "2: Monday 0, Tuesday 1, Wednesday 2."
  },
  "ml-180": {
    "heading": "Great-circle distance with haversine",
    "explain": "Latitude and longitude are angles on a curved surface. Haversine converts degree coordinates to radians and measures the shorter great-circle arc using an explicit Earth radius, rather than treating degrees as kilometers.",
    "worked": "On the equator, longitudes 0° and 90° are a quarter-circle apart. Distance is 6371×π/2≈10,007.54 km. Identical coordinates have distance zero.",
    "check": "Why convert degrees to radians before trigonometry?",
    "answer": "The standard sine and cosine functions expect radian angles; using degree numbers directly gives the wrong geometry."
  },
  "ml-181": {
    "heading": "Average ranks for tied values",
    "explain": "A rank records sorted position rather than magnitude. When values tie, assign each the average of the positions the group occupies, then restore the original row order. This avoids arbitrary order within a tie.",
    "worked": "Values [8,2,2,5] sort to [2,2,5,8]. The two 2s occupy ranks 1 and 2, so both receive 1.5; the result is [4,1.5,1.5,3].",
    "check": "Which rank do three equal values receive?",
    "answer": "All receive 2, the average of occupied ranks 1,2,3."
  },
  "ml-182": {
    "heading": "Map values through the training empirical CDF",
    "explain": "An empirical-CDF transform places a new value relative to the training distribution. Count training observations at or below the value and divide by training size. The evaluation batch must not move this reference distribution.",
    "worked": "Training [1,2,2,4] maps test values [0,2,5] to [0/4,3/4,4/4]=[0,0.75,1].",
    "check": "Are the two training values equal to 2 counted for test value 2?",
    "answer": "Yes. The CDF uses less-than-or-equal, so both ties contribute."
  },
  "ml-183": {
    "heading": "Clip using training quantiles",
    "explain": "Quantile clipping limits future values using bounds estimated from training data. Calculate the lower q and upper 1−q quantiles with the stated interpolation rule, then clamp test values to those fixed bounds.",
    "worked": "Training [0,10,20,30] at q=1/3 gives bounds 10 and 20. Test [−99,15,99] becomes [10,15,20].",
    "check": "Should an extreme test value of 999 raise the upper bound?",
    "answer": "No. The bound remains the training quantile 20."
  },
  "ml-184": {
    "heading": "Remove duplicate feature columns",
    "explain": "Duplicate columns contain identical values in every aligned row. Keeping one representative removes exact redundancy while preserving the earliest column’s position. Compare whole columns, not just one row or their averages.",
    "worked": "In [[1,2,1],[3,4,3]], columns 0 and 2 are both [1,3]. Retain indices [0,1] and discard the later duplicate.",
    "check": "Are columns [1,3] and [2,2] duplicates because both average 2?",
    "answer": "No. Their row-by-row values differ."
  },
  "ml-185": {
    "heading": "Greedy correlation pruning",
    "explain": "Process columns in order and compare a candidate only with columns already retained. Absolute correlation treats strong decreasing relationships as redundant too. The order matters because earlier retained features win.",
    "worked": "With correlations 0–1=0.95,0–2=0.2,1–2=0.1 and threshold 0.9, keep 0, reject 1, then keep 2: [0,2].",
    "check": "Would correlation −0.95 also exceed the redundancy limit?",
    "answer": "Yes. Its absolute value is 0.95, above 0.9."
  },
  "ml-186": {
    "heading": "A deterministic stratified holdout",
    "explain": "Stratification allocates test examples within each class rather than selecting a global block. This exercise uses the first specified number of indices per class, then sorts the combined train and test indices.",
    "worked": "Labels [a,b,a,b] with one test row per class select test indices [0,1] and train indices [2,3].",
    "check": "Does this procedure randomly shuffle within classes?",
    "answer": "No. The requested procedure is deterministic and takes each class’s earliest indices."
  },
  "ml-187": {
    "heading": "Contiguous k-fold partitions",
    "explain": "K-fold construction assigns each row to one test fold and uses all other rows for that fold’s training set. Remainder rows go to the earliest folds, keeping fold sizes within one observation of each other.",
    "worked": "For n=5,k=2, test folds are [0,1,2] and [3,4]; their training complements are [3,4] and [0,1,2].",
    "check": "Is this ordinary k-fold construction automatically safe for forecasting?",
    "answer": "No. A training complement can include future rows. Time-series evaluation needs a chronological design."
  },
  "ml-188": {
    "heading": "Leave one group out",
    "explain": "Leave-group-out validation tests how a model transfers to a group not seen during that fit. Each fold holds out every row from one group, preventing related rows from appearing on both sides.",
    "worked": "Groups [b,a,b] yield first the a holdout: train [0,2],test [1]; then the b holdout: train [1],test [0,2].",
    "check": "How many folds result from four distinct groups?",
    "answer": "Four, one complete held-out group per fold."
  },
  "ml-189": {
    "heading": "Expanding-window validation",
    "explain": "In an expanding window, training always starts at the beginning and grows as time passes. Each test block follows its training endpoint, matching repeated predictions using only accumulated history.",
    "worked": "For n=7,initial=3,step=2, train [0,1,2] tests [3,4]; then train [0,1,2,3,4] tests [5,6].",
    "check": "Does the second training set retain the first three observations?",
    "answer": "Yes. This is expanding history, unlike a fixed-width rolling training window."
  },
  "ml-190": {
    "heading": "A gap before the holdout",
    "explain": "A temporal gap leaves recent rows unused between training and testing. It can reduce leakage from overlapping labels or short-term dependence. The gap is intentionally in neither partition.",
    "worked": "With n=8,test_start=5,gap=2, training stops before index 3, giving [0,1,2]; test is [5,6,7]. Indices 3 and 4 are omitted.",
    "check": "Should gap rows be included in the test list?",
    "answer": "No. Testing begins at test_start, so the gap remains excluded."
  },
  "ml-191": {
    "heading": "A Cartesian hyperparameter grid",
    "explain": "A parameter grid includes every combination of supplied values. It is a Cartesian product, not a pairwise zip. Sorting parameter keys fixes output ordering while preserving each parameter’s listed value order.",
    "worked": "If a has values [1,2] and b has [x,y,z], the grid contains 2×3=6 configurations.",
    "check": "Would zipping these two lists generate the whole grid?",
    "answer": "No. A zip creates only paired positions and would omit most combinations."
  },
  "ml-192": {
    "heading": "Sample configurations without replacement",
    "explain": "Random search selects complete candidate configurations rather than independently assembling unchecked fragments. Sampling without replacement avoids evaluating the same listed candidate twice. A local seed makes the selection repeatable.",
    "worked": "With two candidate dictionaries and k=5, only two distinct candidates can be returned, so the requested count is capped at two.",
    "check": "Does sampling without replacement allow the same candidate index twice?",
    "answer": "No. Each selected index is removed from further selection within that sample."
  },
  "ml-193": {
    "heading": "Select by validation mean with tie rules",
    "explain": "Compare candidates using their mean validation score rather than one favorable fold. If performance ties, prefer the lower stated complexity, then use alphabetical name order for a reproducible final tie-break.",
    "worked": "Models a and b both average 0.8. If a has complexity 1 and b has complexity 2, select a.",
    "check": "Should a simpler model beat a higher mean score under this rule?",
    "answer": "No. Simplicity breaks equal-score ties only; mean score is the primary criterion."
  },
  "ml-194": {
    "heading": "The one-standard-error selection rule",
    "explain": "The one-standard-error rule allows a simpler model whose score is close to the best estimate. Compute the cutoff from the best model’s mean minus its standard error, then choose the simplest eligible candidate.",
    "worked": "Best mean 0.90 with standard error 0.05 gives cutoff 0.85. A simpler model scoring 0.86 qualifies and can be selected.",
    "check": "Whose standard error defines the shared tolerance?",
    "answer": "The best-mean model’s standard error, not each candidate’s own uncertainty."
  },
  "ml-195": {
    "heading": "Micro-F1 across classes",
    "explain": "Micro-F1 pools true-positive, false-positive, and false-negative counts across classes before forming F1. In single-label multiclass prediction, every mistake adds one false positive and one false negative, so micro-F1 equals accuracy.",
    "worked": "Truth [a,b,c] and prediction [a,b,a] have two correct decisions out of three, giving micro-F1=2/3.",
    "check": "Is micro-F1 the unweighted average of class F1 scores?",
    "answer": "No. That is macro-F1; micro-F1 combines counts first."
  },
  "ml-196": {
    "heading": "Macro-F1 gives each listed class equal weight",
    "explain": "Macro-F1 computes a separate F1 for every explicitly requested class and averages them equally. This prevents common classes from dominating the average, but absent classes need a specified score convention.",
    "worked": "Truth [0,0,1] predicted [0,0,0] gives class-0 F1=4/5 and class-1 F1=0. Their average is 0.4.",
    "check": "If an explicitly listed class has no truth or predictions, what contributes?",
    "answer": "Zero under this task’s rule, and that class still counts in the averaging denominator."
  },
  "ml-197": {
    "heading": "Support-weighted F1",
    "explain": "Support-weighted F1 averages class F1 values using true class frequencies. It gives common classes more influence than macro-F1, while still computing each class’s F1 separately before combining.",
    "worked": "For truth [0,0,1],predicted [0,0,0], class F1 values are 0.8 and 0. Supports are 2 and 1, so score=(2×0.8+1×0)/3=8/15.",
    "check": "Is this necessarily equal to micro-F1?",
    "answer": "No. Averaging already-computed ratios differs from pooling counts; here micro-F1 is 2/3."
  },
  "ml-198": {
    "heading": "Trace the ROC curve by thresholds",
    "explain": "A ROC point records false-positive and true-positive rates at one threshold. Begin above all finite scores with no positive predictions, then lower the threshold through distinct scores. Tied scores must enter together.",
    "worked": "Truth [0,1],scores [0.2,0.8] yield (FPR,TPR)=(0,0) initially, (0,1) at 0.8, and (1,1) at 0.2.",
    "check": "Why not process tied-score rows one at a time?",
    "answer": "A single threshold cannot separate equal scores. Processing the whole tied group avoids row-order-dependent curves."
  },
  "ml-199": {
    "heading": "ROC AUC as a pairwise contest",
    "explain": "ROC AUC is the chance that a randomly chosen positive receives a higher score than a randomly chosen negative, with equal scores receiving half credit. It evaluates ranking rather than one threshold’s decisions.",
    "worked": "Positive scores [0.9,0.8] exceed negative scores [0.1,0.2] in all four pairs, so AUC=1.",
    "check": "What AUC results when every positive and negative has the same score?",
    "answer": "0.5, because every positive-negative pair receives half credit."
  },
  "ml-200": {
    "heading": "Average precision from score thresholds",
    "explain": "Threshold-based average precision sums each increase in recall times the precision at that step. Equal scores enter as one group, so their internal row order cannot artificially improve the score.",
    "worked": "One positive and one negative both scored 0.5 enter together. Recall rises from 0 to 1 at precision 0.5, giving AP=1×0.5=0.5.",
    "check": "Is arbitrary sorting within that tied group allowed?",
    "answer": "No. The score threshold cannot distinguish tied observations, so the full group must be included together."
  },
  "ml-201": {
    "heading": "Precision–recall operating points",
    "explain": "At each distinct score threshold, precision measures the relevant fraction of selected rows and recall measures the recovered fraction of actual positives. The denominators answer different questions.",
    "worked": "Truth [1,0],scores [0.8,0.2] give precision=1,recall=1 at threshold 0.8. At 0.2 both rows are selected, so precision=0.5 and recall stays 1.",
    "check": "Can recall decrease when the threshold is lowered on fixed scores?",
    "answer": "No. Lowering the threshold can add positive detections but cannot remove them."
  },
  "ml-202": {
    "heading": "Choose a validation F1 threshold",
    "explain": "A decision threshold is a tunable model choice. Evaluate F1 at each distinct score and at infinity, which represents predicting no positives. Select using validation labels and the declared larger-threshold tie rule.",
    "worked": "Truth [0,1,1],scores [0.1,0.6,0.9] are classified perfectly at threshold 0.6, so F1=1 there.",
    "check": "Why include infinity as a candidate?",
    "answer": "It explicitly represents the no-positive decision, which may matter in edge cases and tie-breaking."
  },
  "ml-203": {
    "heading": "Mean cost of classification errors",
    "explain": "An error-cost metric assigns different consequences to false alarms and missed positives. Add the costs of all mistakes, count correct decisions as zero, and divide by the total number of observations.",
    "worked": "Truth [0,1,1],predicted [1,0,1] contain one FP and one FN. Costs 2 and 8 give total 10 and mean cost 10/3.",
    "check": "Why might cost disagree with accuracy?",
    "answer": "Accuracy counts every error equally, while cost can make one type of mistake much more consequential."
  },
  "ml-204": {
    "heading": "Choose the lowest-cost threshold",
    "explain": "The best threshold depends on the relative costs of false positives and false negatives. Compare candidate thresholds on validation data using the supplied cost function, rather than assuming accuracy or F1 is the correct objective.",
    "worked": "Truth [0,1],scores [0.8,0.7],FP cost 1,FN cost 10: threshold 0.7 predicts both positive, costing 1. Predicting none costs 10, so 0.7 is cheaper.",
    "check": "If two candidates have equal total cost, which wins here?",
    "answer": "The larger threshold, following the explicit tie rule."
  },
  "ml-205": {
    "heading": "Build a reliability table",
    "explain": "Reliability bins compare predicted confidence with observed event frequency among similarly scored rows. Each bin records sample count, average probability, and fraction actually positive. Empty bins cannot estimate either average.",
    "worked": "Labels [0,1,1] with probabilities [0.1,0.7,1] and two bins give (1,0.1,0) and (2,0.85,1). Probability 1 belongs to the last bin.",
    "check": "What would perfect calibration suggest for a well-supported bin?",
    "answer": "Its mean predicted probability would be close to its observed positive fraction, allowing for sampling variation."
  },
  "ml-206": {
    "heading": "Expected calibration error",
    "explain": "ECE averages each reliability bin’s absolute confidence-frequency gap, weighted by how many observations it contains. Large bins contribute more than tiny bins. The result depends on the chosen binning.",
    "worked": "Bins (2,0.2,0) and (2,0.8,1) each have gap 0.2 and half the rows, so ECE=0.5×0.2+0.5×0.2=0.2.",
    "check": "Should empty bins with None averages affect the total?",
    "answer": "No. Their count is zero, so they supply no evidence and no weight."
  },
  "ml-207": {
    "heading": "Pinball loss for quantile prediction",
    "explain": "Quantile loss deliberately charges different rates for underprediction and overprediction. At quantile q, a positive residual truth−prediction costs q times its size; a negative residual costs 1−q times its magnitude.",
    "worked": "Truth [0,4],prediction [2,2],q=0.75 gives overprediction cost 0.25×2=0.5 and underprediction cost 0.75×2=1.5. Mean loss=1.",
    "check": "At q=0.75, which equal-sized mistake costs more?",
    "answer": "Underprediction. Its rate 0.75 is three times the overprediction rate 0.25."
  },
  "ml-208": {
    "heading": "Minimum-norm least squares",
    "explain": "What if several different coefficient choices predict the training data equally well? Least squares first finds the smallest total squared error. If several answers tie, the minimum-norm rule chooses the coefficient vector with the smallest sum of squared weights. This handles repeated or redundant feature columns.",
    "worked": "Suppose the only training requirement is w1+w2=2, where w1 and w2 are the two feature weights. Both [1,1] and [2,0] fit exactly. Their squared-weight totals are 2 and 4, so the minimum-norm answer is [1,1].",
    "check": "Should this task automatically add an intercept column?",
    "answer": "No. It solves the supplied design exactly as given; an intercept must already be represented if desired."
  },
  "ml-209": {
    "heading": "Ridge with an unpenalized intercept",
    "explain": "Ridge should shrink the feature slopes here while leaving the shared offset unpenalized. Center X and y, solve the regularized slope problem, then recover the intercept from their means.",
    "worked": "For x=[0,1,2],y=[1,3,5],alpha=2, centered x scatter is 2 and cross-product 4. Slope=4/(2+2)=1; intercept=mean(y)−1×mean(x)=2.",
    "check": "Why not shrink the intercept with the same penalty?",
    "answer": "The task explicitly leaves the baseline offset unpenalized; penalizing it would solve a different objective."
  },
  "ml-210": {
    "heading": "One lasso coordinate update",
    "explain": "Coordinate descent improves one coefficient while holding others fixed. Restore that feature’s contribution to the residual, compute its correlation with the remaining target, soft-threshold by alpha, and divide by the feature’s squared length.",
    "worked": "For identity X, y=[3,4],weights [0,2], update coordinate 0 with alpha=1. Its correlation 3 shrinks to 2 and squared length is 1, giving [2,2].",
    "check": "Why does only the first coefficient change in this example?",
    "answer": "A coordinate update is restricted to the requested index; the second coefficient remains fixed at 2."
  },
  "ml-211": {
    "heading": "An elastic-net proximal step",
    "explain": "Elastic net combines two penalties: L1 can set small coefficients exactly to zero, while L2 smoothly shrinks the remaining values. First take the smooth-loss gradient step, then apply the stated soft-threshold and denominator.",
    "worked": "Weights [3,−1],zero gradient,step=1,L1=1,L2=1 first soft-threshold to [2,0], then divide by 2 to obtain [1,0].",
    "check": "Which part creates exact zeros?",
    "answer": "The L1 soft-threshold: magnitudes at or below the threshold are set to zero."
  },
  "ml-212": {
    "heading": "Curvature of logistic loss",
    "explain": "How much should a gradient step change when the loss surface becomes steeply curved? A Hessian is a table describing how each gradient component changes with each weight. For logistic loss, a row is weighted by p(1−p), where p is its predicted positive probability; dividing by row count matches average loss.",
    "worked": "For identity X with two rows and probabilities [0.5,0.5], each variance is 0.25. Dividing the weighted identity by 2 gives diagonal entries 0.125.",
    "check": "Which probability gives the largest p(1−p)?",
    "answer": "0.5, where uncertainty is greatest and p(1−p)=0.25."
  },
  "ml-213": {
    "heading": "A regularized Newton update",
    "explain": "Newton’s method uses curvature as well as gradient to choose an update. Add the L2 terms to both gradient and Hessian, solve the resulting linear system for a step, and subtract that step from the old coefficients.",
    "worked": "Two rows x=1,y=1 at w=0 have average gradient −0.5 and curvature 0.25. With alpha=0.25, curvature becomes 0.5, so w_new=0−(−0.5/0.5)=1.",
    "check": "Why solve a linear system instead of explicitly inverting the Hessian?",
    "answer": "A solve is usually more numerically reliable and avoids constructing an unnecessary inverse."
  },
  "ml-214": {
    "heading": "Stable log-sum-exp",
    "explain": "Log-sum-exp combines log-scale quantities without exponentiating enormous values or losing tiny ones. Factor out the maximum score m: compute m+log(sum(exp(score−m))).",
    "worked": "Scores [−1000,−1000] become shifted values [0,0]. The result is −1000+ln2, rather than log of an underflowed zero sum.",
    "check": "Does the maximum need to be added back?",
    "answer": "Yes. Subtracting it stabilizes the exponentials, but adding it back restores the original log scale."
  },
  "ml-215": {
    "heading": "Softmax cross-entropy gradient",
    "explain": "For each row, softmax probabilities minus a one-hot true label give the logit gradient. Dividing by the number of rows matches mean loss. Compute softmax with a stable row-wise shift.",
    "worked": "Two equal-score rows have probabilities [0.5,0.5]. With labels [0,1], subtracting targets and dividing by 2 gives [[−0.25,0.25],[0.25,−0.25]].",
    "check": "Why do each row’s gradient entries sum to zero?",
    "answer": "Softmax probabilities sum to one, and the one-hot target also sums to one, so their difference sums to zero."
  },
  "ml-216": {
    "heading": "Momentum carries previous direction",
    "explain": "Momentum mixes the previous velocity with the current gradient before updating weights. This can smooth noisy steps and accelerate movement, but the exact velocity convention must be stated because implementations differ.",
    "worked": "With weight 2,old velocity 1,gradient 3,momentum 0.5, new velocity=0.5×1+3=3.5. Rate 0.1 gives weight 2−0.35=1.65.",
    "check": "Which velocity is used in the weight update?",
    "answer": "The newly computed velocity, 3.5 here, not the old value 1."
  },
  "ml-217": {
    "heading": "Adam with bias-corrected moments",
    "explain": "Adam tracks moving averages of gradients and squared gradients. Starting these averages at zero makes early values too small, so divide by the corresponding initialization-bias factors before scaling the update.",
    "worked": "At step 1 with gradient 2, m=0.2 and v=0.004. Bias correction gives m̂=2,v̂=4. A rate 0.1 moves weight 1 to approximately 0.9.",
    "check": "Why must time t start at 1?",
    "answer": "At t=0, the bias-correction denominators 1−beta^t are zero."
  },
  "ml-218": {
    "heading": "Clip a gradient by its global norm",
    "explain": "Global-norm clipping limits the length of the entire gradient vector. If its norm exceeds the maximum, multiply every coordinate by the same factor. This preserves direction, unlike clipping each coordinate separately.",
    "worked": "Gradient [3,4] has norm 5. Maximum 2 gives factor 2/5, producing [1.2,1.6] with norm 2.",
    "check": "What happens when the original norm is already below the maximum?",
    "answer": "The gradient stays unchanged; there is no need to scale it upward."
  },
  "ml-219": {
    "heading": "Central-difference gradient checking",
    "explain": "A numerical derivative estimates sensitivity by evaluating the function slightly above and below one coordinate. Divide their difference by twice epsilon, restoring that coordinate before checking the next one. It helps audit analytic derivatives.",
    "worked": "For f(x)=x1²+x2² at [2,−3], the exact gradient is [4,−6]. Symmetric perturbations with small epsilon approximate those values.",
    "check": "Why not make epsilon as tiny as possible?",
    "answer": "Floating-point cancellation can overwhelm the difference. Epsilon balances approximation error against numerical roundoff."
  },
  "ml-220": {
    "heading": "Backtracking until a step gives sufficient decrease",
    "explain": "Backtracking starts with a proposed step size and repeatedly shrinks it until the actual loss decrease meets an Armijo condition. It adapts to steep curvature instead of assuming one fixed step works everywhere.",
    "worked": "For f(x)=5x² at x=1,gradient=10. Steps 1,0.5,0.25 are too large. Step 0.125 gives x_new=−0.25 and loss 0.3125, satisfying the required decrease.",
    "check": "Is crossing zero automatically a failed step?",
    "answer": "No. The criterion checks the resulting objective decrease; a step can cross the minimum and still improve sufficiently."
  },
  "ml-221": {
    "heading": "Early stopping with strict improvement",
    "explain": "Early stopping watches validation loss and stops after a specified run of epochs without a new best value. Equality does not count as improvement here. Reset the waiting counter only after a strictly lower loss.",
    "worked": "Losses [5,4,4,4,3] with patience 2 improve at index 1, then stall at indices 2 and 3. Stop at zero-based epoch 3 before observing the later improvement.",
    "check": "Does a loss equal to the best reset patience?",
    "answer": "No. The requested rule requires a strict decrease."
  },
  "ml-222": {
    "heading": "Cosine learning-rate decay",
    "explain": "A cosine schedule smoothly changes the learning rate from a maximum to a minimum over a fixed number of steps. Its endpoints and midpoint follow directly from cosine values 1,0,−1.",
    "worked": "With max=0.1,min=0.01,total=10, step 0 gives 0.1, step 5 gives 0.055, and step 10 gives 0.01.",
    "check": "Does the midpoint rate equal half the maximum?",
    "answer": "Not generally. It is the average of maximum and minimum, here (0.1+0.01)/2=0.055."
  },
  "ml-223": {
    "heading": "Weighted least squares by square-root scaling",
    "explain": "To weight squared residuals, multiply each design row and its target by the square root of its weight. An ordinary least-squares solve on these transformed values then minimizes the desired weighted objective.",
    "worked": "Rows [1,0],[1,1],[1,9],targets [1,3,100],weights [1,1,0] discard the last row’s influence. The remaining fit has coefficients [1,2].",
    "check": "Why use square-root weight rather than weight directly?",
    "answer": "The residual is squared by least squares, so multiplying it by √w produces w×residual² rather than w²×residual²."
  },
  "ml-224": {
    "heading": "Mean Huber loss and its gradient",
    "explain": "Huber loss is quadratic near zero and linear beyond delta, limiting the influence of extreme residuals. For a mean loss, divide each residual’s derivative by the number of residuals as well as averaging the losses.",
    "worked": "Residuals [0,3],delta=1 give losses [0,2.5], mean 1.25. Derivatives before averaging are [0,1], so the returned gradient is [0,0.5].",
    "check": "What would omitting division by two do to this gradient?",
    "answer": "It would give the gradient of the summed loss, not the requested mean loss."
  },
  "ml-225": {
    "heading": "An expectile as an asymmetric squared-loss center",
    "explain": "An expectile weights values above and below the current center differently. Repeated weighted-mean updates seek a center suited to asymmetric squared error. It differs from a quantile, which uses asymmetric absolute error.",
    "worked": "For [0,10] and q=0.75, the upper value gets weight 0.75 and the lower 0.25. Their weighted mean is 7.5, and the next update stays there.",
    "check": "What center does q=0.5 produce?",
    "answer": "The ordinary mean, because all observations receive equal weight on both sides."
  },
  "ml-226": {
    "heading": "Boost by fitting residual means",
    "explain": "Squared-loss boosting asks a new learner to predict what the current model still misses. Here a fixed split creates two residual means, and a learning rate controls how much of that correction is added.",
    "worked": "Targets [0,0,10,10] predicted [5,5,5,5] have residuals [−5,−5,5,5]. A split between the groups and rate 0.5 updates predictions to [2.5,2.5,7.5,7.5].",
    "check": "Why add the residual correction instead of replacing predictions entirely?",
    "answer": "Boosting builds on the current ensemble; the learning rate applies a controlled partial correction."
  },
  "ml-227": {
    "heading": "AdaBoost reweights mistakes",
    "explain": "AdaBoost increases the relative influence of misclassified observations. Multiply each weight by exp(−alpha×label×prediction), then normalize so the new weights sum to one. Labels and predictions use −1 and 1.",
    "worked": "Starting weights [0.5,0.5] with one correct and one wrong prediction and alpha=ln2 become raw weights [0.25,1], then normalized [0.2,0.8].",
    "check": "Which observation now receives four times the influence?",
    "answer": "The misclassified observation, with weight 0.8 compared with 0.2 for the correctly classified one."
  },
  "ml-228": {
    "heading": "Weighted soft voting",
    "explain": "Soft voting averages probability predictions rather than class labels. Normalize model weights through their total and combine each sample’s probabilities across models. This retains more information than majority voting on hard labels.",
    "worked": "Models predict [0.2,0.8] and [0.6,0.4], with weights 1 and 3. Combined probabilities are [(0.2+1.8)/4,(0.8+1.2)/4]=[0.5,0.5].",
    "check": "Does multiplying all model weights by five change the result?",
    "answer": "No. The weighted sum and total weight scale together, leaving the average unchanged."
  },
  "ml-229": {
    "heading": "Out-of-bag prediction averages",
    "explain": "An out-of-bag estimate uses only models whose training bootstrap samples excluded the evaluated row. Here None marks an in-bag model prediction that must be ignored, not a numeric zero to average.",
    "worked": "Model rows [[None,2,4],[1,None,6]] give sample averages [1,2,5]. The third sample averages two eligible predictions, 4 and 6.",
    "check": "What if every entry for a sample is None?",
    "answer": "Return None: no model provides an eligible out-of-bag prediction for that sample."
  },
  "ml-230": {
    "heading": "A reproducible small random forest",
    "explain": "A forest combines randomized trees to reduce reliance on one fitted partition. Fixed tree count, depth, seed, and one execution job make this exercise reproducible while keeping the model small enough for browser use.",
    "worked": "Training points near 0 labeled 0 and points near 9 labeled 1 form separated groups. Queries at 0 and 9 can be assigned [0,1] by the fitted forest.",
    "check": "Does a fixed seed guarantee good generalization?",
    "answer": "No. It reproduces the training randomness; predictive quality still requires independent evaluation."
  },
  "ml-231": {
    "heading": "Extra Trees probability predictions",
    "explain": "Extra Trees adds randomness to candidate split thresholds, creating a diverse ensemble. Probability outputs must be matched to the classifier’s classes_ ordering rather than assuming a column’s meaning without checking.",
    "worked": "If the fitted classes_ are [0,1] and a query probability row is [0.2,0.8], its positive-class probability is 0.8.",
    "check": "What should be returned here: the winning class or its positive probability?",
    "answer": "The positive-class probability for each query, as requested, not a thresholded label."
  },
  "ml-232": {
    "heading": "Shallow gradient boosting for regression",
    "explain": "Gradient boosting adds small trees sequentially to reduce the remaining loss. A learning rate shrinks each tree’s correction, so predictions approach the target pattern over several stages rather than jumping there immediately.",
    "worked": "For two constant target groups 0 and 10, start at mean 5. A perfect residual stump with rate 0.2 moves predictions to 4 and 6; later stages continue correcting.",
    "check": "Why use many shallow learners instead of one very deep tree?",
    "answer": "The staged model builds corrections gradually, with depth and shrinkage controlling how much complexity is added at each step."
  },
  "ml-233": {
    "heading": "RBF support-vector classification",
    "explain": "An RBF kernel measures local similarity and lets a support-vector classifier form nonlinear boundaries. This can separate patterns that no single straight line can separate. C and gamma control fit and locality.",
    "worked": "XOR points (0,0),(1,1) belong to class 0, while (0,1),(1,0) belong to class 1. A linear boundary cannot separate these diagonal groups, but an RBF model can.",
    "check": "Does nonlinear capacity remove the need for validation?",
    "answer": "No. Flexible boundaries can also fit noise, so model settings must still be evaluated carefully."
  },
  "ml-234": {
    "heading": "The epsilon tube in support-vector regression",
    "explain": "SVR does not penalize errors inside an epsilon-wide tolerance around the prediction. Errors beyond that tube contribute to the loss, balanced against model complexity through C. A linear kernel gives a linear prediction function.",
    "worked": "For target 4 and prediction 4.005, epsilon=0.01 puts the error inside the tube, so its epsilon-insensitive loss is zero. Prediction 4.03 has excess error 0.02.",
    "check": "Does zero tube loss mean prediction equals truth exactly?",
    "answer": "No. Any error magnitude at or below epsilon lies inside the tolerated region."
  },
  "ml-235": {
    "heading": "Cost-complexity pruning strengths",
    "explain": "Cost-complexity pruning trades tree fit against its number of leaves. The pruning path lists alpha values where a simpler subtree becomes preferable. These are candidate regularization strengths, not automatically the best final choice.",
    "worked": "For a perfectly separating two-leaf tree on labels [0,0,1,1], the path can be [0,0.5]: the later value collapses the split into a single mixed root.",
    "check": "How should a final pruning alpha be chosen?",
    "answer": "Use validation evidence rather than selecting solely from training fit or the final test score."
  },
  "ml-236": {
    "heading": "A polynomial kernel matrix",
    "explain": "A polynomial kernel transforms pairwise dot products without explicitly creating every polynomial feature. Apply the formula to every row from X against every row from Y, preserving the two sets’ row order.",
    "worked": "For x=[1,2],y=[3,4], dot product=11. With gamma=1,offset=1,degree=2, kernel=(11+1)²=144.",
    "check": "What shape results from three X rows and five Y rows?",
    "answer": "A 3×5 matrix, one kernel value for every cross-set row pair."
  },
  "ml-237": {
    "heading": "An RBF similarity matrix",
    "explain": "The radial kernel converts squared distance into similarity using exp(−gamma×distance²). Identical points have similarity one; more distant points have smaller similarity when gamma is positive.",
    "worked": "Points 0 and 1 have squared distance 1. At gamma=1 their cross-similarity is e⁻¹≈0.3679, while both diagonal self-similarities are 1.",
    "check": "What does increasing gamma do for a fixed nonzero distance?",
    "answer": "It decreases similarity, making the kernel more local."
  },
  "ml-238": {
    "heading": "Principal directions from sample covariance",
    "explain": "Center the features, form sample covariance using n−1, and use a symmetric eigensolver. Eigenvalues measure variance along orthogonal directions. Eigenvector signs are arbitrary, so a sign rule makes outputs reproducible.",
    "worked": "Points (0,0),(1,0),(2,0) have centered x values −1,0,1 and no y variation. Sample covariance is diagonal [1,0], giving eigenvalues [1,0].",
    "check": "Does reversing an eigenvector’s sign change the represented direction?",
    "answer": "No. It reverses the axis orientation, so a fixed sign convention changes reproducibility rather than the underlying PCA subspace."
  },
  "ml-239": {
    "heading": "Project and reconstruct with PCA components",
    "explain": "Subtract the fitted training mean, project onto the retained component directions, then project back and restore the mean. Reconstruction retains the chosen subspace and removes perpendicular variation.",
    "worked": "For row [3,4],mean [1,2],component [1,0], centered row [2,2] projects to score 2. Reconstruct [2,0]+[1,2]=[3,2].",
    "check": "Why does the second coordinate become 2?",
    "answer": "The retained component has no second-coordinate direction, so reconstruction keeps only that coordinate’s training mean."
  },
  "ml-240": {
    "heading": "Choose components by cumulative explained variance",
    "explain": "Explained-variance selection adds the leading eigenvalues until their share of total variance reaches a target. The goal is the smallest sufficient prefix, not every component individually exceeding a threshold.",
    "worked": "Eigenvalues [6,3,1] total 10. The first explains 60%; the first two explain 90%, so target 0.9 requires two components.",
    "check": "What does this task return when all eigenvalues are zero?",
    "answer": "Zero components, since the observed data has no variance to retain."
  },
  "ml-241": {
    "heading": "Whiten principal-component scores",
    "explain": "PCA separates orthogonal directions of variation; whitening also removes their different variance scales. Divide each score column by the square root of its supplied positive variance, using the matching variance for that column.",
    "worked": "With supplied variances [4,9], the standard-deviation divisors are [2,3]. Score rows [[2,3],[−2,−3]] therefore become [[1,1],[−1,−1]].",
    "check": "Should a variance of 9 divide scores by 9 or by 3?",
    "answer": "By 3, its square root. Dividing by variance itself would over-shrink that component."
  },
  "ml-242": {
    "heading": "Rank-one reconstruction with truncated SVD",
    "explain": "Truncated SVD approximates a matrix using a small number of latent directions without centering it first. This suits sparse document matrices, where centering could destroy sparsity. Inverse transformation rebuilds an approximation in the original feature space.",
    "worked": "Rows [1,2],[2,4],[3,6] are all multiples of [1,2], so the matrix has rank one. One component can reconstruct all rows up to rounding.",
    "check": "Is this operation identical to covariance PCA?",
    "answer": "No. This SVD works on the uncentered matrix, while covariance PCA first subtracts feature means."
  },
  "ml-243": {
    "heading": "Nonnegative matrix factorization",
    "explain": "NMF approximates a nonnegative matrix as W×H with both factors nonnegative. Rows are built by adding nonnegative parts, rather than canceling positive and negative components. The result depends on fitting and initialization.",
    "worked": "Matrix [[1,2],[2,4],[3,6]] can be reconstructed as W=[[1],[2],[3]] times H=[[1,2]]. All contributions are nonnegative.",
    "check": "Can this example have another equivalent factorization?",
    "answer": "Yes. Multiplying W by 2 and dividing H by 2 preserves their product, so factor scales are not unique."
  },
  "ml-244": {
    "heading": "Lloyd’s iterative k-means loop",
    "explain": "Lloyd’s algorithm alternates two operations: assign values to the closest current center, then replace centers with their assigned means. Repeat for the stated iteration count, retaining a center if its cluster is empty.",
    "worked": "Values [0,2,8,10] with centers [0,10] first split into [0,2] and [8,10]. Updated centers [1,9] keep the same assignments and remain stable.",
    "check": "May the output centers be sorted arbitrarily?",
    "answer": "No. This task preserves their existing order, since center indices define the assignment identities."
  },
  "ml-245": {
    "heading": "Spread initial centers with k-means++ sampling",
    "explain": "K-means++ favors observations far from already chosen centers by sampling proportional to squared nearest-center distance. This task fixes the first index at zero and specifies a deterministic fallback if all remaining distances vanish.",
    "worked": "Rows [0],[0],[10] begin with index 0. The unchosen squared distances are 0 and 100, so the next selected index must be 2.",
    "check": "What if all remaining observations duplicate a chosen center?",
    "answer": "All weights are zero, so choose the first unchosen index under the task’s fallback rule."
  },
  "ml-246": {
    "heading": "Density-connected groups with DBSCAN",
    "explain": "DBSCAN finds groups of observations connected through sufficiently populated neighborhoods. Unlike k-means, it need not assign every row to a group; isolated points can be labeled noise. The radius defines what counts as nearby.",
    "worked": "At eps=0.2 and min_samples=2, points 0 and 0.1 form one group, 5 and 5.1 another, while 20 is isolated and receives label −1.",
    "check": "Does label −1 mean the observation is certainly erroneous?",
    "answer": "No. It means the observation is noise under this density model and parameter choice."
  },
  "ml-247": {
    "heading": "Identify DBSCAN core observations",
    "explain": "A core point has at least min_samples observations within the stated radius, counting itself. This is a local count test, separate from assigning the entire density-connected clusters. Boundary distances at eps are included.",
    "worked": "For points 0,0.1,9 with eps=0.2 and min_samples=2, neighborhood sizes are 2,2,1. The core mask is [True,True,False].",
    "check": "Why does an isolated point still have neighborhood count one?",
    "answer": "The point itself is included in its neighborhood."
  },
  "ml-248": {
    "heading": "Complete-link hierarchical clustering",
    "explain": "Agglomerative clustering repeatedly merges groups. Complete linkage defines a pair of groups’ distance as their farthest cross-group pair, tending to avoid long loose chains. Cluster label numbers have no inherent meaning.",
    "worked": "Points 0 and 0.1 are close, as are 9 and 9.1. With two final clusters, each close pair stays together while the large gap separates the pairs.",
    "check": "Should equivalent clusterings be judged by whether their numeric labels match?",
    "answer": "No. Swapping labels 0 and 1 leaves the same grouping; compare membership relationships."
  },
  "ml-249": {
    "heading": "Adjusted Rand index",
    "explain": "Adjusted Rand index compares whether pairs are grouped together in two partitions, then corrects for expected chance agreement. Identical partitions score one even when their cluster names differ; worse-than-chance agreements can be negative.",
    "worked": "Truth [0,0,1,1] and clusters [8,8,2,2] have identical pair relationships, so adjusted Rand is 1.",
    "check": "Does a score of 0 mean no pair agreed at all?",
    "answer": "No. It means agreement is around the chance baseline used by the adjustment."
  },
  "ml-250": {
    "heading": "Normalized mutual information between partitions",
    "explain": "Mutual information measures how much knowing one partition’s label reduces uncertainty about the other. Normalizing by the arithmetic mean of their entropies makes directly comparable partitions score one despite different label names.",
    "worked": "Partitions [0,0,1,1] and [4,4,9,9] determine each other exactly, so normalized mutual information is 1.",
    "check": "Is this measure the same as chance-adjusted mutual information?",
    "answer": "No. Entropy normalization controls scale but does not itself subtract expected chance agreement."
  },
  "ml-251": {
    "heading": "Silhouettes for every observation",
    "explain": "A silhouette compares average distance to other members of the same cluster with average distance to the nearest other cluster. It summarizes cohesion and separation, using zero for a singleton under the library convention.",
    "worked": "For points 0,1 in one cluster and 9,10 in another, point 0 has within distance 1 and other-cluster mean 9.5, so silhouette=1−1/9.5≈0.8947.",
    "check": "What does a silhouette near one suggest?",
    "answer": "The point is much closer to its own cluster than to the nearest alternative cluster under the chosen distance."
  },
  "ml-252": {
    "heading": "Modified z-scores with a robust scale",
    "explain": "Modified z-scores center on the median and divide by median absolute deviation, with a scaling constant. This limits the influence of a few extreme observations on the reference center and spread. Zero MAD needs special handling.",
    "worked": "For [1,2,3], median=2 and MAD=1, so scores are [−0.67448975,0,0.67448975].",
    "check": "When MAD=0, what happens to a value different from the median?",
    "answer": "This task returns signed infinity, while values equal to the median receive zero."
  },
  "ml-253": {
    "heading": "Squared Mahalanobis distance",
    "explain": "Mahalanobis distance measures separation relative to a covariance structure. High-variance directions count less, and correlations change which combinations are unusual. A pseudoinverse provides the specified treatment for singular covariance.",
    "worked": "For point [2,3], mean [0,0], covariance diagonal [4,9], squared distance is 2²/4+3²/9=2.",
    "check": "Is this task asking for the square root of that result?",
    "answer": "No. It returns squared Mahalanobis distance, so the answer remains 2 rather than √2."
  },
  "ml-254": {
    "heading": "Local outlier factor scores",
    "explain": "LOF compares an observation’s local density with the densities around its neighbors. A point can be unusual relative to its neighborhood even when a single global distance rule would miss it. This task reverses the library’s negative score sign.",
    "worked": "Points 0,0.1,0.2,0.3 form a dense neighborhood, while 20 lies far away. Its much lower local density gives a larger returned unusualness score.",
    "check": "Does a larger returned score mean more or less unusual here?",
    "answer": "More unusual, because the task returns minus negative_outlier_factor_."
  },
  "ml-255": {
    "heading": "Isolation scores with a clear sign convention",
    "explain": "Isolation forests score how readily random partitions isolate a row. Rare or separated observations often require shorter partition paths. Library score direction matters, so this task negates score_samples to make larger mean more unusual.",
    "worked": "Among 0,0.1,0.2,0.3,20, a split in the large gap can isolate 20 immediately, while separating the dense values generally needs more cuts.",
    "check": "Is this returned score the same as a binary anomaly label?",
    "answer": "No. It is a continuous ranking signal; a separate threshold would produce a label."
  },
  "ml-256": {
    "heading": "Learn a normality boundary for new data",
    "explain": "Novelty detection learns a reference region from training observations assumed to be normal. A one-class SVM compares future rows with that boundary; it is not trained from labeled normal-versus-anomalous examples.",
    "worked": "Training values near zero define a compact reference region. Query 0 should score more normally than query 10 under the specified RBF model.",
    "check": "What assumption about the training sample matters here?",
    "answer": "It should reasonably represent normal data. A badly contaminated or unrepresentative reference changes the meaning of the boundary."
  },
  "ml-257": {
    "heading": "A finite-simulation p-value",
    "explain": "Could an observed difference be explained by random variation alone? The null hypothesis is the reference claim being tested, such as “there is no real group difference.” Simulate results under that claim, then count simulated statistics at least as large as the observed one. The plus-one correction avoids a misleading zero from a finite simulation.",
    "worked": "The observed difference score is 3. Simulations under the no-difference reference give [0,1,2,3]; only one is at least 3. Add one to that count and one to the four simulations: (1+1)/(4+1)=0.4.",
    "check": "With 99 simulations and none as extreme, what is the corrected value?",
    "answer": "1/100=0.01, not zero."
  },
  "ml-258": {
    "heading": "An exact two-group permutation test",
    "explain": "Would the group difference still look unusual if group names carried no information? Pool the observations and try every reassignment that keeps the original group sizes. This is justified only when the study design and no-difference assumption make those assignments interchangeable. Compare the absolute mean difference for each assignment.",
    "worked": "Groups [0,0] and [1,1] have means 0 and 1, so the observed absolute gap is 1. There are six ways to choose two of the four indexed observations for the first group. Two arrangements keep a gap of 1; the other four give 0. The exact two-sided p-value is 2/6=1/3.",
    "check": "Why keep group sizes fixed during permutation?",
    "answer": "They are part of the study design and define the null assignment distribution being tested."
  },
  "ml-259": {
    "heading": "Bootstrap paired differences",
    "explain": "Paired observations belong together, such as before-and-after measurements from the same person. Compute each pair’s difference and resample paired indices, preserving the relationship that separate resampling would destroy.",
    "worked": "Left [3,5] and right [1,3] give paired differences [2,2]. Every bootstrap sample of these differences has mean 2.",
    "check": "Should left and right indices be sampled independently?",
    "answer": "No. That would break the original pairs and answer a different uncertainty question."
  },
  "ml-260": {
    "heading": "A Student-t interval for the mean",
    "explain": "How uncertain is an average estimated from only a few measurements? Start with the sample mean and add a margin on each side: standard error times a Student-t multiplier. Standard error is sample standard deviation divided by the square root of sample size. The multiplier accounts for estimating spread from limited data; its degrees of freedom are n−1.",
    "worked": "For [1,2,3], mean=2,sample standard deviation=1,standard error=1/√3. A 95% t critical value near 4.303 gives interval about [−0.484,4.484].",
    "check": "Why is this interval wide with only three observations?",
    "answer": "Only three observations support both the average and its spread estimate. With n−1=2 degrees of freedom, the 95% Student-t multiplier is about 4.303, making the margin wide. The usual exact interval assumes independent observations from a normal population."
  },
  "ml-261": {
    "heading": "Welch’s unequal-variance comparison",
    "explain": "Are two sample averages far apart compared with their sampling noise? Welch’s statistic divides their mean difference by a combined standard error. Each group supplies its own sample variance, so equal population spreads are not assumed. The Satterthwaite degrees of freedom summarize the uncertainty used to interpret this statistic.",
    "worked": "Samples [1,2,3] and [3,4,5] average 2 and 4. Each has sample variance 1 and three observations. The standard error of their difference is √(1/3+1/3)≈0.8165. Dividing −2 by 0.8165 gives t≈−2.449; the approximate degrees of freedom are 4.",
    "check": "Does Welch’s method require the two population variances to be equal?",
    "answer": "No. It was designed to avoid that equal-variance assumption."
  },
  "ml-262": {
    "heading": "Expected counts and Pearson chi-square",
    "explain": "Would a table’s row and column categories appear unrelated if their observed totals stayed the same? Under independence, knowing a row does not change the column proportions. Expected count in a cell is row total × column total / grand total. Pearson’s statistic adds each squared observed-minus-expected difference divided by its expected count.",
    "worked": "Table [[10,20],[20,10]] has row and column totals 30 and grand total 60. Every expected count is 15; statistic=4×25/15=20/3.",
    "check": "Should the expected matrix preserve the observed margins?",
    "answer": "Yes. Its row and column totals match the original table’s margins."
  },
  "ml-263": {
    "heading": "Fisher’s exact test for a small table",
    "explain": "With a small two-by-two table, is the apparent association stronger than chance could explain? Fisher’s test assumes the row totals and column totals stay fixed and asks which tables are possible when the categories are unrelated. It adds exact probabilities of tables considered at least as extreme as the observed one.",
    "worked": "For [[0,2],[2,0]], every row and column total is 2. The possible upper-left counts are 0,1,2, giving table probabilities 1/6,4/6,1/6 under independence. The observed table is extreme; including the equally extreme reverse table gives a two-sided p-value of 1/6+1/6=1/3.",
    "check": "Is this p-value the probability that the null hypothesis is true?",
    "answer": "No. It measures the extremeness of tables under the specified null model, not a posterior probability of that model."
  },
  "ml-264": {
    "heading": "The exact Mann–Whitney U test",
    "explain": "Do observations from one group tend to rank above those from another? Mann–Whitney compares all cross-group pairs. Its U statistic counts ordering wins, and the exact p-value compares that count with the no-group-difference reference. This task has no tied values. Calling it only a test of medians would require extra assumptions.",
    "worked": "Compare left [1,2] with right [3,4]. The four pairs are (1,3),(1,4),(2,3),(2,4); the left value wins none, so U=0. Among the six ways to assign two of the four ordered values to the left group, two arrangements are maximally separated, giving two-sided p=1/3.",
    "check": "Why does the task specify inputs without ties?",
    "answer": "The exact reference distribution used here assumes untied rankings; ties require different handling."
  },
  "ml-265": {
    "heading": "The Kolmogorov–Smirnov drift statistic",
    "explain": "Has the shape of the data changed, even if its mean has not? At each threshold, an empirical cumulative distribution is the fraction of observations at or below that threshold. The two-sample KS statistic finds the largest gap between those fractions for the reference and current samples. It is a distance-like statistic, not a p-value.",
    "worked": "Identical samples [0,1,2] and [0,1,2] have matching CDFs everywhere, so KS=0. Disjoint samples [0,0] and [1,1] reach a gap of 1.",
    "check": "Does a positive KS value explain why data changed?",
    "answer": "No. It quantifies distributional separation; causes and practical impact require further investigation."
  },
  "ml-266": {
    "heading": "Benjamini–Hochberg adjusted p-values",
    "explain": "Testing many claims makes some small p-values likely by chance. Benjamini–Hochberg adjusts them to help control false discovery rate: the expected fraction of rejected claims that are actually false alarms. Sort p-values, multiply by number of tests / rank, then work backward keeping the smallest adjustment seen. Its guarantee requires the appropriate test-dependence conditions.",
    "worked": "For sorted p-values [0.01,0.03,0.04], there are three tests. Multiply by 3/1,3/2,3/3 to get [0.03,0.045,0.04]. Working backward changes 0.045 to 0.04, producing [0.03,0.04,0.04]. Finally put values back beside their original claims.",
    "check": "Why apply reverse cumulative minima?",
    "answer": "They keep adjusted p-values monotone with the sorted raw p-values, so a larger raw value cannot receive a smaller adjusted value."
  },
  "ml-267": {
    "heading": "Holm’s familywise-error correction",
    "explain": "What if even one false alarm among several rejected claims is a serious concern? Holm’s adjustment controls familywise error, the chance of at least one false rejection. Sort p-values, multiply by the number of tests still under consideration, and work forward keeping the largest adjustment seen. Clip results at one.",
    "worked": "Sorted values [0.01,0.03,0.04] are multiplied by 3,2,1, giving [0.03,0.06,0.04]. The last value cannot drop below the earlier adjustment, so the final sorted result is [0.03,0.06,0.06]. Restore the original claim order afterward.",
    "check": "How does its target differ from false discovery rate?",
    "answer": "Familywise error concerns any false rejection; false discovery rate concerns the expected fraction of rejected hypotheses that are false discoveries."
  },
  "ml-268": {
    "heading": "A Wilson interval for a success probability",
    "explain": "If four trials show no successes, should we conclude the true success probability is zero? A Wilson interval allows for sampling uncertainty near such boundaries. It uses k successes, n trials, and a supplied normal-distribution multiplier z to adjust the interval’s center and width, rather than relying on a fragile symmetric error bar.",
    "worked": "With k=0,n=4,z=2, the Wilson interval is [0,0.5]. Observing no successes does not establish that the underlying success probability is exactly zero.",
    "check": "Why is a zero-width interval at k=0 usually misleading?",
    "answer": "A finite sample can contain no successes even when the population success probability is positive."
  },
  "ml-269": {
    "heading": "A beta posterior credible interval",
    "explain": "How should evidence change uncertainty about an unknown success probability? A prior describes the probability values considered plausible before these observations; the posterior updates that distribution after seeing them. A Beta(a,b) prior becomes Beta(a+k,b+n−k) after k successes in n trials. A credible interval keeps a chosen share of posterior probability.",
    "worked": "Beta(1,1) is uniform: before data, every probability from 0 to 1 has equal density. With no new trials it stays uniform. A central 80% interval is [0.1,0.9], because that interval has length 0.8 and leaves probability 0.1 on each side.",
    "check": "After three successes and one failure, what are the updated parameters from Beta(1,1)?",
    "answer": "Beta(4,2): add successes to the first parameter and failures to the second."
  },
  "ml-270": {
    "heading": "Beta–binomial predictive probabilities",
    "explain": "What future counts are plausible when the success probability itself is uncertain? A beta–binomial prediction averages binomial predictions across the probability values described by a Beta distribution. This keeps parameter uncertainty instead of pretending one estimated probability is known exactly. Log-gamma calculations are a numerically stable way to compute the required factorial-like terms.",
    "worked": "With a uniform Beta(1,1) posterior and two future trials, probabilities of 0,1,2 successes are each 1/3. A fixed p=0.5 binomial would instead give [1/4,1/2,1/4].",
    "check": "Why do these distributions differ?",
    "answer": "The beta–binomial retains uncertainty about p, producing more predictive variation than the fixed-p calculation in this example."
  },
  "ml-271": {
    "heading": "A finite-sample conformal cutoff",
    "explain": "How wide should a prediction set be to cover a chosen fraction of future outcomes? Use errors on a separate calibration sample to choose a cutoff. Here n is its size, alpha is the allowed miss fraction, and ceil means round upward. The required sorted position is ceil((n+1)(1−alpha)). Usual coverage claims assume calibration and future observations can be exchanged without changing their joint distribution.",
    "worked": "Residuals [4,1,3,2] sort to [1,2,3,4]. With alpha=0.4, rank=ceil(5×0.6)=3, so the cutoff is 3.",
    "check": "What if the required rank is larger than the calibration sample size?",
    "answer": "Return infinity, as specified, rather than pretending an unavailable order statistic exists."
  },
  "ml-272": {
    "heading": "Evaluate interval coverage and width",
    "explain": "A useful prediction interval needs both reliability and precision. Coverage counts targets inside the intervals, including boundaries; width measures how broad the answers are. Very wide intervals can cover well while saying little.",
    "worked": "Predictions [2,5] with radii [1,2] give intervals [1,3] and [3,7]. Truth [3,8] gives coverage 1/2 and mean width (2+4)/2=3.",
    "check": "Does the target 3 count as covered by [1,3]?",
    "answer": "Yes. This task includes boundary hits."
  },
  "ml-273": {
    "heading": "Conformal classification sets",
    "explain": "A classification set can include several plausible labels instead of forcing one winner. Here each candidate class has nonconformity score 1−probability and is retained when that score is at most the supplied cutoff.",
    "worked": "With cutoff 0.6, probabilities [0.8,0.2] retain only class 0. Probabilities [0.4,0.6] retain both classes because their scores are 0.6 and 0.4.",
    "check": "Can the returned class list be empty?",
    "answer": "Yes. If every class score exceeds the cutoff, no label satisfies the stated rule."
  },
  "ml-274": {
    "heading": "Temperature scaling of logits",
    "explain": "A classifier often produces logits: raw class scores before they are converted into probabilities. Temperature scaling divides every score by the same positive number, then applies softmax. A larger temperature makes probabilities less concentrated; a smaller one sharpens them. The highest-scoring class stays highest.",
    "worked": "Logits [2,0] give probabilities about [0.881,0.119]. Temperature 2 uses logits [1,0], giving [0.731,0.269].",
    "check": "Does temperature 2 make the second class win here?",
    "answer": "No. Class 0 still has the larger score; only its confidence decreases."
  },
  "ml-275": {
    "heading": "Isotonic probability calibration",
    "explain": "Isotonic regression fits a nondecreasing mapping from validation scores to observed outcomes. It can adapt its shape without requiring a sigmoid. Clipping defines predictions outside the fitted score range.",
    "worked": "Scores [0.1,0.2,0.8,0.9] with labels [0,0,1,1] fit low scores near probability 0 and high scores near 1. Queries below 0.1 and above 0.9 are clipped to the endpoint predictions.",
    "check": "Why fit calibration on held-out scores?",
    "answer": "In-sample model scores can be overconfident, causing the calibration map to learn an unrealistically favorable relationship."
  },
  "ml-276": {
    "heading": "Sigmoid calibration of model scores",
    "explain": "Platt-style calibration fits logistic regression using a model’s one-dimensional validation scores as its input. This learns a smooth probability mapping. The calibration labels must be independent of the base model’s fitting predictions.",
    "worked": "A symmetric validation set with scores [−2,−1,1,2] and labels [0,0,1,1] teaches the sigmoid that larger scores indicate the positive class. Queries at −2 and 2 receive low and high positive probabilities.",
    "check": "Is the calibrator fitting the original feature matrix again?",
    "answer": "No. Its feature is the supplied model score, so it learns how to interpret that score as a probability."
  },
  "ml-277": {
    "heading": "Reliability, resolution, and uncertainty",
    "explain": "Does a probability forecast both match observed frequencies and distinguish easy cases from hard ones? Reliability measures the first question; resolution measures differences in outcome rates between forecast groups. Uncertainty is the overall positive-rate variation. For the constant-probability bins used here, Brier loss equals reliability minus resolution plus uncertainty.",
    "worked": "Take two equal-sized groups: one always predicts 0 and has no positives; the other predicts 1 and has all positives. Reliability is 0 because both forecasts match. Overall positive rate is 0.5, so uncertainty is 0.5×0.5=0.25. Group rates differ from 0.5 by 0.5, giving resolution 0.25. Brier loss is 0−0.25+0.25=0.",
    "check": "Can a constant prevalence forecast be calibrated but uninformative?",
    "answer": "Yes. It can have good reliability while offering no resolution between observations."
  },
  "ml-278": {
    "heading": "Demographic-parity selection gap",
    "explain": "This descriptive metric compares positive decision rates across observed groups. Calculate each rate using all rows in that group, then take the largest minus the smallest. Interpreting the gap requires the decision context and uncertainty.",
    "worked": "Predictions [1,1] for group a give rate 1; [1,0] for group b give 0.5. The gap is 1−0.5=0.5.",
    "check": "Does a zero gap guarantee equal error rates?",
    "answer": "No. Equal overall selection rates can coexist with different true-positive or false-positive rates."
  },
  "ml-279": {
    "heading": "Equal-opportunity true-positive-rate gap",
    "explain": "Equal opportunity compares recall among actual positives in each group. Groups without any positive labels cannot estimate that rate and are excluded by this task. Always keep the eligible denominators visible.",
    "worked": "Four actual positives with group-a predictions [1,1] and group-b predictions [1,0] give TPRs 1 and 0.5, hence gap 0.5.",
    "check": "What is returned with fewer than two eligible groups?",
    "answer": "Zero under the task’s convention, because no cross-group difference can be calculated from the eligible rates."
  },
  "ml-280": {
    "heading": "Equalized-odds gaps on both true classes",
    "explain": "Equalized odds compares group true-positive rates and group false-positive rates separately. This task returns the larger of their gaps, handling groups with unavailable denominators separately for each rate.",
    "worked": "Each group has one actual negative and one positive. Group a predicts [1,1], group b [0,1]. Both TPRs are 1, but FPRs are 1 and 0, so the final gap is 1.",
    "check": "Why is equal true-positive rate alone insufficient here?",
    "answer": "The groups can still have very different false-positive rates, as this example demonstrates."
  },
  "ml-281": {
    "heading": "Signed calibration bias within groups",
    "explain": "Calibration-in-the-large compares a group’s average predicted probability with its observed positive fraction. Positive mean(probability−truth) means overprediction on average; negative means underprediction. Cancellation can hide finer calibration problems.",
    "worked": "For labels [0,1] and probabilities [0.5,0.5], signed errors are [0.5,−0.5], so group bias is zero.",
    "check": "Does zero signed bias prove every probability is well calibrated?",
    "answer": "No. Positive and negative errors can cancel. Inspect reliability across score ranges as well."
  },
  "ml-282": {
    "heading": "Worst supported slice accuracy",
    "explain": "Slice evaluation looks for subpopulations whose performance is hidden by an overall average. A minimum-count rule excludes slices with too little evidence for the requested summary, though uncertainty can remain in eligible slices.",
    "worked": "Two rows in slice (a,x) are both correct, while two in (b,y) are both wrong. With minimum count 2, eligible accuracies are 1 and 0, so the worst is 0.",
    "check": "What if no slice reaches the minimum count?",
    "answer": "Return None rather than claiming a worst accuracy from insufficiently supported groups."
  },
  "ml-283": {
    "heading": "Permutation importance measured with MSE",
    "explain": "Hold the fitted prediction function fixed, shuffle one feature column, and compare its new mean squared error with baseline error. A larger increase indicates greater reliance on that feature on these rows, not a causal effect.",
    "worked": "A predictor returning feature 0 perfectly predicts targets [1,2,3]. Shuffling that feature to [3,1,2] gives squared errors [4,1,1], so importance is 2−0=2.",
    "check": "Should other columns or target order be shuffled too?",
    "answer": "No. Change only the chosen feature so the comparison isolates that perturbation."
  },
  "ml-284": {
    "heading": "Partial dependence over a background sample",
    "explain": "For each grid value, replace the chosen feature in every background row and average model predictions. This describes the model under synthetic feature substitutions, which may be unrealistic when features are strongly related.",
    "worked": "For f(x)=x0+2x1 and background x1 values [1,3], setting x0=1 gives predictions [3,7], mean 5. Setting x0=5 gives [7,11], mean 9.",
    "check": "Does this curve automatically show a causal effect?",
    "answer": "No. It averages model behavior on modified rows and may create combinations that do not occur in reality."
  },
  "ml-285": {
    "heading": "Two-feature Shapley contributions",
    "explain": "Shapley attribution averages a feature’s added prediction across possible orders of including features. With two features there are two orders. State the baseline because contributions explain the change relative to it.",
    "worked": "For f(x)=x0×x1,point [2,3],baseline [0,0], each feature contributes 0 when added first and 6 when added second. Averaging gives contributions (3,3).",
    "check": "What should the two contributions sum to?",
    "answer": "The prediction difference f(point)−f(baseline), which is 6 in this example."
  },
  "ml-286": {
    "heading": "Integrated gradients along a path",
    "explain": "Integrated gradients follows the straight path from a baseline to an input and averages the model’s gradients along it. Multiply by the input displacement; trapezoidal integration half-weights the two endpoints of the sampled path.",
    "worked": "For f(x)=x0²+x1²,point [2,3],baseline [0,0], gradient is 2x. Integrating gives contributions [4,9], summing to prediction change 13.",
    "check": "Why multiply the average gradient by point minus baseline?",
    "answer": "A gradient is change per input unit; multiplying by the displacement converts it into a contribution to prediction change."
  },
  "ml-287": {
    "heading": "Project onto a linear decision boundary",
    "explain": "The shortest Euclidean move to a linear boundary is perpendicular to it, along its weight vector. Subtract score divided by squared weight norm times the weights. Real actionable changes may require additional constraints.",
    "worked": "Point [3,4] with weights [1,0] and intercept −1 lies at score 2. Subtract [2,0] to reach [1,4], where the score is zero.",
    "check": "What if every weight is zero?",
    "answer": "Return None. There is no nonzero normal direction for this projection rule."
  },
  "ml-288": {
    "heading": "A pipeline for mixed feature types",
    "explain": "Different columns need different preprocessing. Numeric values are imputed and scaled; categories are one-hot encoded with an unknown-value policy. Combine these fitted transformations with the classifier so they share one training boundary.",
    "worked": "A numeric column [0,missing,10] can use training median 5, then scale it. A category unseen at prediction time receives the encoder’s all-zero known-category indicators rather than changing the feature schema.",
    "check": "Should numeric scaling statistics be refitted for each query batch?",
    "answer": "No. Predictions must reuse the training pipeline’s fitted imputer, scaler, encoder, and classifier."
  },
  "ml-289": {
    "heading": "Out-of-fold target encoding",
    "explain": "A row’s target must not help create its own feature. For each fold, learn category sums, counts, and the global smoothing mean from all other folds, then encode the held-out fold with those estimates.",
    "worked": "Categories [a,a,b,b],targets [0,0,1,1],folds [0,0,1,1]: fold-0 a rows see only b targets of 1 and use fallback 1. Fold-1 b rows see only a targets 0 and use fallback 0.",
    "check": "May the held-out fold influence the global mean used for smoothing?",
    "answer": "No. Both category statistics and the global prior must come from the complementary folds only."
  },
  "ml-290": {
    "heading": "Nested cross-validation predictions",
    "explain": "Nested validation separates hyperparameter selection from evaluation. Inner folds choose ridge alpha using only an outer training split; the chosen model then predicts that outer fold’s unseen rows. Restore predictions to original row positions.",
    "worked": "With 12 rows and three outer folds, each outer test block has four rows. Its remaining eight rows supply the inner two-fold search and refit before predicting those four.",
    "check": "Why not choose alpha once using all 12 rows?",
    "answer": "That would let each outer test fold influence model selection, weakening the independence of its evaluation."
  },
  "ml-291": {
    "heading": "Refit an AR(1) model at each forecast origin",
    "explain": "An AR(1) regression predicts the next value from the previous value plus an intercept. At each origin, fit only transitions whose endpoints are already observed, then forecast the next unknown value.",
    "worked": "History [1,2,3] teaches the exact transition next=previous+1. At origin 3, the forecast is 4. After observing 4, refitting on [1,2,3,4] forecasts 5.",
    "check": "May the value being forecast enter that origin’s training targets?",
    "answer": "No. It is still future information at that origin."
  },
  "ml-292": {
    "heading": "The seasonal-naive baseline",
    "explain": "A seasonal-naive forecast repeats the latest complete seasonal cycle. It is simple, but provides a useful benchmark: a complex model should improve on the pattern already captured by the recent season.",
    "worked": "History [1,9,2,8],period 2 has last season [2,8]. A five-step forecast repeats it as [2,8,2,8,2].",
    "check": "Does a horizon longer than one period require new observed data?",
    "answer": "No. This baseline cycles through the retained final season for as many steps as requested."
  },
  "ml-293": {
    "heading": "An upward cumulative-sum detector",
    "explain": "CUSUM accumulates persistent upward deviations instead of looking only for individual extremes. Subtract the reference mean and allowance, keep the score nonnegative, and trigger only when it strictly exceeds the threshold.",
    "worked": "Values [0,2,2,2,0],mean 0,allowance 0.5 give scores 0,1.5,3,4.5. Threshold 3 triggers at index 3, then resets.",
    "check": "Why is there no alarm when the score first equals 3?",
    "answer": "The task uses score>threshold, so equality does not trigger an alarm."
  },
  "ml-294": {
    "heading": "Autocorrelation with the stated normalization",
    "explain": "Autocorrelation compares a series with a lagged version of itself after centering. This task divides the lagged cross-product by the full-series squared-deviation sum, not by a shortened-window variance.",
    "worked": "For [1,−1,1,−1],mean 0 and lag 1, the numerator is −1−1−1=−3 and denominator is 4, giving −0.75.",
    "check": "What does this negative value suggest?",
    "answer": "Adjacent values tend to move in opposite directions relative to the mean, as the alternating signs show."
  },
  "ml-295": {
    "heading": "Reconstruct seasonal differences recursively",
    "explain": "A seasonal-difference forecast predicts how much a future level changes from the level one season earlier. Recover each level by adding that difference to its seasonal predecessor, including already reconstructed future values when necessary.",
    "worked": "History [1,2,3,4],period 2,differences [1,1,1,1] produce 3+1=4,4+1=5,then 4+1=5,5+1=6: [4,5,5,6].",
    "check": "Why can the third forecast not use only the original history?",
    "answer": "Its seasonal predecessor is the first forecast, so reconstruction must reuse that newly computed level."
  },
  "ml-296": {
    "heading": "Gaussian negative log likelihood for forecasts",
    "explain": "A probabilistic forecast supplies a mean and variance, not just a point. Gaussian negative log likelihood combines a log-variance term with squared error divided by variance, penalizing both poor location and inappropriate confidence.",
    "worked": "For truth 0,mean 0,variance 1, the error term vanishes and loss=0.5ln(2π)≈0.9189. A large miss with tiny variance incurs a large penalty.",
    "check": "Why clip variance below a small positive bound?",
    "answer": "The logarithm and division require positive variance; the floor prevents undefined or unstable arithmetic."
  },
  "ml-297": {
    "heading": "Retrieve with corpus-fitted TF-IDF",
    "explain": "Fit the vocabulary and IDF on the document collection, then transform the query using that fixed representation. With L2-normalized vectors, a dot product gives cosine similarity. Return only positive-similarity documents, with stable ties.",
    "worked": "Documents “red car”,“blue boat”,“red van” queried by “red car” rank the exact match first and the shared-word document next; the unrelated document has zero similarity.",
    "check": "Should an unknown query word create a new vocabulary column?",
    "answer": "No. The query uses the fitted corpus vocabulary, so unknown terms do not alter the document feature schema."
  },
  "ml-298": {
    "heading": "A count-vector Naive Bayes text pipeline",
    "explain": "CountVectorizer learns a training vocabulary and turns text into token-count vectors. Multinomial Naive Bayes combines those counts with class-specific smoothed probabilities. A pipeline keeps the vocabulary and classifier fitted together.",
    "worked": "Training road texts “red car”,“red truck” and water texts “blue sea”,“blue boat” makes red evidence for road and blue evidence for water in this small corpus.",
    "check": "Why must vocabulary fitting stay inside cross-validation folds?",
    "answer": "A vocabulary learned from held-out documents exposes their feature statistics before evaluation, creating representation leakage."
  },
  "ml-299": {
    "heading": "Simultaneous matrix-factorization updates",
    "explain": "A latent-factor rating prediction is the dot product of user and item vectors. The observed rating error adjusts both vectors, with regularization shrinking them. Both updates must use the old vectors to represent one simultaneous step.",
    "worked": "User [1],item [2],rating 4 give prediction 2 and error 2. With rate 0.1 and no penalty, new user=1+0.1×2×2=1.4; new item=2+0.1×2×1=2.2.",
    "check": "Should the item update use the new user value 1.4?",
    "answer": "No. That would change the algorithm; both updates use the old user 1 and old item 2."
  },
  "ml-300": {
    "heading": "Rank unseen items by content direction",
    "explain": "Content recommendation compares item feature directions with a user profile using cosine similarity. Filter already-seen indices, apply the zero-norm convention, and sort by decreasing similarity with smaller indices breaking ties.",
    "worked": "User [1,0],items [[1,0],[0,1],[2,0]],seen [0] leave items 1 and 2. Their similarities are 0 and 1, so the ranking is [2,1].",
    "check": "Why does item [2,0] have similarity 1 rather than 2?",
    "answer": "Cosine normalizes vector lengths, so a larger magnitude along the same direction still has similarity 1."
  }
});
