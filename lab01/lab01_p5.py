"""
Lab 01, Problem 5 (homework) - Which Century?

Write the body of the function below. Save this file as lab01_p5.py.
- Do NOT use input(). The test file calls your function for you.
- Do NOT print the answer. Use `return` to send it back.
- Do NOT use loops (for / while) in this lab. if / elif / else is enough.

Check your work (the test file must be in the same folder):
    python test_lab01.py 5
"""


def century(year, era):
    """Return the century (an int) of the given year.

    era is "AD" (Christian Era) or "BE" (Buddhist Era, BE = AD + 543).
    If era is something else, or the year is before 1 AD, return -1.
    """
    pass


if __name__ == "__main__":
    # Try your function here: press F5 in IDLE, or run the file in VS Code.
    # The tests do not run this part.
    print(century(2024, "AD"))
