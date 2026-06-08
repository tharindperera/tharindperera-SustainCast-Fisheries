# SustainCast Fisheries: Predictive Analytics & Forecasting Web Application

> **Academic Project Notice**: This project was developed as an individual project for the course **ST 3011: Statistical Programming**.

SustainCast Fisheries is a web application designed to empower fishermen, fleet operators, and boat owners to make data-driven decisions before launching trips. By leveraging advanced machine learning regression models (CatBoost), the application forecasts estimated net profits (Revenue minus Cost) and catch volumes based on real-time operational and environmental variables. 

The platform features an interactive, real-time analytics dashboard with dynamic data visualization, cross-filtering, and hypothetical scenario simulations to optimize fleet profitability and promote sustainable fishing practices.

🎥 **Project Video Demos:**
* [How to Start Backend/Frontend Locally (Video Tutorial)](https://drive.google.com/file/d/1uKVohhDmTTC0R-auhMLzmv2-a8TpTqw9/view?usp=sharing)
* [SustainCast Fisheries Web App Demo (Video)](https://drive.google.com/file/d/1IRPydQP8pH7UX1wiot0bJoxRYX8pxR3Q/view?usp=sharing)

---

## 🌟 Key Features

### 1. Machine Learning Predictions
* **Net Profit Forecasting:** Uses a refined **CatBoost Regression Model** to estimate trip profitability based on parameters such as fuel cost, offshore days, crew size, boat dimensions, distance traveled, engine horsepower, wind speed, wave height, rainfall, visibility, and target fishing zone.
* **Smart Input Validation:** The backend API enforces strict boundary validation on input parameters based on the historical training limits. The UI provides real-time guidance, highlighting allowed ranges and flagging inputs that exceed safe operational thresholds.
* **Color-Coded Status & Progress Metrics:** Trip assessments are categorized (e.g., "Strongly Advised") with visual progress indicators and status codes to simplify decision-making.

### 2. Interactive Analytics Dashboard
* **Dynamic KPI Cards:** Instant access to crucial fleet metrics:
  * **Gross Revenue** (M LKR)
  * **Total Net Profit** (M LKR)
  * **Total Catch Volume** (Tons)
  * **Average Profit per Trip** (K LKR)
  * **Fuel Efficiency** (kg / 1K LKR)
* **Interactive Visualization Suite:**
  * **Profit Timelines by Trip Age:** Area chart tracking annual net profit trends.
  * **Harvest Volumes:** Monthly catch volume breakdown.
  * **Species Breakdown:** Donut chart representing catches of Yellowfin Tuna, Skipjack, Marlin, and others.
  * **Correlation & Quadrant Scatter Plots:** Analyzing cost vs. revenue and fuel cost vs. net profit.
  * **Geographical Zone Treemap:** Interactive map enabling user-triggered cross-filtering. Clicking any fishing zone updates all KPIs and charts across the dashboard in real-time.

### 3. Predictive Scenario Simulation
* **Interactive Fuel Cost Modifier:** A custom control panel slider allowing users to simulate -20% to +20% fluctuations in current fuel prices. 
* **Cascading Dashboard Updates:** Adjusting the fuel cost modifier triggers instant recalculations across all financial KPIs and trend charts, enabling real-time cost-benefit planning.
* **Fleet Filters:** Quick filters to filter historical data by vessel class, trip type, safety classifications, offshore days, and trip age.

---

## 🛠️ Technology Stack

* **Frontend:**
  * **React** (Vite-powered SPA framework)
  * **Tailwind CSS** (Clean, responsive utility-first styling)
  * **Recharts** (Interactive and responsive data visualizations)
  * **React Router DOM** (Page-level routing)
  * **Axios** (API communication)
* **Backend:**
  * **FastAPI** (High-performance Python async API framework)
  * **Uvicorn** (ASGI server implementation)
  * **Pydantic** (Strict data validation schemas)
  * **CatBoost** (High-performance gradient boosting decision trees)
  * **Joblib & Pandas** (Model serialization and data analysis)
  * **Scikit-Learn** (Data preprocessing utilities)

---

## 📁 Repository Structure

```text
SustainCast Fisheries Web App/
├── backend/
│   ├── main.py                 # FastAPI application entry point (Uvicorn runner)
│   ├── routes.py               # API endpoint definitions (/health, /predict, /predict-catch)
│   ├── model_loader.py         # Loads serialization pickles (.pkl) & inference logic
│   ├── dummy_model_generator.py # Script to train/regenerate the CatBoost model from datasets
│   ├── requirements.txt        # Python backend dependencies
│   ├── model_netProfit.pkl     # Trained CatBoost model binary for profit prediction
│   ├── train_data.csv          # Training dataset
│   └── test_data.csv           # Testing dataset
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx             # Landing page with feature highlights
│   │   │   ├── Dashboard.jsx        # Analytics dashboard with visualizations & simulation
│   │   │   ├── PredictNetProfit.jsx # Input form for net profit predictions & validation
│   │   │   └── PredictCatch.jsx     # Catch prediction info/coming-soon view
│   │   ├── components/
│   │   │   ├── PredictionForm.jsx   # Input fields & validation parameters
│   │   │   ├── PredictionResult.jsx # Visualized profit outcome indicators
│   │   │   └── CatchResult.jsx      # Catch prediction visual outcome indicators
│   │   ├── App.jsx             # React router configuration
│   │   └── main.jsx            # Application entry point
│   ├── package.json            # Node project configuration & dependencies
│   └── vite.config.js          # Vite configuration
├── .gitignore                  # Git exclusion rules
├── README.md                   # Project documentation
└── SustainCast Fisheries Project Report.pdf  # Project Presentation and Report
```

---

## 🚀 Installation & Setup Instructions

To run this application locally, follow these steps:

### Prerequisites
* **Python 3.8+**
* **Node.js (v16+) and npm**

### 1. Backend Setup & Model Generation
Navigate to the `backend` directory, set up your Python environment, and start the FastAPI server:

```bash
# Navigate to the backend directory
cd backend

# (Optional but recommended) Create and activate a virtual environment
python -m venv venv
# On Windows (Command Prompt):
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install all Python dependencies
pip install -r requirements.txt

# Run the model generator to ensure the prediction model file is ready
python dummy_model_generator.py

# Start the FastAPI backend server
python main.py
```
* The FastAPI server will start running at `http://localhost:8000`.
* You can test the API status at `http://localhost:8000/health` or view the interactive Swagger API documentation at `http://localhost:8000/docs`.

### 2. Frontend Setup
Open a new terminal window, navigate to the `frontend` directory, install node dependencies, and run the development server:

```bash
# Navigate to the frontend directory
cd frontend

# Install all npm packages
npm install

# Start the Vite development server
npm run dev
```
* The frontend server will start running at `http://localhost:5173`.
* Open your browser and navigate to `http://localhost:5173` to interact with the application.

---

## 💡 Basic Usage

1. **Dashboard Analytics:**
   * Go to the **Dashboard** page to view historical performance metrics.
   * Click on specific blocks inside the **Zone Yield Operations** treemap to filter the entire view by geographical zones.
   * Adjust the **Fuel Cost Modifier** slider in the *Predictive Scenarios* panel to simulate the impact of fuel price fluctuations on KPIs.
2. **Predicting Trip Net Profit:**
   * Navigate to the **Predict Net Profit** tab.
   * Fill out the form fields with vessel details (e.g., Fuel Cost, Crew Size, Distance, Wave Height, Wind Speed, and Fishing Zone).
   * Click **Autofill Test Data** to automatically populate the form with a sample scenario.
   * Click **Predict Net Profit** to invoke the backend CatBoost model and display the estimated profit, progress indicator, and trip recommendation status.

---

## ⚠️ Important Note on Git / GitHub Upload

The `.gitignore` file of this project contains a rule that ignores compiled `.pkl` files (such as `model_netProfit.pkl`). 

To make sure anyone downloading the repository can run the application immediately without needing to run the generator script manually, you should force-add the trained model file to Git:

```bash
git add -f backend/model_netProfit.pkl
```
Alternatively, you can edit your `.gitignore` file to remove the `*.pkl` exclusion rule.
