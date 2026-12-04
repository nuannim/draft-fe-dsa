"""Lab 03, Problem 1 - reference solution (TA only)."""


def count_pairs(n):
    count = 0
    for i in range(n):
        for j in range(i + 1, n):
            count = count + 1
    return count                 # the same as n * (n - 1) // 2
