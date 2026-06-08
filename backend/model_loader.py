import joblib
import pandas as pd

class ModelLoader:
    def __init__(self):
        self.model_netprofit = None
        self.model_catch = None
        try:
            self.model_netprofit = joblib.load('model_netProfit.pkl')
        except Exception as e:
            print(f"Warning: model_netProfit error - {e}")
            
        try:
            self.model_catch = joblib.load('model_catch.pkl')
        except Exception as e:
            print(f"Warning: model_catch error - {e}")

    def predict_net_profit(self, data: dict):
        if not self.model_netprofit:
            raise ValueError("Model not loaded properly.")
        df = pd.DataFrame([data])
        prediction = self.model_netprofit.predict(df)[0]
        return float(prediction)

    def predict_catch(self, data: dict):
        if not self.model_catch:
            raise ValueError("Model not loaded properly.")
        df = pd.DataFrame([data])
        prediction = self.model_catch.predict(df)[0]
        return float(prediction)

model_loader = ModelLoader()
