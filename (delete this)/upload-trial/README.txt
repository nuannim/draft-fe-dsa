Upload trial files for Python Lab (Lab 01, problem 1 "Letter Grade")

How to try:
1. Open the Python Lab: .../lab-web/index.html#lab01/p1   (first run: Python takes 10-20 seconds to load)
2. Press the blue "Upload lab01_p1.py" button (step 2), choose the file inside one folder below.
   (Folders 8, 9 and 11 hold files with other names on purpose.)
3. The tests run by themselves. Read the result box and the yellow notes under the upload box.

The site never blocks a file because of its NAME. It runs the tests, and a yellow note says what looks wrong.
The only thing the tests really need is a function with the right name (here: def grade(score):).
Only a file that is not text (a Word file, a picture) gets a red box and does not run.

What you should see:
1_correct            PASS (13/13 cases), no notes
2_wrong_answer       FAIL (8/13 cases pass) with "expected ... got ..." lines
3_forgot_return      NOT DONE (returns None - did you forget `return`?)
4_syntax_error       "could not load" + a tip: add : at the end of the def line
5_name_error         FAIL, crashed: NameError + a tip about the name
6_infinite_loop      TIMEOUT after 5 seconds
7_input_used         "Do not use input()" message
8_wrong_file_name    lab01_p2.py on the problem 1 page: MISSING + yellow notes: no function named grade
                     (it has quadrant) and "this is the file for problem 2, open that problem"
9_not_a_py_file      lab01_p1.py.txt: PASS, with a note: ends with .txt (Notepad adds it)
10_empty_file        MISSING + a note: the tests look for a function named grade, your file has none
11_other_lab         lab02_p1.py: MISSING + notes: no function grade, and "name of a file for Lab 2"
12_function_name_typo   def Grade: MISSING + "Check the capital letters. Write this line: def grade(score):"
13_wrong_parameters   def grade(score, extra): FAIL/crash + "the tests call grade with 1 value ... 2 parameters"
14_not_text_file     report.docx: red box "does not look like a text file", nothing runs
Also try a right file with another name (copy 1_correct/lab01_p1.py to grade.py): PASS + a note about the name.
