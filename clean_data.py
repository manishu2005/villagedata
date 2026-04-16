import pandas as pd
import os
import glob

folder_path = "dataset"
all_dataframes = []

# Finds both .xls and .xlsx
search_pattern = os.path.join(folder_path, '*.xls*')
files = glob.glob(search_pattern)

if not files:
    print(f"No excel files found in the folder: {folder_path}")
else:
    print(f"Found {len(files)} files. Processing...")
    
    for file in files:
        try:
            # Read the file
            temp_df = pd.read_excel(file)
            
            # Check how many columns the file actually has
            col_count = len(temp_df.columns)
            
            if col_count == 8:
                temp_df.columns = [
                    "state_code", "state_name", "district_code", "district_name",
                    "subdistrict_code", "subdistrict_name", "village_code", "village_name"
                ]
            elif col_count == 6:
                temp_df.columns = [
                    "state_code", "state_name", "district_code", "district_name",
                    "subdistrict_code", "subdistrict_name"
                ]
            
            all_dataframes.append(temp_df)
        except Exception as e:
            print(f"Skipping {file} due to error: {e}")

    # Combine all dataframes
    # sort=False ensures we don't scramble columns if they don't match perfectly
    df = pd.concat(all_dataframes, ignore_index=True, sort=False)

    # Cleaning
    df = df.dropna(how='all') # Only drop if the whole row is empty
    df = df.drop_duplicates()
    df = df.map(lambda x: x.strip() if isinstance(x, str) else x)
    
    print(f"Cleaned rows: {len(df)}")

    # Save to CSV
    df.to_csv("cleaned_data.csv", index=False)
    print("Combined file saved successfully as cleaned_data.csv")
    
    #used cleaned data
    df = pd.read_csv("cleaned_data.csv")
    
    #state csv
    states = df[["state_code","state_name"]].drop_duplicates()
    states.to_csv("states.csv", index=False)
    print("states.csv created")
    
    #District csv
    districts = df[["district_code", "district_name", "state_code"]].drop_duplicates()
    districts.to_csv("districts.csv", index=False)
    print("District.csv created")
    
    #subdistrict
    subdistricts = df[["subdistrict_code","subdistrict_name","district_code"]].drop_duplicates()
    subdistricts.to_csv("subdistricts.csv", index=False)
    print("subdistricts.csv created")
    
    #villages
    if "village_code" in df.columns and "village_name" in df.columns:
        villages = df[["village_code","village_name","subdistrict_code"]].dropna()
        villages.to_csv("villages.csv", index=False)
        print("villages.csv created")
    else:
        print("Village columns not found in dataset")
    
    