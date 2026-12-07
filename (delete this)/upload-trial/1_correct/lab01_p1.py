"""Lab 01, Problem 1 - reference solution (TA only). No loops, no input()."""


def grade(score):
    if score < 0 or score > 100:
        return "ERR"
    elif score >= 80:
        return "A"
    elif score >= 75:
        return "B+"
    elif score >= 70:
        return "B"
    elif score >= 65:
        return "C+"
    elif score >= 60:
        return "C"
    elif score >= 55:
        return "D+"
    elif score >= 50:
        return "D"
    else:
        return "F"
