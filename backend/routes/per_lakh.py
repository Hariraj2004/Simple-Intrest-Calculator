from flask import Blueprint, request, jsonify

bp = Blueprint('per_lakh', __name__)

@bp.route('/per-lakh', methods=['POST'])
def calculate_per_lakh():
    data = request.json
    try:
        loan_amount = float(data.get('loan_amount', 0))
        interest_per_lakh = float(data.get('interest_per_lakh', 0))
        months = float(data.get('months', 0))

        if loan_amount <= 0 or interest_per_lakh <= 0 or months <= 0:
            return jsonify({"error": "Invalid input values"}), 400

        monthly_interest = (loan_amount / 100000) * interest_per_lakh
        total_interest = monthly_interest * months
        total_amount = loan_amount + total_interest
        
        monthly_rate = (monthly_interest / loan_amount) * 100
        yearly_rate = monthly_rate * 12

        return jsonify({
            "monthly_interest": round(monthly_interest, 2),
            "total_interest": round(total_interest, 2),
            "total_amount": round(total_amount, 2),
            "monthly_rate": round(monthly_rate, 4),
            "yearly_rate": round(yearly_rate, 4)
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 400
