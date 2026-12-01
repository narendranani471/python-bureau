/* 200 original Python expansion exercises; root appends py-261 through py-300 separately. */
(() => {
  const cases = [];
  let number = 61;
  const body = text => text.split('\n').map(line => '    ' + line).join('\n');
  const add = (level, topic, title, name, args, task, code, tests, example, hint, imports = '') => {
    cases.push({id: `py-${String(number++).padStart(3, '0')}`, division: 'python', level,
      topic, title, description: task, brief: `Write ${name}(${args}). ${task}`,
      starter: `${imports ? imports + '\n\n' : ''}def ${name}(${args}):\n    # Implement the task described in the brief\n    pass`,
      solution: `${imports ? imports + '\n\n' : ''}def ${name}(${args}):\n${body(code)}`,
      tests, example, hint, explanation: hint, setup: '', packages: [], tags: [topic],
      minutes: level === 'beginner' ? 10 : level === 'intermediate' ? 18 : 25,
      xp: level === 'beginner' ? 100 : level === 'intermediate' ? 175 : 250});
  };
  const B = (...args) => add('beginner', ...args);
  const I = (...args) => add('intermediate', ...args);
  const A = (...args) => add('advanced', ...args);
  const raw = (topic, title, task, starter, solution, tests, example, hint) => {
    cases.push({id: `py-${String(number++).padStart(3, '0')}`, division: 'python', level: 'advanced',
      topic, title, description: task, brief: task, starter, solution, tests, example,
      hint, explanation: hint, setup: '', packages: [], tags: [topic], minutes: 25, xp: 250});
  };

  // BEGINNER — 80 different tasks, py-061 through py-140.
  B('Comparisons', 'Keep the dial in range', 'clamp', 'value, low, high',
    'Return value constrained to the inclusive bounds low and high. Assume low <= high.',
    'return max(low, min(value, high))',
    'assert clamp(15, 0, 10) == 10\nassert clamp(-2, 0, 10) == 0\nassert clamp(4, 0, 10) == 4\nassert clamp(3, 5, 5) == 5',
    'clamp(15, 0, 10) → 10', 'Apply the upper bound with min, then the lower bound with max.');
  B('Arithmetic', 'The temperature gap', 'temperature_gap', 'first, second',
    'Return the absolute difference between two numeric temperature readings.',
    'return abs(first - second)',
    'assert temperature_gap(-3, 7) == 10\nassert temperature_gap(5, 5) == 0\nassert temperature_gap(9, 2) == 7',
    'temperature_gap(-3, 7) → 10', 'Absolute value removes the sign of a difference.');
  B('Integer arithmetic', 'Enough transport vans', 'vans_needed', 'people, seats',
    'Return the minimum whole number of vans needed for nonnegative people and positive seats per van.',
    'return (people + seats - 1) // seats',
    'assert vans_needed(13, 5) == 3\nassert vans_needed(10, 5) == 2\nassert vans_needed(0, 4) == 0',
    'vans_needed(13, 5) → 3', 'Integer ceiling division can be written as (n + d - 1) // d.');
  B('Divmod', 'Decode the stopwatch', 'split_seconds', 'seconds',
    'Convert a nonnegative integer number of seconds into an (hours, minutes, seconds) tuple; hours may exceed 23.',
    'hours, remainder = divmod(seconds, 3600)\nminutes, seconds = divmod(remainder, 60)\nreturn hours, minutes, seconds',
    'assert split_seconds(3661) == (1, 1, 1)\nassert split_seconds(0) == (0, 0, 0)\nassert split_seconds(90000) == (25, 0, 0)',
    'split_seconds(3661) → (1, 1, 1)', 'Use divmod to obtain a quotient and remainder together.');
  B('Numeric expressions', 'Combine the timer fields', 'join_seconds', 'hours, minutes, seconds',
    'Return the total seconds represented by nonnegative hour, minute, and second components.',
    'return hours * 3600 + minutes * 60 + seconds',
    'assert join_seconds(1, 2, 3) == 3723\nassert join_seconds(0, 0, 0) == 0\nassert join_seconds(2, 0, 30) == 7230',
    'join_seconds(1, 2, 3) → 3723', 'Multiply each component by its seconds-per-unit conversion.');
  B('Guard clauses', 'Measure the increase', 'percent_change', 'old, new',
    'Return percentage change from old to new, rounded to two decimals. Return None when old is zero.',
    'if old == 0:\n    return None\nreturn round((new - old) / old * 100, 2)',
    'assert percent_change(80, 100) == 25.0\nassert percent_change(100, 75) == -25.0\nassert percent_change(0, 8) is None\nassert percent_change(3, 4) == 33.33',
    'percent_change(80, 100) → 25.0', 'Handle a zero denominator before computing relative change.');
  B('Weighted arithmetic', 'Combine two sensor readings', 'weighted_pair', 'a, b, weight_a',
    'Return a * weight_a + b * (1 - weight_a). weight_a is between 0 and 1.',
    'return a * weight_a + b * (1 - weight_a)',
    'assert weighted_pair(10, 20, 0.25) == 17.5\nassert weighted_pair(10, 20, 1) == 10\nassert weighted_pair(10, 20, 0) == 20',
    'weighted_pair(10, 20, 0.25) → 17.5', 'The complementary weight is 1 - weight_a.');
  B('Numeric conversion', 'Translate the thermometer', 'celsius_to_fahrenheit', 'celsius',
    'Convert Celsius to Fahrenheit with F = C * 9 / 5 + 32 and round to one decimal.',
    'return round(celsius * 9 / 5 + 32, 1)',
    'assert celsius_to_fahrenheit(0) == 32.0\nassert celsius_to_fahrenheit(100) == 212.0\nassert celsius_to_fahrenheit(-40) == -40.0',
    'celsius_to_fahrenheit(0) → 32.0', 'Use floating-point division before adding the offset.');
  B('Powers', 'Forecast the reserve fund', 'compound_balance', 'principal, rate, years',
    'Return principal * (1 + rate) ** years, rounded to two decimals. rate is a fraction and years is nonnegative.',
    'return round(principal * (1 + rate) ** years, 2)',
    'assert compound_balance(100, 0.1, 2) == 121.0\nassert compound_balance(50, 0.2, 0) == 50\nassert compound_balance(0, 0.5, 5) == 0',
    'compound_balance(100, 0.1, 2) → 121.0', 'Exponentiation applies the growth factor once per year.');
  B('Returning tuples', 'Survey the evidence room', 'rectangle_metrics', 'width, height',
    'Return (area, perimeter) for a rectangle with nonnegative width and height.',
    'return width * height, 2 * (width + height)',
    'assert rectangle_metrics(3, 5) == (15, 16)\nassert rectangle_metrics(0, 4) == (0, 8)\nassert rectangle_metrics(2.5, 2) == (5, 9)',
    'rectangle_metrics(3, 5) → (15, 16)', 'A comma-separated return expression creates a tuple.');
  B('Boolean conditions', 'Can the barriers meet?', 'valid_triangle', 'a, b, c',
    'Return whether three lengths can form a nondegenerate triangle. Every length must be positive and every pair must sum to more than the third.',
    'return min(a, b, c) > 0 and a + b > c and a + c > b and b + c > a',
    'assert valid_triangle(3, 4, 5) is True\nassert valid_triangle(1, 2, 3) is False\nassert valid_triangle(-1, 2, 2) is False\nassert valid_triangle(2, 2, 2) is True',
    'valid_triangle(1, 2, 3) → False', 'A straight line is not a triangle: use strict greater-than comparisons.');
  B('Modulo & logic', 'Leap-year intake calendar', 'is_leap_year', 'year',
    'Return whether a positive Gregorian year is divisible by 4, except century years must also be divisible by 400.',
    'return year % 400 == 0 or (year % 4 == 0 and year % 100 != 0)',
    'assert is_leap_year(2000) is True\nassert is_leap_year(1900) is False\nassert is_leap_year(2024) is True\nassert is_leap_year(2023) is False',
    'is_leap_year(1900) → False', 'The 400-year rule overrides the century exception.');
  B('Branch ordering', 'The coded checkpoint', 'checkpoint_code', 'number',
    'Return "FizzBuzz" for multiples of 3 and 5, "Fizz" for only 3, "Buzz" for only 5, otherwise str(number).',
    'if number % 15 == 0:\n    return "FizzBuzz"\nif number % 3 == 0:\n    return "Fizz"\nif number % 5 == 0:\n    return "Buzz"\nreturn str(number)',
    'assert checkpoint_code(15) == "FizzBuzz"\nassert checkpoint_code(9) == "Fizz"\nassert checkpoint_code(10) == "Buzz"\nassert checkpoint_code(7) == "7"',
    'checkpoint_code(15) → "FizzBuzz"', 'Check the overlapping condition before the individual conditions.');
  B('Ordering values', 'The middle reading', 'middle_of_three', 'a, b, c',
    'Return the middle value of three numbers after sorting, including duplicates.',
    'return sorted([a, b, c])[1]',
    'assert middle_of_three(9, 1, 5) == 5\nassert middle_of_three(2, 2, 8) == 2\nassert middle_of_three(-3, -9, -6) == -6',
    'middle_of_three(9, 1, 5) → 5', 'The median of three sorted items is at index 1.');
  B('Min & max', 'Sensor reading spread', 'reading_spread', 'values',
    'Return max(values) - min(values), or 0 when values is empty.',
    'return max(values) - min(values) if values else 0',
    'assert reading_spread([7, 2, 10]) == 8\nassert reading_spread([4]) == 0\nassert reading_spread([]) == 0\nassert reading_spread([-5, -2]) == 3',
    'reading_spread([7, 2, 10]) → 8', 'An empty list needs a guard because min and max need an element.');
  B('Comparison results', 'Classify the movement', 'sign_of', 'number',
    'Return -1 for a negative number, 0 for zero, and 1 for a positive number.',
    'return (number > 0) - (number < 0)',
    'assert sign_of(-8) == -1\nassert sign_of(0) == 0\nassert sign_of(0.5) == 1',
    'sign_of(-8) → -1', 'Booleans behave as 0 and 1 in arithmetic; conditionals also work.');
  B('Absolute values', 'Read the final digit', 'last_digit', 'number',
    'Return the final decimal digit of an integer, ignoring its sign.',
    'return abs(number) % 10',
    'assert last_digit(472) == 2\nassert last_digit(-17) == 7\nassert last_digit(0) == 0',
    'last_digit(-17) → 7', 'Remove the sign before taking the remainder modulo 10.');
  B('Number bases', 'Binary evidence labels', 'binary_label', 'number, width',
    'Return the binary digits of nonnegative number, padded on the left with zeros to at least width characters. Do not include 0b.',
    'return format(number, "b").zfill(width)',
    'assert binary_label(5, 8) == "00000101"\nassert binary_label(8, 2) == "1000"\nassert binary_label(0, 3) == "000"',
    'binary_label(5, 8) → "00000101"', 'format(number, "b") supplies binary digits; zfill sets a minimum width.');
  B('Parsing integers', 'The base-coded lock', 'decode_number', 'text, base',
    'Parse text as an integer in base, where 2 <= base <= 36. Inputs are valid for the specified base.',
    'return int(text, base)',
    'assert decode_number("101", 2) == 5\nassert decode_number("ff", 16) == 255\nassert decode_number("-12", 10) == -12',
    'decode_number("ff", 16) → 255', 'int accepts an optional base argument.');
  B('Unicode characters', 'Character evidence codes', 'character_codes', 'text',
    'Return a list of Unicode code points for every character of text, in order.',
    'return [ord(character) for character in text]',
    'assert character_codes("Az") == [65, 122]\nassert character_codes("") == []\nassert character_codes("é") == [233]',
    'character_codes("Az") → [65, 122]', 'ord converts a single Unicode character into its integer code point.');
  B('String filtering', 'A palindrome in disguise', 'is_clean_palindrome', 'text',
    'Return whether the lowercase alphanumeric characters of text read the same forward and backward. Ignore all other characters; an empty cleaned string counts as a palindrome.',
    'clean = "".join(c.lower() for c in text if c.isalnum())\nreturn clean == clean[::-1]',
    'assert is_clean_palindrome("A man, a plan, a canal: Panama!") is True\nassert is_clean_palindrome("evidence") is False\nassert is_clean_palindrome("!!") is True',
    'is_clean_palindrome("Never odd or even") → True', 'Filter characters before comparing the string to its reverse.');
  B('Membership tests', 'Vowels in the recording', 'count_vowels', 'text',
    'Count occurrences of the ASCII vowels a, e, i, o, u in text, ignoring case.',
    'return sum(c in "aeiou" for c in text.lower())',
    'assert count_vowels("Evidence") == 4\nassert count_vowels("AEIOU") == 5\nassert count_vowels("rhythm") == 0\nassert count_vowels("") == 0',
    'count_vowels("Evidence") → 4', 'Convert the text to lowercase and test each character against a vowel string.');
  B('Splitting text', 'Initials on the envelope', 'initials', 'name',
    'Return uppercase initials from whitespace-separated name parts, joined without punctuation. Ignore repeated or surrounding whitespace.',
    'return "".join(part[0].upper() for part in name.split())',
    'assert initials(" Ada Lovelace ") == "AL"\nassert initials("jo  van dyke") == "JVD"\nassert initials("  ") == ""',
    'initials("Ada Lovelace") → "AL"', 'split() without a separator handles arbitrary runs of whitespace.');
  B('Whitespace', 'The transcript word count', 'word_count', 'text',
    'Count whitespace-separated tokens in text. Punctuation attached to a token remains part of that token.',
    'return len(text.split())',
    'assert word_count("one  two" + chr(10) + "three") == 3\nassert word_count("  ") == 0\nassert word_count("hello,world") == 1',
    'word_count("one  two\\nthree") → 3', 'The default split method treats spaces, tabs, and newlines as separators.');
  B('Key functions', 'The longest witness word', 'longest_word', 'text',
    'Return the longest whitespace-separated word, choosing the first on ties. Return an empty string when there are no words.',
    'return max(text.split(), key=len, default="")',
    'assert longest_word("a hidden message") == "message"\nassert longest_word("red blue gold") == "blue"\nassert longest_word(" ") == ""',
    'longest_word("red blue gold") → "blue"', 'max preserves the first maximum; default handles an empty sequence.');
  B('Prefixes', 'Remove one dispatch marker', 'remove_marker', 'text, marker',
    'Remove marker exactly once if text starts with it. Otherwise return text unchanged. An empty marker changes nothing.',
    'return text.removeprefix(marker)',
    'assert remove_marker("ID-ID-7", "ID-") == "ID-7"\nassert remove_marker("X-ID-7", "ID-") == "X-ID-7"\nassert remove_marker("abc", "") == "abc"',
    'remove_marker("ID-ID-7", "ID-") → "ID-7"', 'removeprefix removes an exact prefix, unlike lstrip which removes a set of characters.');
  B('String slicing', 'The center of the cipher', 'middle_characters', 'text',
    'Return the middle character for odd-length text, the middle two for even-length text, or an empty string for empty input.',
    'middle = len(text) // 2\nreturn text[middle:middle + 1] if len(text) % 2 else text[max(0, middle - 1):middle + 1]',
    'assert middle_characters("abcde") == "c"\nassert middle_characters("abcd") == "bc"\nassert middle_characters("") == ""\nassert middle_characters("x") == "x"',
    'middle_characters("abcd") → "bc"', 'The central slice depends on whether length is odd or even.');
  B('String repetition', 'Redact the access code', 'mask_code', 'text',
    'Replace every character except the last four with *. Strings of length four or fewer remain unchanged.',
    'return "*" * max(0, len(text) - 4) + text[-4:]',
    'assert mask_code("12345678") == "****5678"\nassert mask_code("abc") == "abc"\nassert mask_code("") == ""',
    'mask_code("12345678") → "****5678"', 'Negative slicing safely returns the full string when it has fewer than four characters.');
  B('Joining strings', 'Repair transcript spacing', 'normalize_spaces', 'text',
    'Replace every run of whitespace with one ordinary space and remove surrounding whitespace.',
    'return " ".join(text.split())',
    'assert normalize_spaces("  a" + chr(9) + " b" + chr(10) + " c ") == "a b c"\nassert normalize_spaces(" ") == ""\nassert normalize_spaces("hello") == "hello"',
    'normalize_spaces("  a   b  ") → "a b"', 'Split on whitespace, then join the tokens with a single space.');
  B('String replacement', 'Correct the first typo', 'replace_first', 'text, old, new',
    'Replace only the first occurrence of nonempty old in text with new; return unchanged text if old is absent.',
    'return text.replace(old, new, 1)',
    'assert replace_first("red red", "red", "blue") == "blue red"\nassert replace_first("abc", "z", "x") == "abc"\nassert replace_first("aaaa", "aa", "b") == "baa"',
    'replace_first("red red", "red", "blue") → "blue red"', 'str.replace has an optional replacement-count argument.');
  B('Modulo & slicing', 'Rotate the cipher strip', 'rotate_text', 'text, steps',
    'Rotate text to the left by steps positions. steps may be negative or exceed length. Empty text returns an empty string.',
    'if not text:\n    return ""\nsteps %= len(text)\nreturn text[steps:] + text[:steps]',
    'assert rotate_text("abcd", 1) == "bcda"\nassert rotate_text("abcd", -1) == "dabc"\nassert rotate_text("abcd", 6) == "cdab"\nassert rotate_text("", 8) == ""',
    'rotate_text("abcd", -1) → "dabc"', 'Normalize the rotation with modulo before combining two slices.');
  B('Overlapping matches', 'Repeated fragments', 'count_overlaps', 'text, fragment',
    'Count all starting positions where nonempty fragment occurs in text, including overlapping occurrences.',
    'return sum(text.startswith(fragment, i) for i in range(len(text) - len(fragment) + 1))',
    'assert count_overlaps("aaaa", "aa") == 3\nassert count_overlaps("banana", "ana") == 2\nassert count_overlaps("ab", "abc") == 0',
    'count_overlaps("aaaa", "aa") → 3', 'Check each possible starting index; str.count skips overlapping matches.');
  B('Index parity', 'Alternating signal case', 'alternating_case', 'text',
    'Uppercase characters at even zero-based positions and lowercase characters at odd positions. Nonletters still occupy a position.',
    'return "".join(c.upper() if i % 2 == 0 else c.lower() for i, c in enumerate(text))',
    'assert alternating_case("abcdef") == "AbCdEf"\nassert alternating_case("a bC") == "A Bc"\nassert alternating_case("") == ""',
    'alternating_case("abcdef") → "AbCdEf"', 'Use enumerate to choose a transformation from each character’s position.');
  B('Token transforms', 'Readable field names', 'humanize_field', 'identifier',
    'Split an underscore-separated identifier, discard empty parts, capitalize each part, and join with spaces.',
    'return " ".join(part.capitalize() for part in identifier.split("_") if part)',
    'assert humanize_field("case_open_date") == "Case Open Date"\nassert humanize_field("__BADGE__ID_") == "Badge Id"\nassert humanize_field("___") == ""',
    'humanize_field("case_open_date") → "Case Open Date"', 'Filter out empty parts before capitalizing and joining.');
  B('Stripping characters', 'Peel the label border', 'strip_border', 'text',
    'Remove only spaces, asterisks, and hyphens from both ends of text; preserve them inside the string.',
    'return text.strip(" *-")',
    'assert strip_border(" **-case-file-** ") == "case-file"\nassert strip_border("a * b") == "a * b"\nassert strip_border("***") == ""',
    'strip_border(" **case** ") → "case"', 'The argument to strip is a set of removable boundary characters.');
  B('Partitioning strings', 'Separate the file extension', 'split_extension', 'filename',
    'Return (stem, extension) by splitting at the last dot. If there is no dot, return (filename, ""). A leading dot is treated as a separator.',
    'stem, separator, extension = filename.rpartition(".")\nreturn (stem, extension) if separator else (filename, "")',
    'assert split_extension("case.backup.csv") == ("case.backup", "csv")\nassert split_extension("README") == ("README", "")\nassert split_extension(".env") == ("", "env")',
    'split_extension("case.backup.csv") → ("case.backup", "csv")', 'rpartition always returns three pieces and splits from the right.');
  B('Filtering words', 'Vowel-led aliases', 'vowel_aliases', 'names',
    'Return nonempty names starting with an ASCII vowel, ignoring case and preserving input order.',
    'return [name for name in names if name and name[0].lower() in "aeiou"]',
    'assert vowel_aliases(["Owl", "Fox", "", "eagle"]) == ["Owl", "eagle"]\nassert vowel_aliases([]) == []\nassert vowel_aliases(["Ada", "Ivy"]) == ["Ada", "Ivy"]',
    'vowel_aliases(["Owl", "Fox"]) → ["Owl"]', 'Check a name is nonempty before accessing its first character.');
  B('Bounded text', 'Fit the briefing headline', 'truncate_text', 'text, limit',
    'If text is longer than limit, keep limit - 3 characters and append "...". Otherwise return it unchanged. Assume limit >= 3.',
    'return text if len(text) <= limit else text[:limit - 3] + "..."',
    'assert truncate_text("evidence found", 8) == "evide..."\nassert truncate_text("short", 5) == "short"\nassert truncate_text("long", 3) == "..."',
    'truncate_text("evidence found", 8) → "evide..."', 'The ellipsis counts toward the total length limit.');
  B('Word substitution', 'Censor a whole token', 'censor_word', 'text, banned',
    'Split text on whitespace and replace tokens exactly equal to banned with an equal-length run of *. Match case-sensitively and join tokens with single spaces.',
    'return " ".join("*" * len(word) if word == banned else word for word in text.split())',
    'assert censor_word("red redwood red", "red") == "*** redwood ***"\nassert censor_word("Red red", "red") == "Red ***"\nassert censor_word("", "red") == ""',
    'censor_word("red redwood", "red") → "*** redwood"', 'Compare whole tokens so a banned word inside a longer word remains intact.');
  B('Parallel string scans', 'The shared prefix', 'common_prefix', 'first, second',
    'Return the longest common starting substring of two strings, matching case-sensitively.',
    'index = 0\nwhile index < min(len(first), len(second)) and first[index] == second[index]:\n    index += 1\nreturn first[:index]',
    'assert common_prefix("investigate", "inventory") == "inve"\nassert common_prefix("abc", "ab") == "ab"\nassert common_prefix("", "x") == ""\nassert common_prefix("A", "a") == ""',
    'common_prefix("investigate", "inventory") → "inve"', 'Advance until a mismatch or the end of either string.');
  B('List boundaries', 'The first and last arrivals', 'endpoints', 'items',
    'Return (first_item, last_item), or None when the list is empty. A singleton supplies the same item twice.',
    'return (items[0], items[-1]) if items else None',
    'assert endpoints([3, 7, 9]) == (3, 9)\nassert endpoints([5]) == (5, 5)\nassert endpoints([]) is None',
    'endpoints([3, 7, 9]) → (3, 9)', 'Negative index -1 accesses the last item.');
  B('List rotation', 'Move the queue to the right', 'rotate_queue', 'items, steps',
    'Return a new list rotated right by steps. steps may be negative. Keep the original list unchanged; empty input returns [].',
    'if not items:\n    return []\nsteps %= len(items)\nreturn items[-steps:] + items[:-steps] if steps else items[:]',
    'source = [1, 2, 3]\nassert rotate_queue(source, 1) == [3, 1, 2]\nassert source == [1, 2, 3]\nassert rotate_queue(source, -1) == [2, 3, 1]\nassert rotate_queue([], 4) == []',
    'rotate_queue([1, 2, 3], 1) → [3, 1, 2]', 'A right rotation joins the final slice to the leading slice.');
  B('List chunks', 'Bundle the documents', 'chunk_list', 'items, size',
    'Return a list of consecutive sublists of positive size, with a shorter final sublist when necessary. This task uses a list input.',
    'return [items[i:i + size] for i in range(0, len(items), size)]',
    'assert chunk_list([1, 2, 3, 4, 5], 2) == [[1, 2], [3, 4], [5]]\nassert chunk_list([], 3) == []\nassert chunk_list([1, 2], 5) == [[1, 2]]',
    'chunk_list([1, 2, 3], 2) → [[1, 2], [3]]', 'Step through starting indices by size and use slices.');
  B('Interleaving lists', 'Merge two radio channels', 'interleave', 'first, second',
    'Alternate items from first and second, starting with first, then append any remaining items from the longer list.',
    'result = []\nfor i in range(max(len(first), len(second))):\n    if i < len(first):\n        result.append(first[i])\n    if i < len(second):\n        result.append(second[i])\nreturn result',
    'assert interleave([1, 2, 3], ["a"]) == [1, "a", 2, 3]\nassert interleave([], [4, 5]) == [4, 5]\nassert interleave([], []) == []',
    'interleave([1, 2], ["a", "b"]) → [1, "a", 2, "b"]', 'Loop to the longer length and check each list’s bounds independently.');
  B('Stable deduplication', 'One copy of each clue', 'unique_in_order', 'items',
    'Return the first occurrence of every hashable item, preserving input order.',
    'return list(dict.fromkeys(items))',
    'assert unique_in_order([3, 1, 3, 2, 1]) == [3, 1, 2]\nassert unique_in_order([]) == []\nassert unique_in_order(["a", "a"]) == ["a"]',
    'unique_in_order([3, 1, 3, 2]) → [3, 1, 2]', 'Dictionary keys preserve insertion order and cannot repeat.');
  B('Removing list values', 'Discard the invalid marker', 'without_value', 'items, unwanted',
    'Return a new list omitting every item equal to unwanted. Do not mutate items.',
    'return [item for item in items if item != unwanted]',
    'source = [1, 0, 2, 0]\nassert without_value(source, 0) == [1, 2]\nassert source == [1, 0, 2, 0]\nassert without_value([], 7) == []',
    'without_value([1, 0, 2, 0], 0) → [1, 2]', 'A filtered comprehension creates a fresh list.');
  B('Distinct rankings', 'The runner-up reading', 'second_largest', 'values',
    'Return the second-largest distinct number, or None when fewer than two distinct numbers exist.',
    'distinct = sorted(set(values))\nreturn distinct[-2] if len(distinct) >= 2 else None',
    'assert second_largest([9, 9, 7, 2]) == 7\nassert second_largest([3, 3]) is None\nassert second_largest([]) is None\nassert second_largest([-1, -4]) == -4',
    'second_largest([9, 9, 7, 2]) → 7', 'Remove duplicates before finding the runner-up.');
  B('Accumulating values', 'Running evidence totals', 'running_totals', 'values',
    'Return a list of cumulative sums, one for each prefix of values.',
    'result = []\ntotal = 0\nfor value in values:\n    total += value\n    result.append(total)\nreturn result',
    'assert running_totals([2, 3, -1]) == [2, 5, 4]\nassert running_totals([]) == []\nassert running_totals([0, 0]) == [0, 0]',
    'running_totals([2, 3, -1]) → [2, 5, 4]', 'Update a running sum and append it after each input.');
  B('Adjacent comparisons', 'Changes between checkpoints', 'adjacent_changes', 'values',
    'Return each value minus its immediate predecessor. Lists with fewer than two items return [].',
    'return [values[i] - values[i - 1] for i in range(1, len(values))]',
    'assert adjacent_changes([4, 9, 6]) == [5, -3]\nassert adjacent_changes([1]) == []\nassert adjacent_changes([]) == []',
    'adjacent_changes([4, 9, 6]) → [5, -3]', 'Start at index 1 so a predecessor always exists.');
  B('Nested lists', 'Turn rows into columns', 'transpose_matrix', 'matrix',
    'Transpose a rectangular matrix represented as lists. Return lists for the output rows; an empty matrix returns [].',
    'return [list(column) for column in zip(*matrix)]',
    'assert transpose_matrix([[1, 2, 3], [4, 5, 6]]) == [[1, 4], [2, 5], [3, 6]]\nassert transpose_matrix([]) == []\nassert transpose_matrix([[], []]) == []',
    'transpose_matrix([[1,2], [3,4]]) → [[1,3], [2,4]]', 'Unpacking rows into zip groups the entries at matching column positions.');
  B('Nested comprehensions', 'Unpack one layer', 'flatten_once', 'groups',
    'Flatten a list of lists by exactly one layer. Elements inside the inner lists may themselves be lists and must remain unchanged.',
    'return [item for group in groups for item in group]',
    'assert flatten_once([[1, 2], [], [3]]) == [1, 2, 3]\nassert flatten_once([[[1]], [2]]) == [[1], 2]\nassert flatten_once([]) == []',
    'flatten_once([[[1]], [2]]) → [[1], 2]', 'Use two for clauses; do not recurse into individual elements.');
  B('Pairwise arithmetic', 'Combine aligned measurements', 'pairwise_sums', 'first, second',
    'Return sums of aligned pairs from two lists, stopping at the shorter list.',
    'return [a + b for a, b in zip(first, second)]',
    'assert pairwise_sums([1, 2, 3], [10, 20]) == [11, 22]\nassert pairwise_sums([], [1]) == []\nassert pairwise_sums([-1], [1]) == [0]',
    'pairwise_sums([1,2], [10,20]) → [11,22]', 'zip naturally stops at the shortest input.');
  B('Unequal sequences', 'Preserve every row', 'pair_with_none', 'first, second',
    'Return tuples pairing both lists to the longer length. Fill missing positions with None.',
    'return [(first[i] if i < len(first) else None, second[i] if i < len(second) else None) for i in range(max(len(first), len(second)))]',
    'assert pair_with_none([1, 2], ["a"]) == [(1, "a"), (2, None)]\nassert pair_with_none([], [3]) == [(None, 3)]\nassert pair_with_none([], []) == []',
    'pair_with_none([1,2], ["a"]) → [(1,"a"), (2,None)]', 'Use the maximum length and check each side before indexing.');
  B('Counting categories', 'Positive, zero, or negative', 'count_signs', 'values',
    'Return (negative_count, zero_count, positive_count) for a list of numbers.',
    'return sum(x < 0 for x in values), sum(x == 0 for x in values), sum(x > 0 for x in values)',
    'assert count_signs([-2, 0, 3, -1, 0]) == (2, 2, 1)\nassert count_signs([]) == (0, 0, 0)\nassert count_signs([4, 5]) == (0, 0, 2)',
    'count_signs([-2,0,3]) → (1,1,1)', 'Sum the Boolean result of each category test.');
  B('All & any', 'Uniform evidence labels', 'all_equal', 'items',
    'Return whether all elements are equal. Empty and singleton lists return True.',
    'return not items or all(item == items[0] for item in items)',
    'assert all_equal([4, 4, 4]) is True\nassert all_equal([4, 5]) is False\nassert all_equal([]) is True\nassert all_equal([[1], [1]]) is True',
    'all_equal([4,4,4]) → True', 'A direct equality comparison also supports unhashable elements such as lists.');
  B('Ordered sequences', 'Never a step backward', 'is_nondecreasing', 'values',
    'Return whether every item is greater than or equal to its predecessor. Empty and singleton lists qualify.',
    'return all(a <= b for a, b in zip(values, values[1:]))',
    'assert is_nondecreasing([1, 1, 3]) is True\nassert is_nondecreasing([1, 3, 2]) is False\nassert is_nondecreasing([]) is True',
    'is_nondecreasing([1,1,3]) → True', 'Compare adjacent pairs with <=, not <.');
  B('Neighborhoods', 'Local signal peaks', 'local_peaks', 'values',
    'Return indices of interior elements strictly greater than both immediate neighbors. Endpoints never count.',
    'return [i for i in range(1, len(values) - 1) if values[i] > values[i - 1] and values[i] > values[i + 1]]',
    'assert local_peaks([1, 4, 2, 5, 1]) == [1, 3]\nassert local_peaks([1, 2, 2, 1]) == []\nassert local_peaks([9]) == []',
    'local_peaks([1,4,2,5,1]) → [1,3]', 'Restrict the scan to elements that have both neighbors.');
  B('Stable partitions', 'Move empty readings aside', 'zeros_last', 'values',
    'Return a new list with all nonzero numbers in original order, followed by all zeros.',
    'return [x for x in values if x != 0] + [x for x in values if x == 0]',
    'assert zeros_last([0, 3, 0, -1, 2]) == [3, -1, 2, 0, 0]\nassert zeros_last([]) == []\nassert zeros_last([0, 0]) == [0, 0]',
    'zeros_last([0,3,0,-1]) → [3,-1,0,0]', 'Build two stable partitions and concatenate them.');
  B('Consecutive duplicates', 'Clean the radio stutter', 'dedupe_neighbors', 'items',
    'Collapse each consecutive run of equal values to one value, preserving later repeats that follow a different value.',
    'result = []\nfor item in items:\n    if not result or item != result[-1]:\n        result.append(item)\nreturn result',
    'assert dedupe_neighbors([1, 1, 2, 2, 1]) == [1, 2, 1]\nassert dedupe_neighbors([]) == []\nassert dedupe_neighbors([None, None]) == [None]',
    'dedupe_neighbors([1,1,2,1]) → [1,2,1]', 'Only compare each item with the most recently retained item.');
  B('Run lengths', 'The longest repeated signal', 'longest_run', 'items',
    'Return the length of the longest consecutive run of equal values; return 0 for empty input.',
    'best = current = 0\nfor i, item in enumerate(items):\n    current = current + 1 if i and item == items[i - 1] else 1\n    best = max(best, current)\nreturn best',
    'assert longest_run([1, 1, 2, 2, 2, 1]) == 3\nassert longest_run([]) == 0\nassert longest_run([5]) == 1',
    'longest_run([1,1,2,2,2]) → 3', 'Reset the current run to 1 whenever the value changes.');

  B('Set difference', 'Unassigned evidence tags', 'unassigned_tags', 'all_tags, assigned',
    'Return a sorted list of unique tags in all_tags that are absent from assigned.', 'return sorted(set(all_tags) - set(assigned))',
    'assert unassigned_tags(["b", "a", "b", "c"], ["b"]) == ["a", "c"]\nassert unassigned_tags([], ["a"]) == []\nassert unassigned_tags(["a"], ["a"]) == []',
    'unassigned_tags(["a","b"], ["b"]) → ["a"]', 'Set difference keeps elements that exist only in the first collection.');
  B('Subset checks', 'Required access permissions', 'has_permissions', 'granted, required',
    'Return whether every required permission occurs in granted. Duplicate entries do not matter.', 'return set(required) <= set(granted)',
    'assert has_permissions(["read", "write"], ["read"]) is True\nassert has_permissions(["read"], ["write"]) is False\nassert has_permissions([], []) is True',
    'has_permissions(["read","write"], ["read"]) → True', 'A set is a subset of another when all its members occur there.');
  B('Symmetric difference', 'Disagreeing evidence lists', 'disputed_items', 'first, second',
    'Return a sorted list of items present in exactly one of two lists of strings.', 'return sorted(set(first) ^ set(second))',
    'assert disputed_items(["a", "b"], ["b", "c"]) == ["a", "c"]\nassert disputed_items(["a", "a"], []) == ["a"]\nassert disputed_items([], []) == []',
    'disputed_items(["a","b"], ["b","c"]) → ["a","c"]', 'The set XOR operator ^ finds elements belonging to exactly one set.');
  B('Dictionary lookups', 'A missing contact number', 'lookup_contact', 'contacts, name',
    'Return the value for name in contacts, or "unknown" if the key is absent. Preserve stored falsy values such as an empty string or None.', 'return contacts.get(name, "unknown")',
    'assert lookup_contact({"Alex": "123"}, "Alex") == "123"\nassert lookup_contact({}, "Jo") == "unknown"\nassert lookup_contact({"Jo": None}, "Jo") is None',
    'lookup_contact({}, "Jo") → "unknown"', 'dict.get uses its default only when the key is absent.');
  B('Dictionary inversion', 'Reverse the locker directory', 'invert_unique', 'mapping',
    'Return a dictionary with keys and values exchanged. Assume all values are unique and hashable.', 'return {value: key for key, value in mapping.items()}',
    'assert invert_unique({"a": 1, "b": 2}) == {1: "a", 2: "b"}\nassert invert_unique({}) == {}\nassert invert_unique({"x": 0}) == {0: "x"}',
    'invert_unique({"a":1}) → {1:"a"}', 'A dictionary comprehension can swap each key-value pair.');
  B('Dictionary filtering', 'Priority reports only', 'above_threshold', 'scores, minimum',
    'Return a new dictionary containing entries with numeric values greater than or equal to minimum.', 'return {name: score for name, score in scores.items() if score >= minimum}',
    'assert above_threshold({"a": 4, "b": 8, "c": 5}, 5) == {"b": 8, "c": 5}\nassert above_threshold({}, 0) == {}\nassert above_threshold({"x": -1}, 0) == {}',
    'above_threshold({"a":4,"b":8}, 5) → {"b":8}', 'Filter the items view while constructing a new dictionary.');
  B('Dictionary aggregation', 'Total selected budgets', 'selected_total', 'budgets, names',
    'Sum the budget for each name in names. Missing names contribute 0; repeated names are counted repeatedly.', 'return sum(budgets.get(name, 0) for name in names)',
    'assert selected_total({"a": 5, "b": 7}, ["a", "x", "a"]) == 10\nassert selected_total({}, ["a"]) == 0\nassert selected_total({"a": 5}, []) == 0',
    'selected_total({"a":5}, ["a","x","a"]) → 10', 'Use get with a zero default inside sum.');
  B('Merging dictionaries', 'Override dispatch settings', 'merge_settings', 'base, overrides',
    'Return a new dictionary containing both mappings, with overrides winning on duplicate keys. Do not change either input.', 'return {**base, **overrides}',
    'base = {"a": 1, "b": 2}\nassert merge_settings(base, {"b": 3}) == {"a": 1, "b": 3}\nassert base == {"a": 1, "b": 2}\nassert merge_settings({}, {"x": 0}) == {"x": 0}',
    'merge_settings({"a":1}, {"a":2}) → {"a":2}', 'Later dictionary unpacking replaces earlier values with matching keys.');
  B('Grouping values', 'Aliases by first letter', 'group_initials', 'names',
    'Group nonempty names by their lowercase first character. Preserve the original names and their order within each group; skip empty strings.',
    'result = {}\nfor name in names:\n    if name:\n        result.setdefault(name[0].lower(), []).append(name)\nreturn result',
    'assert group_initials(["Alex", "Ada", "Bob", ""]) == {"a": ["Alex", "Ada"], "b": ["Bob"]}\nassert group_initials([]) == {}',
    'group_initials(["Alex","Ada"]) → {"a":["Alex","Ada"]}', 'setdefault creates an empty list only for a previously unseen group.');
  B('Missing dictionary keys', 'Incomplete case records', 'missing_fields', 'record, required',
    'Return required field names that are absent from record, preserving required order and duplicates. A stored None still counts as present.',
    'return [field for field in required if field not in record]',
    'assert missing_fields({"id": None}, ["id", "name", "name"]) == ["name", "name"]\nassert missing_fields({}, []) == []\nassert missing_fields({"a": 1}, ["a"]) == []',
    'missing_fields({"id":None}, ["id","name"]) → ["name"]', 'Membership in a dictionary checks keys, regardless of their values.');
  B('Vector arithmetic', 'Compare direction signals', 'dot_product', 'first, second',
    'Return the sum of products of aligned numeric values. Assume both lists have equal length.', 'return sum(a * b for a, b in zip(first, second))',
    'assert dot_product([1, 2, 3], [4, 5, 6]) == 32\nassert dot_product([], []) == 0\nassert dot_product([-1, 2], [3, -4]) == -11',
    'dot_product([1,2], [3,4]) → 11', 'Multiply matching components before summing.');
  B('Coordinate geometry', 'Squared distance to the scene', 'squared_distance', 'first, second',
    'Return the squared Euclidean distance between two (x, y) coordinates. Do not take a square root.', 'return (first[0] - second[0]) ** 2 + (first[1] - second[1]) ** 2',
    'assert squared_distance((0, 0), (3, 4)) == 25\nassert squared_distance((2, 2), (2, 2)) == 0\nassert squared_distance((-1, -1), (1, 1)) == 8',
    'squared_distance((0,0), (3,4)) → 25', 'Square the difference on each axis and add them.');
  B('Multiplicative loops', 'Count possible lineups', 'factorial_loop', 'n',
    'Return n factorial for a nonnegative integer n. Zero factorial is 1.',
    'result = 1\nfor value in range(2, n + 1):\n    result *= value\nreturn result',
    'assert factorial_loop(5) == 120\nassert factorial_loop(0) == 1\nassert factorial_loop(1) == 1\nassert factorial_loop(7) == 5040',
    'factorial_loop(5) → 120', 'Initialize a product at 1, the multiplicative identity.');
  B('Trial division', 'Prime-numbered lockers', 'is_prime', 'number',
    'Return whether integer number is prime. Values below 2 are not prime.',
    'if number < 2:\n    return False\ndivisor = 2\nwhile divisor * divisor <= number:\n    if number % divisor == 0:\n        return False\n    divisor += 1\nreturn True',
    'assert is_prime(2) is True\nassert is_prime(29) is True\nassert is_prime(49) is False\nassert is_prime(1) is False\nassert is_prime(-7) is False',
    'is_prime(29) → True', 'A composite number has a divisor no larger than its square root.');
  B('Divisibility', 'Every possible team size', 'divisors', 'number',
    'Return all positive divisors of a positive integer in ascending order.', 'return [value for value in range(1, number + 1) if number % value == 0]',
    'assert divisors(12) == [1, 2, 3, 4, 6, 12]\nassert divisors(1) == [1]\nassert divisors(7) == [1, 7]',
    'divisors(12) → [1,2,3,4,6,12]', 'A divisor leaves a zero remainder.');
  B('Euclidean algorithm', 'The largest equal bundle', 'greatest_common_divisor', 'a, b',
    'Return the nonnegative greatest common divisor of two integers. For (0, 0), return 0.',
    'a, b = abs(a), abs(b)\nwhile b:\n    a, b = b, a % b\nreturn a',
    'assert greatest_common_divisor(18, 24) == 6\nassert greatest_common_divisor(-12, 8) == 4\nassert greatest_common_divisor(0, 7) == 7\nassert greatest_common_divisor(0, 0) == 0',
    'greatest_common_divisor(18,24) → 6', 'Repeatedly replace the pair by (b, a % b) until b becomes zero.');
  B('Decimal representation', 'How long is the case number?', 'digit_count', 'number',
    'Return the number of decimal digits in an integer, ignoring its sign. Zero has one digit.', 'return len(str(abs(number)))',
    'assert digit_count(-1234) == 4\nassert digit_count(0) == 1\nassert digit_count(7) == 1',
    'digit_count(-1234) → 4', 'Converting the absolute value to text makes counting digits straightforward.');
  B('Digit arithmetic', 'The multiplicative checksum', 'digit_product', 'number',
    'Return the product of all decimal digits of a nonnegative integer. The product for 0 is 0.',
    'result = 1\nfor digit in str(number):\n    result *= int(digit)\nreturn result',
    'assert digit_product(234) == 24\nassert digit_product(105) == 0\nassert digit_product(0) == 0\nassert digit_product(7) == 7',
    'digit_product(234) → 24', 'A digit equal to zero makes the entire product zero.');
  B('Generated sequences', 'The allocation table', 'multiples', 'number, count',
    'Return the first count positive-position multiples of number: number * 1 through number * count. count is nonnegative.',
    'return [number * factor for factor in range(1, count + 1)]',
    'assert multiples(3, 4) == [3, 6, 9, 12]\nassert multiples(-2, 3) == [-2, -4, -6]\nassert multiples(5, 0) == []',
    'multiples(3,4) → [3,6,9,12]', 'Start the range at 1 and stop after count.');
  B('Truthiness', 'Remove empty signals', 'truthy_values', 'items',
    'Return only items whose Python truth value is True, preserving order. Drop zero, False, None, and empty containers or strings.',
    'return [item for item in items if item]',
    'assert truthy_values([0, 1, "", "x", None, [], [0], False]) == [1, "x", [0]]\nassert truthy_values([]) == []\nassert truthy_values([-1, True]) == [-1, True]',
    'truthy_values([0,1,"","x"]) → [1,"x"]', 'A nonempty container is truthy even when the elements it contains are falsy.');

  // INTERMEDIATE — py-141 through py-220.
  I('Matrix diagonals', 'Diagonal sensor checksum', 'diagonal_sums', 'matrix', 'For a square matrix, return (main_diagonal_sum, anti_diagonal_sum). Count the center in both sums when size is odd.',
    'n = len(matrix)\nreturn sum(matrix[i][i] for i in range(n)), sum(matrix[i][n - 1 - i] for i in range(n))',
    'assert diagonal_sums([[1,2,3],[4,5,6],[7,8,9]]) == (15,15)\nassert diagonal_sums([[2,7],[3,5]]) == (7,10)\nassert diagonal_sums([]) == (0,0)', 'diagonal_sums([[2,7],[3,5]]) → (7,10)', 'The anti-diagonal column is n - 1 - row.');
  I('Matrix rotation', 'Rotate the floor plan', 'rotate_clockwise', 'matrix', 'Return a rectangular matrix rotated 90 degrees clockwise, using lists for rows. Empty input returns [].',
    'return [list(row) for row in zip(*matrix[::-1])]',
    'assert rotate_clockwise([[1,2,3],[4,5,6]]) == [[4,1],[5,2],[6,3]]\nassert rotate_clockwise([]) == []\nassert rotate_clockwise([[7]]) == [[7]]', 'rotate_clockwise([[1,2],[3,4]]) → [[3,1],[4,2]]', 'Reverse the row order, then transpose.');
  I('Matrix arithmetic', 'Combine precinct maps', 'add_matrices', 'first, second', 'Return the elementwise sum of two rectangular matrices of equal shape without mutating either input.',
    'return [[a + b for a, b in zip(row_a, row_b)] for row_a, row_b in zip(first, second)]',
    'a = [[1,2],[3,4]]\nassert add_matrices(a, [[5,6],[7,8]]) == [[6,8],[10,12]]\nassert a == [[1,2],[3,4]]\nassert add_matrices([], []) == []', 'add_matrices([[1,2]], [[3,4]]) → [[4,6]]', 'Pair matching rows, then pair the values in each row.');
  I('Matrix multiplication', 'Transform surveillance coordinates', 'matrix_product', 'left, right', 'Multiply compatible nonempty rectangular matrices: result[i][j] is the dot product of left row i and right column j.',
    'columns = list(zip(*right))\nreturn [[sum(a * b for a, b in zip(row, column)) for column in columns] for row in left]',
    'assert matrix_product([[1,2],[3,4]], [[5,6],[7,8]]) == [[19,22],[43,50]]\nassert matrix_product([[2,3]], [[4],[5]]) == [[23]]\nassert matrix_product([[0]], [[9]]) == [[0]]', 'matrix_product([[2,3]], [[4],[5]]) → [[23]]', 'Transpose the right matrix once to make its columns easy to iterate.');
  I('Row normalization', 'Normalize dispatch proportions', 'normalize_rows', 'matrix', 'Divide each nonnegative row by its sum. A row with sum zero must become a row of 0.0 values of the same length.',
    'return [[value / sum(row) for value in row] if sum(row) else [0.0] * len(row) for row in matrix]',
    'assert normalize_rows([[1,3],[0,0]]) == [[0.25,0.75],[0.0,0.0]]\nassert normalize_rows([[]]) == [[]]\nassert normalize_rows([[5]]) == [[1.0]]', 'normalize_rows([[1,3]]) → [[0.25,0.75]]', 'Guard zero totals before division, preserving every row’s shape.');
  I('Sparse data', 'Store only occupied cells', 'sparse_cells', 'matrix', 'Return (row, column, value) tuples for nonzero cells, scanning each row from left to right.',
    'return [(i, j, value) for i, row in enumerate(matrix) for j, value in enumerate(row) if value != 0]',
    'assert sparse_cells([[0,2],[3,0]]) == [(0,1,2),(1,0,3)]\nassert sparse_cells([[],[0]]) == []\nassert sparse_cells([[0,-1,0]]) == [(0,1,-1)]', 'sparse_cells([[0,2],[3,0]]) → [(0,1,2),(1,0,3)]', 'Nested enumeration supplies both coordinates for each nonzero entry.');
  I('Binning', 'Group response times', 'histogram_bins', 'values, boundaries', 'Return counts for consecutive intervals [boundary[i], boundary[i+1]). Boundaries are strictly increasing. Ignore values outside all intervals; the final boundary is excluded.',
    'counts = [0] * (len(boundaries) - 1)\nfor value in values:\n    for i in range(len(counts)):\n        if boundaries[i] <= value < boundaries[i + 1]:\n            counts[i] += 1\n            break\nreturn counts',
    'assert histogram_bins([-1,0,4,5,9,10], [0,5,10]) == [2,2]\nassert histogram_bins([], [0,1,2]) == [0,0]\nassert histogram_bins([2], [0,2]) == [0]', 'histogram_bins([0,4,5,9], [0,5,10]) → [2,2]', 'Intervals include their left edge and exclude their right edge.');
  I('Rolling calculations', 'Smooth the hourly signal', 'moving_average', 'values, window', 'Return the mean of every complete consecutive window. window is positive. Return [] if there are too few values.',
    'return [sum(values[i:i + window]) / window for i in range(len(values) - window + 1)]',
    'assert moving_average([1,2,3,4], 2) == [1.5,2.5,3.5]\nassert moving_average([1], 2) == []\nassert moving_average([2,4], 1) == [2.0,4.0]', 'moving_average([1,2,3], 2) → [1.5,2.5]', 'Only generate start positions for windows that fit completely.');
  I('Weighted statistics', 'Weight the witness estimates', 'weighted_mean', 'values, weights', 'Return sum(value * weight) / sum(weights) for equal-length lists with nonnegative weights. Return None when total weight is zero.',
    'total = sum(weights)\nreturn sum(value * weight for value, weight in zip(values, weights)) / total if total else None',
    'assert weighted_mean([10,20,30], [1,2,1]) == 20\nassert weighted_mean([5,9], [0,0]) is None\nassert weighted_mean([], []) is None\nassert weighted_mean([10,30], [3,1]) == 15', 'weighted_mean([10,30], [3,1]) → 15', 'Normalize by the sum of weights rather than the number of observations.');
  I('Population variance', 'Measure signal variability', 'population_variance', 'values', 'Return the population variance, dividing the sum of squared deviations by n. Return None for empty input.',
    'if not values:\n    return None\nmean = sum(values) / len(values)\nreturn sum((value - mean) ** 2 for value in values) / len(values)',
    'assert population_variance([1,2,3]) == 2 / 3\nassert population_variance([5,5]) == 0\nassert population_variance([]) is None\nassert population_variance([8]) == 0', 'population_variance([1,2,3]) → 2/3', 'Population variance divides by n; sample variance would divide by n - 1.');
  I('Median', 'A robust response-time summary', 'median_value', 'values', 'Return the median without mutating values. Average the two middle values for even length; empty input returns None.',
    'ordered = sorted(values)\nn = len(ordered)\nif not n:\n    return None\nreturn ordered[n // 2] if n % 2 else (ordered[n // 2 - 1] + ordered[n // 2]) / 2',
    'values = [7,1,3,5]\nassert median_value(values) == 4\nassert values == [7,1,3,5]\nassert median_value([9,1,2]) == 2\nassert median_value([]) is None', 'median_value([7,1,3,5]) → 4.0', 'Sort a copy and handle odd and even lengths separately.');
  I('Quantiles', 'The nearest-rank percentile', 'nearest_percentile', 'values, percent', 'For nonempty numeric values and 0 < percent <= 100, return sorted(values)[ceil(percent / 100 * n) - 1].',
    'index = math.ceil(percent / 100 * len(values)) - 1\nreturn sorted(values)[index]',
    'assert nearest_percentile([4,1,3,2], 50) == 2\nassert nearest_percentile([4,1,3,2], 100) == 4\nassert nearest_percentile([9], 1) == 9', 'nearest_percentile([1,2,3,4], 50) → 2', 'The nearest-rank method is one-based; subtract one for a Python index.', 'import math');
  I('Frequency ties', 'All the most common readings', 'all_modes', 'values', 'Return a sorted list of all numeric values tied for highest frequency. Empty input returns [].',
    'counts = Counter(values)\nif not counts:\n    return []\nmaximum = max(counts.values())\nreturn sorted(value for value, count in counts.items() if count == maximum)',
    'assert all_modes([3,1,3,1,2]) == [1,3]\nassert all_modes([2,1]) == [1,2]\nassert all_modes([]) == []', 'all_modes([3,1,3,1,2]) → [1,3]', 'Find the maximum frequency first, then retain every key with that count.', 'from collections import Counter');
  I('Relative frequencies', 'Probability of each clue', 'relative_frequencies', 'items', 'Return a dictionary mapping each hashable item to its count divided by the total item count. Empty input returns {}.',
    'counts = Counter(items)\nreturn {key: count / len(items) for key, count in counts.items()}',
    'assert relative_frequencies(["a","b","a","a"]) == {"a":0.75,"b":0.25}\nassert relative_frequencies([]) == {}\nassert relative_frequencies([7]) == {7:1.0}', 'relative_frequencies(["a","a","b","b"]) → {"a":0.5,"b":0.5}', 'Count categories and normalize each count by the total number of observations.', 'from collections import Counter');
  I('Dense ranking', 'Rank tied evidence scores', 'dense_ranks', 'values', 'Return ascending dense ranks aligned to the original numeric values: the smallest distinct value has rank 1, and ties share a rank without gaps.',
    'rank = {value: index + 1 for index, value in enumerate(sorted(set(values)))}\nreturn [rank[value] for value in values]',
    'assert dense_ranks([50,20,50,30]) == [3,1,3,2]\nassert dense_ranks([7,7]) == [1,1]\nassert dense_ranks([]) == []', 'dense_ranks([50,20,50,30]) → [3,1,3,2]', 'Rank sorted unique values, then look up the rank of each original element.');
  I('Min-max scaling', 'Put sensors on one scale', 'minmax_scale', 'values', 'Scale numeric values to (value - minimum) / (maximum - minimum). Constant input becomes all 0.0; empty input returns [].',
    'if not values:\n    return []\nlow, high = min(values), max(values)\nreturn [(value - low) / (high - low) for value in values] if high != low else [0.0] * len(values)',
    'assert minmax_scale([2,4,6]) == [0.0,0.5,1.0]\nassert minmax_scale([3,3]) == [0.0,0.0]\nassert minmax_scale([]) == []', 'minmax_scale([2,4,6]) → [0.0,0.5,1.0]', 'A constant input has a zero denominator and needs its own branch.');
  I('Ragged matrices', 'Align uneven records', 'transpose_ragged', 'rows, fill=None', 'Transpose possibly unequal-length lists, filling missing positions with fill. Return lists for output rows.',
    'return [list(column) for column in zip_longest(*rows, fillvalue=fill)]',
    'assert transpose_ragged([[1,2],[3]], 0) == [[1,3],[2,0]]\nassert transpose_ragged([]) == []\nassert transpose_ragged([[],[4]]) == [[None,4]]', 'transpose_ragged([[1,2],[3]], 0) → [[1,3],[2,0]]', 'zip_longest continues until the longest row is exhausted.', 'from itertools import zip_longest');
  I('Merging sorted data', 'Merge chronological logs', 'merge_sorted', 'first, second', 'Merge two ascending numeric lists into one ascending list, keeping duplicates and leaving inputs unchanged.',
    'result = []\ni = j = 0\nwhile i < len(first) and j < len(second):\n    if first[i] <= second[j]:\n        result.append(first[i]); i += 1\n    else:\n        result.append(second[j]); j += 1\nreturn result + first[i:] + second[j:]',
    'assert merge_sorted([1,3,3], [2,3,4]) == [1,2,3,3,3,4]\nassert merge_sorted([], [1]) == [1]\nassert merge_sorted([], []) == []', 'merge_sorted([1,3], [2,4]) → [1,2,3,4]', 'Maintain one cursor per list and take the smaller next value.');
  I('Bisect insertion', 'Insert a timestamp precisely', 'insert_sorted', 'values, value', 'Return a copy of an ascending list with value inserted after existing equal values. Return (new_list, insertion_index).',
    'position = bisect_right(values, value)\nresult = values[:]\nresult.insert(position, value)\nreturn result, position',
    'source = [1,3,3,5]\nassert insert_sorted(source, 3) == ([1,3,3,3,5], 3)\nassert source == [1,3,3,5]\nassert insert_sorted([], 2) == ([2],0)', 'insert_sorted([1,3,3], 3) → ([1,3,3,3],3)', 'bisect_right chooses the position after all equal elements.', 'from bisect import bisect_right');
  I('Interval unions', 'Consolidate surveillance windows', 'merge_intervals', 'intervals', 'Merge overlapping or touching closed (start, end) intervals. Return sorted tuples; each input has start <= end.',
    'merged = []\nfor start, end in sorted(intervals):\n    if merged and start <= merged[-1][1]:\n        merged[-1] = (merged[-1][0], max(merged[-1][1], end))\n    else:\n        merged.append((start, end))\nreturn merged',
    'assert merge_intervals([(5,7),(1,3),(3,6)]) == [(1,7)]\nassert merge_intervals([(1,2),(4,5)]) == [(1,2),(4,5)]\nassert merge_intervals([]) == []', 'merge_intervals([(1,3),(3,5)]) → [(1,5)]', 'Sort by start, then extend the most recent merged interval whenever they touch.');
  I('Character frequencies', 'Case-sensitive symbol counts', 'character_frequency', 'text', 'Return a dictionary counting every character, including whitespace and punctuation, without changing case.',
    'return dict(Counter(text))',
    'assert character_frequency("Aa A!") == {"A":2,"a":1," ":1,"!":1}\nassert character_frequency("") == {}\nassert character_frequency("éé") == {"é":2}', 'character_frequency("AaA") → {"A":2,"a":1}', 'Counter accepts a string as an iterable of individual characters.', 'from collections import Counter');
  I('Anagram normalization', 'Two aliases, same letters', 'are_anagrams', 'first, second', 'Return whether the ASCII letters a-z in the two strings have identical counts, ignoring case and all other characters.',
    'clean = lambda text: Counter(c for c in text.lower() if "a" <= c <= "z")\nreturn clean(first) == clean(second)',
    'assert are_anagrams("Dormitory", "Dirty room!") is True\nassert are_anagrams("aab", "abb") is False\nassert are_anagrams("123", "!?") is True', 'are_anagrams("Dormitory", "Dirty room!") → True', 'Compare multisets of letters, not just sets, so repeated letters matter.', 'from collections import Counter');
  I('Canonical grouping keys', 'Group scrambled aliases', 'group_anagrams', 'words', 'Group lowercase words by sorted-letter signature. Preserve first-seen group order and input order within groups.',
    'groups = {}\nfor word in words:\n    groups.setdefault("".join(sorted(word)), []).append(word)\nreturn list(groups.values())',
    'assert group_anagrams(["eat","tea","tan","ate","nat"]) == [["eat","tea","ate"],["tan","nat"]]\nassert group_anagrams(["", ""]) == [["", ""]]\nassert group_anagrams([]) == []', 'group_anagrams(["eat","tea","tan"]) → [["eat","tea"],["tan"]]', 'Anagrams share the same sorted-character representation.');
  I('Stacks', 'Balanced evidence delimiters', 'balanced_brackets', 'text', 'Check (), [], and {} nesting. Ignore every other character. Return True only when all brackets close in the correct order.',
    'stack = []\npairs = {")":"(", "]":"[", "}":"{"}\nfor char in text:\n    if char in "([{":\n        stack.append(char)\n    elif char in pairs:\n        if not stack or stack.pop() != pairs[char]:\n            return False\nreturn not stack',
    'assert balanced_brackets("a{b[c](d)}") is True\nassert balanced_brackets("([)]") is False\nassert balanced_brackets("(") is False\nassert balanced_brackets("") is True', 'balanced_brackets("([)]") → False', 'The most recently opened bracket must be the next one closed.');
  I('Greedy text wrapping', 'Fit the report into lines', 'wrap_words', 'text, width', 'Wrap whitespace-separated words into lines of at most width characters, greedily. Keep an overlong word intact on its own line. Return a list of lines.',
    'lines = []\ncurrent = ""\nfor word in text.split():\n    if current and len(current) + 1 + len(word) > width:\n        lines.append(current); current = word\n    else:\n        current = current + " " + word if current else word\nif current:\n    lines.append(current)\nreturn lines',
    'assert wrap_words("one two three four", 7) == ["one two","three","four"]\nassert wrap_words("longword a", 3) == ["longword","a"]\nassert wrap_words("", 5) == []', 'wrap_words("one two three", 7) → ["one two","three"]', 'Before adding a word, account for the separating space.');
  I('Run-length encoding', 'Compress repeated transmission symbols', 'encode_runs', 'text', 'Return (character, count) tuples for consecutive character runs in text.',
    'return [(character, sum(1 for _ in group)) for character, group in groupby(text)]',
    'assert encode_runs("aaabbac") == [("a",3),("b",2),("a",1),("c",1)]\nassert encode_runs("") == []\nassert encode_runs(" ") == [(" ",1)]', 'encode_runs("aaabb") → [("a",3),("b",2)]', 'itertools.groupby groups consecutive equal values, not all equal values globally.', 'from itertools import groupby');
  I('Decoding runs', 'Rebuild the compressed message', 'decode_runs', 'runs', 'Expand (text_fragment, nonnegative_count) pairs by repeating each fragment count times and joining them.',
    'return "".join(fragment * count for fragment, count in runs)',
    'assert decode_runs([("a",3),("b",2)]) == "aaabb"\nassert decode_runs([("xy",2),("z",0)]) == "xyxy"\nassert decode_runs([]) == ""', 'decode_runs([("a",3),("b",2)]) → "aaabb"', 'String multiplication supports repeated fragments of any length.');
  I('ASCII ciphers', 'Shift the alphabet', 'caesar_shift', 'text, shift', 'Shift ASCII letters cyclically by shift positions, preserving case. Leave punctuation, digits, and non-ASCII characters unchanged.',
    'result = []\nfor char in text:\n    if "a" <= char <= "z":\n        result.append(chr((ord(char) - 97 + shift) % 26 + 97))\n    elif "A" <= char <= "Z":\n        result.append(chr((ord(char) - 65 + shift) % 26 + 65))\n    else:\n        result.append(char)\nreturn "".join(result)',
    'assert caesar_shift("Zebra-9!", 2) == "Bgdtc-9!"\nassert caesar_shift("Abc", -1) == "Zab"\nassert caesar_shift("é", 4) == "é"', 'caesar_shift("Zebra",2) → "Bgdtc"', 'Normalize letters to 0–25, apply modulo 26, and restore the original case range.');
  I('Identifier conversion', 'Snake case to camel case', 'snake_to_camel', 'text', 'Convert nonempty underscore-separated words to lowerCamelCase. Drop empty pieces, lowercase the first word, and capitalize later words.',
    'parts = [part for part in text.split("_") if part]\nreturn parts[0].lower() + "".join(part.capitalize() for part in parts[1:]) if parts else ""',
    'assert snake_to_camel("CASE_OPEN_DATE") == "caseOpenDate"\nassert snake_to_camel("__badge__id_") == "badgeId"\nassert snake_to_camel("___") == ""', 'snake_to_camel("case_open_date") → "caseOpenDate"', 'Handle the first word differently from all subsequent words.');
  I('Regex substitutions', 'Camel case to snake case', 'camel_to_snake', 'text', 'Insert underscores before uppercase letters that follow a lowercase letter or digit, then lowercase the result. Consecutive capitals stay together.',
    'return re.sub(r"([a-z0-9])([A-Z])", lambda match: match[1] + "_" + match[2], text).lower()',
    'assert camel_to_snake("caseOpenDate") == "case_open_date"\nassert camel_to_snake("HTTPServer") == "httpserver"\nassert camel_to_snake("v2Code") == "v2_code"\nassert camel_to_snake("") == ""', 'camel_to_snake("caseOpenDate") → "case_open_date"', 'Capture the two adjacent character classes and insert an underscore between them.', 'import re');
  I('Tokenizing', 'Words and numbers in a log', 'log_tokens', 'text', 'Return maximal ASCII letter sequences or maximal digit sequences from text, in order. Ignore all other characters.',
    'return re.findall(r"[A-Za-z]+|[0-9]+", text)',
    'assert log_tokens("CASE-007: room42") == ["CASE","007","room","42"]\nassert log_tokens("!?") == []\nassert log_tokens("a_b") == ["a","b"]', 'log_tokens("CASE-007") → ["CASE","007"]', 'An alternation can match letter runs and digit runs separately.', 'import re');
  I('Parsing configuration', 'Read the field settings', 'parse_settings', 'text', 'Parse nonempty lines as key=value, splitting at the first = and stripping both sides. Ignore blank lines and lines whose stripped text begins #. Later duplicate keys win. All remaining lines contain =.',
    'result = {}\nfor line in text.splitlines():\n    if not line.strip() or line.lstrip().startswith("#"):\n        continue\n    key, value = line.split("=", 1)\n    result[key.strip()] = value.strip()\nreturn result',
    'assert parse_settings(chr(10).join([" # hi","a = 1","a=2","token=x=y",""])) == {"a":"2","token":"x=y"}\nassert parse_settings(chr(10) + "# only comment") == {}', 'parse_settings("a=1\\na=2") → {"a":"2"}', 'Splitting only once preserves equals signs inside values.');
  I('CSV aggregation', 'Total the exported quantities', 'csv_quantity_total', 'text', 'Read CSV text with a quantity header and sum that column as integers. Quoted fields and header order must work.',
    'return sum(int(row["quantity"]) for row in csv.DictReader(io.StringIO(text)))',
    'assert csv_quantity_total(chr(10).join(["name,quantity",chr(34) + "key, brass" + chr(34) + ",3","note,2",""])) == 5\nassert csv_quantity_total(chr(10).join(["quantity,name","-2,x","3,y",""])) == 1\nassert csv_quantity_total("quantity,name" + chr(10)) == 0', 'A CSV with quantities 3 and 2 → 5', 'DictReader accesses columns by header name and correctly handles CSV quoting.', 'import csv\nimport io');
  I('CSV serialization', 'Export evidence safely', 'write_csv_rows', 'rows', 'Serialize a sequence of row sequences as CSV using commas, standard quoting, and a single \n after every row. Return the text.',
    'buffer = io.StringIO()\nwriter = csv.writer(buffer, lineterminator=chr(10))\nwriter.writerows(rows)\nreturn buffer.getvalue()',
    'assert write_csv_rows([["a,b", "c"], [1,2]]) == chr(34) + "a,b" + chr(34) + ",c" + chr(10) + "1,2" + chr(10)\nassert write_csv_rows([]) == ""\nassert write_csv_rows([["x" + chr(34) + "y"]]) == chr(34) + "x" + chr(34) * 2 + "y" + chr(34) + chr(10)', 'write_csv_rows([["a,b","c"]]) → \'"a,b",c\\n\'', 'csv.writer escapes delimiters and quotation marks reliably.', 'import csv\nimport io');
  I('Canonical JSON', 'Stable evidence fingerprints', 'canonical_json', 'value', 'Return JSON with dictionary keys sorted, no spaces after separators, and Unicode characters preserved. Inputs contain JSON-compatible values and string keys.',
    'return json.dumps(value, sort_keys=True, separators=(",", ":"), ensure_ascii=False)',
    'assert canonical_json({"b":2,"a":1}) == \'{"a":1,"b":2}\'\nassert canonical_json({"é":None}) == \'{"é":null}\'\nassert canonical_json([True,False]) == "[true,false]"', 'canonical_json({"b":2,"a":1}) → \'{"a":1,"b":2}\'', 'Sorting keys and fixing separators creates a consistent textual representation.', 'import json');
  I('Nested lookups', 'Follow a field path', 'deep_get', 'record, keys, default=None', 'Follow keys through nested dictionaries. Return default if a key is missing or an intermediate value is not a dictionary. Empty keys returns record itself.',
    'current = record\nfor key in keys:\n    if not isinstance(current, dict) or key not in current:\n        return default\n    current = current[key]\nreturn current',
    'assert deep_get({"a":{"b":0}}, ["a","b"], 9) == 0\nassert deep_get({"a":None}, ["a","b"], 9) == 9\nassert deep_get({"a":None}, ["a"]) is None\nassert deep_get({"a":1}, []) == {"a":1}', 'deep_get({"a":{"b":2}}, ["a","b"]) → 2', 'Check membership separately from the value so None and zero are preserved.');
  I('Recursive dictionaries', 'Flatten the case record', 'flatten_record', 'record', 'Flatten nested nonempty dictionaries into dot-separated keys. Keys contain no dots. Empty dictionaries count as leaf values.',
    'result = {}\ndef visit(value, prefix):\n    if isinstance(value, dict) and value:\n        for key, child in value.items():\n            visit(child, f"{prefix}.{key}" if prefix else key)\n    elif prefix:\n        result[prefix] = value\nvisit(record, "")\nreturn result',
    'assert flatten_record({"a":{"b":2},"c":3}) == {"a.b":2,"c":3}\nassert flatten_record({"a":{}}) == {"a":{}}\nassert flatten_record({}) == {}', 'flatten_record({"a":{"b":2}}) → {"a.b":2}', 'Carry the path prefix during recursion and preserve empty dictionaries as leaves.');
  I('Building nested dictionaries', 'Reassemble the case record', 'unflatten_record', 'record', 'Expand dot-separated keys into nested dictionaries. Keys are nonempty, and inputs have no conflicting parent/child paths.',
    'result = {}\nfor path, value in record.items():\n    parts = path.split(".")\n    current = result\n    for part in parts[:-1]:\n        current = current.setdefault(part, {})\n    current[parts[-1]] = value\nreturn result',
    'assert unflatten_record({"a.b":2,"a.c":3,"d":4}) == {"a":{"b":2,"c":3},"d":4}\nassert unflatten_record({}) == {}\nassert unflatten_record({"a":None}) == {"a":None}', 'unflatten_record({"a.b":2}) → {"a":{"b":2}}', 'Create intermediate dictionaries while walking each path except its last component.');
  I('Grouping records', 'Case files by precinct', 'group_records', 'records, field', 'Return a dictionary grouping records by the value of field. Every record has the field. Preserve record order within each group.',
    'groups = {}\nfor record in records:\n    groups.setdefault(record[field], []).append(record)\nreturn groups',
    'rows = [{"p":"N","id":1},{"p":"S","id":2},{"p":"N","id":3}]\nassert group_records(rows, "p") == {"N":[rows[0],rows[2]],"S":[rows[1]]}\nassert group_records([], "p") == {}', 'Records N1, S2, N3 → N:[1,3], S:[2]', 'Use a list per group, adding records in their existing order.');
  I('Grouped totals', 'Budget totals by precinct', 'sum_by_group', 'records, group_field, value_field', 'Return a dictionary summing numeric value_field values for each group_field value. All records contain both fields.',
    'totals = {}\nfor record in records:\n    key = record[group_field]\n    totals[key] = totals.get(key, 0) + record[value_field]\nreturn totals',
    'assert sum_by_group([{"p":"N","n":3},{"p":"S","n":2},{"p":"N","n":-1}], "p", "n") == {"N":2,"S":2}\nassert sum_by_group([], "p", "n") == {}', 'N:3, S:2, N:-1 → {"N":2,"S":2}', 'Accumulate directly by group rather than first storing all grouped records.');

  I('Joining records', 'Connect cases with officers', 'inner_join', 'left, right, key', 'Return joined dictionaries for matching key values, in left order then right order. Preserve duplicate matches; right-side fields override left-side fields.',
    'index = {}\nfor row in right:\n    index.setdefault(row[key], []).append(row)\nreturn [{**row, **match} for row in left for match in index.get(row[key], [])]',
    'assert inner_join([{"id":1,"a":2},{"id":9}], [{"id":1,"b":3},{"id":1,"b":4}], "id") == [{"id":1,"a":2,"b":3},{"id":1,"a":2,"b":4}]\nassert inner_join([], [], "id") == []', 'One left id matching two right rows produces two joined records.', 'Index the right records by key, retaining a list for duplicate keys.');
  I('Pivoting records', 'Create the precinct dashboard', 'pivot_totals', 'records', 'Each record has precinct, category, and count. Return nested dictionaries mapping precinct to category totals, summing duplicates.',
    'result = {}\nfor row in records:\n    group = result.setdefault(row["precinct"], {})\n    category = row["category"]\n    group[category] = group.get(category, 0) + row["count"]\nreturn result',
    'rows = [{"precinct":"N","category":"a","count":2},{"precinct":"N","category":"a","count":3},{"precinct":"S","category":"b","count":1}]\nassert pivot_totals(rows) == {"N":{"a":5},"S":{"b":1}}\nassert pivot_totals([]) == {}', 'Two N/a counts 2 and 3 become {"N":{"a":5}}.', 'The outer dictionary chooses a precinct; the inner dictionary accumulates categories.');
  I('Latest records', 'Keep the newest report', 'latest_records', 'records', 'Each record has id and numeric timestamp. Return one record per id with the largest timestamp, sorted by id. On tied timestamps keep the later input record.',
    'latest = {}\nfor record in records:\n    key = record["id"]\n    if key not in latest or record["timestamp"] >= latest[key]["timestamp"]:\n        latest[key] = record\nreturn [latest[key] for key in sorted(latest)]',
    'rows = [{"id":2,"timestamp":1},{"id":1,"timestamp":3},{"id":2,"timestamp":2},{"id":1,"timestamp":3,"new":True}]\nassert latest_records(rows) == [rows[3],rows[2]]\nassert latest_records([]) == []', 'For each id, retain its highest timestamp; tied records favor the later arrival.', 'Use >= when deciding to replace a record so ties follow the specified rule.');
  I('Date ranges', 'Group consecutive patrol days', 'date_runs', 'dates', 'Accept ISO YYYY-MM-DD strings. Deduplicate and sort them, then return (first_date, last_date) string tuples for maximal consecutive-day runs.',
    'days = sorted({date.fromisoformat(value) for value in dates})\nresult = []\nfor day in days:\n    if result and day == result[-1][1] + timedelta(days=1):\n        result[-1] = (result[-1][0], day)\n    else:\n        result.append((day, day))\nreturn [(start.isoformat(), end.isoformat()) for start, end in result]',
    'assert date_runs(["2024-03-01","2024-02-28","2024-02-29","2024-03-04"]) == [("2024-02-28","2024-03-01"),("2024-03-04","2024-03-04")]\nassert date_runs([]) == []', 'Feb 28, Feb 29, Mar 1 → one run in a leap year.', 'Use date arithmetic so month and year boundaries are handled correctly.', 'from datetime import date, timedelta');
  I('Business-day arithmetic', 'Count available investigation days', 'business_days', 'start, end', 'Count Monday-through-Friday dates in the half-open interval [start, end), using ISO date strings. Ignore holidays. Return 0 when end <= start.',
    'current, stop = date.fromisoformat(start), date.fromisoformat(end)\ncount = 0\nwhile current < stop:\n    count += current.weekday() < 5\n    current += timedelta(days=1)\nreturn count',
    'assert business_days("2024-01-01","2024-01-08") == 5\nassert business_days("2024-01-06","2024-01-08") == 0\nassert business_days("2024-01-08","2024-01-01") == 0', 'Monday through the next Monday, excluding the end → 5.', 'weekday uses 0 for Monday through 6 for Sunday.', 'from datetime import date, timedelta');
  I('Weekday scheduling', 'The next briefing day', 'next_weekday', 'day, weekday', 'Return the ISO date of the next requested weekday on or after day. weekday uses Monday=0 through Sunday=6.',
    'current = date.fromisoformat(day)\nreturn (current + timedelta(days=(weekday - current.weekday()) % 7)).isoformat()',
    'assert next_weekday("2024-01-01", 0) == "2024-01-01"\nassert next_weekday("2024-01-01", 4) == "2024-01-05"\nassert next_weekday("2024-01-07", 0) == "2024-01-08"', 'next_weekday("2024-01-07", 0) → "2024-01-08"', 'Modulo seven gives a nonnegative offset within the next week.', 'from datetime import date, timedelta');
  I('Timezone offsets', 'Put witness times in UTC', 'to_utc', 'timestamp', 'Parse an ISO datetime string with an explicit UTC offset and return its UTC ISO representation with +00:00. Inputs are timezone-aware.',
    'return datetime.fromisoformat(timestamp).astimezone(timezone.utc).isoformat()',
    'assert to_utc("2024-01-01T10:30:00+05:30") == "2024-01-01T05:00:00+00:00"\nassert to_utc("2024-01-01T01:00:00+02:00") == "2023-12-31T23:00:00+00:00"', '10:30 at +05:30 → 05:00 UTC.', 'astimezone converts the represented instant rather than merely changing its label.', 'from datetime import datetime, timezone');
  I('Interval intersections', 'Shared surveillance time', 'overlap_duration', 'first, second', 'Each input is a (start, end) numeric interval with start <= end. Return their overlap duration, or 0 if disjoint or only touching.',
    'return max(0, min(first[1], second[1]) - max(first[0], second[0]))',
    'assert overlap_duration((1,5),(3,7)) == 2\nassert overlap_duration((1,3),(3,5)) == 0\nassert overlap_duration((1,9),(4,6)) == 2\nassert overlap_duration((1,2),(5,8)) == 0', 'overlap_duration((1,5),(3,7)) → 2', 'The intersection starts at the later start and ends at the earlier end.');
  I('Full-string validation', 'Validate the case URL slug', 'valid_slug', 'text', 'Accept one or more lowercase ASCII letter-or-digit groups separated by single hyphens. Reject leading, trailing, and repeated hyphens.',
    'return re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", text) is not None',
    'assert valid_slug("case-42-open") is True\nassert valid_slug("a--b") is False\nassert valid_slug("-a") is False\nassert valid_slug("A") is False\nassert valid_slug("") is False', 'valid_slug("case-42-open") → True', 'fullmatch requires the entire string to fit, rather than finding one valid fragment.', 'import re');
  I('Text redaction', 'Hide contact addresses', 'redact_emails', 'text', 'Replace email-like tokens matching [A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+ followed by a dot and at least two ASCII letters with [EMAIL]. This is a defined matching rule, not full email validation.',
    'return re.sub(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+[.][A-Za-z]{2,}", "[EMAIL]", text)',
    'assert redact_emails("Ask a.b+1@example.com or x@y.org.") == "Ask [EMAIL] or [EMAIL]."\nassert redact_emails("no address") == "no address"\nassert redact_emails("a@b.c") == "a@b.c"', 'redact_emails("Ask jo@example.com") → "Ask [EMAIL]"', 'Use re.sub to replace every matching span while preserving surrounding text.', 'import re');
  I('Named regex groups', 'Parse a structured log entry', 'parse_log_entry', 'line', 'Parse exactly "[LEVEL] message" where LEVEL contains uppercase ASCII letters and message may be empty. Return {"level": ..., "message": ...}, or None when the full line does not match.',
    'match = re.fullmatch(r"(?P<level>[A-Z]+)] (?P<message>.*)", line[1:]) if line.startswith("[") else None\nreturn match.groupdict() if match else None',
    'assert parse_log_entry("[INFO] case opened") == {"level":"INFO","message":"case opened"}\nassert parse_log_entry("[WARN] ") == {"level":"WARN","message":""}\nassert parse_log_entry("INFO case") is None', 'parse_log_entry("[INFO] ready") → {"level":"INFO","message":"ready"}', 'Named capture groups can be returned directly with groupdict().', 'import re');
  I('Path suffixes', 'Count archive file types', 'suffix_counts', 'paths', 'Count lowercase final filename suffixes using PurePosixPath. Use the key "[none]" for paths without a suffix. Treat paths as POSIX paths regardless of the host OS.',
    'return dict(Counter(PurePosixPath(path).suffix.lower() or "[none]" for path in paths))',
    'assert suffix_counts(["a.CSV","b.csv","c.tar.gz","README",".env"]) == {".csv":2,".gz":1,"[none]":2}\nassert suffix_counts([]) == {}', 'a.CSV and b.csv → {".csv":2}', 'PurePosixPath performs path parsing without accessing the filesystem.', 'from pathlib import PurePosixPath\nfrom collections import Counter');
  I('Path validation', 'Only relative archive names', 'safe_relative_name', 'path', 'Return True only for a nonempty POSIX path that is not absolute and contains no .. component. A normal . component is allowed. This validates path syntax only.',
    'parsed = PurePosixPath(path)\nreturn bool(path) and not parsed.is_absolute() and ".." not in parsed.parts',
    'assert safe_relative_name("cases/7.json") is True\nassert safe_relative_name("../secret") is False\nassert safe_relative_name("a/../b") is False\nassert safe_relative_name("/case") is False\nassert safe_relative_name("") is False', 'safe_relative_name("cases/7.json") → True', 'Inspect path components so a name such as file..txt remains valid.', 'from pathlib import PurePosixPath');
  I('Writing text files', 'Write a numbered evidence list', 'write_numbered', 'path, items', 'Overwrite a UTF-8 text file with lines "1. ITEM", "2. ITEM", and so on, each ending in a newline. Return the number of items written.',
    'text = "".join(f"{index}. {item}" + chr(10) for index, item in enumerate(items, 1))\nPath(path).write_text(text, encoding="utf-8")\nreturn len(items)',
    'import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / "list.txt"\n    assert write_numbered(path, ["key","café"]) == 2\n    assert path.read_text(encoding="utf-8") == "1. key" + chr(10) + "2. café" + chr(10)\n    assert write_numbered(path, []) == 0\n    assert path.read_text() == ""', 'Two items produce lines "1. key" and "2. note".', 'enumerate can start at one; write_text replaces existing file contents.', 'from pathlib import Path');
  I('File analysis', 'Count distinct transcript words', 'file_vocabulary', 'path', 'Read a UTF-8 text file and return a sorted list of distinct lowercase whitespace-separated tokens. Keep punctuation attached to words.',
    'return sorted(set(Path(path).read_text(encoding="utf-8").lower().split()))',
    'import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / "words.txt"\n    path.write_text("Fox owl FOX café", encoding="utf-8")\n    assert file_vocabulary(path) == ["café","fox","owl"]\n    path.write_text("")\n    assert file_vocabulary(path) == []', 'A file containing "Fox owl FOX" → ["fox","owl"]', 'Read, normalize, split, deduplicate, and sort in that order.', 'from pathlib import Path');
  I('JSON file persistence', 'Save and reload a case', 'save_case_json', 'path, record', 'Write record as UTF-8 JSON with Unicode preserved, then read the file back and return the decoded value. record contains JSON-compatible types.',
    'Path(path).write_text(json.dumps(record, ensure_ascii=False), encoding="utf-8")\nreturn json.loads(Path(path).read_text(encoding="utf-8"))',
    'import tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / "case.json"\n    value = {"name":"café","open":True,"notes":None}\n    assert save_case_json(path, value) == value\n    assert "café" in path.read_text(encoding="utf-8")\n    assert save_case_json(path, []) == []', 'A dictionary survives a JSON file round trip with Unicode intact.', 'JSON preserves supported value types; ensure_ascii=False keeps readable Unicode text.', 'import json\nfrom pathlib import Path');
  I('Bytes & bitwise XOR', 'Decode a byte mask', 'xor_bytes', 'data, key', 'Return bytes with each input byte XORed with key, where 0 <= key <= 255. Applying the same key twice must restore the original bytes.',
    'return bytes(value ^ key for value in data)',
    'assert xor_bytes(bytes([0,1,255]), 15) == bytes([15,14,240])\nassert xor_bytes(xor_bytes(b"evidence", 42), 42) == b"evidence"\nassert xor_bytes(b"", 5) == b""', 'xor_bytes(bytes([0,1]),15) → bytes([15,14])', 'XOR is reversible: (value ^ key) ^ key equals value.');
  I('Cryptographic hashes', 'Fingerprint a text record', 'sha256_text', 'text', 'Return the lowercase hexadecimal SHA-256 digest of text encoded as UTF-8.',
    'return hashlib.sha256(text.encode("utf-8")).hexdigest()',
    'assert sha256_text("abc") == "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"\nassert sha256_text("") == "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"\nassert sha256_text("é") == hashlib.sha256(bytes([195,169])).hexdigest()', 'sha256_text("abc") begins "ba7816bf...".', 'Hash bytes, then request a hexadecimal string with hexdigest().', 'import hashlib');
  I('Base64 decoding', 'Read an encoded dispatch', 'decode_base64_text', 'encoded', 'Decode valid standard Base64 ASCII text and return its UTF-8 text payload.',
    'return base64.b64decode(encoded, validate=True).decode("utf-8")',
    'assert decode_base64_text("aGVsbG8=") == "hello"\nassert decode_base64_text("Y2Fmw6k=") == "café"\nassert decode_base64_text("") == ""', 'decode_base64_text("aGVsbG8=") → "hello"', 'Base64 decoding returns bytes; a second decoding step interprets UTF-8.', 'import base64');
  I('Compression', 'Package a repetitive report', 'compress_text', 'text', 'Return zlib-compressed bytes for the UTF-8 encoding of text. The result must decompress to the original text.',
    'return zlib.compress(text.encode("utf-8"))',
    'assert zlib.decompress(compress_text("café" * 20)).decode("utf-8") == "café" * 20\nassert len(compress_text("x" * 1000)) < 100\nassert zlib.decompress(compress_text("")) == b""', 'Repeated text compresses into a smaller byte payload.', 'Encode text to bytes before passing it to the compression library.', 'import zlib');
  I('URL query parsing', 'Read repeated search filters', 'query_filters', 'query', 'Parse a URL query string into a dictionary of lists. Preserve repeated keys and blank values, and decode percent escapes and plus-as-space.',
    'return parse_qs(query, keep_blank_values=True)',
    'assert query_filters("tag=red&tag=blue&q=case+file&empty=") == {"tag":["red","blue"],"q":["case file"],"empty":[""]}\nassert query_filters("") == {}\nassert query_filters("name=caf%C3%A9") == {"name":["café"]}', 'tag=red&tag=blue → {"tag":["red","blue"]}', 'parse_qs already handles repeated values and URL decoding.', 'from urllib.parse import parse_qs');
  I('URL reconstruction', 'Append a search parameter', 'append_query', 'url, key, value', 'Append one query parameter to url, preserving existing parameter order and any fragment. Encode the new key and value correctly.',
    'parts = urlsplit(url)\npairs = parse_qsl(parts.query, keep_blank_values=True)\npairs.append((key, value))\nreturn urlunsplit((parts.scheme, parts.netloc, parts.path, urlencode(pairs), parts.fragment))',
    'assert append_query("https://x.test/a?q=1#top", "q", "a b") == "https://x.test/a?q=1&q=a+b#top"\nassert append_query("/cases", "name", "A&B") == "/cases?name=A%26B"', 'Append q=a b without losing #top or an existing q parameter.', 'Split the URL into components; only rebuild the query component.', 'from urllib.parse import urlsplit, urlunsplit, parse_qsl, urlencode');
  I('Decimal arithmetic', 'Round currency without binary drift', 'invoice_total', 'prices, tax', 'prices and tax are decimal strings. Sum prices, multiply by 1 + tax, and return a two-decimal string rounded with ROUND_HALF_UP.',
    'total = sum((Decimal(price) for price in prices), Decimal("0")) * (1 + Decimal(tax))\nreturn format(total.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP), ".2f")',
    'assert invoice_total(["0.10","0.20"], "0") == "0.30"\nassert invoice_total(["1.005"], "0") == "1.01"\nassert invoice_total([], "0.18") == "0.00"', 'invoice_total(["1.005"], "0") → "1.01"', 'Construct Decimal from strings to avoid introducing binary floating-point approximation.', 'from decimal import Decimal, ROUND_HALF_UP');
  I('Exact fractions', 'Combine fractional allocations', 'sum_fractions', 'pairs', 'Sum (numerator, nonzero_denominator) pairs exactly and return the reduced (numerator, denominator), with positive denominator.',
    'total = sum((Fraction(n, d) for n, d in pairs), Fraction(0))\nreturn total.numerator, total.denominator',
    'assert sum_fractions([(1,2),(1,3)]) == (5,6)\nassert sum_fractions([(1,-2),(1,2)]) == (0,1)\nassert sum_fractions([]) == (0,1)', 'sum_fractions([(1,2),(1,3)]) → (5,6)', 'Fraction automatically reduces results and normalizes denominator signs.', 'from fractions import Fraction');
  I('Itertools accumulation', 'Compound daily multipliers', 'running_products', 'values', 'Return the cumulative product after each item in a numeric iterable. Return [] for empty input.',
    'return list(accumulate(values, operator.mul))',
    'assert running_products([2,3,4]) == [2,6,24]\nassert running_products([2,0,5]) == [2,0,0]\nassert running_products(iter([])) == []', 'running_products([2,3,4]) → [2,6,24]', 'accumulate accepts a binary combining function; multiplication replaces its usual addition.', 'from itertools import accumulate\nimport operator');
  I('Pairwise route lengths', 'Distance along the patrol route', 'route_length', 'points', 'Sum Euclidean distances between consecutive (x, y) points. Empty and singleton routes have length 0.',
    'return sum(math.hypot(b[0] - a[0], b[1] - a[1]) for a, b in pairwise(points))',
    'assert route_length([(0,0),(3,4),(6,4)]) == 8\nassert route_length([]) == 0\nassert route_length([(2,2)]) == 0', 'route_length([(0,0),(3,4),(6,4)]) → 8', 'pairwise yields neighboring points, and hypot computes each segment’s length.', 'from itertools import pairwise\nimport math');
  I('Sessionization', 'Split radio traffic into sessions', 'split_sessions', 'timestamps, max_gap', 'Given ascending numeric timestamps, return groups where consecutive gaps are at most max_gap. A larger gap begins a new session.',
    'sessions = []\nfor timestamp in timestamps:\n    if not sessions or timestamp - sessions[-1][-1] > max_gap:\n        sessions.append([timestamp])\n    else:\n        sessions[-1].append(timestamp)\nreturn sessions',
    'assert split_sessions([1,3,5,12,13,20], 2) == [[1,3,5],[12,13],[20]]\nassert split_sessions([], 2) == []\nassert split_sessions([1,1,2], 0) == [[1,1],[2]]', 'Gaps of 2 stay together; a gap of 7 starts a new session.', 'Compare each timestamp to the last timestamp of the current session.');
  I('Permutations', 'Distinct badge arrangements', 'badge_arrangements', 'letters, size', 'Return sorted unique strings formed by permutations of size characters without reusing positions. Input letters may repeat; size is nonnegative.',
    'return sorted({"".join(parts) for parts in permutations(letters, size)})',
    'assert badge_arrangements("aab", 2) == ["aa","ab","ba"]\nassert badge_arrangements("ab", 0) == [""]\nassert badge_arrangements("ab", 3) == []', 'badge_arrangements("aab",2) → ["aa","ab","ba"]', 'Permutations distinguish input positions; a set removes duplicate resulting strings.', 'from itertools import permutations');
  I('Cartesian products', 'Every equipment configuration', 'configurations', 'options', 'Return the Cartesian product of a list of option lists as tuples in product order. No option lists yields [()]. An empty option list yields [].',
    'return list(product(*options))',
    'assert configurations([["red","blue"],[1,2]]) == [("red",1),("red",2),("blue",1),("blue",2)]\nassert configurations([]) == [()]\nassert configurations([[1],[]]) == []', 'Two colors and two sizes produce four configurations.', 'Unpack the option lists as separate arguments to product.', 'from itertools import product');
  I('Sliding windows', 'Overlapping transcript phrases', 'ngrams', 'items, n', 'Return all complete consecutive n-item tuples from a list, in order. n is positive.',
    'return [tuple(items[i:i + n]) for i in range(len(items) - n + 1)]',
    'assert ngrams(["a","b","c"], 2) == [("a","b"),("b","c")]\nassert ngrams([1], 2) == []\nassert ngrams([1,2], 1) == [(1,),(2,)]', 'ngrams(["a","b","c"],2) → [("a","b"),("b","c")]', 'A sliding window advances one position rather than jumping by its width.');
  I('Recursive filtering', 'Sum nested integer evidence', 'sum_nested_integers', 'value', 'Recursively sum integer leaves in nested lists and tuples. Ignore all other values, including bool even though bool subclasses int.',
    'if type(value) is int:\n    return value\nif isinstance(value, (list, tuple)):\n    return sum(sum_nested_integers(item) for item in value)\nreturn 0',
    'assert sum_nested_integers([1,(2,[3,"4"]),True,2.5]) == 6\nassert sum_nested_integers(7) == 7\nassert sum_nested_integers({"a":5}) == 0', 'sum_nested_integers([1,(2,[3]),True]) → 6', 'Use type(value) is int when bool must be excluded from integer handling.');
  I('Dynamic programming', 'Routes up the staircase', 'stair_routes', 'steps', 'Count ordered ways to climb a nonnegative number of steps using moves of 1, 2, or 3. There is one way to climb zero steps: make no moves.',
    'ways = [0] * (steps + 1)\nways[0] = 1\nfor total in range(1, steps + 1):\n    ways[total] = sum(ways[total - move] for move in (1,2,3) if total >= move)\nreturn ways[steps]',
    'assert stair_routes(0) == 1\nassert stair_routes(3) == 4\nassert stair_routes(4) == 7\nassert stair_routes(10) == 274', 'stair_routes(4) → 7', 'Each answer combines the counts for taking a final move of 1, 2, or 3.');
  I('Stateful closures', 'A running-average tracker', 'make_average', '', 'Return a function that accepts one number, adds it to private history, and returns the mean of all numbers received so far. Trackers must be independent.',
    'total = count = 0\ndef update(value):\n    nonlocal total, count\n    total += value\n    count += 1\n    return total / count\nreturn update',
    'a, b = make_average(), make_average()\nassert a(2) == 2\nassert a(4) == 3\nassert b(10) == 10\nassert a(9) == 5', 'tracker(2) → 2, then tracker(4) → 3.', 'A closure can retain a running total and count without storing every value.');
  I('Retry control flow', 'Retry an unreliable reader', 'retry_call', 'fn, attempts', 'Call no-argument fn until it succeeds or attempts calls have failed. Retry only ValueError. On the final failure re-raise that exception; other exceptions propagate immediately. attempts is positive.',
    'for attempt in range(attempts):\n    try:\n        return fn()\n    except ValueError:\n        if attempt == attempts - 1:\n            raise',
    'calls = []\ndef flaky():\n    calls.append(1)\n    if len(calls) < 3:\n        raise ValueError("retry")\n    return 7\nassert retry_call(flaky, 3) == 7\nassert len(calls) == 3\ntry:\n    retry_call(lambda: int("bad"), 2)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("Final failure must propagate")', 'A reader failing twice then returning 7 succeeds on attempt three.', 'A bare raise inside except preserves the original exception.');
  I('Natural sorting', 'Sort numbered evidence files', 'natural_sort', 'names', 'Return names sorted case-sensitively with ASCII digit runs compared as integers. Equal keys preserve original order. Inputs have comparable text/digit structure.',
    'def key(name):\n    return [int(part) if part.isdigit() else part for part in re.split(r"([0-9]+)", name)]\nreturn sorted(names, key=key)',
    'assert natural_sort(["file10","file2","file1"]) == ["file1","file2","file10"]\nassert natural_sort(["x02","x2","x1"]) == ["x1","x02","x2"]\nassert natural_sort([]) == []', 'file1, file2, file10 sort in numerical order.', 'Split digit runs into numeric key components instead of comparing their text.', 'import re');
  I('Version comparison', 'Compare archive schema versions', 'compare_versions', 'first, second', 'Compare dot-separated nonnegative integer versions. Ignore trailing zero components. Return -1, 0, or 1 for first less than, equal to, or greater than second.',
    'a, b = [int(x) for x in first.split(".")], [int(x) for x in second.split(".")]\nsize = max(len(a), len(b))\na += [0] * (size - len(a))\nb += [0] * (size - len(b))\nreturn (a > b) - (a < b)',
    'assert compare_versions("1.2", "1.2.0") == 0\nassert compare_versions("1.10", "1.2") == 1\nassert compare_versions("2", "2.0.1") == -1', 'compare_versions("1.10","1.2") → 1', 'Compare integer components after padding the shorter version with zeros.');
  I('Nearest values', 'Find the closest timestamp', 'nearest_value', 'values, target', 'For an ascending nonempty numeric list, return the value closest to target. Break equal-distance ties toward the smaller value.',
    'index = bisect_left(values, target)\nif index == 0:\n    return values[0]\nif index == len(values):\n    return values[-1]\nreturn values[index - 1] if target - values[index - 1] <= values[index] - target else values[index]',
    'assert nearest_value([1,5,9], 7) == 5\nassert nearest_value([1,5,9], 8) == 9\nassert nearest_value([2], -10) == 2\nassert nearest_value([1,5], 20) == 5', 'nearest_value([1,5,9],7) → 5', 'Binary search narrows the candidates to the values immediately before and after insertion.', 'from bisect import bisect_left');
  I('Calendar calculations', 'Count monthly briefing days', 'weekday_count', 'year, month, weekday', 'Count occurrences of weekday in the specified Gregorian month. weekday is Monday=0 through Sunday=6.',
    'days = calendar.monthrange(year, month)[1]\nreturn sum(date(year, month, day).weekday() == weekday for day in range(1, days + 1))',
    'assert weekday_count(2024, 2, 3) == 5\nassert weekday_count(2024, 2, 0) == 4\nassert weekday_count(2023, 2, 2) == 4', 'February 2024 has five Thursdays.', 'monthrange provides the correct number of days, including leap-year February.', 'import calendar\nfrom datetime import date');
  I('INI configuration', 'Load precinct configuration', 'ini_section', 'text, section', 'Parse INI text and return the requested section as a dictionary with lowercase keys. Include DEFAULT values; disable interpolation. Return {} if the section is absent.',
    'parser = configparser.ConfigParser(interpolation=None)\nparser.read_string(text)\nreturn dict(parser[section]) if parser.has_section(section) else {}',
    'text = "[DEFAULT]" + chr(10) + "Zone=N" + chr(10) + "[unit]" + chr(10) + "Badge=7" + chr(10) + "Rate=50%"\nassert ini_section(text, "unit") == {"zone":"N","badge":"7","rate":"50%"}\nassert ini_section(text, "missing") == {}', 'DEFAULT values are inherited by the selected section.', 'ConfigParser normalizes option names; disabling interpolation keeps literal percent signs.', 'import configparser');
  I('Column formatting', 'A readable briefing table', 'format_table', 'rows', 'Return text rows with string cells left-aligned to each column’s maximum width, separated by " | ". Strip trailing whitespace from each output line. Input rows have equal length; empty rows list returns an empty string.',
    'if not rows:\n    return ""\nwidths = [max(len(str(row[i])) for row in rows) for i in range(len(rows[0]))]\nreturn chr(10).join(" | ".join(str(cell).ljust(widths[i]) for i, cell in enumerate(row)).rstrip() for row in rows)',
    'assert format_table([["ID","Name"],[7,"Jo"],[12,"Mira"]]) == "ID | Name" + chr(10) + "7  | Jo" + chr(10) + "12 | Mira"\nassert format_table([]) == ""\nassert format_table([["a"],["long"]]) == "a" + chr(10) + "long"', 'Shorter cells are padded to align the next column.', 'Compute column widths first, then render every row with those shared widths.');

  // ADVANCED — py-221 through py-300.
  A('Function signatures', 'Bind a complete call', 'bound_arguments', 'fn, args, kwargs', 'Bind args and kwargs to fn’s signature, apply all default values, and return a plain dictionary of parameter names to values. Let invalid calls raise TypeError.',
    'bound = inspect.signature(fn).bind(*args, **kwargs)\nbound.apply_defaults()\nreturn dict(bound.arguments)',
    'def sample(a, b=3, *extra, flag=False, **options):\n    pass\nassert bound_arguments(sample, [1], {}) == {"a":1,"b":3,"extra":(),"flag":False,"options":{}}\nassert bound_arguments(sample, [1,2,4], {"x":7})["options"] == {"x":7}\ntry:\n    bound_arguments(sample, [], {})\nexcept TypeError:\n    pass\nelse:\n    raise AssertionError("Missing argument must fail")', 'Binding fn(a, b=3) with a=1 supplies b=3.', 'Signature.bind validates call compatibility without invoking the function; apply_defaults fills optional parameters.', 'import inspect');
  raw('Expiring caches', 'Evidence cache with a deadline', 'Implement TTLCache(clock), where clock() returns numeric time. put(key, value, ttl) stores a value until clock() + ttl. get(key) returns it before expiry, otherwise removes it and raises KeyError. Expiry is exclusive: a value is expired exactly at its deadline.',
    'class TTLCache:\n    def __init__(self, clock):\n        pass\n    def put(self, key, value, ttl):\n        pass\n    def get(self, key):\n        pass',
    'class TTLCache:\n    def __init__(self, clock):\n        self.clock, self.data = clock, {}\n    def put(self, key, value, ttl):\n        self.data[key] = (value, self.clock() + ttl)\n    def get(self, key):\n        value, expires = self.data[key]\n        if self.clock() >= expires:\n            del self.data[key]\n            raise KeyError(key)\n        return value',
    'now = [0]\ncache = TTLCache(lambda: now[0])\ncache.put("a", None, 5)\nassert cache.get("a") is None\nnow[0] = 5\ntry:\n    cache.get("a")\nexcept KeyError:\n    pass\nelse:\n    raise AssertionError("Expired value returned")\ncache.put("a", 7, 2)\nassert cache.get("a") == 7', 'A value stored at time 0 with ttl=5 expires at time 5.', 'Injecting a clock makes expiration deterministic and easy to test.');
  raw('Cached properties', 'Compute an expensive report once', 'Implement Report(values), copying values into a list. Its cached_property total returns sum(values), increments computations when calculated, and caches the result. computations starts at 0. Deleting report.total must allow a fresh calculation.',
    'from functools import cached_property\n\nclass Report:\n    def __init__(self, values):\n        pass\n    @cached_property\n    def total(self):\n        pass',
    'from functools import cached_property\n\nclass Report:\n    def __init__(self, values):\n        self.values = list(values)\n        self.computations = 0\n    @cached_property\n    def total(self):\n        self.computations += 1\n        return sum(self.values)',
    'report = Report([1,2])\nassert report.computations == 0\nassert report.total == 3 and report.total == 3\nassert report.computations == 1\nreport.values.append(4)\nassert report.total == 3\ndel report.total\nassert report.total == 7 and report.computations == 2', 'A cached total stays fixed until the property is deleted.', 'cached_property writes the computed value to the instance dictionary, so later reads bypass the calculation.');
  raw('Dataclass factories', 'Independent report attachments', 'Define dataclass FieldReport with case_id: int and attachments: list defaulting to a fresh empty list for each instance. Add attach(name), which appends a name and returns the new attachment count.',
    'from dataclasses import dataclass, field\n\n@dataclass\nclass FieldReport:\n    # Define fields and attach\n    pass',
    'from dataclasses import dataclass, field\n\n@dataclass\nclass FieldReport:\n    case_id: int\n    attachments: list = field(default_factory=list)\n    def attach(self, name):\n        self.attachments.append(name)\n        return len(self.attachments)',
    'a, b = FieldReport(1), FieldReport(2)\nassert a.attach("photo") == 1\nassert a.attach("note") == 2\nassert b.attachments == []\nassert a.attachments == ["photo","note"]\nassert FieldReport(3, ["x"]).attach("y") == 2', 'Attachments added to one report never appear in a second report.', 'Use default_factory=list, not a shared list value, for mutable dataclass defaults.');
  raw('Class descriptors', 'A property for the whole class', 'Implement classproperty as a descriptor decorator. A decorated method receives the actual owner class and returns a computed property accessible through both class and instance. Inherited use must receive the subclass.',
    'class classproperty:\n    def __init__(self, fn):\n        pass\n    def __get__(self, instance, owner=None):\n        pass',
    'class classproperty:\n    def __init__(self, fn):\n        self.fn = fn\n    def __get__(self, instance, owner=None):\n        return self.fn(owner)',
    'class Unit:\n    code = "A"\n    @classproperty\n    def label(cls):\n        return "unit:" + cls.code\nclass Special(Unit):\n    code = "B"\nassert Unit.label == "unit:A"\nassert Unit().label == "unit:A"\nassert Special.label == "unit:B"', 'A subclass gets a label computed from its own class attributes.', 'The owner argument of __get__ identifies the class used to access the descriptor.');
  raw('Slots', 'Restrict coordinate storage', 'Implement SlottedPoint(x, y) using __slots__ for exactly x and y. It must have no instance __dict__, and assigning another attribute must raise AttributeError. Provide as_tuple() returning (x, y).',
    'class SlottedPoint:\n    # Define slots, initialization, and as_tuple\n    pass',
    'class SlottedPoint:\n    __slots__ = ("x", "y")\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n    def as_tuple(self):\n        return self.x, self.y',
    'point = SlottedPoint(2, 3)\nassert point.as_tuple() == (2,3)\nassert not hasattr(point, "__dict__")\npoint.x = 7\nassert point.as_tuple() == (7,3)\ntry:\n    point.z = 4\nexcept AttributeError:\n    pass\nelse:\n    raise AssertionError("Unexpected attribute accepted")', 'SlottedPoint permits x and y but rejects z.', '__slots__ reserves named storage and prevents an ordinary instance dictionary when the base class has none.');
  raw('Attribute fallback', 'Read dictionary fields as attributes', 'Implement RecordView(mapping), retaining mapping as _mapping. Missing normal attributes should look up mapping keys via __getattr__. Missing keys must become AttributeError, not KeyError. Mapping mutations must remain visible.',
    'class RecordView:\n    def __init__(self, mapping):\n        pass\n    def __getattr__(self, name):\n        pass',
    'class RecordView:\n    def __init__(self, mapping):\n        self._mapping = mapping\n    def __getattr__(self, name):\n        try:\n            return self._mapping[name]\n        except KeyError as error:\n            raise AttributeError(name) from error',
    'data = {"case_id":7,"optional":None}\nview = RecordView(data)\nassert view.case_id == 7 and view.optional is None\ndata["case_id"] = 9\nassert view.case_id == 9\nassert not hasattr(view, "missing")', 'view.case_id reflects the underlying mapping value.', '__getattr__ runs only after normal attribute lookup fails; translate missing keys to AttributeError.');
  raw('Sequence protocol', 'A lazy arithmetic sequence', 'Implement ArithmeticSequence(start, step, count) with nonnegative count. Support len(), integer indexing including negatives, and slicing that returns a list. Out-of-range integer indices raise IndexError. Values follow start + step * index.',
    'class ArithmeticSequence:\n    def __init__(self, start, step, count):\n        pass\n    def __len__(self):\n        pass\n    def __getitem__(self, index):\n        pass',
    'class ArithmeticSequence:\n    def __init__(self, start, step, count):\n        self.start, self.step, self.count = start, step, count\n    def __len__(self):\n        return self.count\n    def __getitem__(self, index):\n        if isinstance(index, slice):\n            return [self.start + self.step * i for i in range(*index.indices(self.count))]\n        if index < 0:\n            index += self.count\n        if not 0 <= index < self.count:\n            raise IndexError(index)\n        return self.start + self.step * index',
    'sequence = ArithmeticSequence(2, 3, 4)\nassert len(sequence) == 4\nassert sequence[-1] == 11\nassert sequence[1:4:2] == [5,11]\nassert sequence[::-1] == [11,8,5,2]\ntry:\n    sequence[4]\nexcept IndexError:\n    pass\nelse:\n    raise AssertionError("Index should fail")', 'ArithmeticSequence(2,3,4) represents [2,5,8,11].', 'slice.indices normalizes omitted, negative, and oversized slice bounds.');
  raw('Operator overloading', 'Vector operations for patrols', 'Implement Vector2(x, y). Adding two Vector2 objects returns a new Vector2; @ returns their dot product. For unsupported operand types, the corresponding special method returns NotImplemented. Expose x and y attributes.',
    'class Vector2:\n    def __init__(self, x, y):\n        pass\n    def __add__(self, other):\n        pass\n    def __matmul__(self, other):\n        pass',
    'class Vector2:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n    def __add__(self, other):\n        if not isinstance(other, Vector2):\n            return NotImplemented\n        return Vector2(self.x + other.x, self.y + other.y)\n    def __matmul__(self, other):\n        if not isinstance(other, Vector2):\n            return NotImplemented\n        return self.x * other.x + self.y * other.y',
    'a, b = Vector2(1,2), Vector2(3,4)\nc = a + b\nassert (c.x,c.y) == (4,6)\nassert a @ b == 11\nassert (a.x,a.y) == (1,2)\nassert a.__add__(4) is NotImplemented\nassert a.__matmul__(4) is NotImplemented', 'Vector2(1,2) @ Vector2(3,4) → 11', 'Returning NotImplemented lets Python try the other operand’s reflected operation.');
  raw('Custom mappings', 'Case-insensitive evidence metadata', 'Implement CaseInsensitiveMap as a MutableMapping with no-argument initialization. Normalize every string key using casefold for storage, lookup, deletion, and membership. Iteration exposes normalized keys. Implement the five required abstract mapping methods.',
    'from collections.abc import MutableMapping\n\nclass CaseInsensitiveMap(MutableMapping):\n    # Implement mapping methods\n    pass',
    'from collections.abc import MutableMapping\n\nclass CaseInsensitiveMap(MutableMapping):\n    def __init__(self):\n        self.data = {}\n    def __getitem__(self, key):\n        return self.data[key.casefold()]\n    def __setitem__(self, key, value):\n        self.data[key.casefold()] = value\n    def __delitem__(self, key):\n        del self.data[key.casefold()]\n    def __iter__(self):\n        return iter(self.data)\n    def __len__(self):\n        return len(self.data)',
    'mapping = CaseInsensitiveMap()\nmapping["Badge"] = 7\nmapping["BADGE"] = 9\nassert mapping["badge"] == 9 and len(mapping) == 1\nassert list(mapping) == ["badge"]\nmapping.update({"Zone":"N"})\nassert "ZONE" in mapping\ndel mapping["zOnE"]\nassert "zone" not in mapping', 'Badge, BADGE, and badge refer to the same entry.', 'MutableMapping derives useful operations from __getitem__, __setitem__, __delitem__, __iter__, and __len__.');
  A('Transactional contexts', 'Rollback a failed record edit', 'transaction', 'mapping', 'Implement a context manager that yields mapping. Commit changes on success; on any Exception, restore a deep snapshot of its original contents and re-raise. Preserve the identity of the mapping object.',
    'snapshot = copy.deepcopy(mapping)\ntry:\n    yield mapping\nexcept Exception:\n    mapping.clear()\n    mapping.update(snapshot)\n    raise',
    'data = {"items":[1]}\nwith transaction(data) as same:\n    assert same is data\n    data["items"].append(2)\nassert data == {"items":[1,2]}\ntry:\n    with transaction(data):\n        data["items"].append(3)\n        data["new"] = True\n        raise ValueError("abort")\nexcept ValueError:\n    pass\nassert data == {"items":[1,2]}', 'Successful edits remain; failed nested edits roll back.', 'Take a deep copy and restore through clear/update to retain the mapping’s identity.', 'import copy\nfrom contextlib import contextmanager\n\n@contextmanager');
  A('ExitStack', 'Coordinate multiple evidence resources', 'with_resources', 'managers, callback', 'Enter each context manager in order, pass a list of their entered values to callback, and return its result. Always exit contexts in reverse order, including when callback raises.',
    'with ExitStack() as stack:\n    values = [stack.enter_context(manager) for manager in managers]\n    return callback(values)',
    'from contextlib import contextmanager\nevents = []\n@contextmanager\ndef resource(name):\n    events.append("enter:" + name)\n    try:\n        yield name\n    finally:\n        events.append("exit:" + name)\nassert with_resources([resource("a"),resource("b")], lambda values: "".join(values)) == "ab"\nassert events == ["enter:a","enter:b","exit:b","exit:a"]\nassert with_resources([], len) == 0', 'Resources a and b are entered a,b and exited b,a.', 'ExitStack manages a dynamic number of context managers with normal with-block cleanup.', 'from contextlib import ExitStack');
  A('Generator send', 'A two-way running accumulator', 'accumulator', '', 'Return a generator that initially yields 0. Sending a number adds it to the total and yields the new total; sending None resets the total to 0.',
    'total = 0\nvalue = yield total\nwhile True:\n    total = 0 if value is None else total + value\n    value = yield total',
    'stream = accumulator()\nassert next(stream) == 0\nassert stream.send(3) == 3\nassert stream.send(-1) == 2\nassert stream.send(None) == 0\nassert stream.send(8) == 8\nstream.close()', 'next → 0; send(3) → 3; send(None) → 0.', 'The expression yield both emits a value and receives the next sent value.');
  A('Generator return values', 'Stream records with a final total', 'stream_and_total', 'values', 'Yield every numeric value from the input iterable in order, then return their sum as the generator’s StopIteration.value.',
    'total = 0\nfor value in values:\n    total += value\n    yield value\nreturn total',
    'stream = stream_and_total([2,3,-1])\nassert next(stream) == 2\nassert next(stream) == 3\nassert next(stream) == -1\ntry:\n    next(stream)\nexcept StopIteration as end:\n    assert end.value == 4\nelse:\n    raise AssertionError("Generator must end")\ntry:\n    next(stream_and_total([]))\nexcept StopIteration as end:\n    assert end.value == 0', 'The yielded sequence is [2,3,-1], with final return value 4.', 'A generator return value is carried by the StopIteration exception rather than yielded as another element.');
  A('Iterator duplication', 'Independent readers of one stream', 'fork_stream', 'iterable', 'Return two independent lazy iterators over the same input using itertools.tee. Creating them must not consume input; consuming either must not skip values for the other.',
    'return tee(iterable, 2)',
    'seen = []\ndef source():\n    for value in range(3):\n        seen.append(value)\n        yield value\na, b = fork_stream(source())\nassert seen == []\nassert next(a) == 0\nassert next(a) == 1\nassert next(b) == 0\nassert list(b) == [1,2]\nassert list(a) == [2]', 'One reader can advance ahead while the second still sees all values.', 'tee buffers values consumed by the leading iterator until the other reader catches up.', 'from itertools import tee');
  raw('Single dispatch', 'Format evidence by its type', 'Define format_evidence using functools.singledispatch. Integers return "int:N", strings return "text:VALUE", and lists return "list:" plus comma-joined recursive formatting of their elements. Unsupported types raise TypeError. Booleans may use integer dispatch.',
    'from functools import singledispatch\n\n@singledispatch\ndef format_evidence(value):\n    pass',
    'from functools import singledispatch\n\n@singledispatch\ndef format_evidence(value):\n    raise TypeError(type(value).__name__)\n\n@format_evidence.register(int)\ndef _(value):\n    return f"int:{value}"\n\n@format_evidence.register(str)\ndef _(value):\n    return "text:" + value\n\n@format_evidence.register(list)\ndef _(value):\n    return "list:" + ",".join(format_evidence(item) for item in value)',
    'assert format_evidence(7) == "int:7"\nassert format_evidence("key") == "text:key"\nassert format_evidence([1,"x",[]]) == "list:int:1,text:x,list:"\nassert int in format_evidence.registry\ntry:\n    format_evidence(1.5)\nexcept TypeError:\n    pass\nelse:\n    raise AssertionError("Unsupported type accepted")', 'A mixed list is formatted by dispatching each element to its registered handler.', 'singledispatch chooses an implementation from the first argument’s type.');
  A('Rate-limiting decorators', 'Limit a burst of dispatches', 'limit_calls', 'maximum, window, clock', 'Return a decorator allowing at most maximum calls per fixed window of positive duration. A window begins on the first call. At elapsed time >= window, reset the count. Rejected calls raise RuntimeError without invoking the wrapped function. Preserve function metadata.',
    'def decorate(fn):\n    start = None\n    used = 0\n    @wraps(fn)\n    def wrapped(*args, **kwargs):\n        nonlocal start, used\n        now = clock()\n        if start is None or now - start >= window:\n            start, used = now, 0\n        if used >= maximum:\n            raise RuntimeError("Rate limit exceeded")\n        used += 1\n        return fn(*args, **kwargs)\n    return wrapped\nreturn decorate',
    'now = [0]\n@limit_calls(2, 5, lambda: now[0])\ndef dispatch(value):\n    return value * 2\nassert dispatch(2) == 4\nassert dispatch(3) == 6\ntry:\n    dispatch(4)\nexcept RuntimeError:\n    pass\nelse:\n    raise AssertionError("Third call must be limited")\nnow[0] = 5\nassert dispatch(4) == 8\nassert dispatch.__name__ == "dispatch"', 'Two calls are accepted per five-unit fixed window.', 'Keep window start and usage count in the closure, and check the limit before invocation.', 'from functools import wraps');
  A('Backoff decorators', 'Retry with a measurable schedule', 'backoff', 'attempts, delay, sleep', 'Return a decorator retrying ValueError up to positive attempts times. Between failures call sleep(delay * 2**retry_index), starting at index 0. Do not sleep after the final failure or a success. Preserve metadata.',
    'def decorate(fn):\n    @wraps(fn)\n    def wrapped(*args, **kwargs):\n        for attempt in range(attempts):\n            try:\n                return fn(*args, **kwargs)\n            except ValueError:\n                if attempt == attempts - 1:\n                    raise\n                sleep(delay * 2 ** attempt)\n    return wrapped\nreturn decorate',
    'waits, calls = [], []\n@backoff(4, 0.5, waits.append)\ndef fetch():\n    calls.append(1)\n    if len(calls) < 3:\n        raise ValueError("retry")\n    return 9\nassert fetch() == 9\nassert waits == [0.5,1.0]\nassert len(calls) == 3\nassert fetch.__name__ == "fetch"', 'Two failures schedule waits of 0.5 and 1.0 before a successful third attempt.', 'Inject sleep to test the schedule instantly without real waiting.', 'from functools import wraps');
  A('Function composition', 'Build a processing pipeline', 'compose', '*functions', 'Return a one-argument function applying supplied functions right-to-left. With no functions, return an identity function. Propagate exceptions naturally.',
    'def combined(value):\n    for fn in reversed(functions):\n        value = fn(value)\n    return value\nreturn combined',
    'assert compose(lambda x: x + 1, lambda x: x * 2)(3) == 7\nassert compose(str, abs)(-4) == "4"\nvalue = []\nassert compose()(value) is value', 'compose(add_one, double)(3) → 7.', 'Mathematical composition evaluates the rightmost function first.');
  raw('Partial methods', 'Specialized log methods', 'Implement Logger with an independent entries list per instance. log(level, message) appends (level, message) and returns the new count. Define info and error using functools.partialmethod, prebinding levels "INFO" and "ERROR".',
    'from functools import partialmethod\n\nclass Logger:\n    # Implement log and partial methods\n    pass',
    'from functools import partialmethod\n\nclass Logger:\n    def __init__(self):\n        self.entries = []\n    def log(self, level, message):\n        self.entries.append((level, message))\n        return len(self.entries)\n    info = partialmethod(log, "INFO")\n    error = partialmethod(log, "ERROR")',
    'logger = Logger()\nassert logger.info("ready") == 1\nassert logger.error("missing") == 2\nassert logger.entries == [("INFO","ready"),("ERROR","missing")]\nassert Logger().entries == []\nassert isinstance(Logger.__dict__["info"], partialmethod)', 'logger.info("ready") is equivalent to logger.log("INFO", "ready").', 'partialmethod binds selected arguments while preserving normal instance-method binding.');

  raw('Metaclass namespaces', 'Reject duplicate class fields', 'Implement UniqueNamespace(dict), whose __setitem__ raises TypeError if a key already exists, and UniqueMeta(type), whose __prepare__ returns UniqueNamespace. Classes using the metaclass must reject repeated attribute definitions in their bodies.',
    'class UniqueNamespace(dict):\n    pass\n\nclass UniqueMeta(type):\n    pass',
    'class UniqueNamespace(dict):\n    def __setitem__(self, key, value):\n        if key in self:\n            raise TypeError(f"Duplicate attribute: {key}")\n        super().__setitem__(key, value)\n\nclass UniqueMeta(type):\n    @classmethod\n    def __prepare__(mcls, name, bases, **kwargs):\n        return UniqueNamespace()',
    'class Valid(metaclass=UniqueMeta):\n    first = 1\n    second = 2\nassert Valid.first == 1 and Valid.second == 2\ntry:\n    class Invalid(metaclass=UniqueMeta):\n        field = 1\n        field = 2\nexcept TypeError:\n    pass\nelse:\n    raise AssertionError("Duplicate class attribute was accepted")', 'Defining the same field twice in one class raises TypeError.', '__prepare__ controls the mapping that receives assignments while the class body executes.');
  A('Class decorators', 'Freeze an object after initialization', 'freeze_class', 'cls', 'Decorate an ordinary class so its __init__ may assign attributes, but any later attribute assignment or deletion raises AttributeError. Preserve the original initializer’s arguments. Return the same class.',
    'original_init = cls.__init__\n@wraps(original_init)\ndef initialize(self, *args, **kwargs):\n    object.__setattr__(self, "_frozen", False)\n    original_init(self, *args, **kwargs)\n    object.__setattr__(self, "_frozen", True)\ndef assign(self, name, value):\n    if getattr(self, "_frozen", False):\n        raise AttributeError("Frozen instance")\n    object.__setattr__(self, name, value)\ndef remove(self, name):\n    if getattr(self, "_frozen", False):\n        raise AttributeError("Frozen instance")\n    object.__delattr__(self, name)\ncls.__init__, cls.__setattr__, cls.__delattr__ = initialize, assign, remove\nreturn cls',
    '@freeze_class\nclass Identity:\n    def __init__(self, name, badge=7):\n        self.name, self.badge = name, badge\nitem = Identity("Alex", badge=9)\nassert (item.name,item.badge) == ("Alex",9)\nfor action in [lambda: setattr(item,"name","Jo"), lambda: setattr(item,"new",1), lambda: delattr(item,"badge")]:\n    try:\n        action()\n    except AttributeError:\n        pass\n    else:\n        raise AssertionError("Frozen object was changed")', 'Initialization succeeds; later edits and deletions are rejected.', 'Use object.__setattr__ internally to avoid recursively calling the installed guard.', 'from functools import wraps');
  A('Abstract syntax trees', 'Inventory function calls without running code', 'called_names', 'source', 'Parse Python source and return sorted unique dotted names of called functions. Recognize names and attribute chains rooted at a name, such as numpy.mean. Ignore dynamically indexed or returned callables. Do not execute source.',
    'def dotted(node):\n    if isinstance(node, ast.Name):\n        return node.id\n    if isinstance(node, ast.Attribute):\n        prefix = dotted(node.value)\n        return prefix + "." + node.attr if prefix else None\n    return None\nreturn sorted({name for node in ast.walk(ast.parse(source)) if isinstance(node, ast.Call) and (name := dotted(node.func))})',
    'assert called_names("print(np.mean(data)); obj.run(); print(1)") == ["np.mean","obj.run","print"]\nassert called_names("items[0](); factory()()") == ["factory"]\nassert called_names("x = 7") == []', 'print(np.mean(data)) → ["np.mean","print"].', 'Inspect ast.Call nodes and recursively resolve only statically named attribute chains.', 'import ast');
  A('Restricted expression evaluation', 'Evaluate arithmetic safely', 'arithmetic_value', 'expression', 'Evaluate a Python expression containing only int/float constants, parentheses, binary + - * /, and unary + -. Reject every other AST construct with ValueError. Let arithmetic errors such as division by zero propagate. Do not use eval.',
    'binary = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv}\nunitary = {ast.UAdd: operator.pos, ast.USub: operator.neg}\ndef visit(node):\n    if isinstance(node, ast.Constant) and type(node.value) in (int, float):\n        return node.value\n    if isinstance(node, ast.BinOp) and type(node.op) in binary:\n        return binary[type(node.op)](visit(node.left), visit(node.right))\n    if isinstance(node, ast.UnaryOp) and type(node.op) in unitary:\n        return unitary[type(node.op)](visit(node.operand))\n    raise ValueError("Unsupported expression")\nreturn visit(ast.parse(expression, mode="eval").body)',
    'assert arithmetic_value("-(2 + 3) * 4 / 2") == -10\nassert arithmetic_value("1.5 + +2") == 3.5\nfor expression in ["x + 1", "sum([1,2])", "True", "2 ** 3"]:\n    try:\n        arithmetic_value(expression)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError("Unsupported expression accepted")', 'arithmetic_value("-(2+3)*4/2") → -10.', 'Walk a small whitelist of AST node types and map operators to explicit functions.', 'import ast\nimport operator');
  A('Python tokenization', 'Remove comments without damaging strings', 'without_comments', 'source', 'Return valid Python source with COMMENT tokens removed, preserving strings containing # and executable meaning. Whitespace formatting need not be identical.',
    'tokens = tokenize.generate_tokens(io.StringIO(source).readline)\nreturn tokenize.untokenize((token.type, token.string) for token in tokens if token.type != tokenize.COMMENT)',
    'source = "value = 7 # remove this" + chr(10) + "label = " + repr("# keep this") + chr(10)\nresult = without_comments(source)\nnamespace = {}\nexec(result, namespace)\nassert namespace["value"] == 7 and namespace["label"] == "# keep this"\nassert "remove this" not in result\nassert without_comments("") == ""', 'A # inside a quoted string remains; a real comment disappears.', 'Tokenization understands Python string boundaries; a regex or split on # does not.', 'import io\nimport tokenize');
  A('Exception groups', 'Separate recoverable failures', 'partition_errors', 'error, kind', 'Recursively flatten a BaseExceptionGroup or single exception into two lists: leaves that are instances of kind and all other leaves. Preserve depth-first left-to-right order and the original exception objects.',
    'matching, other = [], []\ndef visit(item):\n    if isinstance(item, BaseExceptionGroup):\n        for child in item.exceptions:\n            visit(child)\n    elif isinstance(item, kind):\n        matching.append(item)\n    else:\n        other.append(item)\nvisit(error)\nreturn matching, other',
    'a, b, c = ValueError("a"), TypeError("b"), ValueError("c")\ngroup = ExceptionGroup("outer", [a, ExceptionGroup("inner", [b,c])])\nmatching, other = partition_errors(group, ValueError)\nassert matching == [a,c] and other == [b]\nassert partition_errors(b, ValueError) == ([],[b])', 'Nested ValueErrors are collected in their original traversal order.', 'Exception groups form trees; recurse into their exceptions attribute and classify only leaves.');
  A('Weak finalizers', 'Record when an object is released', 'finalize_record', 'obj, log, label', 'Register weakref.finalize so label is appended to log when obj is collected. Return the finalizer, which must also support explicit one-time invocation without retaining obj.',
    'return weakref.finalize(obj, log.append, label)',
    'import gc\nclass Item:\n    pass\nlog = []\nitem = Item()\nfinalizer = finalize_record(item, log, "released")\nassert finalizer.alive and log == []\ndel item\ngc.collect()\nassert log == ["released"] and not finalizer.alive\nfinalizer()\nassert log == ["released"]\nsecond = Item()\nmanual = finalize_record(second, log, "manual")\nmanual()\nassert log[-1] == "manual"', 'A finalizer runs once on collection or an explicit call.', 'The callback arguments must not include a strong reference to the object being watched.', 'import weakref');
  A('Module construction', 'Load a generated utility module', 'module_from_source', 'name, source', 'Create a ModuleType, register it under name in sys.modules, execute source in its namespace, and return it. If execution raises any Exception, restore the previous sys.modules entry or remove the newly introduced entry, then re-raise.',
    'missing = object()\nold = sys.modules.get(name, missing)\nmodule = types.ModuleType(name)\nsys.modules[name] = module\ntry:\n    exec(compile(source, name, "exec"), module.__dict__)\nexcept Exception:\n    if old is missing:\n        sys.modules.pop(name, None)\n    else:\n        sys.modules[name] = old\n    raise\nreturn module',
    'name = "_practice_generated_module"\ntry:\n    module = module_from_source(name, "value = 7" + chr(10) + "def double(x): return 2*x")\n    assert module.value == 7 and module.double(4) == 8\n    assert sys.modules[name] is module\n    try:\n        module_from_source(name, "raise ValueError(1)")\n    except ValueError:\n        pass\n    assert sys.modules[name] is module\nfinally:\n    sys.modules.pop(name, None)', 'A failed replacement restores the previously registered module.', 'Register before execution for imports and introspection, then roll back the registration on failure.', 'import sys\nimport types');
  A('Shunting-yard parsing', 'Turn an expression into postfix', 'to_postfix', 'tokens', 'Convert tokenized infix arithmetic to postfix. Tokens are unsigned integer strings, + - * /, or parentheses. Operators are left-associative with normal precedence. Raise ValueError for unknown tokens or unbalanced parentheses; assume otherwise valid syntax.',
    'precedence = {"+":1,"-":1,"*":2,"/":2}\noutput, stack = [], []\nfor token in tokens:\n    if token.isdigit():\n        output.append(token)\n    elif token in precedence:\n        while stack and stack[-1] in precedence and precedence[stack[-1]] >= precedence[token]:\n            output.append(stack.pop())\n        stack.append(token)\n    elif token == "(":\n        stack.append(token)\n    elif token == ")":\n        while stack and stack[-1] != "(":\n            output.append(stack.pop())\n        if not stack:\n            raise ValueError("Unbalanced parentheses")\n        stack.pop()\n    else:\n        raise ValueError("Unknown token")\nwhile stack:\n    token = stack.pop()\n    if token == "(":\n        raise ValueError("Unbalanced parentheses")\n    output.append(token)\nreturn output',
    'assert to_postfix(["2","+","3","*","4"]) == ["2","3","4","*","+"]\nassert to_postfix(["(","2","+","3",")","*","4"]) == ["2","3","+","4","*"]\nassert to_postfix(["8","-","3","-","1"]) == ["8","3","-","1","-"]\ntry:\n    to_postfix(["(","2"])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("Unbalanced expression accepted")', '2 + 3 * 4 becomes 2 3 4 * +.', 'Keep operators on a stack until their precedence allows them to be emitted.');
  A('Merging lazy streams', 'Unify multiple ordered feeds', 'merge_feeds', '*feeds', 'Yield all values from any number of ascending iterables in ascending order, retaining duplicates. The function must be a generator and must not consume feeds before iteration begins.',
    'yield from heapq.merge(*feeds)',
    'import inspect\nassert inspect.isgeneratorfunction(merge_feeds)\nassert list(merge_feeds([1,4], iter([2,4]), [0,9])) == [0,1,2,4,4,9]\nassert list(merge_feeds()) == []\nseen = []\ndef feed():\n    seen.append(1)\n    yield 7\nstream = merge_feeds(feed())\nassert seen == []\nassert next(stream) == 7 and seen == [1]', 'Three sorted feeds become one sorted stream without loading them all first.', 'heapq.merge maintains only the current candidate from each input stream.', 'import heapq');
  raw('Fenwick trees', 'Fast changing prefix totals', 'Implement Fenwick(values) with add(index, delta), prefix(end), and range_sum(start, end). prefix sums indices [0,end); range_sum sums [start,end). Updates and queries should use a binary indexed tree. Assume valid indices and bounds.',
    'class Fenwick:\n    def __init__(self, values):\n        pass\n    def add(self, index, delta):\n        pass\n    def prefix(self, end):\n        pass\n    def range_sum(self, start, end):\n        pass',
    'class Fenwick:\n    def __init__(self, values):\n        self.tree = [0] * (len(values) + 1)\n        for index, value in enumerate(values):\n            self.add(index, value)\n    def add(self, index, delta):\n        index += 1\n        while index < len(self.tree):\n            self.tree[index] += delta\n            index += index & -index\n    def prefix(self, end):\n        total = 0\n        while end > 0:\n            total += self.tree[end]\n            end -= end & -end\n        return total\n    def range_sum(self, start, end):\n        return self.prefix(end) - self.prefix(start)',
    'tree = Fenwick([1,2,3,4])\nassert tree.prefix(0) == 0\nassert tree.prefix(4) == 10\nassert tree.range_sum(1,3) == 5\ntree.add(2, 7)\nassert tree.range_sum(1,4) == 16\nassert tree.prefix(3) == 13\nassert Fenwick([]).prefix(0) == 0', 'Updating one element changes prefix sums without rebuilding the entire array.', 'The low bit index & -index navigates the ranges represented by a binary indexed tree.');
  raw('Tries', 'Autocomplete the alias registry', 'Implement Trie() with insert(word), contains(word), and with_prefix(prefix). Store strings, including the empty string. with_prefix returns all inserted unique matching words in alphabetical order. A prefix alone is not a word unless inserted.',
    'class Trie:\n    def __init__(self):\n        pass\n    def insert(self, word):\n        pass\n    def contains(self, word):\n        pass\n    def with_prefix(self, prefix):\n        pass',
    'class Trie:\n    def __init__(self):\n        self.root = {}\n    def insert(self, word):\n        node = self.root\n        for character in word:\n            node = node.setdefault(character, {})\n        node[None] = True\n    def contains(self, word):\n        node = self.root\n        for character in word:\n            if character not in node:\n                return False\n            node = node[character]\n        return None in node\n    def with_prefix(self, prefix):\n        node = self.root\n        for character in prefix:\n            if character not in node:\n                return []\n            node = node[character]\n        result = []\n        def visit(current, word):\n            if None in current:\n                result.append(word)\n            for character in sorted(key for key in current if key is not None):\n                visit(current[character], word + character)\n        visit(node, prefix)\n        return result',
    'trie = Trie()\nfor word in ["owl","own","ox","owl",""]:\n    trie.insert(word)\nassert trie.contains("owl") is True\nassert trie.contains("ow") is False\nassert trie.contains("") is True\nassert trie.with_prefix("ow") == ["owl","own"]\nassert trie.with_prefix("z") == []\nassert trie.with_prefix("") == ["","owl","own","ox"]', 'The prefix ow suggests owl and own, without treating ow itself as a stored word.', 'Use child dictionaries for characters and a separate terminal marker for complete words.');
  raw('LRU eviction', 'Keep the most recently used evidence', 'Implement LRUCache(capacity), with positive capacity, get(key), and put(key, value). Reads and writes make a key most recently used. Inserting beyond capacity evicts the least recently used key. Missing get raises KeyError.',
    'from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, capacity):\n        pass\n    def get(self, key):\n        pass\n    def put(self, key, value):\n        pass',
    'from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, capacity):\n        self.capacity, self.data = capacity, OrderedDict()\n    def get(self, key):\n        value = self.data[key]\n        self.data.move_to_end(key)\n        return value\n    def put(self, key, value):\n        self.data[key] = value\n        self.data.move_to_end(key)\n        if len(self.data) > self.capacity:\n            self.data.popitem(last=False)',
    'cache = LRUCache(2)\ncache.put("a",1); cache.put("b",2)\nassert cache.get("a") == 1\ncache.put("c",3)\ntry:\n    cache.get("b")\nexcept KeyError:\n    pass\nelse:\n    raise AssertionError("Least recent key was not evicted")\ncache.put("a",9)\nassert cache.get("a") == 9 and cache.get("c") == 3', 'Reading a makes b the eviction candidate when c arrives.', 'OrderedDict.move_to_end tracks recency, and popitem(last=False) removes the oldest entry.');
  A('Stable counting sort', 'Sort bounded priorities without comparisons', 'counting_sort_records', 'records, field, maximum', 'Sort records by integer field values in [0, maximum], preserving input order for ties. Use one bucket per key rather than a comparison sort. Return a new list; do not mutate records.',
    'buckets = [[] for _ in range(maximum + 1)]\nfor record in records:\n    buckets[record[field]].append(record)\nreturn [record for bucket in buckets for record in bucket]',
    'rows = [{"p":2,"id":"a"},{"p":0,"id":"b"},{"p":2,"id":"c"}]\nassert [row["id"] for row in counting_sort_records(rows,"p",2)] == ["b","a","c"]\nassert [row["id"] for row in rows] == ["a","b","c"]\nassert counting_sort_records([],"p",0) == []', 'Equal-priority records retain their original relative order.', 'Appending to ordered buckets gives a stable O(n + maximum) sort.');
  A('Selection algorithms', 'Find a rank without fully sorting', 'quickselect', 'values, k', 'Return the zero-based kth smallest value, counting duplicates. Assume 0 <= k < len(values). Use partition-based selection and leave the input unchanged.',
    'remaining = list(values)\nwhile True:\n    pivot = remaining[len(remaining) // 2]\n    low = [value for value in remaining if value < pivot]\n    equal = [value for value in remaining if value == pivot]\n    if k < len(low):\n        remaining = low\n    elif k < len(low) + len(equal):\n        return pivot\n    else:\n        k -= len(low) + len(equal)\n        remaining = [value for value in remaining if value > pivot]',
    'values = [7,2,5,2,9]\nassert quickselect(values, 0) == 2\nassert quickselect(values, 1) == 2\nassert quickselect(values, 3) == 7\nassert values == [7,2,5,2,9]\nassert quickselect([4], 0) == 4', 'quickselect([7,2,5,2,9],3) → 7.', 'Only continue into the partition containing the desired rank.');
  A('Backtracking', 'Place the nonattacking queens', 'queens_solutions', 'n', 'Return all n-queens solutions as tuples of column indices, one per row, in lexicographic order. No two queens may share a column or diagonal. For n=0 return [()].',
    'solutions = []\ndef place(columns, used, descending, ascending):\n    row = len(columns)\n    if row == n:\n        solutions.append(tuple(columns))\n        return\n    for column in range(n):\n        if column not in used and row - column not in descending and row + column not in ascending:\n            place(columns + [column], used | {column}, descending | {row - column}, ascending | {row + column})\nplace([], set(), set(), set())\nreturn solutions',
    'assert queens_solutions(4) == [(1,3,0,2),(2,0,3,1)]\nassert queens_solutions(1) == [(0,)]\nassert queens_solutions(2) == []\nassert queens_solutions(0) == [()]\nassert len(queens_solutions(5)) == 10', 'A 4×4 board has two valid queen placements.', 'Track occupied columns and both diagonal identifiers while extending partial solutions.');
  A('Grid constraints', 'Validate a partially filled Sudoku', 'valid_sudoku', 'board', 'Return whether board is a 9×9 grid of integers 0–9 with no repeated nonzero value in any row, column, or 3×3 box. Zero represents an empty cell. Malformed boards return False.',
    'if len(board) != 9 or any(len(row) != 9 for row in board):\n    return False\nif any(type(value) is not int or not 0 <= value <= 9 for row in board for value in row):\n    return False\ndef unique(values):\n    filled = [value for value in values if value]\n    return len(filled) == len(set(filled))\nif not all(unique(row) for row in board) or not all(unique(column) for column in zip(*board)):\n    return False\nreturn all(unique(board[r + dr][c + dc] for dr in range(3) for dc in range(3)) for r in (0,3,6) for c in (0,3,6))',
    'board = [[0] * 9 for _ in range(9)]\nassert valid_sudoku(board) is True\nboard[0][0] = board[1][1] = 5\nassert valid_sudoku(board) is False\nboard[1][1] = 0; board[4][0] = 5\nassert valid_sudoku(board) is False\nassert valid_sudoku([[0]]) is False\nboard[4][0] = 0; board[8][8] = 10\nassert valid_sudoku(board) is False', 'Two equal numbers in one box invalidate the board even when rows differ.', 'Reuse a nonzero-uniqueness check for rows, columns, and subgrids.');
  raw('Publish-subscribe architecture', 'An event bus with stable delivery', 'Implement EventBus() with subscribe(event, callback), unsubscribe(event, callback), and emit(event, payload). subscribe appends a listener. unsubscribe removes its first occurrence and returns True, or False if absent. emit invokes a snapshot of listeners in registration order and returns their results, so changes during emission affect only future emissions.',
    'class EventBus:\n    def __init__(self):\n        pass\n    def subscribe(self, event, callback):\n        pass\n    def unsubscribe(self, event, callback):\n        pass\n    def emit(self, event, payload):\n        pass',
    'class EventBus:\n    def __init__(self):\n        self.listeners = {}\n    def subscribe(self, event, callback):\n        self.listeners.setdefault(event, []).append(callback)\n    def unsubscribe(self, event, callback):\n        listeners = self.listeners.get(event, [])\n        try:\n            listeners.remove(callback)\n            return True\n        except ValueError:\n            return False\n    def emit(self, event, payload):\n        return [callback(payload) for callback in list(self.listeners.get(event, []))]',
    'bus = EventBus()\ndef second(value):\n    return value * 2\ndef first(value):\n    bus.unsubscribe("case", second)\n    return value + 1\nbus.subscribe("case", first); bus.subscribe("case", second)\nassert bus.emit("case", 3) == [4,6]\nassert bus.emit("case", 3) == [4]\nassert bus.emit("absent", 0) == []\nassert bus.unsubscribe("case", second) is False', 'Removing a listener during dispatch does not interrupt the current listener snapshot.', 'Copy the listener list before invoking callbacks to make mutation behavior predictable.');
  raw('Finite state machines', 'Enforce the case lifecycle', 'Implement StateMachine(initial, transitions), copying a mapping of (state, event) to next_state. Expose state. send(event) applies a valid transition and returns the new state; invalid transitions raise ValueError and preserve the current state.',
    'class StateMachine:\n    def __init__(self, initial, transitions):\n        pass\n    def send(self, event):\n        pass',
    'class StateMachine:\n    def __init__(self, initial, transitions):\n        self.state = initial\n        self.transitions = dict(transitions)\n    def send(self, event):\n        key = (self.state, event)\n        if key not in self.transitions:\n            raise ValueError("Invalid transition")\n        self.state = self.transitions[key]\n        return self.state',
    'rules = {("open","assign"):"active",("active","solve"):"closed"}\nmachine = StateMachine("open", rules)\nrules.clear()\nassert machine.send("assign") == "active"\ntry:\n    machine.send("assign")\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("Invalid transition accepted")\nassert machine.state == "active"\nassert machine.send("solve") == "closed"', 'open → assign → active → solve → closed; an invalid event leaves state untouched.', 'Check transition existence before changing state, and copy configuration to avoid external mutation.');
  raw('Circular buffers', 'A bounded rolling evidence queue', 'Implement RingBuffer(capacity), requiring positive capacity. append(value) adds to the right and overwrites the oldest item when full. popleft() removes and returns the oldest item or raises IndexError when empty. Support len() and iteration over a snapshot in oldest-first order. Use a fixed-size list with circular indices.',
    'class RingBuffer:\n    def __init__(self, capacity):\n        pass\n    def append(self, value):\n        pass\n    def popleft(self):\n        pass\n    def __len__(self):\n        pass\n    def __iter__(self):\n        pass',
    'class RingBuffer:\n    def __init__(self, capacity):\n        if capacity <= 0:\n            raise ValueError("Capacity must be positive")\n        self.data, self.head, self.size = [None] * capacity, 0, 0\n    def append(self, value):\n        capacity = len(self.data)\n        if self.size == capacity:\n            self.data[self.head] = value\n            self.head = (self.head + 1) % capacity\n        else:\n            self.data[(self.head + self.size) % capacity] = value\n            self.size += 1\n    def popleft(self):\n        if not self.size:\n            raise IndexError("Empty buffer")\n        value = self.data[self.head]\n        self.data[self.head] = None\n        self.head = (self.head + 1) % len(self.data)\n        self.size -= 1\n        return value\n    def __len__(self):\n        return self.size\n    def __iter__(self):\n        return iter([self.data[(self.head + i) % len(self.data)] for i in range(self.size)])',
    'buffer = RingBuffer(3)\nfor value in [1,2,3,4]:\n    buffer.append(value)\nassert list(buffer) == [2,3,4] and len(buffer) == 3\nsnapshot = iter(buffer)\nassert buffer.popleft() == 2\nbuffer.append(5)\nassert list(snapshot) == [2,3,4]\nassert list(buffer) == [3,4,5]\nfor _ in range(3):\n    buffer.popleft()\ntry:\n    buffer.popleft()\nexcept IndexError:\n    pass\nelse:\n    raise AssertionError("Empty removal must fail")', 'With capacity 3, appending 1,2,3,4 leaves [2,3,4].', 'Modulo arithmetic wraps storage indices while head and size describe the logical queue.');
  window.PYTHON_EXTRA_CASES = cases;
})();

