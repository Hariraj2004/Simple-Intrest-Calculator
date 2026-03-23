from flask import Flask, jsonify, request
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)

from routes.percentage import bp as percentage_bp
from routes.per_lakh import bp as per_lakh_bp
from routes.monthly_payment import bp as monthly_payment_bp
from routes.reverse_rate import bp as reverse_rate_bp
from routes.compare import bp as compare_bp

app.register_blueprint(percentage_bp, url_prefix="/api/calculate")
app.register_blueprint(per_lakh_bp, url_prefix="/api/calculate")
app.register_blueprint(monthly_payment_bp, url_prefix="/api/calculate")
app.register_blueprint(reverse_rate_bp, url_prefix="/api/calculate")
app.register_blueprint(compare_bp, url_prefix="/api/calculate")

@app.route("/", methods=["GET"])
def index():
    return jsonify({"message": "Smart Interest Calculator API is running!"})

if __name__ == "__main__":
    app.run(debug=True, port=5000)
