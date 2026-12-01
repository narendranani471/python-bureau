/* Definitions appear only in lessons that use the term. */
(() => {
  const terms = [
    ['variable','A name that refers to a value. After score = 8, reading score gives you the integer 8.'],
    ['string','A sequence of text characters. "12" has two characters, while the integer 12 is a number you can divide.'],
    ['integer','A whole number, including zero and negative whole numbers.'],
    ['boolean','A value with two possibilities, True and False. A comparison such as 7 > 3 produces True.'],
    ['function','A named block of instructions that can accept inputs and return a result. Calling it runs those instructions.'],
    ['argument','A value supplied in a function call. In round(3.14, 1), the arguments are 3.14 and 1.'],
    ['parameter','In a function definition, a parameter names an input. In a model, a parameter is a quantity such as a slope that training estimates.'],
    ['index','A position or label used to locate a value. A Python list starts at position 0. A pandas index may instead contain labels such as dates.'],
    ['tuple','An ordered Python collection whose slots cannot be reassigned after construction, such as (4, 3).'],
    ['dictionary','A collection of key–value pairs. A student ID can be a key that retrieves that student’s score.'],
    ['iterator','An object that delivers one value each time you ask for the next one, until it runs out.'],
    ['immutable','An immutable object cannot be changed after creation. A string operation that changes text gives you a new string.'],
    ['recursion','A function solves a problem by calling itself on a smaller case. A stopping rule, called the base case, finishes the chain.'],
    ['invariant','A fact that must stay true at a particular point in every step of an algorithm. You can use it to explain why a loop works.'],
    ['graph','A collection of points called vertices or nodes and connections called edges. A road map can be modeled as towns connected by roads.','python'],
    ['hashable','A Python object is hashable when it has a stable hash and compatible equality behavior. Such objects can be dictionary keys or members of a set.'],
    ['predicate','A test that asks whether a condition holds for an input. A filter keeps inputs whose test succeeds.'],
    ['null','SQL’s marker for a missing or unknown value. A recorded quantity of zero has a known value.','analysis'],
    ['join','A table operation that combines rows according to a matching rule, such as the same student ID appearing in an attendance table and a marks table.','analysis'],
    ['aggregate','To combine multiple values into a summary. For example, the sum of three daily counts 2, 3 and 4 is 9.'],
    ['axis','A direction or dimension. In a two-dimensional NumPy array, reducing along axis 0 combines entries down each column. On a chart, an axis shows a scale.','analysis'],
    ['broadcasting','NumPy aligns array dimensions, starting from the right, so compatible shapes can participate in the same calculation. A scalar can be added to every array entry.'],
    ['mask','A set of True and False flags identifying positions that satisfy a rule. For example, scores above 50 might produce [True, False, True].'],
    ['dataframe','A table with labeled columns and an index for its rows. Each column can hold a different kind of data.'],
    ['bin','An interval that groups measurements. A histogram counts how many observations fall in each interval.'],
    ['median','The middle of sorted values. With an even number of values, the usual numerical median averages the middle two.'],
    ['percentile','A cutoff in ordered data. The 90th percentile marks the high end, with roughly 90 percent of observations at or below it.'],
    ['outlier','An observation unusually far from the others under the chosen comparison. It might be a recording error or a real event worth investigating.'],
    ['mean','The arithmetic average. Add the values, then divide by how many there are. For 2, 4 and 6, the mean is 12 ÷ 3 = 4.'],
    ['variance','A measure of how far observations spread around their mean, expressed in squared units. The usual sample estimate divides the squared distances by n − 1.'],
    ['standard deviation','The square root of variance. If measurements are in minutes, their standard deviation is also in minutes.'],
    ['standard error','The standard deviation of an estimate across repeated samples, often estimated from a single sample. It describes uncertainty in a statistic such as a mean.'],
    ['feature','A piece of information supplied to a model. In predicting rent, floor area and number of rooms could each be features.','ml'],
    ['target','The outcome a supervised model is trained to predict. In a marks prediction task, the actual marks are the target.','ml'],
    ['class','A category to predict, such as spam or ordinary mail.','ml'],
    ['threshold','A cutoff used to make a decision. For example, a rule might flag a score only when it is at least 0.8.'],
    ['residual','An observed value minus its prediction. If a model predicts 12 and the observation is 15, the residual is +3.'],
    ['slope','How much a straight line’s output changes when the input increases by one unit.'],
    ['gradient','A collection of slopes, one for each adjustable input. It tells you how a small change in each input affects an output such as a loss.'],
    ['loss','A numerical penalty for a prediction error. A training algorithm adjusts its parameters to reduce the chosen penalty.','ml'],
    ['probability','A number between 0 and 1 giving the chance of an event under a model. A probability of 0.25 corresponds to 25 percent.'],
    ['prevalence','The fraction of the population that actually has the event or condition being studied.'],
    ['posterior','A probability or distribution after updating earlier beliefs with observed evidence.'],
    ['sensitivity','Among actual positive cases, the fraction correctly flagged by the test. It is also called recall in binary classification.'],
    ['false positive','A case flagged as positive even though its true label is negative.'],
    ['precision','Among cases predicted positive, the fraction that really are positive.','ml'],
    ['recall','Among cases that really are positive, the fraction the model found.','ml'],
    ['training set','The examples used to fit a model. Evaluation on held-out data asks how well it handles examples it did not train on.'],
    ['fold','One part of a dataset in cross-validation. Each round holds out one or more parts for evaluation.','ml'],
    ['leakage','Information sneaks into training or model selection that would be unavailable when making a real prediction, making evaluation look better than it should.','ml'],
    ['entropy','A measure of uncertainty in a probability distribution. A class label that is always the same has zero entropy.','ml'],
    ['calibration','Agreement between predicted probabilities and observed frequencies. If a model gives many events a probability near 0.7, roughly 70 percent of those events should actually occur.','ml'],
    ['vector','An ordered list of numbers. A row with height and weight can be viewed as a two-dimensional vector.'],
    ['matrix','A rectangular array of numbers. A table of three students and two marks per student has shape 3 × 2.']
  ];
  const patterns = terms.map(([term, meaning, division]) => ({
    term, meaning, division, pattern: new RegExp('\\b' + term + '(?:s|es)?\\b','i')
  }));
  window.ClassroomTerms = (note, division) => {
    const passage = [note.heading,note.explain,note.worked,note.check,note.answer].join(' ');
    const matches = patterns.filter(t => !t.division || t.division === division)
      .map(t => ({...t, first:passage.search(t.pattern)})).filter(t => t.first >= 0)
      .sort((a,b) => a.first-b.first).slice(0,6);
    return matches.length ? '<details class="classroom-vocabulary"><summary>Vocabulary in this lesson</summary><dl>' +
      matches.map(t => '<dt>'+esc(t.term)+'</dt><dd>'+esc(t.meaning)+'</dd>').join('') + '</dl></details>' : '';
  };
})();
