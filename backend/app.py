from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os
import uuid

app = Flask(__name__)
CORS(app)

DATA_FILE = os.path.join(os.path.dirname(__file__), "data.json")


def load_data():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, "r") as f:
            return json.load(f)
    return []


def save_data(data):
    with open(DATA_FILE, "w") as f:
        json.dump(data, f, indent=2)


def calculate_bmi(height_inches, weight_lbs):
    """Calculate BMI from height in inches and weight in pounds."""
    if height_inches <= 0 or weight_lbs <= 0:
        return 0
    return round((weight_lbs / (height_inches ** 2)) * 703, 1)


def bmi_category(bmi):
    if bmi < 18.5:
        return "Underweight"
    elif bmi < 25:
        return "Normal weight"
    elif bmi < 30:
        return "Overweight"
    else:
        return "Obese"


@app.route("/api/people", methods=["GET"])
def get_people():
    return jsonify(load_data())


@app.route("/api/people", methods=["POST"])
def add_person():
    body = request.get_json()

    required = ["name", "address", "height_inches", "weight_lbs"]
    for field in required:
        if field not in body:
            return jsonify({"error": f"Missing field: {field}"}), 400

    height = float(body["height_inches"])
    weight = float(body["weight_lbs"])
    bmi = calculate_bmi(height, weight)

    person = {
        "id": str(uuid.uuid4()),
        "name": body["name"],
        "address": body["address"],
        "height_inches": height,
        "weight_lbs": weight,
        "bmi": bmi,
        "bmi_category": bmi_category(bmi),
    }

    data = load_data()
    data.append(person)
    save_data(data)

    return jsonify(person), 201


@app.route("/api/people/<person_id>", methods=["DELETE"])
def delete_person(person_id):
    data = load_data()
    data = [p for p in data if p["id"] != person_id]
    save_data(data)
    return jsonify({"message": "Deleted"}), 200


if __name__ == "__main__":
    app.run(debug=True, port=5000)
