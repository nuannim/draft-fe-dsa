# Runs, but some answers are wrong (the 60-79 range is off by one grade).
def grade(score):
    if score < 0 or score > 100:
        return "ERR"
    elif score >= 80:
        return "A"
    elif score >= 70:
        return "B+"
    elif score >= 60:
        return "B"
    else:
        return "F"
