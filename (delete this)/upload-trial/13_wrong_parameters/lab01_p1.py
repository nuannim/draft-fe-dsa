# Two parameters, but the tests call grade with one value.
def grade(score, extra):
    if score >= 80:
        return "A"
    return "F"
