/* Original, deterministic investigations for the Python Bureau learning lab. */
(function () {
  const cases = [];
  const add = (item) => cases.push({
    minutes: item.level === 'beginner' ? 10 : item.level === 'intermediate' ? 15 : 20,
    xp: item.level === 'beginner' ? 100 : item.level === 'intermediate' ? 150 : 200,
    tags: [item.topic], packages: [], ...item
  });

  add({id:'da-001',division:'analysis',level:'beginner',topic:'SQL',title:'The first lead',
    description:'Retrieve the names hidden in the witness register.',
    brief:'The SQLite connection conn contains witnesses(id, name, district). Set query to a SQL string that selects only name from witnesses, ordered by id ascending. The checker executes your query.',
    setup:`import sqlite3
conn = sqlite3.connect(':memory:')
conn.execute('CREATE TABLE witnesses (id INTEGER, name TEXT, district TEXT)')
conn.executemany('INSERT INTO witnesses VALUES (?, ?, ?)', [(3,'Maya','West'),(1,'Ari','East'),(2,'Noor','East')])`,
    starter:`query = """
-- Select witness names in ID order.
"""`,
    solution:`query = 'SELECT name FROM witnesses ORDER BY id'`,
    tests:`rows = conn.execute(query).fetchall()
assert rows == [('Ari',), ('Noor',), ('Maya',)], 'Return exactly one name column in ID order.'
assert len(conn.execute(query).description) == 1`,
    hint:'SELECT chooses columns; ORDER BY controls row order.',
    explanation:'A narrow SELECT returns only the needed column. Ordering by the primary identifier makes the result deterministic.',
    example:'witness IDs 3, 1, 2 → Ari, Noor, Maya'});

  add({id:'da-002',division:'analysis',level:'beginner',topic:'SQL',title:'After midnight',
    description:'Filter the logbook to find late, unresolved incidents.',
    brief:'The incidents table has id, hour (0–23), and resolved (0 or 1). Set query to select id for unresolved incidents at hour 22 or later, or before hour 5. Order by id.',
    setup:`import sqlite3
conn = sqlite3.connect(':memory:')
conn.execute('CREATE TABLE incidents (id INTEGER, hour INTEGER, resolved INTEGER)')
conn.executemany('INSERT INTO incidents VALUES (?, ?, ?)', [(1,23,0),(2,2,1),(3,4,0),(4,12,0),(5,22,0),(6,5,0)])`,
    starter:`query = """
-- Find unresolved night incidents.
"""`,
    solution:`query = 'SELECT id FROM incidents WHERE resolved = 0 AND (hour >= 22 OR hour < 5) ORDER BY id'`,
    tests:`assert conn.execute(query).fetchall() == [(1,), (3,), (5,)], 'Check your parentheses and time boundaries.'
assert len(conn.execute(query).description) == 1`,
    hint:'Put the two night-hour alternatives in parentheses before combining with resolved = 0.',
    explanation:'SQL evaluates AND before OR. Parentheses ensure both time ranges are restricted to unresolved cases.',
    example:'23:00 unresolved, 04:00 unresolved, 22:00 unresolved → IDs 1, 3, 5'});

  add({id:'da-003',division:'analysis',level:'intermediate',topic:'SQL',title:'District hotspots',
    description:'Aggregate reports to uncover the busiest districts.',
    brief:'From reports(id, district), set query to return district and report_count for districts with at least three reports. Sort by report_count descending, then district ascending.',
    setup:`import sqlite3
conn = sqlite3.connect(':memory:')
conn.execute('CREATE TABLE reports (id INTEGER, district TEXT)')
conn.executemany('INSERT INTO reports VALUES (?, ?)', list(enumerate(['East','West','East','North','West','East','West','West'], 1)))`,
    starter:`query = """
-- Group reports and filter groups.
"""`,
    solution:`query = '''SELECT district, COUNT(*) AS report_count
FROM reports GROUP BY district HAVING COUNT(*) >= 3
ORDER BY report_count DESC, district ASC'''`,
    tests:`cursor = conn.execute(query)
assert cursor.fetchall() == [('West',4),('East',3)]
assert [col[0] for col in cursor.description] == ['district','report_count'], 'Use the requested count alias.'`,
    hint:'HAVING filters aggregated groups; WHERE filters individual rows.',
    explanation:'COUNT and GROUP BY produce one row per district. HAVING applies the threshold after the groups have been counted.',
    example:'West: 4, East: 3, North: 1 → West 4; East 3'});

  add({id:'da-004',division:'analysis',level:'intermediate',topic:'SQL',title:'Unassigned evidence',
    description:'Join two registers without losing unmatched records.',
    brief:'Set query to return evidence.id and officers.name for every piece of evidence, including evidence with no officer. Join evidence.officer_id to officers.id and order by evidence.id.',
    setup:`import sqlite3
conn = sqlite3.connect(':memory:')
conn.executescript('CREATE TABLE evidence (id INTEGER, officer_id INTEGER); CREATE TABLE officers (id INTEGER, name TEXT);')
conn.executemany('INSERT INTO evidence VALUES (?,?)', [(1,10),(2,None),(3,11)])
conn.executemany('INSERT INTO officers VALUES (?,?)', [(10,'Ari'),(11,'Noor')])`,
    starter:`query = """
-- Keep every evidence record.
"""`,
    solution:`query = '''SELECT e.id, o.name FROM evidence AS e
LEFT JOIN officers AS o ON e.officer_id = o.id ORDER BY e.id'''`,
    tests:`assert conn.execute(query).fetchall() == [(1,'Ari'),(2,None),(3,'Noor')], 'Preserve the unmatched evidence row.'
assert len(conn.execute(query).description) == 2`,
    hint:'A LEFT JOIN preserves every row from its left-hand table.',
    explanation:'The unmatched record remains in the result with a NULL officer name, revealing work that still needs assignment.',
    example:'Evidence 2 has no officer → (2, NULL) remains in the result'});

  add({id:'da-005',division:'analysis',level:'advanced',topic:'SQL',title:'A running trail',
    description:'Use a window function to follow evidence over time.',
    brief:'From recoveries(id, district, amount), set query to return id, district, amount, and running_total. Compute a cumulative sum of amount within each district ordered by id. Return rows ordered by id.',
    setup:`import sqlite3
conn = sqlite3.connect(':memory:')
conn.execute('CREATE TABLE recoveries (id INTEGER, district TEXT, amount INTEGER)')
conn.executemany('INSERT INTO recoveries VALUES (?,?,?)', [(1,'East',10),(2,'West',7),(3,'East',5),(4,'West',8),(5,'East',2)])`,
    starter:`query = """
-- Add a district-level running total.
"""`,
    solution:`query = '''SELECT id, district, amount,
SUM(amount) OVER (PARTITION BY district ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total
FROM recoveries ORDER BY id'''`,
    tests:`rows = conn.execute(query).fetchall()
assert rows == [(1,'East',10,10),(2,'West',7,7),(3,'East',5,15),(4,'West',8,15),(5,'East',2,17)]
assert conn.execute(query).description[3][0] == 'running_total'`,
    hint:'SUM(amount) OVER (...) calculates an aggregate without collapsing the original rows.',
    explanation:'PARTITION BY restarts the sum for each district. The explicit ROWS frame makes the cumulative behavior clear.',
    example:'East amounts 10, 5, 2 → running totals 10, 15, 17'});

  add({id:'da-006',division:'analysis',level:'beginner',topic:'Pandas',title:'Open the evidence file',
    description:'Load a CSV and inspect the fields that matter.',packages:['pandas'],
    brief:'Implement load_reports(csv_text). Read a CSV string using pandas and return a DataFrame containing only id and district, in that order. Preserve the input row order. Use io.StringIO to read the string.',
    setup:`import pandas as pd
from io import StringIO`,
    starter:`def load_reports(csv_text):
    # Read the CSV and select the two requested columns.
    pass`,
    solution:`def load_reports(csv_text):
    frame = pd.read_csv(StringIO(csv_text))
    return frame[['id', 'district']]`,
    tests:`result = load_reports('id,district,priority\\n2,West,high\\n1,East,low\\n')
assert list(result.columns) == ['id','district']
assert result.to_dict('records') == [{'id':2,'district':'West'},{'id':1,'district':'East'}]
assert load_reports('id,district,priority\\n').empty`,
    hint:'Wrap the text with StringIO, then select a list of column names using double brackets.',
    explanation:'read_csv handles the tabular parsing; selecting a list of labels preserves a DataFrame rather than returning a Series.',
    example:'id,district,priority → a DataFrame with id and district only'});

  add({id:'da-007',division:'analysis',level:'beginner',topic:'Pandas',title:'Priority dispatch',
    description:'Find high-priority reports with a Boolean mask.',packages:['pandas'],
    brief:'Implement urgent_ids(frame). Return a Python list of id values for rows where priority is "high" and resolved is False. Preserve row order; do not mutate frame.',
    setup:`import pandas as pd`,
    starter:`def urgent_ids(frame):
    pass`,
    solution:`def urgent_ids(frame):
    mask = (frame['priority'] == 'high') & (~frame['resolved'])
    return frame.loc[mask, 'id'].tolist()`,
    tests:`frame = pd.DataFrame({'id':[4,2,9,1],'priority':['high','low','high','high'],'resolved':[False,False,True,False]})
before = frame.copy(deep=True)
assert urgent_ids(frame) == [4,1]
assert frame.equals(before), 'Do not modify the supplied DataFrame.'
assert urgent_ids(frame.iloc[:0]) == []`,
    hint:'Combine parenthesized Series comparisons with & instead of Python and.',
    explanation:'Vectorized masks evaluate each row. loc then selects the requested column from the matching rows.',
    example:'high + unresolved → return only matching report IDs'});

  add({id:'da-008',division:'analysis',level:'intermediate',topic:'Pandas',title:'Clean the logbook',
    description:'Repair missing values and duplicated reports.',packages:['pandas'],
    brief:'Implement clean_reports(frame). Keep the first occurrence of each id, trim whitespace from district, fill missing district values with "Unknown", and return a new DataFrame with a fresh 0-based index. Do not change the input.',
    setup:`import pandas as pd`,
    starter:`def clean_reports(frame):
    pass`,
    solution:`def clean_reports(frame):
    clean = frame.drop_duplicates(subset='id', keep='first').copy()
    clean['district'] = clean['district'].fillna('Unknown').str.strip()
    return clean.reset_index(drop=True)`,
    tests:`frame = pd.DataFrame({'id':[1,1,2,3],'district':[' East ','West',None,'North ']}, index=[5,6,7,8])
before = frame.copy(deep=True)
result = clean_reports(frame)
assert result.to_dict('list') == {'id':[1,2,3],'district':['East','Unknown','North']}
assert result.index.tolist() == [0,1,2]
assert frame.equals(before)`,
    hint:'Deduplicate before filling and normalizing the text; .copy() keeps the original untouched.',
    explanation:'A deterministic keep-first rule avoids double counting. A copied frame makes the cleanup free of unintended input mutations.',
    example:'[1 East, 1 West, 2 missing] → [1 East, 2 Unknown]'});

  add({id:'da-009',division:'analysis',level:'intermediate',topic:'Pandas',title:'The district summary',
    description:'Group recovered amounts into a clear briefing.',packages:['pandas'],
    brief:'Implement district_totals(frame). Group by district and sum amount. Return a DataFrame with columns district and total, sorted by total descending and district ascending, with a fresh index.',
    setup:`import pandas as pd`,
    starter:`def district_totals(frame):
    pass`,
    solution:`def district_totals(frame):
    result = frame.groupby('district', as_index=False)['amount'].sum().rename(columns={'amount':'total'})
    return result.sort_values(['total','district'], ascending=[False,True]).reset_index(drop=True)`,
    tests:`frame = pd.DataFrame({'district':['West','East','West','North','East'],'amount':[4,3,2,2,3]})
result = district_totals(frame)
assert result.to_dict('records') == [{'district':'East','total':6},{'district':'West','total':6},{'district':'North','total':2}]
assert list(result.columns) == ['district','total']`,
    hint:'Use groupby with as_index=False, rename the aggregate, then sort using two columns.',
    explanation:'Secondary sorting resolves tied totals predictably, a useful habit in reproducible reporting.',
    example:'East 3+3, West 4+2 → East 6 before West 6'});

  add({id:'da-010',division:'analysis',level:'intermediate',topic:'Pandas',title:'Connect the records',
    description:'Merge incident and officer files with a relationship check.',packages:['pandas'],
    brief:'Implement attach_officers(incidents, officers). Left-merge on officer_id, retaining every incident and the officer name. Use validate="many_to_one" so duplicate officer keys raise a pandas MergeError. Preserve incident order.',
    setup:`import pandas as pd`,
    starter:`def attach_officers(incidents, officers):
    pass`,
    solution:`def attach_officers(incidents, officers):
    return incidents.merge(officers, on='officer_id', how='left', sort=False, validate='many_to_one')`,
    tests:`incidents = pd.DataFrame({'id':[3,1,2],'officer_id':[10,11,99]})
officers = pd.DataFrame({'officer_id':[10,11],'name':['Ari','Noor']})
result = attach_officers(incidents, officers)
assert result['id'].tolist() == [3,1,2]
assert result['name'].iloc[:2].tolist() == ['Ari','Noor']
assert pd.isna(result['name'].iloc[2])
try:
    attach_officers(incidents, pd.concat([officers, officers.iloc[[0]]]))
except pd.errors.MergeError:
    pass
else:
    raise AssertionError('Duplicate officer keys must raise MergeError.')`,
    hint:'pandas merge supports both a join type and a validation rule.',
    explanation:'A many-to-one check prevents a duplicated lookup key from silently multiplying incident records.',
    example:'Unknown officer 99 → incident remains, name is missing'});

  add({id:'da-011',division:'analysis',level:'advanced',topic:'Pandas',title:'The daily timeline',
    description:'Resample timestamps and reveal the quiet days.',packages:['pandas'],
    brief:'Implement daily_counts(frame). The timestamp column contains date-time strings. Return a Series indexed by calendar dates from the first day to the last, counting rows per day. Include days with zero reports. The input is nonempty.',
    setup:`import pandas as pd`,
    starter:`def daily_counts(frame):
    pass`,
    solution:`def daily_counts(frame):
    times = pd.to_datetime(frame['timestamp'])
    return pd.Series(1, index=times).resample('D').sum()`,
    tests:`frame = pd.DataFrame({'timestamp':['2025-01-03 09:00','2025-01-01 12:00','2025-01-01 18:00']})
result = daily_counts(frame)
assert result.tolist() == [2,0,1]
assert result.index.strftime('%Y-%m-%d').tolist() == ['2025-01-01','2025-01-02','2025-01-03']
assert daily_counts(pd.DataFrame({'timestamp':['2025-02-02 01:00']})).tolist() == [1]`,
    hint:'Build a Series of ones with a DatetimeIndex, then resample to daily bins.',
    explanation:'Resampling creates the complete date sequence; summing the indicator values yields counts including empty daily bins.',
    example:'Two reports Jan 1, one Jan 3 → daily counts [2, 0, 1]'});

  add({id:'da-012',division:'analysis',level:'advanced',topic:'Pandas',title:'Patterns across the city',
    description:'Pivot a long evidence table into a district matrix.',packages:['pandas'],
    brief:'Implement report_matrix(frame). Return a pivot table with district as rows, category as columns, and the sum of count as values. Fill missing combinations with 0. Sort both index and columns alphabetically.',
    setup:`import pandas as pd`,
    starter:`def report_matrix(frame):
    pass`,
    solution:`def report_matrix(frame):
    result = frame.pivot_table(index='district', columns='category', values='count', aggfunc='sum', fill_value=0)
    return result.sort_index().sort_index(axis=1)`,
    tests:`frame = pd.DataFrame({'district':['West','East','East','East'],'category':['theft','fraud','theft','theft'],'count':[3,2,1,4]})
result = report_matrix(frame)
assert result.index.tolist() == ['East','West']
assert result.columns.tolist() == ['fraud','theft']
assert result.values.tolist() == [[2,5],[0,3]]`,
    hint:'pivot_table can aggregate repeated district/category pairs; pivot alone cannot.',
    explanation:'The sum aggregation handles duplicate pairs, while fill_value makes absent combinations explicit.',
    example:'East theft 1 and 4 → one East/theft cell containing 5'});

  add({id:'da-013',division:'analysis',level:'beginner',topic:'NumPy',title:'Sensor sweep',
    description:'Slice a sensor grid without reaching for a loop.',packages:['numpy'],
    brief:'Implement interior(grid). Convert grid to a NumPy array and return every row and column except the outer border, using a two-dimensional slice. Inputs have at least three rows and columns.',
    setup:`import numpy as np`,starter:`def interior(grid):
    pass`,
    solution:`def interior(grid):
    return np.asarray(grid)[1:-1, 1:-1]`,
    tests:`assert np.array_equal(interior(np.arange(20).reshape(4,5)), [[6,7,8],[11,12,13]])
assert np.array_equal(interior([[1,2,3],[4,5,6],[7,8,9]]), [[5]])`,
    hint:'Use 1:-1 for both dimensions, separated by a comma.',
    explanation:'A two-dimensional slice expresses the region directly and works for any valid grid size.',
    example:'A 3 × 3 grid → its single center cell'});

  add({id:'da-014',division:'analysis',level:'intermediate',topic:'NumPy',title:'Calibrate the sensors',
    description:'Subtract a separate baseline from every measurement column.',packages:['numpy'],
    brief:'Implement calibrate(readings, baselines). readings has shape (n, m); baselines has shape (m,). Return a NumPy array with each column baseline subtracted from every row, without changing either input.',
    setup:`import numpy as np`,starter:`def calibrate(readings, baselines):
    pass`,
    solution:`def calibrate(readings, baselines):
    return np.asarray(readings) - np.asarray(baselines)`,
    tests:`readings = np.array([[12.,25.,7.],[15.,21.,9.]])
baselines = np.array([10.,20.,5.])
before = readings.copy()
assert np.allclose(calibrate(readings,baselines), [[2,5,2],[5,1,4]])
assert np.array_equal(readings,before)
assert np.array_equal(calibrate([[3,4]], [1,1]), [[2,3]])`,
    hint:'NumPy broadcasts a one-dimensional vector across the rows of a compatible matrix.',
    explanation:'The trailing dimensions match, so broadcasting applies each baseline to the corresponding column.',
    example:'[12,25,7] − [10,20,5] → [2,5,2]'});

  add({id:'da-015',division:'analysis',level:'beginner',topic:'NumPy',title:'Flag the outliers',
    description:'Extract suspicious readings with a vectorized condition.',packages:['numpy'],
    brief:'Implement outside_range(values, low, high). Return a NumPy array of values strictly less than low or strictly greater than high, preserving order. Values equal to a boundary are allowed.',
    setup:`import numpy as np`,starter:`def outside_range(values, low, high):
    pass`,
    solution:`def outside_range(values, low, high):
    values = np.asarray(values)
    return values[(values < low) | (values > high)]`,
    tests:`assert np.array_equal(outside_range([2,5,9,10,12],5,10), [2,12])
assert outside_range([5,10],5,10).size == 0
assert np.array_equal(outside_range([-3,-1,0],-2,0), [-3])`,
    hint:'Use the elementwise OR operator | between two parenthesized comparisons.',
    explanation:'Boolean indexing extracts matching elements without a Python loop and preserves their original order.',
    example:'[2,5,9,10,12], allowed 5–10 → [2,12]'});

  add({id:'da-016',division:'analysis',level:'intermediate',topic:'NumPy',title:'Normalize the evidence',
    description:'Standardize columns while handling constant features.',packages:['numpy'],
    brief:'Implement standardize(matrix). Return column-wise z-scores using population standard deviation (ddof=0). A constant column must become all zeros. Do not mutate the input.',
    setup:`import numpy as np`,starter:`def standardize(matrix):
    pass`,
    solution:`def standardize(matrix):
    values = np.asarray(matrix, dtype=float)
    scales = values.std(axis=0, ddof=0)
    scales = np.where(scales == 0, 1.0, scales)
    return (values - values.mean(axis=0)) / scales`,
    tests:`values = np.array([[1.,5.,2.],[2.,5.,4.],[3.,5.,6.]])
result = standardize(values)
assert np.allclose(result.mean(axis=0), [0,0,0])
assert np.allclose(result.std(axis=0), [1,0,1])
assert np.all(np.isfinite(result))
assert np.array_equal(values[:,1],[5,5,5])`,
    hint:'Replace zero standard deviations with 1 before dividing.',
    explanation:'Centering a constant column produces zero. Giving that column a scale of one avoids division by zero while preserving those zeros.',
    example:'Column [5,5,5] → standardized [0,0,0]'});

  add({id:'da-017',division:'analysis',level:'advanced',topic:'NumPy',title:'Decode the mixture',
    description:'Solve a linear system to separate mixed signals.',packages:['numpy'],
    brief:'Implement decode(A, b). Given an invertible square coefficient matrix A and observation vector b, return x satisfying A @ x = b. Use NumPy linear algebra; do not explicitly form the matrix inverse.',
    setup:`import numpy as np`,starter:`def decode(A, b):
    pass`,
    solution:`def decode(A, b):
    return np.linalg.solve(np.asarray(A, dtype=float), np.asarray(b, dtype=float))`,
    tests:`A = np.array([[2.,1.],[1.,3.]])
x = decode(A, [5.,10.])
assert np.allclose(x,[1.,3.])
assert np.allclose(A @ x,[5.,10.])
assert np.allclose(decode([[4.]], [12.]),[3.])`,
    hint:'np.linalg.solve is designed for Ax = b.',
    explanation:'Solving the system directly is more efficient and numerically preferable to computing an inverse and multiplying.',
    example:'2x+y=5, x+3y=10 → x=1, y=3'});

  add({id:'da-018',division:'analysis',level:'beginner',topic:'Matplotlib',title:'The morning briefing',
    description:'Turn district counts into a labeled bar chart.',packages:['matplotlib','numpy'],
    brief:'Implement plot_counts(districts, counts). Create a Matplotlib figure and bar chart, set the title to "Reports by district" and the y-axis label to "Reports", and return the Axes object. Use the supplied order. The lab displays your figure.',
    setup:`import matplotlib.pyplot as plt`,starter:`def plot_counts(districts, counts):
    pass

# Preview a chart while developing.
ax = plot_counts(['East','West','North'], [8,5,3])`,
    solution:`def plot_counts(districts, counts):
    fig, ax = plt.subplots()
    ax.bar(districts, counts, color='#247c70')
    ax.set_title('Reports by district')
    ax.set_ylabel('Reports')
    return ax

ax = plot_counts(['East','West','North'], [8,5,3])`,
    tests:`ax = plot_counts(['East','West','North'], [8,5,3])
assert [bar.get_height() for bar in ax.patches] == [8,5,3]
assert ax.get_title() == 'Reports by district'
assert ax.get_ylabel() == 'Reports'
assert [tick.get_text() for tick in ax.get_xticklabels()] == ['East','West','North']`,
    hint:'plt.subplots returns (figure, axes). Call bar, set_title, and set_ylabel on axes.',
    explanation:'The object-oriented Matplotlib interface makes chart creation, labeling, and later customization explicit.',
    example:'East 8, West 5, North 3 → three labeled bars'});

  add({id:'da-019',division:'analysis',level:'intermediate',topic:'Matplotlib',title:'Two sides of the case',
    description:'Compare reported and resolved cases in aligned panels.',packages:['matplotlib','numpy'],
    brief:'Implement comparison(days, reported, resolved). Create one row of two subplots. Plot reported against days on the first and resolved against days on the second. Titles must be "Reported" and "Resolved". Label both x-axes "Day". Return the figure and the array of axes.',
    setup:`import matplotlib.pyplot as plt`,starter:`def comparison(days, reported, resolved):
    pass`,
    solution:`def comparison(days, reported, resolved):
    fig, axes = plt.subplots(1, 2, figsize=(8, 3))
    axes[0].plot(days, reported, marker='o')
    axes[1].plot(days, resolved, marker='o')
    for ax, title in zip(axes, ['Reported','Resolved']):
        ax.set_title(title)
        ax.set_xlabel('Day')
    fig.tight_layout()
    return fig, axes`,
    tests:`fig, axes = comparison([1,2,3],[8,6,9],[4,5,7])
assert len(fig.axes) == 2
assert axes[0].lines[0].get_ydata().tolist() == [8,6,9]
assert axes[1].lines[0].get_ydata().tolist() == [4,5,7]
assert [a.get_title() for a in axes] == ['Reported','Resolved']
assert all(a.get_xlabel() == 'Day' for a in axes)`,
    hint:'plt.subplots(1, 2) gives you an array containing two Axes objects.',
    explanation:'Small multiples separate the two series without hiding either behind another line, while consistent x-axes retain comparability.',
    example:'Three days of reports and resolutions → two adjacent line charts'});

  add({id:'da-020',division:'analysis',level:'intermediate',topic:'Seaborn',title:'Follow the relationship',
    description:'Explore response time against travel distance.',packages:['seaborn','pandas','matplotlib','numpy'],
    brief:'Implement response_plot(frame). Make a Seaborn scatter plot with distance on x and minutes on y, using the supplied DataFrame. Set the title to "Distance and response time" and return the Axes object.',
    setup:`import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns`,starter:`def response_plot(frame):
    pass`,
    solution:`def response_plot(frame):
    fig, ax = plt.subplots()
    sns.scatterplot(data=frame, x='distance', y='minutes', ax=ax, color='#247c70')
    ax.set_title('Distance and response time')
    return ax`,
    tests:`frame = pd.DataFrame({'distance':[1,3,5,2],'minutes':[4,9,12,7]})
ax = response_plot(frame)
assert ax.get_title() == 'Distance and response time'
assert ax.get_xlabel() == 'distance' and ax.get_ylabel() == 'minutes'
assert ax.collections[0].get_offsets().tolist() == [[1.,4.],[3.,9.],[5.,12.],[2.,7.]]`,
    hint:'Pass data, x, y, and an explicitly created ax to sns.scatterplot.',
    explanation:'A scatter plot displays paired measurements. A visual relationship is exploratory evidence, not proof that distance alone causes response time.',
    example:'(distance 3, minutes 9) → one point at (3,9)'});

  add({id:'da-021',division:'analysis',level:'advanced',topic:'Seaborn',title:'The correlation board',
    description:'Visualize how numeric measurements move together.',packages:['seaborn','pandas','matplotlib','numpy'],
    brief:'Implement correlation_plot(frame). Calculate Pearson correlation for the numeric columns only and draw a Seaborn heatmap with annotations, vmin=-1, vmax=1, and cmap="vlag". Title it "Evidence correlations" and return the Axes.',
    setup:`import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns`,starter:`def correlation_plot(frame):
    pass`,
    solution:`def correlation_plot(frame):
    corr = frame.select_dtypes(include='number').corr()
    fig, ax = plt.subplots()
    sns.heatmap(corr, annot=True, vmin=-1, vmax=1, cmap='vlag', ax=ax)
    ax.set_title('Evidence correlations')
    return ax`,
    tests:`frame = pd.DataFrame({'a':[1,2,3,4],'b':[2,4,6,8],'c':[4,3,2,1],'label':['a','b','c','d']})
ax = correlation_plot(frame)
assert ax.get_title() == 'Evidence correlations'
assert [t.get_text() for t in ax.get_xticklabels()] == ['a','b','c']
assert len(ax.texts) == 9
assert ax.collections[0].get_clim() == (-1.0,1.0)
assert np.allclose(np.asarray(ax.collections[0].get_array()).reshape(3,3), [[1,1,-1],[1,1,-1],[-1,-1,1]])`,
    hint:'Select numeric columns before calling corr; give heatmap fixed color limits.',
    explanation:'A fixed −1 to 1 color range allows meaningful comparison between correlation charts. Correlation does not establish causation.',
    example:'Perfectly increasing a and b → correlation +1'});

  add({id:'da-022',division:'analysis',level:'advanced',topic:'Pandas',title:'A signal through the noise',
    description:'Smooth a daily series without looking into the future.',packages:['pandas'],
    brief:'Implement trailing_average(values). Convert the input list into a pandas Series and return its trailing three-observation mean using min_periods=1. Return a Python list. Use only current and earlier observations.',
    setup:`import pandas as pd`,starter:`def trailing_average(values):
    pass`,
    solution:`def trailing_average(values):
    return pd.Series(values, dtype=float).rolling(window=3, min_periods=1).mean().tolist()`,
    tests:`assert trailing_average([3,9,6,12]) == [3.0,6.0,6.0,9.0]
assert trailing_average([5]) == [5.0]
assert trailing_average([]) == []
assert trailing_average([1,2,3,1000])[:3] == trailing_average([1,2,3])`,
    hint:'The default rolling window is right-aligned; do not set center=True.',
    explanation:'A trailing window avoids future leakage and remains usable for monitoring as new observations arrive.',
    example:'[3,9,6,12] → [3,6,6,9]'});

  add({id:'ml-001',division:'ml',level:'beginner',topic:'Statistics',title:'Know your sample',
    description:'Summarize the average and uncertainty in a small sample.',packages:['numpy'],
    brief:'Implement sample_summary(values). For at least two numeric observations, return a dictionary with mean, variance, and standard_error. Use sample variance (ddof=1), and standard error sqrt(sample_variance / n).',
    setup:`import numpy as np`,starter:`def sample_summary(values):
    pass`,
    solution:`def sample_summary(values):
    values = np.asarray(values, dtype=float)
    variance = values.var(ddof=1)
    return {'mean': float(values.mean()), 'variance': float(variance), 'standard_error': float(np.sqrt(variance / len(values)))}`,
    tests:`result = sample_summary([2,4,6])
assert np.isclose(result['mean'],4)
assert np.isclose(result['variance'],4)
assert np.isclose(result['standard_error'],np.sqrt(4/3))
assert sample_summary([5,5]) == {'mean':5.,'variance':0.,'standard_error':0.}`,
    hint:'NumPy defaults to population variance, so supply ddof=1 explicitly.',
    explanation:'Sample variance uses n−1 in the denominator. Standard error describes uncertainty in the sample mean, not the spread of individual observations.',
    example:'[2,4,6] → mean 4, sample variance 4, standard error √(4/3)'});

  add({id:'ml-002',division:'ml',level:'beginner',topic:'Probability',title:'The misleading alert',
    description:'Use Bayes’ rule to account for a rare-event base rate.',
    brief:'Implement alert_probability(prevalence, sensitivity, false_positive_rate). Return P(event | alert) using Bayes’ rule. Inputs are probabilities between 0 and 1 and P(alert) is positive.',
    setup:'',starter:`def alert_probability(prevalence, sensitivity, false_positive_rate):
    pass`,
    solution:`def alert_probability(prevalence, sensitivity, false_positive_rate):
    true_alerts = prevalence * sensitivity
    false_alerts = (1 - prevalence) * false_positive_rate
    return true_alerts / (true_alerts + false_alerts)`,
    tests:`assert abs(alert_probability(0.01,0.9,0.05) - 0.009/0.0585) < 1e-10
assert alert_probability(0.5,1.0,0.0) == 1.0
assert alert_probability(0.0,0.9,0.1) == 0.0`,
    hint:'Divide true-alert probability by the probability of all alerts, including false alerts.',
    explanation:'Even an accurate detector can produce many false alerts when the underlying event is rare. Posterior probability depends on the base rate.',
    example:'1% prevalence, 90% sensitivity, 5% false positives → about 15.38%'});

  add({id:'ml-003',division:'ml',level:'beginner',topic:'Train/test split',title:'Seal the holdout',
    description:'Reserve an untouched test set with balanced class proportions.',packages:['scikit-learn','numpy'],
    brief:'Implement split_evidence(X, y). Return X_train, X_test, y_train, y_test using train_test_split with test_size=0.25, random_state=42, and stratify=y. Fit nothing before this split.',
    setup:`import numpy as np
from sklearn.model_selection import train_test_split`,starter:`def split_evidence(X, y):
    pass`,
    solution:`def split_evidence(X, y):
    return train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)`,
    tests:`X = np.arange(32).reshape(16,2)
y = np.array([0]*8+[1]*8)
result = split_evidence(X,y)
expected = train_test_split(X,y,test_size=0.25,random_state=42,stratify=y)
assert all(np.array_equal(a,b) for a,b in zip(result,expected))
assert len(result[0]) == 12 and len(result[1]) == 4
assert np.bincount(result[3]).tolist() == [2,2]`,
    hint:'Return the four values directly from train_test_split.',
    explanation:'Stratification preserves class proportions, while a fixed seed makes the partition reproducible. A held-out set is useful only if it remains outside model selection.',
    example:'16 rows, 25% holdout → 12 training and 4 test rows'});

  add({id:'ml-004',division:'ml',level:'beginner',topic:'Regression',title:'Estimate the arrival',
    description:'Fit a linear relationship and predict a new response time.',packages:['scikit-learn','numpy'],
    brief:'Implement fit_response_model(X, y). Fit a scikit-learn LinearRegression estimator and return it. X is a two-dimensional feature matrix; y is a numeric target array.',
    setup:`import numpy as np
from sklearn.linear_model import LinearRegression`,starter:`def fit_response_model(X, y):
    pass`,
    solution:`def fit_response_model(X, y):
    return LinearRegression().fit(X, y)`,
    tests:`model = fit_response_model(np.array([[1],[2],[3],[4]]), np.array([5,8,11,14]))
assert isinstance(model,LinearRegression)
assert np.allclose(model.predict([[5],[0]]),[17,2])
assert np.allclose(model.coef_,[3])
assert np.isclose(model.intercept_,2)`,
    hint:'Instantiate LinearRegression, call fit with X and y, and return the trained estimator.',
    explanation:'Least squares fits the coefficients and intercept that minimize squared residuals. This toy relationship is exact; real predictions usually carry uncertainty.',
    example:'y = 3 × distance + 2 → distance 5 predicts 17'});

  add({id:'ml-005',division:'ml',level:'beginner',topic:'Classification',title:'Sort the incoming reports',
    description:'Train a logistic classifier on a simple labeled pattern.',packages:['scikit-learn','numpy'],
    brief:'Implement fit_classifier(X, y). Fit and return LogisticRegression with max_iter=1000 and random_state=42. Use predict for class labels and predict_proba for probabilities after training.',
    setup:`import numpy as np
from sklearn.linear_model import LogisticRegression`,starter:`def fit_classifier(X, y):
    pass`,
    solution:`def fit_classifier(X, y):
    return LogisticRegression(max_iter=1000, random_state=42).fit(X, y)`,
    tests:`X = np.array([[-4],[-3],[-2],[-1],[1],[2],[3],[4]])
y = np.array([0,0,0,0,1,1,1,1])
model = fit_classifier(X,y)
assert isinstance(model,LogisticRegression)
assert model.predict([[-3],[3]]).tolist() == [0,1]
assert np.allclose(model.predict_proba([[-3],[3]]).sum(axis=1),1)
assert model.max_iter == 1000 and model.random_state == 42`,
    hint:'LogisticRegression is a classifier despite the word regression in its name.',
    explanation:'The model estimates class probabilities through a logistic link. The default predict decision threshold for binary classification is 0.5.',
    example:'Negative feature → class 0; positive feature → class 1'});

  add({id:'ml-006',division:'ml',level:'intermediate',topic:'Preprocessing',title:'Keep the future sealed',
    description:'Standardize test features using training statistics only.',packages:['scikit-learn','numpy'],
    brief:'Implement scale_safely(X_train, X_test). Fit a StandardScaler on X_train only. Return the transformed training array, transformed test array, and fitted scaler, in that order.',
    setup:`import numpy as np
from sklearn.preprocessing import StandardScaler`,starter:`def scale_safely(X_train, X_test):
    pass`,
    solution:`def scale_safely(X_train, X_test):
    scaler = StandardScaler()
    train = scaler.fit_transform(X_train)
    test = scaler.transform(X_test)
    return train, test, scaler`,
    tests:`train,test,scaler = scale_safely(np.array([[0.],[2.]]),np.array([[100.]]))
assert np.allclose(train,[[-1.],[1.]])
assert np.allclose(test,[[99.]])
assert np.allclose(scaler.mean_,[1.]), 'Test data must not affect the fitted mean.'
assert scaler.n_samples_seen_ == 2`,
    hint:'Use fit_transform for training data and only transform for test data.',
    explanation:'Using test-set statistics during fitting leaks information from the evaluation set. A scaler fitted on training data alone models the real deployment process.',
    example:'Training [0,2], test [100] → training mean 1, test z-score 99'});

  add({id:'ml-007',division:'ml',level:'intermediate',topic:'Missing data',title:'Fill the gaps carefully',
    description:'Impute missing measurements using training medians.',packages:['scikit-learn','numpy'],
    brief:'Implement impute_safely(X_train, X_test). Fit SimpleImputer(strategy="median") on training data, transform both arrays, and return train_filled, test_filled, imputer. No feature is entirely missing in training.',
    setup:`import numpy as np
from sklearn.impute import SimpleImputer`,starter:`def impute_safely(X_train, X_test):
    pass`,
    solution:`def impute_safely(X_train, X_test):
    imputer = SimpleImputer(strategy='median')
    train = imputer.fit_transform(X_train)
    return train, imputer.transform(X_test), imputer`,
    tests:`train,test,imputer = impute_safely([[1.,10.],[3.,np.nan],[np.nan,30.]], [[np.nan,100.],[9.,np.nan]])
assert np.allclose(imputer.statistics_,[2.,20.])
assert np.allclose(train,[[1,10],[3,20],[2,30]])
assert np.allclose(test,[[2,100],[9,20]])
assert imputer.strategy == 'median'`,
    hint:'The fitted imputer stores one training median for each feature.',
    explanation:'A shared training-only imputer applies consistent replacements to future data and avoids deriving values from the holdout set.',
    example:'Training values [1,3,missing] → fill with median 2'});

  add({id:'ml-008',division:'ml',level:'intermediate',topic:'Categorical encoding',title:'An unfamiliar district',
    description:'Encode categories and handle an unseen value gracefully.',packages:['scikit-learn','numpy'],
    brief:'Implement encode_districts(train, test). Inputs are two-dimensional arrays with one categorical column. Fit OneHotEncoder(handle_unknown="ignore", sparse_output=False) on train only. Return encoded_train, encoded_test, encoder.',
    setup:`import numpy as np
from sklearn.preprocessing import OneHotEncoder`,starter:`def encode_districts(train, test):
    pass`,
    solution:`def encode_districts(train, test):
    encoder = OneHotEncoder(handle_unknown='ignore', sparse_output=False)
    encoded_train = encoder.fit_transform(train)
    return encoded_train, encoder.transform(test), encoder`,
    tests:`train,test,encoder = encode_districts([['East'],['West'],['East']], [['West'],['North']])
assert np.array_equal(train,[[1,0],[0,1],[1,0]])
assert np.array_equal(test,[[0,1],[0,0]])
assert encoder.categories_[0].tolist() == ['East','West']
assert isinstance(test,np.ndarray)`,
    hint:'Unknown categories should produce an all-zero row instead of causing an error.',
    explanation:'One-hot encoding avoids inventing an ordinal relationship between district names. Fitting only on training data fixes the feature schema.',
    example:'Known East/West; unseen North → [0,0]'});

  add({id:'ml-009',division:'ml',level:'intermediate',topic:'Pipelines',title:'Build the evidence chain',
    description:'Bundle scaling and classification into a single estimator.',packages:['scikit-learn','numpy'],
    brief:'Implement train_pipeline(X, y). Create and fit a Pipeline with steps named "scale" (StandardScaler) and "model" (LogisticRegression(max_iter=1000, random_state=42)). Return the fitted pipeline.',
    setup:`import numpy as np
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression`,starter:`def train_pipeline(X, y):
    pass`,
    solution:`def train_pipeline(X, y):
    pipeline = Pipeline([('scale',StandardScaler()),('model',LogisticRegression(max_iter=1000,random_state=42))])
    return pipeline.fit(X,y)`,
    tests:`X = np.array([[-4,100],[-3,200],[-2,100],[-1,200],[1,100],[2,200],[3,100],[4,200]])
y = [0,0,0,0,1,1,1,1]
model = train_pipeline(X,y)
assert isinstance(model,Pipeline)
assert list(model.named_steps) == ['scale','model']
assert isinstance(model.named_steps['scale'],StandardScaler)
assert model.predict([[-5,150],[5,150]]).tolist() == [0,1]`,
    hint:'A pipeline is an ordered list of (name, estimator) pairs.',
    explanation:'Pipelines keep preprocessing attached to the model and allow cross-validation to refit every step within each training fold.',
    example:'Raw features → training-fitted scaler → logistic classifier'});

  add({id:'ml-010',division:'ml',level:'intermediate',topic:'Model evaluation',title:'Beyond one lucky split',
    description:'Evaluate a pipeline across three stratified folds.',packages:['scikit-learn','numpy'],
    brief:'Implement validate_model(X, y). Evaluate a StandardScaler → LogisticRegression(max_iter=1000, random_state=42) pipeline with cross_val_score. Use StratifiedKFold(n_splits=3, shuffle=True, random_state=42) and scoring="accuracy". Return the three scores.',
    setup:`import numpy as np
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold, cross_val_score`,starter:`def validate_model(X, y):
    pass`,
    solution:`def validate_model(X, y):
    model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000, random_state=42))
    folds = StratifiedKFold(n_splits=3, shuffle=True, random_state=42)
    return cross_val_score(model, X, y, cv=folds, scoring='accuracy')`,
    tests:`X = np.array([[-8],[-7],[-6],[-5],[-4],[-3],[3],[4],[5],[6],[7],[8]])
y = np.array([0]*6+[1]*6)
scores = validate_model(X,y)
assert np.asarray(scores).shape == (3,)
assert np.allclose(scores,[1,1,1])
assert np.array_equal(scores,validate_model(X,y))`,
    hint:'Pass the splitter object to cv; put preprocessing inside the estimator being evaluated.',
    explanation:'Each fold trains its own preprocessing and model. Multiple scores reveal how much an evaluation depends on a particular split.',
    example:'Three held-out folds → three accuracy scores'});

  add({id:'ml-011',division:'ml',level:'advanced',topic:'Hyperparameter tuning',title:'Choose the right constraint',
    description:'Tune regularization with cross-validation inside a pipeline.',packages:['scikit-learn','numpy'],
    brief:'Implement tune_classifier(X, y). Build a pipeline named "scale" (StandardScaler) then "model" (LogisticRegression(max_iter=1000, random_state=42)). Fit GridSearchCV over model__C = [0.1, 1.0, 10.0], with accuracy scoring and StratifiedKFold(3, shuffle=True, random_state=42). Return the fitted search object.',
    setup:`import numpy as np
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import GridSearchCV, StratifiedKFold`,starter:`def tune_classifier(X, y):
    pass`,
    solution:`def tune_classifier(X, y):
    pipeline = Pipeline([('scale',StandardScaler()),('model',LogisticRegression(max_iter=1000,random_state=42))])
    folds = StratifiedKFold(n_splits=3,shuffle=True,random_state=42)
    search = GridSearchCV(pipeline, {'model__C':[0.1,1.0,10.0]}, cv=folds, scoring='accuracy')
    return search.fit(X,y)`,
    tests:`X = np.array([[-8],[-7],[-6],[-5],[-4],[-3],[3],[4],[5],[6],[7],[8]])
y = np.array([0]*6+[1]*6)
search = tune_classifier(X,y)
assert isinstance(search,GridSearchCV)
assert search.n_splits_ == 3
assert search.param_grid == {'model__C':[0.1,1.0,10.0]}
assert len(search.cv_results_['params']) == 3
assert search.predict([[-9],[9]]).tolist() == [0,1]
assert search.scoring == 'accuracy'`,
    hint:'Use a double underscore to address a parameter on a named pipeline step.',
    explanation:'Grid search compares candidates using internal validation folds. Keep a separate final test set for an unbiased estimate after this selection.',
    example:'3 C values × 3 folds → 9 fits, then refit the best pipeline'});

  add({id:'ml-012',division:'ml',level:'beginner',topic:'Classification metrics',title:'Count the misses',
    description:'Measure precision, recall, and F1 for the positive class.',packages:['scikit-learn','numpy'],
    brief:'Implement report_metrics(y_true, y_pred). Return a dictionary with precision, recall, and f1 for positive label 1 using the scikit-learn metric functions. Set zero_division=0 so undefined metrics return zero.',
    setup:`import numpy as np
from sklearn.metrics import precision_score, recall_score, f1_score`,starter:`def report_metrics(y_true, y_pred):
    pass`,
    solution:`def report_metrics(y_true, y_pred):
    return {'precision':precision_score(y_true,y_pred,zero_division=0), 'recall':recall_score(y_true,y_pred,zero_division=0), 'f1':f1_score(y_true,y_pred,zero_division=0)}`,
    tests:`result = report_metrics([1,1,1,0,0],[1,0,0,1,0])
assert np.isclose(result['precision'],0.5)
assert np.isclose(result['recall'],1/3)
assert np.isclose(result['f1'],0.4)
assert report_metrics([0,0],[0,0]) == {'precision':0.,'recall':0.,'f1':0.}`,
    hint:'Precision divides true positives by predicted positives; recall divides them by actual positives.',
    explanation:'Precision and recall answer different questions. F1 summarizes their tradeoff, while zero_division makes edge-case behavior explicit.',
    example:'1 TP, 1 FP, 2 FN → precision 0.5, recall 1/3, F1 0.4'});

  add({id:'ml-013',division:'ml',level:'beginner',topic:'Regression metrics',title:'How far off?',
    description:'Evaluate numeric predictions in interpretable units.',packages:['scikit-learn','numpy'],
    brief:'Implement regression_metrics(y_true, y_pred). Return a dictionary with mae (mean absolute error), rmse (square root of mean squared error), and r2 (R²). Use NumPy and scikit-learn.',
    setup:`import numpy as np
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score`,starter:`def regression_metrics(y_true, y_pred):
    pass`,
    solution:`def regression_metrics(y_true, y_pred):
    return {'mae':mean_absolute_error(y_true,y_pred), 'rmse':float(np.sqrt(mean_squared_error(y_true,y_pred))), 'r2':r2_score(y_true,y_pred)}`,
    tests:`result = regression_metrics([1,2,3],[2,2,2])
assert np.isclose(result['mae'],2/3)
assert np.isclose(result['rmse'],np.sqrt(2/3))
assert np.isclose(result['r2'],0)
assert regression_metrics([1,2,3],[1,2,3]) == {'mae':0.,'rmse':0.,'r2':1.}`,
    hint:'Take the square root after computing mean squared error.',
    explanation:'MAE and RMSE have the target’s units. RMSE penalizes large residuals more heavily; R² compares squared error with a mean-prediction baseline.',
    example:'True [1,2,3], predicted [2,2,2] → MAE 2/3, R² 0'});

  add({id:'ml-014',division:'ml',level:'intermediate',topic:'Class imbalance',title:'The rare signal',
    description:'Train a classifier that gives minority examples more weight.',packages:['scikit-learn','numpy'],
    brief:'Implement balanced_classifier(X, y). Fit and return LogisticRegression with class_weight="balanced", max_iter=1000, and random_state=42. Weighting is a training choice; evaluate with appropriate metrics separately.',
    setup:`import numpy as np
from sklearn.linear_model import LogisticRegression`,starter:`def balanced_classifier(X, y):
    pass`,
    solution:`def balanced_classifier(X, y):
    return LogisticRegression(class_weight='balanced',max_iter=1000,random_state=42).fit(X,y)`,
    tests:`X = np.array([[-6],[-5],[-4],[-3],[-2],[-1],[3],[4]])
y = np.array([0,0,0,0,0,0,1,1])
model = balanced_classifier(X,y)
assert isinstance(model,LogisticRegression)
assert model.class_weight == 'balanced'
assert model.predict([[-7],[5]]).tolist() == [0,1]
assert model.max_iter == 1000 and model.random_state == 42`,
    hint:'class_weight is a parameter of the estimator, not of fit.',
    explanation:'Balanced class weights are inversely proportional to training class frequencies. They change the loss, but do not guarantee better minority recall or calibrated probabilities.',
    example:'6 majority and 2 minority examples → minority receives greater per-example weight'});

  add({id:'ml-015',division:'ml',level:'intermediate',topic:'Decision trees',title:'A trail of decisions',
    description:'Fit an interpretable tree with controlled depth.',packages:['scikit-learn','numpy'],
    brief:'Implement shallow_tree(X, y). Fit and return a DecisionTreeClassifier with max_depth=2 and random_state=42.',
    setup:`import numpy as np
from sklearn.tree import DecisionTreeClassifier`,starter:`def shallow_tree(X, y):
    pass`,
    solution:`def shallow_tree(X, y):
    return DecisionTreeClassifier(max_depth=2,random_state=42).fit(X,y)`,
    tests:`X = np.arange(8).reshape(-1,1)
y = np.array([0,0,1,1,1,1,0,0])
model = shallow_tree(X,y)
assert isinstance(model,DecisionTreeClassifier)
assert model.get_depth() <= 2 and model.max_depth == 2
assert model.predict([[0],[3],[7]]).tolist() == [0,1,0]
assert model.random_state == 42`,
    hint:'A depth limit restricts the longest path from the root to a leaf.',
    explanation:'Trees learn threshold-based partitions. Limiting depth reduces model complexity and helps control overfitting.',
    example:'Low and high values map to class 0; the middle interval maps to class 1'});

  add({id:'ml-016',division:'ml',level:'advanced',topic:'Ensemble learning',title:'A panel of experts',
    description:'Combine many randomized trees into one prediction.',packages:['scikit-learn','numpy'],
    brief:'Implement forest_model(X, y). Fit and return RandomForestClassifier with n_estimators=30, max_depth=3, random_state=42, and n_jobs=1 for browser compatibility.',
    setup:`import numpy as np
from sklearn.ensemble import RandomForestClassifier`,starter:`def forest_model(X, y):
    pass`,
    solution:`def forest_model(X, y):
    return RandomForestClassifier(n_estimators=30,max_depth=3,random_state=42,n_jobs=1).fit(X,y)`,
    tests:`X = np.column_stack([np.arange(20),np.tile([0,1],10)])
y = (X[:,0] >= 10).astype(int)
model = forest_model(X,y)
assert isinstance(model,RandomForestClassifier)
assert len(model.estimators_) == 30
assert all(tree.get_depth() <= 3 for tree in model.estimators_)
assert model.predict([[0,0],[19,1]]).tolist() == [0,1]
assert model.n_jobs == 1 and model.random_state == 42`,
    hint:'Configure the forest estimator, then fit it just like a single tree.',
    explanation:'A forest aggregates diverse trees to reduce variance. The seed makes its sampling reproducible; a single worker avoids browser multiprocessing constraints.',
    example:'30 shallow trees → one aggregated class prediction'});

  add({id:'ml-017',division:'ml',level:'intermediate',topic:'Clustering',title:'Find the hidden groups',
    description:'Discover two clusters without using class labels.',packages:['scikit-learn','numpy'],
    brief:'Implement cluster_centers(X). Fit KMeans with n_clusters=2, n_init=10, and random_state=42. Return the cluster centers sorted ascending by their first coordinate. X contains two-dimensional numeric observations.',
    setup:`import numpy as np
from sklearn.cluster import KMeans`,starter:`def cluster_centers(X):
    pass`,
    solution:`def cluster_centers(X):
    model = KMeans(n_clusters=2,n_init=10,random_state=42).fit(X)
    centers = model.cluster_centers_
    return centers[np.argsort(centers[:,0])]`,
    tests:`X = np.array([[0,0],[0,2],[2,0],[10,10],[10,12],[12,10]])
centers = cluster_centers(X)
assert np.asarray(centers).shape == (2,2)
assert np.allclose(centers,[[2/3,2/3],[32/3,32/3]])
assert np.allclose(cluster_centers(X[::-1]),centers)`,
    hint:'Cluster labels are arbitrary; sort centers before returning them.',
    explanation:'K-means minimizes within-cluster squared distances. Its groups are mathematical patterns, not automatically meaningful real-world categories.',
    example:'Points near (0,0) and (10,10) → two distinct centers'});

  add({id:'ml-018',division:'ml',level:'advanced',topic:'Dimensionality reduction',title:'Compress the signal',
    description:'Project correlated features onto a single principal component.',packages:['scikit-learn','numpy'],
    brief:'Implement reduce_features(X_train, X_test). Fit PCA(n_components=1, svd_solver="full") on training data only. Return the transformed test array and the fitted PCA estimator.',
    setup:`import numpy as np
from sklearn.decomposition import PCA`,starter:`def reduce_features(X_train, X_test):
    pass`,
    solution:`def reduce_features(X_train, X_test):
    reducer = PCA(n_components=1,svd_solver='full').fit(X_train)
    return reducer.transform(X_test), reducer`,
    tests:`train = np.array([[0.,0.],[1.,2.],[2.,4.],[3.,6.]])
test = np.array([[100.,200.],[1.,2.]])
projected,pca = reduce_features(train,test)
assert projected.shape == (2,1)
assert np.allclose(pca.mean_,[1.5,3.]), 'Fit the reducer only on training rows.'
assert np.isclose(pca.explained_variance_ratio_[0],1.)
assert np.allclose(projected,pca.transform(test))`,
    hint:'PCA is a learned transformation, so the same training-only fitting rule applies.',
    explanation:'PCA finds orthogonal directions of maximum variance. Features may need scaling before PCA when their units or scales differ substantially.',
    example:'Perfectly correlated 2-D training points → one component explains all variance'});

  add({id:'ml-019',division:'ml',level:'intermediate',topic:'Feature engineering',title:'Midnight is nearby',
    description:'Encode hours so that 23:00 and 00:00 remain close.',packages:['numpy'],
    brief:'Implement hour_features(hours). Return a NumPy array of shape (n, 2). Column 0 must be sin(2π × hour/24), and column 1 cos(2π × hour/24). Hours are integers from 0 to 23.',
    setup:`import numpy as np`,starter:`def hour_features(hours):
    pass`,
    solution:`def hour_features(hours):
    angle = 2 * np.pi * np.asarray(hours) / 24
    return np.column_stack([np.sin(angle), np.cos(angle)])`,
    tests:`result = hour_features([0,6,12,18])
assert result.shape == (4,2)
assert np.allclose(result,[[0,1],[1,0],[0,-1],[-1,0]])
assert np.allclose(np.sum(hour_features(range(24)) ** 2,axis=1),1)
assert hour_features([]).shape == (0,2)`,
    hint:'Map the 24-hour clock onto a unit circle using sine and cosine.',
    explanation:'Cyclical encoding preserves the wraparound relationship between the end and beginning of the day, unlike raw numeric hour values.',
    example:'Hours 0 and 6 → [0,1] and [1,0]'});

  add({id:'ml-020',division:'ml',level:'advanced',topic:'Explainability',title:'Which clue matters?',
    description:'Measure a model’s reliance on features using held-out data.',packages:['scikit-learn','numpy'],
    brief:'Implement feature_importance(model, X_valid, y_valid). Use permutation_importance with n_repeats=5, random_state=42, and scoring="accuracy". Return importances_mean. The supplied classifier is already fitted; do not refit it.',
    setup:`import numpy as np
from sklearn.inspection import permutation_importance
from sklearn.tree import DecisionTreeClassifier`,starter:`def feature_importance(model, X_valid, y_valid):
    pass`,
    solution:`def feature_importance(model, X_valid, y_valid):
    result = permutation_importance(model,X_valid,y_valid,n_repeats=5,random_state=42,scoring='accuracy')
    return result.importances_mean`,
    tests:`X = np.column_stack([np.arange(40),np.tile([0,1],20)])
y = (X[:,0] >= 20).astype(int)
model = DecisionTreeClassifier(max_depth=1,random_state=42).fit(X[::2],y[::2])
importance = feature_importance(model,X[1::2],y[1::2])
assert np.asarray(importance).shape == (2,)
assert importance[0] > 0.2
assert np.isclose(importance[1],0.)
assert np.array_equal(importance,feature_importance(model,X[1::2],y[1::2]))`,
    hint:'Permutation importance measures how much the score drops when one feature is shuffled.',
    explanation:'Held-out permutation importance describes this model on this dataset. It is not causal evidence and can be misleading when features are strongly correlated.',
    example:'A useful first feature and unused second feature → larger first importance'});

  add({id:'ml-021',division:'ml',level:'advanced',topic:'Responsible ML',title:'Audit the outcomes',
    description:'Compare selection rates without declaring a model fair.',packages:['numpy'],
    brief:'Implement selection_audit(groups, predictions). groups contains group labels; predictions contains binary 0/1 decisions. Return (rates, gap), where rates maps each observed group to its mean prediction and gap is max(rate) − min(rate). Inputs are nonempty. This single metric does not establish fairness.',
    setup:`import numpy as np`,starter:`def selection_audit(groups, predictions):
    pass`,
    solution:`def selection_audit(groups, predictions):
    groups = np.asarray(groups)
    predictions = np.asarray(predictions)
    rates = {group:float(predictions[groups == group].mean()) for group in np.unique(groups)}
    return rates, max(rates.values()) - min(rates.values())`,
    tests:`rates,gap = selection_audit(['A','A','B','B','B','B'],[1,0,1,0,0,0])
assert rates == {'A':0.5,'B':0.25}
assert np.isclose(gap,0.25)
assert selection_audit(['A','A'],[1,1]) == ({'A':1.},0.)`,
    hint:'Filter predictions by each unique group and calculate the mean of its binary outcomes.',
    explanation:'A selection-rate gap is one descriptive audit statistic. Fairness assessment also needs context, uncertainty, data quality, error rates, and stakeholder input.',
    example:'Group A selection 50%, group B 25% → gap 0.25'});

  add({id:'ml-022',division:'ml',level:'intermediate',topic:'Probability evaluation',title:'Confidence under review',
    description:'Score predicted probabilities rather than only class labels.',packages:['numpy'],
    brief:'Implement brier_loss(y_true, probabilities). Return the mean squared difference between binary true labels and predicted positive-class probabilities as a Python float.',
    setup:`import numpy as np`,starter:`def brier_loss(y_true, probabilities):
    pass`,
    solution:`def brier_loss(y_true, probabilities):
    return float(np.mean((np.asarray(probabilities) - np.asarray(y_true)) ** 2))`,
    tests:`assert np.isclose(brier_loss([0,1],[0.2,0.8]),0.04)
assert brier_loss([0,1],[0,1]) == 0.0
assert brier_loss([0,1],[1,0]) == 1.0
assert isinstance(brier_loss([1],[0.5]),float)`,
    hint:'Treat predicted probabilities as numeric predictions and compute their mean squared error.',
    explanation:'The Brier score rewards accurate probabilities and penalizes confident mistakes. Lower is better; calibration needs further inspection beyond one summary score.',
    example:'Labels [0,1], probabilities [0.2,0.8] → Brier loss 0.04'});

  add({id:'ml-023',division:'ml',level:'advanced',topic:'Resampling',title:'A range of possibilities',
    description:'Estimate uncertainty with a reproducible bootstrap interval.',packages:['numpy'],
    brief:'Implement bootstrap_interval(values, n_boot=1000, seed=42). Use np.random.default_rng(seed) to sample n_boot rows of len(values) observations with replacement. Calculate each row mean and return the 2.5th and 97.5th percentiles as a two-element NumPy array. The input is nonempty.',
    setup:`import numpy as np`,starter:`def bootstrap_interval(values, n_boot=1000, seed=42):
    pass`,
    solution:`def bootstrap_interval(values, n_boot=1000, seed=42):
    values = np.asarray(values, dtype=float)
    rng = np.random.default_rng(seed)
    samples = rng.choice(values, size=(n_boot,len(values)), replace=True)
    return np.quantile(samples.mean(axis=1),[0.025,0.975])`,
    tests:`result = bootstrap_interval([1,2,4,8],200,7)
rng = np.random.default_rng(7)
expected = np.quantile(rng.choice(np.array([1.,2.,4.,8.]),size=(200,4),replace=True).mean(axis=1),[0.025,0.975])
assert np.allclose(result,expected)
assert np.array_equal(result,bootstrap_interval([1,2,4,8],200,7))
assert np.array_equal(bootstrap_interval([5,5,5]),[5,5])`,
    hint:'Generate a 2-D sample array, then take means along axis=1.',
    explanation:'A bootstrap approximates sampling variability by resampling observed data. Its interval can be unreliable for small, dependent, or unrepresentative samples.',
    example:'Constant sample [5,5,5] → interval [5,5]'});

  add({id:'ml-024',division:'ml',level:'advanced',topic:'Anomaly detection',title:'The unusual observation',
    description:'Spot isolated numeric records with an unsupervised model.',packages:['scikit-learn','numpy'],
    brief:'Implement anomaly_detector(X). Fit and return IsolationForest with n_estimators=50, contamination=0.1, random_state=42, and n_jobs=1. Its predict method returns 1 for an inlier and -1 for an outlier.',
    setup:`import numpy as np
from sklearn.ensemble import IsolationForest`,starter:`def anomaly_detector(X):
    pass`,
    solution:`def anomaly_detector(X):
    return IsolationForest(n_estimators=50,contamination=0.1,random_state=42,n_jobs=1).fit(X)`,
    tests:`X = np.concatenate([np.linspace(-0.2,0.2,19),[20.]]).reshape(-1,1)
model = anomaly_detector(X)
assert isinstance(model,IsolationForest)
assert model.n_estimators == 50 and model.contamination == 0.1
assert model.predict([[20.]])[0] == -1
assert model.predict([[0.]])[0] == 1
assert model.n_jobs == 1 and model.random_state == 42`,
    hint:'IsolationForest uses fit without target labels; predictions use 1 and -1 rather than 0 and 1.',
    explanation:'Isolation forests find points that are easy to isolate with randomized splits. An outlier flag is a prompt for investigation, not proof of an error or wrongdoing.',
    example:'Nineteen points near zero and one at 20 → the distant point is flagged'});

  window.DATA_CASES = cases;
})();
