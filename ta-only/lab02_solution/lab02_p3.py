"""Lab 02, Problem 3 - reference solution (TA only)."""


def fizzbuzz(n):
    result = []
    for i in range(1, n + 1):
        if i % 15 == 0:            # 15 first: it can also be divided by 3 and by 5
            result.append("FizzBuzz")
        elif i % 3 == 0:
            result.append("Fizz")
        elif i % 5 == 0:
            result.append("Buzz")
        else:
            result.append(str(i))
    return result
