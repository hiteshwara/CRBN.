Upgrade the existing CRBN (Carbon Food Analyzer) web app by adding carbon footprint targets and theme switching.

Tech stack must remain:
HTML, CSS, JavaScript (no frameworks)

Add the following features while keeping the current app functional.

1. Daily Carbon Target
- Allow the user to set a daily food carbon footprint target (kg CO2).
- Add an input field where users can set their target (example: 5 kg CO2 per day).
- Store this value in localStorage.
- After analyzing a meal, subtract the meal’s carbon footprint from the daily allowance.
- Show a progress bar displaying how much of the daily carbon budget remains.

Example display:
Daily Carbon Budget: 5 kg CO2  
Consumed Today: 2.3 kg  
Remaining: 2.7 kg

2. Weekly Carbon Target
- Allow user to set a weekly carbon target.
- Store weekly totals of meals in localStorage.
- Show a weekly dashboard with:
  - total weekly emissions
  - progress bar
  - percentage used

Example:
Weekly Target: 30 kg CO2  
Used: 12 kg  
Remaining: 18 kg

3. Smart Sustainability Feedback
After each meal analysis:
- Show a message depending on carbon impact.

Examples:
Low emission meal:
"Great choice! This meal helps keep you within your carbon budget."

High emission meal:
"This meal used 40% of your daily carbon allowance. Consider a plant-based option next time."

4. Dark Mode and Light Mode Toggle
Add a toggle switch in the top-right corner.

Requirements:
- Light mode: white background, green highlights.
- Dark mode: dark background (#121212) with green accents.
- Save user preference in localStorage.
- Theme should apply across all pages automatically.

5. Carbon Target Dashboard
Create a new section called "My Carbon Goals".

Display:
- Daily target
- Weekly target
- Progress bars
- Total CO2 consumed
- Eco score average

6. Visual Improvements
- Smooth animated progress bars
- CO2 icons or leaf icons
- Clean mobile-friendly UI
- Responsive design

7. File structure must remain simple:

index.html
style.css
script.js

Add clear comments in the code explaining:
- carbon target calculations
- theme switching
- localStorage usage

Make sure the analyze button still works and updates the daily and weekly carbon totals automatically.