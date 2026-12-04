"""Lab 02, Problem 6 - reference solution (TA only)."""


def top_word(text):
    words = text.split()
    counts = {}
    for w in words:
        counts[w] = counts.get(w, 0) + 1
    best = words[0]
    for w in words:                 # in text order, and > (not >=): the first word wins a tie
        if counts[w] > counts[best]:
            best = w
    return (best, counts[best])
