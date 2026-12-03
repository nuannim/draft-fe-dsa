"""Lab 01, Problem 2 - reference solution (TA only). No loops, no input()."""


def quadrant(x, y):
    if x == 0 and y == 0:
        return "O"
    elif x == 0:
        return "Y"
    elif y == 0:
        return "X"
    elif x > 0 and y > 0:
        return "Q1"
    elif x < 0 and y > 0:
        return "Q2"
    elif x < 0:
        return "Q3"
    else:
        return "Q4"
