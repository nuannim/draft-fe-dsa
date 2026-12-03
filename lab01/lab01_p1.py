"""
Lab 01, Problem 1 (in class) - Letter Grade

Write the body of the function below. Save this file as lab01_p1.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.
- Do NOT use loops (for / while) in this lab. if / elif / else is enough.

Check your work (the test file must be in the same folder):
    python test_lab01.py 1
"""


def grade(score):
    """Return the letter grade for a score from 0 to 100.

    80-100 -> "A", 75-79.99 -> "B+", 70 -> "B", 65 -> "C+",
    60 -> "C", 55 -> "D+", 50 -> "D", below 50 -> "F".
    A score below 0 or above 100 -> "ERR".
    """
    pass


if __name__ == "__main__":
    # Try your function here: press F5 in IDLE, or run the file in VS Code.
    # The tests do not run this part.
    print(grade(85))
