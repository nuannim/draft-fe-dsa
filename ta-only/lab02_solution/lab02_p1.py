"""Lab 02, Problem 1 - reference solution (TA only)."""


def is_harshad(n):
    total = 0
    m = n                      # keep n: it is needed after the loop
    while m > 0:
        total = total + m % 10
        m = m // 10
    return n % total == 0
