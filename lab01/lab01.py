"""
Lab 01 - Functions and if / else

Write the body of each function below.
- Do NOT use input(). The test file calls your functions for you.
- Do NOT print the answer. Use `return` to send it back.
- Do NOT use loops (for / while) in this lab. if / elif / else is enough.

Check your work:
    python test_lab01.py        (all problems)
    python test_lab01.py 3      (only problem 3)
"""


# ---------------------------------------------------------------
# Problem 1 (in class) - Letter Grade
# ---------------------------------------------------------------
def grade(score):
    """Return the letter grade for a score from 0 to 100.

    80-100 -> "A", 75-79.99 -> "B+", 70 -> "B", 65 -> "C+",
    60 -> "C", 55 -> "D+", 50 -> "D", below 50 -> "F".
    A score below 0 or above 100 -> "ERR".
    """
    pass


# ---------------------------------------------------------------
# Problem 2 (in class) - Quadrant
# ---------------------------------------------------------------
def quadrant(x, y):
    """Return where the point (x, y) is.

    "Q1", "Q2", "Q3", "Q4" for the four quadrants,
    "X" if the point is on the x-axis (but not the origin),
    "Y" if the point is on the y-axis (but not the origin),
    "O" if the point is the origin (0, 0).
    """
    pass


# ---------------------------------------------------------------
# Problem 3 (homework) - Point in Circle
# ---------------------------------------------------------------
def in_circle(x, y, cx, cy, r):
    """Return True if the point (x, y) is inside the circle or on its edge.

    The circle has its center at (cx, cy) and radius r.
    Otherwise return False.
    """
    pass


# ---------------------------------------------------------------
# Problem 4 (homework) - Heron's Formula
# ---------------------------------------------------------------
def heron(a, b, c):
    """Return the area of a triangle with sides a, b, c, rounded to 2 decimals.

    If the three sides cannot make a triangle, return -1.
    """
    pass


# ---------------------------------------------------------------
# Problem 5 (homework) - Which Century?
# ---------------------------------------------------------------
def century(year, era):
    """Return the century (an int) of the given year.

    era is "AD" (Christian Era) or "BE" (Buddhist Era, BE = AD + 543).
    If era is something else, or the year is before 1 AD, return -1.
    """
    pass


# ---------------------------------------------------------------
# Problem 6 (homework) - Progressive Tax
# ---------------------------------------------------------------
def tax(income):
    """Return the income tax (an int, rounded down) for a yearly net income.

    See the tax table in lab01.md.
    """
    pass
