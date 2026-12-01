import urllib.request

paths = {
    'Navbar': 'navigation/Navbar.jsx',
    'Footer': 'footer/Footer.jsx',
    'CinematicHero3D': 'hero/CinematicHero3D.jsx',
    'ExpeditionOdysseyStory': 'storytelling/ExpeditionOdysseyStory.jsx',
    'ExpeditionConfigurator': 'configurator/ExpeditionConfigurator.jsx',
    'ExpeditionCatalogue': 'catalogue/ExpeditionCatalogue.jsx',
    'ExpeditionComparatorMatrix': 'comparison/ExpeditionComparatorMatrix.jsx',
    'IntelligentPlanner': 'planner/IntelligentPlanner.jsx',
    'InteractiveMap': 'planner/InteractiveMap.jsx',
    'VIPConciergeModal': 'concierge/VIPConciergeModal.jsx',
    'AITravelAssistant': 'assistant/AITravelAssistant.jsx',
    'SavedTripsDrawer': 'trips/SavedTripsDrawer.jsx',
    'DatabaseInspectorModal': 'admin/DatabaseInspectorModal.jsx'
}

print("Testing all component module endpoints on Vite server:")
all_ok = True
for name, rel_path in paths.items():
    url = f"http://127.0.0.1:5175/src/components/{rel_path}"
    try:
        with urllib.request.urlopen(url) as resp:
            content = resp.read()
            print(f"  [OK] {name:30} -> HTTP {resp.status} ({len(content)} bytes)")
    except Exception as e:
        print(f"  [FAIL] {name:30} -> {e}")
        all_ok = False

if all_ok:
    print("\nSUCCESS: All 13 components compiled and served cleanly with 0 errors!")
else:
    print("\nWARNING: Some components failed to compile.")
