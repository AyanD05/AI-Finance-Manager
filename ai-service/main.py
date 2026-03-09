from fastapi import FastAPI
import pandas as pd

app = FastAPI()

@app.get("/")
def health():
    return {"status": "AI service running"}

@app.post("/analyze")

def analyze_transactions(data: dict):

    transactions = data["transactions"]

    df = pd.DataFrame(transactions)

    total_income = df[df["type"] == "income"]["amount"].sum()
    total_expense = df[df["type"] == "expense"]["amount"].sum()

    top_category = (
        df[df["type"] == "expense"]
        .groupby("category")["amount"]
        .sum()
        .idxmax()
        if not df.empty else None
    )

    insight = {
        "total_income": float(total_income),
        "total_expense": float(total_expense),
        "top_spending_category": top_category,
        "saving_rate": float((total_income - total_expense) / total_income * 100) if total_income else 0
    }

    return insight

@app.post("/anomaly-detection")
def detect_anomaly(data: dict):

    transactions = data["transactions"]

    df = pd.DataFrame(transactions)

    if df.empty:
        return {"anomaly_detected": False}

    expense_df = df[df["type"] == "expense"]

    if expense_df.empty:
        return {"anomaly_detected": False}

    avg_spending = expense_df["amount"].mean()
    latest = expense_df.iloc[-1]["amount"]

    if latest > avg_spending * 3:
        return {
            "anomaly_detected": True,
            "reason": "Spending significantly higher than usual",
            "latest_expense": float(latest),
            "average_expense": float(avg_spending)
        }

    return {
        "anomaly_detected": False,
        "latest_expense": float(latest),
        "average_expense": float(avg_spending)
    }

@app.post("/health-score")
def financial_health_score(data: dict):

    transactions = data["transactions"]

    df = pd.DataFrame(transactions)

    if df.empty:
        return {"score": 50, "status": "Neutral"}

    income = df[df["type"] == "income"]["amount"].sum()
    expense = df[df["type"] == "expense"]["amount"].sum()

    if income == 0:
        return {
            "score": 20,
            "status": "Poor",
            "suggestion": "No income detected"
        }

    savings_rate = (income - expense) / income

    # Score calculation
    score = int(max(0, min(100, savings_rate * 100)))

    if score > 80:
        status = "Excellent"
        suggestion = "Great financial discipline"
    elif score > 60:
        status = "Good"
        suggestion = "Try increasing savings slightly"
    elif score > 40:
        status = "Average"
        suggestion = "Reduce discretionary spending"
    else:
        status = "Poor"
        suggestion = "Your expenses are too high"

    return {
        "score": score,
        "status": status,
        "suggestion": suggestion,
        "income": float(income),
        "expense": float(expense)
    }

@app.post("/recurring-expenses")
def detect_recurring(data: dict):

    import pandas as pd

    transactions = data["transactions"]

    df = pd.DataFrame(transactions)

    if df.empty:
        return {"recurring": []}

    df["date"] = pd.to_datetime(df["date"])

    recurring = []

    grouped = df.groupby(["merchant", "amount"])

    for (merchant, amount), group in grouped:

        if len(group) < 3:
            continue

        group = group.sort_values("date")

        diffs = group["date"].diff().dt.days.dropna()

        avg_interval = diffs.mean()

        if 25 <= avg_interval <= 35:
            freq = "Monthly"
        elif 6 <= avg_interval <= 8:
            freq = "Weekly"
        else:
            continue

        recurring.append({
            "merchant": merchant,
            "amount": float(amount),
            "frequency": freq
        })

    return {"recurring": recurring}

@app.post("/budget-prediction")
def predict_budget(data: dict):

    import pandas as pd
    from datetime import datetime

    transactions = data["transactions"]

    df = pd.DataFrame(transactions)

    if df.empty:
        return {"prediction": 0}

    df["date"] = pd.to_datetime(df["date"])

    today = datetime.now()

    current_month = df[
        (df["date"].dt.month == today.month) &
        (df["date"].dt.year == today.year)
    ]

    expenses = current_month[current_month["type"] == "expense"]

    total_spent = expenses["amount"].sum()

    days_passed = today.day
    days_in_month = 30

    predicted_spending = (total_spent / days_passed) * days_in_month

    return {
        "current_spending": float(total_spent),
        "predicted_spending": float(predicted_spending)
    }

@app.post("/goal-prediction")
def predict_goal(data: dict):

    target = data["target"]
    monthly_saving = data["monthly_saving"]

    if monthly_saving <= 0:
        return {"months_needed": None}

    months = target / monthly_saving

    return {
        "months_needed": round(months, 1)
    }