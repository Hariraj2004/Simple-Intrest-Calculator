from flask import Blueprint, request, jsonify

bp = Blueprint('percentage', __name__)

@bp.route('/percentage', methods=['POST'])
def calculate_percentage():
    data = request.json
    try:
        loan_amount = float(data.get('loan_amount', 0))
        interest_rate = float(data.get('interest_rate', 0))
        time_value = float(data.get('time_value', 0))
        time_unit = data.get('time_unit', 'months')

        if loan_amount <= 0 or interest_rate <= 0 or time_value <= 0:
            return jsonify({"error": "Invalid input values"}), 400

        # Convert time to years for standard formula (P * R * T) / 100
        time_in_years = time_value if time_unit == 'years' else time_value / 12
        months = time_value * 12 if time_unit == 'years' else time_value

        total_interest = (loan_amount * interest_rate * time_in_years) / 100
        monthly_interest = total_interest / months if months > 0 else 0
        total_amount = loan_amount + total_interest

        yearly_rate = interest_rate
        monthly_rate = interest_rate / 12

        return jsonify({
            "monthly_interest": round(monthly_interest, 2),
            "total_interest": round(total_interest, 2),
            "total_amount": round(total_amount, 2),
            "monthly_rate": round(monthly_rate, 4),
            "yearly_rate": round(yearly_rate, 4)
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 400
