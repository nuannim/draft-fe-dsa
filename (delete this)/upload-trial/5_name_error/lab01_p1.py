# A typo in a variable name: NameError when the tests call it.
def grade(score):
    if score >= 80:
        return "A"
    return gade
