# Password Strength Checker
# Information Security project: checks length, letters, numbers,
# and symbols, then gives simple advice.
import re


def check(password):
    score = 0
    tips = []

    if len(password) >= 8:
        score += 1
    else:
        tips.append("Use at least 8 characters")

    if re.search(r"[a-z]", password) and re.search(r"[A-Z]", password):
        score += 1
    else:
        tips.append("Mix small and capital letters")

    if re.search(r"\d", password):
        score += 1
    else:
        tips.append("Add a number")

    if re.search(r"[^A-Za-z0-9]", password):
        score += 1
    else:
        tips.append("Add a symbol like @ or #")

    common = ["password", "123456", "12345678", "qwerty", "letmein"]
    lowered = password.lower()
    repeated = len(set(password)) == 1 and len(password) > 1
    sequence = any(s in lowered for s in ["1234", "abcd", "qwerty"])
    if lowered in common or repeated or sequence:
        # A familiar pattern is easy to guess even if it looks long.
        score = min(score, 1)
        tips.append("Avoid common words and simple sequences like 1234")

    levels = ["Very weak", "Weak", "Fair", "Good", "Strong"]
    return levels[score], tips


if __name__ == "__main__":
    for password in ["123456", "rama2026", "Rama@2026!", "Abcd1234!"]:
        level, tips = check(password)
        print(password, "->", level, tips)
