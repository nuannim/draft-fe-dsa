"""Lab 01, Problem 3 - reference solution (TA only). No loops, no input()."""


def in_circle(x, y, cx, cy, r):
    dx = x - cx
    dy = y - cy
    # compare squared distances: no square root, no float error
    return dx * dx + dy * dy <= r * r
