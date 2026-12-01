
import re


def check_password(password):

    # Check whether the password is empty
    if not password:
        return {
            "score": 0,
            "strength": "Very Weak",
            "checks": {},
            "suggestions": ["Enter a password to check."]
        }

    # Check password conditions
    checks = {
        "length": len(password) >= 12,
        "uppercase": bool(re.search(r"[A-Z]", password)),
        "lowercase": bool(re.search(r"[a-z]", password)),
        "number": bool(re.search(r"[0-9]", password)),
        "special": bool(re.search(r"[^A-Za-z0-9]", password))
    }

    # Calculate score
    score = 0

    if len(password) >= 8:
        score += 1

    if len(password) >= 12:
        score += 1

    if checks["uppercase"]:
        score += 1

    if checks["lowercase"]:
        score += 1

    if checks["number"]:
        score += 1

    if checks["special"]:
        score += 1

    # Determine strength
    if score <= 2:
        strength = "Very Weak"

    elif score <= 4:
        strength = "Medium"

    elif score == 5:
        strength = "Strong"

    else:
        strength = "Very Strong"

    # Generate suggestions
    suggestions = []

    if len(password) < 12:
        suggestions.append("Use at least 12 characters.")

    if not checks["uppercase"]:
        suggestions.append("Add uppercase letters.")

    if not checks["lowercase"]:
        suggestions.append("Add lowercase letters.")

    if not checks["number"]:
        suggestions.append("Add numbers.")

    if not checks["special"]:
        suggestions.append("Add special characters.")

    return {
        "score": score,
        "strength": strength,
        "checks": checks,
        "suggestions": suggestions
    }
