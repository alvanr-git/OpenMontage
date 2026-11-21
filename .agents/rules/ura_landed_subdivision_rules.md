# URA Singapore Landed Housing Subdivision Rules

Reference thresholds for landed plot subdivision feasibility across `PropSpyandCEO`, `agentceo` (Sentinel & Crawler), and `ListingsWhale`.

## 1. Minimum Plot Size & Frontage / Average Width (Conventional Subdivision)
- **Net Area & Dimensions**: Plot size and width refer to **net** dimensions and area, excluding any land required to be set aside for vesting to the State (Road Reserves [RR] and/or Drainage Reserves [DR]).
- **Special Provisions for Irregular Plots (Existing Landed Housing Estates)**: URA may consider a slight deficiency in required plot width **only if ALL of the following conditions are met**:
  1. **Average Width**: Remains at least the **minimum plot width required for that housing type** (e.g., **6.0m** for Intermediate Terrace, **8.0m** for Corner Terrace / Side-to-side Semi-D, **10.0m** for Back-to-back Semi-D / Detached, **18.5m** for GCB — e.g., a Semi-D with `6.0m` frontage + `10.0m` rear width averages `8.0m` → **qualifies**).
  2. **Absolute Minimum Width**: At its narrowest point, **no less than 4.0m**.
  3. **Full Compliance with Plot Size & DC Controls**: Fully complies with the **minimum plot size for that housing type** (e.g., 150 sqm Inter-Terrace, 200 sqm Corner Terrace / Semi-D, 400 sqm Detached, 1,400 sqm GCB) and all other development control guidelines (setbacks, road buffers, etc.).
  4. **One Residual Plot Restriction**: Restricted to **one residual plot per development** (all other plots in the same development must comply fully with minimum width rules).
- **Intermediate Terrace**: Min **150 sqm** (~1,615 sqft) plot area | Min **6.0m** plot width / frontage.
- **Corner Terrace**: Min **200 sqm** (~2,153 sqft) plot area | Min **8.0m** plot width / frontage. *(Terrace rows require at least 3 adjoining units: 2 Corner + N Intermediate; 2-unit terrace splits are not permitted — must be Semi-Detached instead.)*
- **Semi-Detached House**:
  - **Side-to-side** (incl. Corner Terrace Type I): Min **200 sqm** (~2,153 sqft) plot area | Min **8.0m** plot width per unit *(a side-by-side pair requires ≥ 400 sqm total and ≥ 16.0m total width, subject to irregular plot provisions above for at most 1 residual plot)*.
  - **Back-to-back**: Min **200 sqm** (~2,153 sqft) plot area | Min **10.0m** plot width per unit.
- **Detached House (Bungalow)**: Min **400 sqm** (~4,306 sqft) plot area | Min **10.0m** plot width / frontage per unit. *(A side-by-side pair requires ≥ 800 sqm total and ≥ 20.0m total frontage.)*
- **Good Class Bungalow (GCB / GCBA)**: Min **1,400 sqm** (~15,069 sqft) plot area | Min **18.5m** plot width / frontage | Max **2-storey** (excluding attic/basement) | Max **40%** site coverage.

## 2. Zoning, Envelope & Access Constraints
- **Designated Landed Housing Area (LHA) Zoning**: Always verify `allowed_housing_type` and `allowed_height_limit` (`2-Storey` vs `3-Storey`) in `landed_properties` before recommending a split — e.g., GCBAs cannot subdivide below 1,400 sqm, and Terrace-designated zones cannot be rebuilt as Bungalows if restricted.
- **Tandem / Cluster Access**: Rear or cluster-split plots without direct road frontage require a **6.0m** shared driveway (or **4.0m–4.5m** single-plot hammerhead access strip per URA DC guidelines), which reduces net usable plot area.
- **A&A vs Rebuild**: A&A (`$350–$550 psf`) preserves existing GFA/envelope advantages, whereas full rebuilds (`$550–$750+ psf`) must comply with current URA envelope control guidelines.
