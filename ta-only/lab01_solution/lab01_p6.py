"""Lab 01, Problem 6 - reference solution (TA only). No loops, no input()."""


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
