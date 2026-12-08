import json
import os

cities = ['New York / Tri-State', 'Los Angeles Metro', 'San Francisco Bay Area', 'Chicago Area', 'Austin Metro']
neighborhoods = ['Manhattan', 'Brooklyn', 'SoHo', 'West Village', 'Williamsburg', 'Upper East Side', 'Chelsea', 'DUMBO']

def format_listing_ts(var_name, listings):
    json_str = json.dumps(listings, indent=2)
    return f"""import {{ Listing }} from '../../types';

export const {var_name}: Listing[] = {json_str};
"""

print("Generator script loaded")
