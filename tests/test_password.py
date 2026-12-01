
import sys
from pathlib import Path

sys.path.insert(
    0,
    str(Path(__file__).resolve().parents[1])
)

from password_checker import check_password

def test_empty_password():

    result = check_password("")

    assert result["strength"] == "Very Weak"

def test_weak_password():

    result = check_password("abc")

    assert result["strength"] == "Very Weak"

def test_medium_password():

    result = check_password("Hello123")

    assert result["strength"] == "Medium"

def test_strong_password():

    result = check_password("Hello@12345")

    assert result["strength"] == "Strong"

def test_very_strong_password():

    result = check_password("My@SecurePass2026!")

    assert result["strength"] == "Very Strong"

def test_uppercase_detection():

    result = check_password("HELLO123456!")

    assert result["checks"]["uppercase"] is True

def test_number_detection():

    result = check_password("HelloWorld!")

    assert result["checks"]["number"] is False

def test_special_character_detection():

    result = check_password("HelloWorld123")

    assert result["checks"]["special"] is False