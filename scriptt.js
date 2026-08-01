function generateHouse(){


let length =
document.getElementById("length").value;


let width =
document.getElementById("width").value;


let floors =
document.getElementById("floors").value;


let bhk =
document.getElementById("bhk").value;


let design =
document.getElementById("design").value;



let plan = `

🏠 AI HOUSE DESIGN RESULT

━━━━━━━━━━━━━━

Plot Size:
${length} ft × ${width} ft


Floors:
${floors}


Configuration:
${bhk}


Theme:
${design}


━━━━━━━━━━━━━━


GROUND FLOOR:

✓ Main Entrance

✓ Living Room

✓ Kitchen

✓ Dining Area

✓ Bathroom

✓ Parking Area



FIRST FLOOR:

✓ Bedrooms

✓ Balcony

✓ Family Lounge

✓ Bathrooms



DESIGN IDEA:

A ${design} style ${bhk}
house designed according to
your ${length}×${width} plot.


Future Improvements:

✓ 3D Model

✓ Real Floor Plan

✓ Cost Calculation

✓ AI Image Generation


`;



document.getElementById("output").innerText=plan;


}
