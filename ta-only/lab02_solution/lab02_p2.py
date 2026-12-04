"""Lab 02, Problem 2 - reference solution (TA only). No bin()."""


def to_binary(n):
    if n == 0:
        return "0"
    bits = ""
    while n > 0:
        bits = str(n % 2) + bits   # the newest remainder goes in front
        n = n // 2
    return bits
