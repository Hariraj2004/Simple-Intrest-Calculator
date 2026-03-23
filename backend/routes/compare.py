from flask import Blueprint, request, jsonify

bp = Blueprint('compare', __name__)

def calculate_plan_details(loan_amount, months, plan):
    plan_type = plan.get('type')
    value = float(plan.get('value', 0))
    
    if plan_type == 'percentage':
        # value is yearly percentage
        time_in_years = months / 12
        total_interest = (loan_amount * value * time_in_years) / 100
        monthly_interest = total_interest / months
        yearly_rate = value
    elif plan_type == 'per_lakh':
        # value is monthly interest per lakh
        monthly_interest = (loan_amount / 100000) * value
        total_interest = monthly_interest * months
        yearly_rate = (monthly_interest / loan_amount) * 100 * 12
    else:
        return None

    return {
        "monthly_interest": round(monthly_interest, 2),
        "total_interest": round(total_interest, 2),
        "yearly_rate": round(yearly_rate, 2)
    }

@bp.route('/compare', methods=['POST'])
def compare_plans():
    data = request.json
    try:
        loan_amount = float(data.get('loan_amount', 0))
        months = float(data.get('months', 0))
        plan_a = data.get('plan_a')
        plan_b = data.get('plan_b')

        if loan_amount <= 0 or months <= 0 or not plan_a or not plan_b:
            return jsonify({"error": "Invalid input values"}), 400

        res_a = calculate_plan_details(loan_amount, months, plan_a)
        res_b = calculate_plan_details(loan_amount, months, plan_b)

        if not res_a or not res_b:
            return jsonify({"error": "Unsupported plan type"}), 400

        diff_monthly = abs(res_a['monthly_interest'] - res_b['monthly_interest'])
        diff_total = abs(res_a['total_interest'] - res_b['total_interest'])
        better_plan = "Plan A" if res_a['total_interest'] < res_b['total_interest'] else "Plan B"
        if res_a['total_interest'] == res_b['total_interest']:
            better_plan = "Both plans are equal"

        return jsonify({
            "plan_a": res_a,
            "plan_b": res_b,
            "difference_monthly": round(diff_monthly, 2),
            "difference_total": round(diff_total, 2),
            "better_plan": better_plan
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 400
