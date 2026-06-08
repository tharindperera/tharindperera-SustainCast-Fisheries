from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from model_loader import model_loader

router = APIRouter()

class NetProfitInput(BaseModel):
    fuelCostLKR: float = 1000.0
    allowedOffshoreDays: int = 5
    crew_size: int = 4
    boat_length_ft: float = 30.0
    distance_km: float = 25.0
    engine_hp: float = 100.0
    vessel_choice: str = 'class'
    wave_m: float = 2.0
    estimatedRainfall_mm: float = 0.0
    wind_kph: float = 15.0
    visibilityDistance_km: float = 10.0
    fishingZone: str = 'Zone_1'

@router.get("/health")
async def health_check():
    return {"status": "success", "message": "API alive and ready! Models successfully loaded."}

@router.post("/predict")
async def predict_net_profit(data: NetProfitInput):
    try:
        input_data = {
            'fuelCostLKR': data.fuelCostLKR,
            'allowedOffshoreDays': data.allowedOffshoreDays,
            'crew_size': data.crew_size,
            'boat_length_ft': data.boat_length_ft,
            'distance_km': data.distance_km,
            'engine_hp': data.engine_hp,
            'vessel_choice': data.vessel_choice,
            'wave_m': data.wave_m,
            'estimatedRainfall(mm)': data.estimatedRainfall_mm,
            'wind_kph': data.wind_kph,
            'visibilityDistance(km)': data.visibilityDistance_km,
            'fishingZone': data.fishingZone
        }
        
        prediction = model_loader.predict_net_profit(input_data)
        
        return {
            "result": float(prediction),
            "status": "success",
            "message": "Prediction generated successfully"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/predict-catch")
async def predict_estimated_catch(data: NetProfitInput):
    try:
        input_data = {
            'fuelCostLKR': data.fuelCostLKR,
            'allowedOffshoreDays': data.allowedOffshoreDays,
            'crew_size': data.crew_size,
            'boat_length_ft': data.boat_length_ft,
            'distance_km': data.distance_km,
            'engine_hp': data.engine_hp,
            'vessel_choice': data.vessel_choice,
            'wave_m': data.wave_m,
            'estimatedRainfall(mm)': data.estimatedRainfall_mm,
            'wind_kph': data.wind_kph,
            'visibilityDistance(km)': data.visibilityDistance_km,
            'fishingZone': data.fishingZone
        }
        
        prediction = model_loader.predict_catch(input_data)
        
        return {
            "result": float(prediction),
            "status": "success",
            "message": "Catch Prediction generated successfully"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
