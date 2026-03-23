from flask import Blueprint, request, jsonify

bp = Blueprint('monthly_payment', __name__)

@bp.route('/monthly-payment', methods=['POST'])
def calculate_monthly_payment():
    data = request.json
    try:
        loan_amount = float(data.get('loan_amount', 0) or 0)
        monthly_payment = float(data.get('monthly_payment', 0) or 0)
        months = float(data.get('months', 0) or 0)

        if loan_amount <= 0 or months <= 0:
            return jsonify({"error": "Loan amount and months must be greater than 0"}), 400

        if monthly_payment <= 0:
            return jsonify({"error": "Total monthly payment (EMI) is required"}), 400

        total_interest_amount = (monthly_payment * months) - loan_amount
        if total_interest_amount <= 0:
            return jsonify({"error": "Total payment is less than loan amount. Invalid EMI payment."}), 400
        actual_monthly_interest = total_interest_amount / months

        monthly_rate = (actual_monthly_interest / loan_amount) * 100
        yearly_rate = monthly_rate * 12
        total_interest = actual_monthly_interest * months
        total_amount = loan_amount + total_interest
        per_lakh_value = (actual_monthly_interest / loan_amount) * 100000

        return jsonify({
            "monthly_rate": round(monthly_rate, 4),
            "yearly_rate": round(yearly_rate, 4),
            "total_interest": round(total_interest, 2),
            "total_amount": round(total_amount, 2),
            "per_lakh_value": round(per_lakh_value, 2)
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 400
