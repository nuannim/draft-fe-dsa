"""
Lab 01 - Reference solution (TA only)

No loops, no input(). Each function only uses if / elif / else and arithmetic.
To check it against the tests, copy this file over lab01/lab01.py in a scratch
folder (never commit the copy), then run: python test_lab01.py
"""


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


def in_circle(x, y, cx, cy, r):
    dx = x - cx
    dy = y - cy
    # compare squared distances: no square root, no float error
    return dx * dx + dy * dy <= r * r


def heron(a, b, c):
    if a <= 0 or b <= 0 or c <= 0:
        return -1
    if a + b <= c or a + c <= b or b + c <= a:
        return -1
    s = (a + b + c) / 2
    area = (s * (s - a) * (s - b) * (s - c)) ** 0.5
    return round(area, 2)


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


def tax(income):
    # whole-number arithmetic so the answer is always an int (rounded down)
    if income <= 150000:
        return 0
    elif income <= 300000:
        return (income - 150000) * 5 // 100
    elif income <= 500000:
        return 7500 + (income - 300000) * 10 // 100
    elif income <= 750000:
        return 27500 + (income - 500000) * 15 // 100
    elif income <= 1000000:
        return 65000 + (income - 750000) * 20 // 100
    elif income <= 2000000:
        return 115000 + (income - 1000000) * 25 // 100
    elif income <= 5000000:
        return 365000 + (income - 2000000) * 30 // 100
    else:
        return 1265000 + (income - 5000000) * 35 // 100
