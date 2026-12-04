"""Lab 03, Problem 3 - reference solution (TA only)."""


def halvings(n):
    count = 0
    while n > 1:
        n = n // 2
        count = count + 1
    return count
