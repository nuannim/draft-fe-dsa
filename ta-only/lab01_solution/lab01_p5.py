"""Lab 01, Problem 5 - reference solution (TA only). No loops, no input()."""


def century(year, era):
    if era == "AD":
        ad = year
    elif era == "BE":
        ad = year - 543
    else:
        return -1
    if ad < 1:
        return -1
    return (ad - 1) // 100 + 1
