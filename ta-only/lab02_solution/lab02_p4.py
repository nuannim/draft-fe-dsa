"""Lab 02, Problem 4 - reference solution (TA only)."""


def letter_count(word):
    counts = {}
    for ch in word:
        if ch in counts:
            counts[ch] = counts[ch] + 1
        else:
            counts[ch] = 1
    return counts
