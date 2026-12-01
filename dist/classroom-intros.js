/* Short prerequisites for a learner starting a track. */
(() => {
  const introductions = {
    python: {
      title:'Reading your first Python program', caseId:'py-001',
      question:'Your school library allows each student to borrow four books. You already have one. How could a program tell you how many more you can take?',
      sections:[
        ['Names and values','Start by giving each quantity a name. Python reads the right side of an assignment first, then connects the name on the left to that value. The quotation marks around a name such as "Mira" would make it text. The number 4 needs no quotation marks.','limit = 4\nborrowed = 1'],
        ['Calculations and output','A line can use values from earlier lines. Here Python replaces the two names with 4 and 1, subtracts, and assigns 3 to remaining. print displays that value. The # begins a comment for the reader.','remaining = limit - borrowed\nprint(remaining)  # displays 3'],
        ['A decision and its indentation','Suppose the student borrows three more books. The new value of borrowed is 4. The equality test now gives True, so Python runs the indented print line. Indentation tells Python which instructions belong to the if.','borrowed = borrowed + 3\nif borrowed == limit:\n    print("Limit reached")'],
        ['Reading a number entered as text','In a terminal program, input() returns text, even when the student types digits. Convert a numeric entry before subtracting it. Try the conversion on the text "1" first. The practice workspace supplies example arguments to your function, so it does not need a keyboard prompt.','entry = "1"\nborrowed = int(entry)\nprint(4 - borrowed)  # displays 3'],
        ['Learning from an error message','If you try 4 - "1", Python raises TypeError because the operands have incompatible types for subtraction. Read the last line of the traceback to identify the kind of error, then find the line in your code that caused it. Inspecting the type helps you choose the right conversion.','entry = "1"\nprint(type(entry).__name__)  # displays str'],
        ['Returning a result','In practice problems, the tests call your function with different inputs. return hands the result back to the caller. If you only print 3, a person sees the number on screen, but the test receives no numerical answer.','def spaces_left(limit, borrowed):\n    return limit - borrowed\n\nspaces = spaces_left(4, 1)']
      ],
      check:'If the limit changes from 4 to 6 and the student holds 2 books, what will spaces_left(6, 2) return?',
      answer:'It returns 4. The same subtraction works with the new arguments, so the function does not have to remember an answer from the earlier example.'
    },
    analysis: {
      title:'Reading a dataset before choosing a tool', caseId:'da-001',
      question:'Your class records how long three students waited for the morning bus. How could you describe a typical wait without losing track of what each number means?',
      sections:[
        ['Rows, columns and units','Each row describes one observation. Each column answers one question about it. Put the unit in the column name so that 6 means six minutes. Before doing arithmetic, check whether a row stands for a student, a stop, or a whole day.','student   route   wait_minutes\nAri       East    4\nMaya      West    8\nNoor      East    6'],
        ['Select the rows that answer the question','If you are studying the East route, keep Ari and Noor. Their waits are 4 and 6 minutes, so their mean is (4 + 6) ÷ 2 = 5 minutes. Including Maya would answer a different question. SQL expresses the choice of rows with WHERE.','SELECT wait_minutes\nFROM bus_log\nWHERE route = \'East\';'],
        ['Tables in pandas and arrays in NumPy','A pandas DataFrame keeps column names and row labels while you select or group observations. In this example, the condition picks the two East rows. NumPy works with numerical arrays when you want to apply a calculation to many measurements together.','east_waits = log.loc[log["route"] == "East", "wait_minutes"]\nmean_wait = east_waits.mean()  # 5 minutes'],
        ['Choose a display that fits the claim','A dot for each wait would show that the East values differ by two minutes. A single bar of height 5 would hide that spread. Matplotlib draws the marks and axes. Seaborn offers plotting functions that work directly with named columns. Always label the measured quantity and its unit.','']
      ],
      check:'A fourth student on the East route records a blank wait time. Should the East mean automatically become (4 + 6 + 0) ÷ 3?',
      answer:'No. A blank means the wait was not recorded. Zero would mean the bus arrived immediately. Report the average of the two known waits and say that one observation is missing.'
    },
    ml: {
      title:'From a question to a testable prediction', caseId:'ml-001',
      question:'A school canteen wants to predict tomorrow’s lunch count. Which numbers can it use before tomorrow’s lunches have been served?',
      sections:[
        ['Observations, features and the target','One row could represent one school day. The number of students expected and whether a sports event is scheduled are possible features: information available when making a prediction. The number of meals actually served that day is the target the model will eventually be judged against.','day       expected_students   meals_served\nMonday    100                 82\nTuesday   120                 98\nWednesday 110                 88'],
        ['Build a simple baseline','Before fitting a model, try a rule you can explain. Using only Monday and Tuesday, their average meal count is (82 + 98) ÷ 2 = 90. Predicting 90 meals every day gives a starting point for comparison.','training_counts = [82, 98]\nbaseline = sum(training_counts) / len(training_counts)'],
        ['Measure an error on a new day','Keep Wednesday separate while choosing the rule. A prediction of 90 and an actual count of 88 differ by 2 meals. If you included Wednesday’s answer while choosing the rule, the score would give a misleading picture of how useful the rule is on a new day.','prediction = 90\nactual = 88\nabsolute_error = abs(actual - prediction)  # 2 meals'],
        ['Connect the model type to the question','Predicting a meal count is regression because the answer is a quantity. Predicting whether the canteen will run out gives a yes-or-no label and is classification. Both require a clear outcome and a fair way to check predictions.','']
      ],
      check:'Someone suggests using tomorrow’s final till receipt as a feature. Why would it make a promising-looking model fail in practice?',
      answer:'The receipt exists only after the meals have been sold. It reveals information about the outcome that the canteen will not have when it orders ingredients. This is data leakage.'
    }
  };
  window.ClassroomIntros = introductions;
})();
