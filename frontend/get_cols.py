import pandas as pd
import json

df = pd.read_csv('../backend/train_data.csv', nrows=0)
cols = list(df.columns)
with open('cols.json', 'w') as f:
    json.dump(cols, f)