/* Advanced graph and dynamic-programming investigations, py-261..300. */
(() => {
 const cases=[];
 function add(topic,title,name,args,brief,code,tests,example,hint,imports=''){
  cases.push({id:'py-'+String(261+cases.length),division:'python',level:'advanced',topic,title,
   description:brief.split('. ')[0]+'.',brief:`Implement ${name}(${args}). ${brief}`,
   starter:`${imports?imports+'\n\n':''}def ${name}(${args}):\n    pass`,
   solution:`${imports?imports+'\n\n':''}def ${name}(${args}):\n${code.split('\n').map(l=>'    '+l).join('\n')}`,
   tests,example,hint,explanation:hint,setup:'',packages:[],tags:[topic,'Algorithms'],minutes:25,xp:250});
 }
 add('Graph traversal','The fewest radio relays','relay_distance','graph, source, target',
  'Return the fewest edges from source to target in a directed adjacency dictionary, or None if unreachable. Missing keys have no outgoing edges; source equals target has distance zero.',
  `queue=deque([(source,0)])
seen={source}
while queue:
    node,distance=queue.popleft()
    if node==target:
        return distance
    for neighbor in graph.get(node,[]):
        if neighbor not in seen:
            seen.add(neighbor)
            queue.append((neighbor,distance+1))
return None`,
  `assert relay_distance({'A':['B','C'],'B':['D'],'C':['D']},'A','D')==2
assert relay_distance({'A':['B']},'B','A') is None
assert relay_distance({},'A','A')==0`,
  'A → B → D gives a relay distance of 2.','Breadth-first search visits vertices in increasing distance. Mark a vertex when enqueueing it.','from collections import deque');
 add('Connected components','Separate communication networks','network_count','graph',
  'Count connected components in a simple undirected adjacency dictionary. Include isolated keys and vertices mentioned only as neighbors. The adjacency is symmetric for every edge.',
  `nodes=set(graph)
for neighbors in graph.values():
    nodes.update(neighbors)
seen=set()
count=0
for node in nodes:
    if node in seen:
        continue
    count+=1
    stack=[node]
    seen.add(node)
    while stack:
        current=stack.pop()
        for neighbor in graph.get(current,[]):
            if neighbor not in seen:
                seen.add(neighbor)
                stack.append(neighbor)
return count`,
  `assert network_count({'A':['B'],'B':['A'],'C':[]})==2
assert network_count({})==0
assert network_count({1:[],2:[],3:[]})==3`,
  'One linked pair plus one isolated vertex → 2 components.','Start a traversal from each still-unvisited vertex; each start identifies one component.');
 add('Cycle detection','A loop in the patrol roads','has_road_cycle','graph',
  'Return whether a simple undirected graph has a cycle. Adjacency lists are symmetric, with no repeated neighbor entries; a self-loop counts as a cycle.',
  `seen=set()
def visit(node,parent):
    seen.add(node)
    for neighbor in graph.get(node,[]):
        if neighbor==parent:
            continue
        if neighbor in seen or visit(neighbor,node):
            return True
    return False
for node in graph:
    if node not in seen and visit(node,object()):
        return True
return False`,
  `assert has_road_cycle({0:[1,2],1:[0,2],2:[0,1]}) is True
assert has_road_cycle({0:[1],1:[0,2],2:[1]}) is False
assert has_road_cycle({0:[0]}) is True
assert has_road_cycle({None:[None]}) is True
assert has_road_cycle({}) is False`,
  'Three roads forming a triangle → True.','In undirected DFS, the edge back to the parent is expected. An already-visited non-parent neighbor reveals a cycle.');
 add('Directed graphs','Circular approval dependencies','has_dependency_cycle','graph',
  'Return whether a directed adjacency dictionary contains a cycle. Include disconnected components and neighbor-only vertices.',
  `colors={}
def visit(node):
    if colors.get(node)==1:
        return True
    if colors.get(node)==2:
        return False
    colors[node]=1
    for neighbor in graph.get(node,[]):
        if visit(neighbor):
            return True
    colors[node]=2
    return False
return any(visit(node) for node in graph if not colors.get(node))`,
  `assert has_dependency_cycle({'a':['b'],'b':['a']}) is True
assert has_dependency_cycle({'a':['b','c'],'b':['c']}) is False
assert has_dependency_cycle({'a':[],'x':['x']}) is True
assert has_dependency_cycle({}) is False`,
  'A depends on B and B depends on A → True.','Use three states: unseen, on the current DFS path, and fully processed. Only an edge into the current path is a back edge.');
 add('Topological sorting','An orderly evidence workflow','workflow_order','graph',
  'Return the lexicographically smallest topological ordering of a directed graph with string vertices, or [] if it has a cycle. Include all keys and neighbors.',
  `indegree={node:0 for node in graph}
for neighbors in graph.values():
    for node in neighbors:
        indegree[node]=indegree.get(node,0)+1
ready=[node for node,degree in indegree.items() if degree==0]
heapq.heapify(ready)
result=[]
while ready:
    node=heapq.heappop(ready)
    result.append(node)
    for neighbor in graph.get(node,[]):
        indegree[neighbor]-=1
        if indegree[neighbor]==0:
            heapq.heappush(ready,neighbor)
return result if len(result)==len(indegree) else []`,
  `assert workflow_order({'b':['d'],'a':['d'],'c':[]})==['a','b','c','d']
assert workflow_order({'a':['b'],'b':['a']})==[]
assert workflow_order({})==[]`,
  'Independent a and b must appear in alphabetical order.','Kahn’s algorithm removes zero-indegree vertices; a min-heap chooses the smallest available vertex.','import heapq');
 add('Weighted shortest paths','The fastest courier route','courier_distances','graph, source',
  'Return a dictionary of shortest distances from source to every reachable vertex. graph maps vertices to (neighbor, nonnegative_weight) pairs. Include source at zero and omit unreachable vertices.',
  `distances={source:0}
counter=0
heap=[(0,counter,source)]
while heap:
    distance,_,node=heapq.heappop(heap)
    if distance!=distances[node]:
        continue
    for neighbor,weight in graph.get(node,[]):
        candidate=distance+weight
        if candidate<distances.get(neighbor,float('inf')):
            distances[neighbor]=candidate
            counter+=1
            heapq.heappush(heap,(candidate,counter,neighbor))
return distances`,
  `assert courier_distances({'A':[('B',5),('C',1)],'C':[('B',2)],'Z':[]},'A')=={'A':0,'B':3,'C':1}
assert courier_distances({0:[(1,0)],1:[(0,0)]},0)=={0:0,1:0}
assert courier_distances({},'X')=={'X':0}`,
  'A→C costs 1 and C→B costs 2, beating a direct cost of 5.','Dijkstra’s algorithm repeatedly expands the smallest known distance and ignores stale heap entries. A tie counter avoids comparing vertices.','import heapq');
 add('Negative edge weights','Discounted transfer routes','discounted_distances','n, edges, source',
  'Vertices are integers 0..n-1; edges are (u,v,weight) directed triples. Return shortest distances from source as a list, using float("inf") when unreachable. Raise ValueError for a reachable negative cycle. Assume n>0 and valid source.',
  `distance=[float('inf')]*n
distance[source]=0
for _ in range(n-1):
    changed=False
    for u,v,weight in edges:
        if distance[u]+weight<distance[v]:
            distance[v]=distance[u]+weight
            changed=True
    if not changed:
        break
if any(distance[u]+weight<distance[v] for u,v,weight in edges):
    raise ValueError('reachable negative cycle')
return distance`,
  `assert discounted_distances(4,[(0,1,4),(1,2,-2),(0,2,5)],0)==[0,4,2,float('inf')]
assert discounted_distances(3,[(1,2,-2),(2,1,1)],0)==[0,float('inf'),float('inf')]
try:
    discounted_distances(2,[(0,1,-1),(1,0,-1)],0)
    assert False
except ValueError:
    pass`,
  'A path costing 4 then -2 has total cost 2.','Bellman–Ford relaxes edges n-1 times. An additional possible relaxation reveals a reachable negative cycle.');
 add('All-pairs shortest paths','Every station to every station','station_matrix','n, edges',
  'Return an n-by-n list of shortest directed path distances from weighted (u,v,w) edges. Diagonal distances are zero; unreachable pairs are infinity. Multiple edges are allowed. There are no negative cycles.',
  `distance=[[float('inf')]*n for _ in range(n)]
for i in range(n):
    distance[i][i]=0
for u,v,w in edges:
    distance[u][v]=min(distance[u][v],w)
for middle in range(n):
    for start in range(n):
        for end in range(n):
            distance[start][end]=min(distance[start][end],distance[start][middle]+distance[middle][end])
return distance`,
  `inf=float('inf')
assert station_matrix(3,[(0,1,2),(1,2,3),(0,2,9)])==[[0,2,5],[inf,0,3],[inf,inf,0]]
assert station_matrix(2,[(0,1,8),(0,1,1)])==[[0,1],[inf,0]]
assert station_matrix(0,[])==[]`,
  '0→1→2 with weights 2 and 3 replaces direct distance 9 with 5.','Floyd–Warshall considers each vertex as an allowed intermediate point; its outer loop must be the intermediate vertex.');
 add('Disjoint sets','Connect the remote outposts','forest_cost','n, edges',
  'For an undirected graph on 0..n-1 with weighted edges (u,v,w), return (minimum_spanning_forest_cost, selected_edge_count). Disconnected graphs and negative weights are allowed.',
  `parent=list(range(n))
def find(node):
    while parent[node]!=node:
        parent[node]=parent[parent[node]]
        node=parent[node]
    return node
total=count=0
for u,v,w in sorted(edges,key=lambda edge:edge[2]):
    first,second=find(u),find(v)
    if first!=second:
        parent[first]=second
        total+=w
        count+=1
return total,count`,
  `assert forest_cost(3,[(0,1,3),(1,2,1),(0,2,8)])==(4,2)
assert forest_cost(4,[(0,1,-2),(2,3,5)])==(3,2)
assert forest_cost(0,[])==(0,0)`,
  'Two cheap edges connect three outposts at total cost 4.','Kruskal’s algorithm accepts an edge only if its endpoints belong to different components.');
 add('Graph coloring','Two shifts without conflict','two_shift_possible','graph',
  'Return whether the simple undirected adjacency dictionary is bipartite, including all disconnected components. A self-loop makes the answer False.',
  `color={}
for start in graph:
    if start in color:
        continue
    color[start]=0
    stack=[start]
    while stack:
        node=stack.pop()
        for neighbor in graph.get(node,[]):
            if neighbor not in color:
                color[neighbor]=1-color[node]
                stack.append(neighbor)
            elif color[neighbor]==color[node]:
                return False
return True`,
  `assert two_shift_possible({0:[1,3],1:[0,2],2:[1,3],3:[0,2]}) is True
assert two_shift_possible({0:[1,2],1:[0,2],2:[0,1]}) is False
assert two_shift_possible({0:[0]}) is False
assert two_shift_possible({}) is True`,
  'A square can be split into two shifts; a triangle cannot.','Give each neighbor the opposite color. A conflict between two existing colors proves an odd cycle.');
 add('Grid traversal','Count the isolated evidence zones','evidence_islands','grid',
  'Count groups of 1s in a rectangular list of lists containing 0 and 1, using horizontal and vertical adjacency only. Return zero for an empty grid. Do not change the input.',
  `if not grid or not grid[0]:
    return 0
rows,cols=len(grid),len(grid[0])
seen=set()
count=0
for r in range(rows):
    for c in range(cols):
        if grid[r][c]!=1 or (r,c) in seen:
            continue
        count+=1
        seen.add((r,c))
        stack=[(r,c)]
        while stack:
            x,y=stack.pop()
            for a,b in [(x+1,y),(x-1,y),(x,y+1),(x,y-1)]:
                if 0<=a<rows and 0<=b<cols and grid[a][b]==1 and (a,b) not in seen:
                    seen.add((a,b))
                    stack.append((a,b))
return count`,
  `grid=[[1,0,1],[1,0,0],[0,1,1]]
assert evidence_islands(grid)==3
assert grid==[[1,0,1],[1,0,0],[0,1,1]]
assert evidence_islands([[1,0],[0,1]])==2
assert evidence_islands([])==0`,
  'Two diagonal 1s form two islands, not one.','Treat each occupied grid cell as a graph vertex and keep visited coordinates separately from the input.');
 add('Flood fill','Recolor a connected map region','recolor_region','grid, row, col, color',
  'Return a deep row-copy of a nonempty rectangular grid with the starting cell’s connected region recolored. Use four-way adjacency and valid row/col. Preserve the original grid.',
  `result=[line[:] for line in grid]
old=result[row][col]
if old==color:
    return result
stack=[(row,col)]
result[row][col]=color
while stack:
    r,c=stack.pop()
    for a,b in [(r+1,c),(r-1,c),(r,c+1),(r,c-1)]:
        if 0<=a<len(result) and 0<=b<len(result[0]) and result[a][b]==old:
            result[a][b]=color
            stack.append((a,b))
return result`,
  `g=[[1,1,0],[1,0,0]]
r=recolor_region(g,0,0,8)
assert r==[[8,8,0],[8,0,0]] and g==[[1,1,0],[1,0,0]]
r=recolor_region(g,0,0,1)
assert r==g and r is not g and r[0] is not g[0]`,
  'Connected cells of color 1 become 8; zeros stay zero.','Mark each cell by recoloring it when queued. Handle an unchanged target color before starting.');
 add('Tree algorithms','The longest outpost route','outpost_diameter','tree',
  'Return the diameter in edges of an undirected unweighted tree given as symmetric adjacency lists. Empty and one-vertex trees have diameter zero.',
  `if not tree:
    return 0
def farthest(start):
    seen={start}
    queue=deque([(start,0)])
    answer=(start,0)
    while queue:
        node,distance=queue.popleft()
        answer=(node,distance)
        for neighbor in tree.get(node,[]):
            if neighbor not in seen:
                seen.add(neighbor)
                queue.append((neighbor,distance+1))
    return answer
endpoint,_=farthest(next(iter(tree)))
return farthest(endpoint)[1]`,
  `assert outpost_diameter({0:[1],1:[0,2,3],2:[1],3:[1,4],4:[3]})==3
assert outpost_diameter({'x':[]})==0
assert outpost_diameter({})==0`,
  'A chain of four vertices has diameter 3 edges.','A farthest vertex from any tree vertex is a diameter endpoint. A second breadth-first search measures the diameter.','from collections import deque');
 add('Graph transformations','Reverse the information flow','reverse_routes','graph',
  'Return the transpose of a directed graph with string vertices. Preserve every key and neighbor-only vertex, reverse all edges, and sort each result adjacency list. No duplicate edges are supplied.',
  `result={node:[] for node in graph}
for source,neighbors in graph.items():
    for target in neighbors:
        result.setdefault(target,[]).append(source)
for neighbors in result.values():
    neighbors.sort()
return result`,
  `assert reverse_routes({'b':['c'],'a':['c'],'z':[]})=={'b':[],'a':[],'z':[],'c':['a','b']}
assert reverse_routes({'x':['x']})=={'x':['x']}
assert reverse_routes({})=={}`,
  'A→C and B→C become C→A and C→B.','Initialize isolated vertices, then append the original source under each original destination.');
 add('DAG dynamic programming','The longest dependency chain','dependency_depth','graph',
  'Return the largest number of edges on any path in a directed acyclic adjacency graph. Include neighbor-only vertices. Empty graphs return zero; cyclic graphs must raise ValueError.',
  `indegree={node:0 for node in graph}
for neighbors in graph.values():
    for node in neighbors:
        indegree[node]=indegree.get(node,0)+1
queue=deque(node for node,degree in indegree.items() if degree==0)
distance={node:0 for node in indegree}
processed=0
while queue:
    node=queue.popleft()
    processed+=1
    for neighbor in graph.get(node,[]):
        distance[neighbor]=max(distance[neighbor],distance[node]+1)
        indegree[neighbor]-=1
        if indegree[neighbor]==0:
            queue.append(neighbor)
if processed!=len(indegree):
    raise ValueError('cycle')
return max(distance.values(),default=0)`,
  `assert dependency_depth({'a':['b','d'],'b':['c'],'c':['d']})==3
assert dependency_depth({})==0
try:
    dependency_depth({1:[2],2:[1]})
    assert False
except ValueError:
    pass`,
  'A→B→C→D has dependency depth 3.','In topological order, propagate the best depth along outgoing edges. A cycle prevents complete processing.','from collections import deque');
 add('Shortest paths on grids','Escape the blocked floorplan','escape_steps','grid',
  'Return the minimum four-directional moves from top-left to bottom-right in a rectangular grid (0=open, 1=blocked). Return None for no path, blocked endpoints, or an empty grid. Do not mutate it.',
  `if not grid or not grid[0] or grid[0][0] or grid[-1][-1]:
    return None
rows,cols=len(grid),len(grid[0])
queue=deque([(0,0,0)])
seen={(0,0)}
while queue:
    r,c,d=queue.popleft()
    if (r,c)==(rows-1,cols-1):
        return d
    for a,b in [(r+1,c),(r-1,c),(r,c+1),(r,c-1)]:
        if 0<=a<rows and 0<=b<cols and grid[a][b]==0 and (a,b) not in seen:
            seen.add((a,b))
            queue.append((a,b,d+1))
return None`,
  `assert escape_steps([[0,1,0],[0,0,0]])==3
assert escape_steps([[0,1],[1,0]]) is None
assert escape_steps([[0]])==0
assert escape_steps([[1]]) is None
assert escape_steps([]) is None`,
  'One open cell already reaches the exit in zero moves.','Breadth-first search guarantees a minimum number of moves when every edge has equal cost.','from collections import deque');
 add('Multi-source traversal','Nearest emergency base','nearest_base','graph, bases',
  'Return distances to the nearest source from a list of bases in an unweighted directed graph. Include only reachable vertices and bases at distance zero. Duplicate bases are allowed.',
  `distance=dict.fromkeys(bases,0)
queue=deque(distance)
while queue:
    node=queue.popleft()
    for neighbor in graph.get(node,[]):
        if neighbor not in distance:
            distance[neighbor]=distance[node]+1
            queue.append(neighbor)
return distance`,
  `assert nearest_base({'a':['b'],'b':['c'],'d':['c']},['a','d'])=={'a':0,'d':0,'b':1,'c':1}
assert nearest_base({},['x','x'])=={'x':0}
assert nearest_base({'a':['b']},[])=={}`,
  'C is one hop from D, even if it is two hops from A.','Initialize one BFS queue with every unique source so distance layers expand from all bases together.','from collections import deque');
 add('Implicit graphs','Transform the intercepted alias','alias_steps','begin, end, words',
  'Return the fewest single-character substitutions from begin to end, requiring each new word in words. Words are lowercase and all have the same length. Return None if unreachable; identical begin/end returns zero.',
  `if begin==end:
    return 0
remaining=set(words)
if end not in remaining:
    return None
remaining.discard(begin)
queue=deque([(begin,0)])
while queue:
    word,steps=queue.popleft()
    neighbors=[candidate for candidate in remaining if sum(a!=b for a,b in zip(word,candidate))==1]
    for candidate in neighbors:
        if candidate==end:
            return steps+1
        remaining.remove(candidate)
        queue.append((candidate,steps+1))
return None`,
  `assert alias_steps('hit','cog',['hot','dot','dog','lot','log','cog'])==4
assert alias_steps('hit','cog',['hot','dot']) is None
assert alias_steps('same','same',[])==0`,
  'hit→hot→dot→dog→cog takes 4 substitutions.','Words are graph vertices. Generate adjacent words by checking exactly one differing character, then use BFS.','from collections import deque');
 add('Graph resilience','Find critical relay stations','critical_stations','graph',
  'Return a set of articulation vertices: removing such a vertex increases the component count of a simple undirected graph. Use symmetric adjacency lists containing all vertices. Small graphs allow a removal-and-recount approach.',
  `def components(removed):
    seen=set()
    count=0
    for start in graph:
        if start==removed or start in seen:
            continue
        count+=1
        stack=[start]
        seen.add(start)
        while stack:
            node=stack.pop()
            for neighbor in graph[node]:
                if neighbor!=removed and neighbor not in seen:
                    seen.add(neighbor)
                    stack.append(neighbor)
    return count
baseline=components(object())
return {node for node in graph if components(node)>baseline}`, 
  `assert critical_stations({0:[1],1:[0,2],2:[1]})=={1}
assert critical_stations({0:[1,2],1:[0,2],2:[0,1]})==set()
assert critical_stations({0:[],1:[]})==set()`,
  'The middle station in a three-station chain is critical.','Compare each removal with the original component count, which may already exceed one.');
 add('Low-link graph algorithms','Find irreplaceable road links','critical_roads','graph',
  'Return sorted (smaller_vertex, larger_vertex) pairs for every bridge in an undirected simple graph with integer vertices. Adjacency is symmetric and includes all vertices.',
  `discovered={}
low={}
bridges=[]
clock=0
def visit(node,parent):
    nonlocal clock
    discovered[node]=low[node]=clock
    clock+=1
    for neighbor in graph[node]:
        if neighbor==parent:
            continue
        if neighbor not in discovered:
            visit(neighbor,node)
            low[node]=min(low[node],low[neighbor])
            if low[neighbor]>discovered[node]:
                bridges.append(tuple(sorted((node,neighbor))))
        else:
            low[node]=min(low[node],discovered[neighbor])
for node in graph:
    if node not in discovered:
        visit(node,None)
return sorted(bridges)`,
  `assert critical_roads({0:[1],1:[0,2,3],2:[1,3],3:[1,2]})==[(0,1)]
assert critical_roads({0:[1],1:[0,2],2:[1]})==[(0,1),(1,2)]
assert critical_roads({})==[]`,
  'A triangle has no bridges, but a road leading into it can be a bridge.','A DFS tree edge is a bridge when its child cannot reach the parent or an ancestor through a back edge.');
 add('Sequence dynamic programming','The longest rising signal','rising_subsequence','values',
  'Return the length of a strictly increasing subsequence of maximum length. Items need not be adjacent; equal values do not increase the length. Empty input returns zero.',
  `tails=[]
for value in values:
    index=bisect_left(tails,value)
    if index==len(tails):
        tails.append(value)
    else:
        tails[index]=value
return len(tails)`,
  `assert rising_subsequence([10,9,2,5,3,7,101,18])==4
assert rising_subsequence([2,2,2])==1
assert rising_subsequence([])==0
assert rising_subsequence([4,3,2,1])==1`,
  '2,3,7,18 is an increasing subsequence of length 4.','Maintain the smallest ending value for each achievable subsequence length; bisect_left keeps the increase strict.','from bisect import bisect_left');
 add('Edit-distance dynamic programming','Repair a corrupted call sign','call_sign_distance','first, second',
  'Return Levenshtein distance with unit-cost insertion, deletion, and substitution. Compare characters case-sensitively and support empty strings.',
  `previous=list(range(len(second)+1))
for i,a in enumerate(first,1):
    current=[i]
    for j,b in enumerate(second,1):
        current.append(min(current[-1]+1,previous[j]+1,previous[j-1]+(a!=b)))
    previous=current
return previous[-1]`,
  `assert call_sign_distance('kitten','sitting')==3
assert call_sign_distance('','abc')==3
assert call_sign_distance('same','same')==0
assert call_sign_distance('a','A')==1`,
  'kitten → sitting requires 3 edits.','The final edit is either an insertion, deletion, or matched/substituted character. Two DP rows are enough.');
 add('Longest common subsequence','Shared fragments in two reports','shared_fragment_length','first, second',
  'Return the length of the longest common subsequence of two strings. A subsequence preserves order but need not be contiguous.',
  `previous=[0]*(len(second)+1)
for a in first:
    current=[0]
    for j,b in enumerate(second,1):
        current.append(previous[j-1]+1 if a==b else max(previous[j],current[-1]))
    previous=current
return previous[-1]`,
  `assert shared_fragment_length('abcde','ace')==3
assert shared_fragment_length('abc','xyz')==0
assert shared_fragment_length('','abc')==0
assert shared_fragment_length('aaa','aa')==2`,
  'ace is shared by abcde and ace, so the length is 3.','Matching characters extend the best solution for both prefixes; otherwise skip one side and take the better length.');
 add('Coin-change optimization','The fewest evidence tokens','fewest_tokens','coins, target',
  'Return the minimum number of unlimited positive integer coin denominations needed for a nonnegative target, or None if impossible. Duplicate denominations may appear.',
  `best=[0]+[float('inf')]*target
for amount in range(1,target+1):
    for coin in set(coins):
        if coin<=amount:
            best[amount]=min(best[amount],best[amount-coin]+1)
return None if best[target]==float('inf') else best[target]`,
  `assert fewest_tokens([1,3,4],6)==2
assert fewest_tokens([2],3) is None
assert fewest_tokens([],0)==0
assert fewest_tokens([2,2,5],4)==2`,
  'Target 6 with 1,3,4 needs two 3s.','Compute the best answer for each smaller amount. Greedy coin selection is not always optimal.');
 add('Counting combinations','Count the payment combinations','token_combinations','coins, target',
  'Return the number of unordered combinations of unlimited positive integer denominations that total target. Ignore repeated denominations. The empty combination makes target zero in one way.',
  `ways=[1]+[0]*target
for coin in sorted(set(coins)):
    for amount in range(coin,target+1):
        ways[amount]+=ways[amount-coin]
return ways[target]`,
  `assert token_combinations([1,2,5],5)==4
assert token_combinations([1,1,2],3)==2
assert token_combinations([],0)==1
assert token_combinations([2],3)==0`,
  'For target 3 with coins 1,2: 1+1+1 and 1+2 → 2 ways.','Loop over denominations outside amounts so different coin orders are not counted separately.');
 add('Knapsack dynamic programming','Pack the evidence aircraft','evidence_knapsack','weights, values, capacity',
  'Return the maximum total value of a subset of items within integer capacity. weights and values have equal length; weights are positive integers and values nonnegative. Each item can be used once.',
  `best=[0]*(capacity+1)
for weight,value in zip(weights,values):
    for limit in range(capacity,weight-1,-1):
        best[limit]=max(best[limit],best[limit-weight]+value)
return best[capacity]`,
  `assert evidence_knapsack([2,3,4],[4,5,7],5)==9
assert evidence_knapsack([2],[3],4)==3
assert evidence_knapsack([],[],10)==0
assert evidence_knapsack([1],[9],0)==0`,
  'Weights 2 and 3 fit capacity 5 for value 9.','Update capacities downward to prevent the current item from being reused within the same iteration.');
 add('Grid dynamic programming','A low-cost evidence route','cheapest_grid_path','grid',
  'Return the minimum sum of cell costs on a path from top-left to bottom-right, moving only right or down and including both endpoints. Empty rectangular grids return zero.',
  `if not grid or not grid[0]:
    return 0
cost=[float('inf')]*len(grid[0])
cost[0]=0
for row in grid:
    for col,value in enumerate(row):
        cost[col]=value+min(cost[col],cost[col-1] if col else float('inf'))
return cost[-1]`,
  `assert cheapest_grid_path([[1,3,1],[1,5,1],[4,2,1]])==7
assert cheapest_grid_path([[2,-1,3]])==4
assert cheapest_grid_path([])==0
assert cheapest_grid_path([[5]])==5`,
  'The lowest-cost right/down route through the sample grid totals 7.','A cell is reached from above or the left. Reuse one row of accumulated costs.');
 add('Grid path counting','Count the unblocked routes','open_grid_routes','grid',
  'Count paths through a rectangular grid from top-left to bottom-right, moving only right and down. Cells are 0 for open or 1 for blocked. Empty grids have zero paths.',
  `if not grid or not grid[0]:
    return 0
ways=[0]*len(grid[0])
ways[0]=1
for row in grid:
    for col,blocked in enumerate(row):
        if blocked:
            ways[col]=0
        elif col:
            ways[col]+=ways[col-1]
return ways[-1]`,
  `assert open_grid_routes([[0,0,0],[0,1,0],[0,0,0]])==2
assert open_grid_routes([[1]])==0
assert open_grid_routes([[0]])==1
assert open_grid_routes([])==0`,
  'A center obstacle in an open 3×3 grid leaves two routes.','Set a blocked cell’s count to zero; otherwise add the number of paths from above and the left.');
 add('Palindrome algorithms','A mirrored signal fragment','longest_mirror','text',
  'Return the length of the longest contiguous palindromic substring, case-sensitively. Empty input returns zero.',
  `best=0
for center in range(len(text)):
    for left,right in [(center,center),(center,center+1)]:
        while left>=0 and right<len(text) and text[left]==text[right]:
            best=max(best,right-left+1)
            left-=1
            right+=1
return best`,
  `assert longest_mirror('babad')==3
assert longest_mirror('cbbd')==2
assert longest_mirror('')==0
assert longest_mirror('aaaa')==4`,
  'cbbd contains bb, a palindrome of length 2.','Expand around both single-character and between-character centers.');
 add('Circular arrays','The best cyclic patrol segment','circular_peak','values',
  'For a nonempty numeric list, return the largest sum of a nonempty contiguous segment on its circular arrangement. Use each position at most once.',
  `maximum=minimum=current_max=current_min=values[0]
total=values[0]
for value in values[1:]:
    current_max=max(value,current_max+value)
    maximum=max(maximum,current_max)
    current_min=min(value,current_min+value)
    minimum=min(minimum,current_min)
    total+=value
return maximum if maximum<0 else max(maximum,total-minimum)`,
  `assert circular_peak([5,-3,5])==10
assert circular_peak([-3,-2,-5])==-2
assert circular_peak([4])==4
assert circular_peak([1,-2,3,-2])==3`,
  'The two 5s in [5,-3,5] connect across the boundary for sum 10.','A wrapping maximum equals total minus a minimum middle segment. Handle all-negative lists to avoid choosing an empty segment.');
 add('Weighted interval scheduling','Schedule the highest-value interviews','interview_value','intervals',
  'Return the maximum total reward of nonoverlapping interviews (start,end,reward), with start<end. Ending exactly when another starts is allowed. Choosing no interview is allowed.',
  `ordered=sorted(intervals,key=lambda item:item[1])
ends=[item[1] for item in ordered]
best=[0]
for index,(start,end,reward) in enumerate(ordered):
    compatible=bisect_right(ends,start,0,index)
    best.append(max(best[-1],best[compatible]+reward))
return best[-1]`,
  `assert interview_value([(1,3,5),(2,5,6),(3,6,5)])==10
assert interview_value([(0,1,2),(1,2,3)])==5
assert interview_value([])==0
assert interview_value([(1,2,-4)])==0`,
  'Interviews 1–3 and 3–6 can be combined.','Sort by ending time and binary-search the last compatible prefix before deciding whether to include an interview.','from bisect import bisect_right');
 add('State-based dynamic programming','Select nonadjacent observation posts','nonadjacent_total','values',
  'Return the largest sum from a subset of list entries with no two selected indices adjacent. Empty selection is allowed, so all-negative input returns zero.',
  `previous_two=previous_one=0
for value in values:
    previous_two,previous_one=previous_one,max(previous_one,previous_two+value)
return previous_one`,
  `assert nonadjacent_total([2,7,9,3,1])==12
assert nonadjacent_total([-4,-1])==0
assert nonadjacent_total([])==0
assert nonadjacent_total([5,1,5])==10`,
  'Choose 2,9,1 from [2,7,9,3,1] for a total of 12.','Each decision either skips the current item or combines it with the best answer ending at least two positions earlier.');
 add('Stack algorithms','The longest balanced transmission','balanced_transmission','text',
  'Given a string containing only ( and ), return the length of its longest contiguous well-formed parentheses substring.',
  `stack=[-1]
best=0
for index,char in enumerate(text):
    if char=='(':
        stack.append(index)
    else:
        stack.pop()
        if not stack:
            stack.append(index)
        else:
            best=max(best,index-stack[-1])
return best`,
  `assert balanced_transmission(')()())')==4
assert balanced_transmission('(()')==2
assert balanced_transmission('')==0
assert balanced_transmission('()(())')==6`,
  ')()()) contains ()() of length 4.','Keep unmatched opening positions and a boundary index for unmatched closings. Distances from the boundary measure valid suffixes.');
 add('String segmentation','Split the compressed dispatch','dispatch_segmentable','text, words',
  'Return whether text can be formed by concatenating words from the supplied dictionary, reusing words as needed. Ignore empty dictionary words. Empty text is segmentable.',
  `dictionary={word for word in words if word}
possible=[True]+[False]*len(text)
for end in range(1,len(text)+1):
    possible[end]=any(possible[start] and text[start:end] in dictionary for start in range(end))
return possible[-1]`,
  `assert dispatch_segmentable('caseclosed',['case','closed']) is True
assert dispatch_segmentable('aaaa',['a','aa']) is True
assert dispatch_segmentable('catsandog',['cats','dog','sand','and','cat']) is False
assert dispatch_segmentable('',[]) is True`,
  'caseclosed → case + closed.','For each prefix ending, try a split whose earlier prefix is already segmentable and whose remaining word is in the dictionary.');
 add('Palindrome partitioning','Divide the mirrored log','mirror_cuts','text',
  'Return the minimum cuts required to partition a string into contiguous palindromes. A palindrome needs zero cuts, and empty text also returns zero.',
  `n=len(text)
if n==0:
    return 0
palindrome=[[False]*n for _ in range(n)]
cuts=list(range(-1,n))
for end in range(n):
    for start in range(end+1):
        if text[start]==text[end] and (end-start<2 or palindrome[start+1][end-1]):
            palindrome[start][end]=True
            cuts[end+1]=min(cuts[end+1],cuts[start]+1)
return cuts[n]`,
  `assert mirror_cuts('aab')==1
assert mirror_cuts('racecar')==0
assert mirror_cuts('abc')==2
assert mirror_cuts('')==0`,
  'aab → aa | b requires one cut.','Precompute palindromic endings while minimizing prefix cuts. Using -1 cuts before the first character handles a whole-prefix palindrome.');
 add('Subsequence counting','Count the hidden signatures','signature_occurrences','source, signature',
  'Count distinct index selections from source whose characters form signature in order. Deletions are allowed, but the remaining order is fixed. The empty signature occurs once.',
  `ways=[1]+[0]*len(signature)
for char in source:
    for index in range(len(signature),0,-1):
        if char==signature[index-1]:
            ways[index]+=ways[index-1]
return ways[-1]`,
  `assert signature_occurrences('rabbbit','rabbit')==3
assert signature_occurrences('aaaa','aa')==6
assert signature_occurrences('','')==1
assert signature_occurrences('ab','abc')==0`,
  'Choosing two of four a positions yields six aa signatures.','Update signature positions backward so one source character cannot be reused several times in the same pass.');
 add('Subset-sum dynamic programming','Balance two evidence containers','equal_containers','weights',
  'Return whether a list of nonnegative integer weights can be partitioned into two equal-sum subsets. Every item belongs to exactly one subset; empty subsets are allowed.',
  `total=sum(weights)
if total%2:
    return False
target=total//2
reachable={0}
for weight in weights:
    reachable|={current+weight for current in reachable if current+weight<=target}
return target in reachable`,
  `assert equal_containers([1,5,11,5]) is True
assert equal_containers([1,2,3,5]) is False
assert equal_containers([]) is True
assert equal_containers([0,0]) is True`,
  '[1,5,11,5] can split into [11] and [1,5,5].','Equal partition reduces to finding one subset totaling half the total weight. An odd total immediately rules it out.');
 add('Interval dynamic programming','Order the matrix calculations','matrix_chain_cost','dimensions',
  'Matrices have shapes dimensions[i] × dimensions[i+1]. Return the minimum scalar multiplications needed for the whole chain. dimensions contains positive integers; zero or one matrix costs zero.',
  `n=len(dimensions)-1
if n<=1:
    return 0
cost=[[0]*n for _ in range(n)]
for length in range(2,n+1):
    for start in range(n-length+1):
        end=start+length-1
        cost[start][end]=min(cost[start][split]+cost[split+1][end]+dimensions[start]*dimensions[split+1]*dimensions[end+1] for split in range(start,end))
return cost[0][n-1]`,
  `assert matrix_chain_cost([10,30,5,60])==4500
assert matrix_chain_cost([10,20])==0
assert matrix_chain_cost([2,3,4])==24
assert matrix_chain_cost([])==0`,
  'Multiplying a 10×30 by 30×5 first leads to total cost 4500.','For every matrix interval, try each possible final split and combine the optimal left and right costs.');
 add('Greedy frontier algorithms','Cross the broken stepping stones','fewest_jumps','reach',
  'Each nonnegative integer gives the maximum forward jump from that index. Return the fewest jumps from index zero to the last index, or None if unreachable. Empty and singleton lists require zero jumps.',
  `if len(reach)<=1:
    return 0
jumps=end=farthest=0
for index in range(len(reach)-1):
    if index>farthest:
        return None
    farthest=max(farthest,index+reach[index])
    if index==end:
        if farthest==end:
            return None
        jumps+=1
        end=farthest
        if end>=len(reach)-1:
            return jumps
return None`,
  `assert fewest_jumps([2,3,1,1,4])==2
assert fewest_jumps([3,2,1,0,4]) is None
assert fewest_jumps([0])==0
assert fewest_jumps([])==0
assert fewest_jumps([1,1,1])==2`,
  '[2,3,1,1,4] reaches the end in two jumps.','Track the farthest index reachable in the current BFS-like layer; crossing its boundary commits one additional jump.');
 add('Two-sequence dynamic programming','Untangle the merged radio streams','valid_interleaving','first, second, merged',
  'Return whether merged interleaves all characters of first and second while preserving each source string’s internal order. Compare characters case-sensitively.',
  `if len(first)+len(second)!=len(merged):
    return False
possible=[False]*(len(second)+1)
possible[0]=True
for j in range(1,len(second)+1):
    possible[j]=possible[j-1] and second[j-1]==merged[j-1]
for i in range(1,len(first)+1):
    possible[0]=possible[0] and first[i-1]==merged[i-1]
    for j in range(1,len(second)+1):
        char=merged[i+j-1]
        possible[j]=(possible[j] and first[i-1]==char) or (possible[j-1] and second[j-1]==char)
return possible[-1]`,
  `assert valid_interleaving('ab','cd','acbd') is True
assert valid_interleaving('aabcc','dbbca','aadbbbaccc') is False
assert valid_interleaving('','','') is True
assert valid_interleaving('a','b','a') is False`,
  'ab and cd can interleave as acbd, preserving both source orders.','A state consumes prefixes of both source strings. The next merged character must come from the end of one of those prefixes.');
 if(cases.length!==40)throw new Error('Advanced Python tail must contain40 cases');
 window.PYTHON_EXTRA_CASES.push(...cases);
})();
