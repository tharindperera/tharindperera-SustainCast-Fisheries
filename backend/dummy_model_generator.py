import pandas as pd
import numpy as np
from catboost import CatBoostRegressor
import joblib


print("Generating models for predicting net profit and catch weight...")


trainSetCopy = pd.read_csv('train_data.csv')
testSetCopy = pd.read_csv('test_data.csv')

featuresForNetProfit = [
    'fuelCostLKR', 'allowedOffshoreDays', 'crew_size', 'boat_length_ft',
    'distance_km', 'engine_hp', 'vessel_choice', 'wave_m', 
    'estimatedRainfall(mm)', 'wind_kph', 'visibilityDistance(km)', 'fishingZone'
]
cat_featuresForNetProfit = ['vessel_choice', 'fishingZone']

yTrain = trainSetCopy.copy()['netProfit(LKR)']
yTest = testSetCopy.copy()['netProfit(LKR)']
xTrain = trainSetCopy.copy()[featuresForNetProfit]
xTest = testSetCopy.copy()[featuresForNetProfit]


catFeatureIndicesForNetProfit = [xTrain.columns.get_loc(col) for col in cat_featuresForNetProfit]

model_netprofit = CatBoostRegressor(
    iterations=1325,
    learning_rate=0.011951481186578254,
    depth=4,
    l2_leaf_reg=3.536312160436052,
    random_seed=42,
    loss_function='RMSE',
    eval_metric='R2',
    verbose=100
)
model_netprofit.fit(
    xTrain,
    yTrain,
    cat_features=catFeatureIndicesForNetProfit,
    eval_set=(xTest, yTest),
    use_best_model=True
)

joblib.dump(model_netprofit, 'model_netProfit.pkl')


