
from flask import Flask, render_template, request, jsonify

from password_checker import check_password

app = Flask(__name__)


# Home page
@app.route("/")
def home():
    return render_template("index.html")


# Password checking API
@app.route("/check", methods=["POST"])
def check():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid request."}), 400

    password = data.get("password")

    if not isinstance(password, str):
        return jsonify({"error": "Password must be text."}), 400

    if len(password) > 256:
        return jsonify({"error": "Maximum length is 256 characters."}), 400

    result = check_password(password)

    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True)
