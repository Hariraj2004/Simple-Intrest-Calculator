from flask import Blueprint, request, jsonify

bp = Blueprint('reverse_rate', __name__)

@bp.route('/reverse-rate', methods=['POST'])
def calculate_reverse_rate():
    data = request.json
    try:
        loan_amount = float(data.get('loan_amount', 0))
        monthly_interest = float(data.get('monthly_interest', 0))
        total_interest = float(data.get('total_interest', 0))
        months = float(data.get('months', 0))

        if loan_amount <= 0:
            return jsonify({"error": "Loan amount must be greater than 0"}), 400

        # Case 1: Known monthly interest
        if monthly_interest > 0:
            monthly_rate = (monthly_interest / loan_amount) * 100
            yearly_rate = monthly_rate * 12
            per_lakh_value = (monthly_interest / loan_amount) * 100000
            
            return jsonify({
                "monthly_rate": round(monthly_rate, 4),
                "yearly_rate": round(yearly_rate, 4),
                "per_lakh_value": round(per_lakh_value, 2)
            })

        # Case 2: Known total interest and months
        if total_interest > 0 and months > 0:
            monthly_interest = total_interest / months
            monthly_rate = (monthly_interest / loan_amount) * 100
            yearly_rate = monthly_rate * 12
            per_lakh_value = (monthly_interest / loan_amount) * 100000

            return jsonify({
                "monthly_rate": round(monthly_rate, 4),
                "yearly_rate": round(yearly_rate, 4),
                "per_lakh_value": round(per_lakh_value, 2)
            })

        return jsonify({"error": "Provide either monthly interest OR (total interest and months)"}), 400

    except Exception as e:
        return jsonify({"error": str(e)}), 400
